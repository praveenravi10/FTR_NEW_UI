import { Component, OnInit, OnDestroy } from '@angular/core';
import { ApiClientService } from 'src/app/Services/ApiClient.service';

interface OmsRecord {
  ID: number;
  ProposalId: string;
  JobNumber: string;
  YearBuilt: string;
  YearBuilt1: string;
  PropertyAddress: string;
  PropertyCity: string;
  PropertyState: string;
  PropertyZip: string;
  PropertyName: string;
  PropertyType: string;
  CompanyName: string;
  ClientFirstName: string;
  ClientLastName: string;
  SalesPerson: string;
  PrimaryAppraiser: string;
  CostSegregationSpecialist: string;
  OrderStatus: string;
  PaymentStatus: string;
  InvoiceAmount: any;
  AppraisalFee: any;
}

interface Toast {
  visible: boolean;
  type: 'success' | 'error' | 'info';
  title: string;
  message: string;
}

@Component({
  selector: 'app-oms-data',
  templateUrl: './oms-data.component.html',
  styleUrls: ['./oms-data.component.css']
})
export class OmsDataComponent implements OnInit, OnDestroy {

  // ── File upload state ──────────────────────────────────────
  selectedFile: File | null = null;
  fileName: string = '';
  isUploading: boolean = false;

  // ── Data state ─────────────────────────────────────────────
  omsRecords: OmsRecord[] = [];
  searchTerm: string = '';
  isLoadingData: boolean = false;
  dataLoaded: boolean = false;

  // ── Pagination ─────────────────────────────────────────────
  pageSize: number = 15;
  currentPage: number = 1;

  // ── Toast ──────────────────────────────────────────────────
  toast: Toast = { visible: false, type: 'success', title: '', message: '' };
  private toastTimer: any;

  get filteredRecords(): OmsRecord[] {
    if (!this.searchTerm.trim()) return this.omsRecords;
    const term = this.searchTerm.toLowerCase();
    return this.omsRecords.filter(r =>
      (r.ProposalId || '').toLowerCase().includes(term) ||
      (r.JobNumber || '').toLowerCase().includes(term) ||
      (r.PropertyName || '').toLowerCase().includes(term) ||
      (r.PropertyAddress || '').toLowerCase().includes(term) ||
      (r.PropertyCity || '').toLowerCase().includes(term) ||
      (r.CompanyName || '').toLowerCase().includes(term) ||
      (r.OrderStatus || '').toLowerCase().includes(term) ||
      (r.PaymentStatus || '').toLowerCase().includes(term)
    );
  }

  get pagedRecords(): OmsRecord[] {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.filteredRecords.slice(start, start + this.pageSize);
  }

  get totalPages(): number {
    return Math.max(1, Math.ceil(this.filteredRecords.length / this.pageSize));
  }

  get pageStart(): number {
    return this.filteredRecords.length === 0 ? 0 : (this.currentPage - 1) * this.pageSize + 1;
  }

  get pageEnd(): number {
    return Math.min(this.currentPage * this.pageSize, this.filteredRecords.length);
  }

  get visiblePageNumbers(): number[] {
    const total = this.totalPages;
    const cur = this.currentPage;
    if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
    let start = Math.max(1, cur - 2);
    let end = Math.min(total, start + 4);
    if (end - start < 4) { start = Math.max(1, end - 4); }
    return Array.from({ length: end - start + 1 }, (_, i) => start + i);
  }

  goToPage(page: number): void {
    if (page >= 1 && page <= this.totalPages) { this.currentPage = page; }
  }

  onPageSizeChange(event: Event): void {
    this.pageSize = +(event.target as HTMLSelectElement).value;
    this.currentPage = 1;
  }

  onSearchChange(): void {
    this.currentPage = 1;
  }

  constructor(private apiClient: ApiClientService) { }

  ngOnInit(): void {
    this.loadOmsData();
  }

  ngOnDestroy(): void {
    clearTimeout(this.toastTimer);
  }

  // ── Data loading ──────────────────────────────────────────
  loadOmsData(): void {
    this.isLoadingData = true;
    this.apiClient.PostAsJsonAsyn('/OmsData/GetOmsData', {}).subscribe({
      next: (res: any) => {
        this.omsRecords = Array.isArray(res) ? res : [];
        this.isLoadingData = false;
        this.dataLoaded = true;
      },
      error: () => {
        this.isLoadingData = false;
        this.dataLoaded = true;
        this.showToast('error', 'Load Failed', 'Unable to load OMS data. Please refresh and try again.');
      }
    });
  }

  // ── File selection ────────────────────────────────────────
  onFileChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];
      const ext = file.name.split('.').pop()?.toLowerCase();
      if (ext === 'xlsx' || ext === 'xls') {
        this.selectedFile = file;
        this.fileName = file.name;
      } else {
        this.selectedFile = null;
        this.fileName = '';
        this.showToast('error', 'Invalid File', 'Only .xlsx and .xls files are supported.');
      }
    }
  }

  // ── Upload ────────────────────────────────────────────────
  uploadFile(): void {
    if (!this.selectedFile) return;

    this.isUploading = true;
    const uploadedFileName = this.fileName;

    const formData = new FormData();
    formData.append('file', this.selectedFile, this.selectedFile.name);

    this.apiClient.PostFormDataAsyn('/OmsData/UploadOmsData', formData).subscribe({
      next: () => {
        this.isUploading = false;
        this.selectedFile = null;
        this.fileName = '';
        const fileInput = document.getElementById('omsFileInput') as HTMLInputElement;
        if (fileInput) fileInput.value = '';
        this.showToast('success', 'Upload Successful',
          `"${uploadedFileName}" has been processed and saved.`);
        this.dataLoaded = false;
        this.loadOmsData();
      },
      error: () => {
        this.isUploading = false;
        this.showToast('error', 'Upload Failed',
          'An error occurred while uploading the file. Please try again.');
      }
    });
  }

  // ── Toast ─────────────────────────────────────────────────
  showToast(type: 'success' | 'error' | 'info', title: string, message: string): void {
    clearTimeout(this.toastTimer);
    this.toast = { visible: true, type, title, message };
    this.toastTimer = setTimeout(() => { this.dismissToast(); }, 4500);
  }

  dismissToast(): void {
    this.toast = { ...this.toast, visible: false };
  }

  // ── Helpers ───────────────────────────────────────────────
  clientName(rec: OmsRecord): string {
    return [rec.ClientFirstName, rec.ClientLastName].filter(Boolean).join(' ');
  }

  fullAddress(rec: OmsRecord): string {
    return [rec.PropertyAddress, rec.PropertyCity, rec.PropertyState]
      .filter(Boolean).join(', ');
  }

  orderBadgeClass(status: string): string {
    const s = (status || '').toLowerCase();
    if (s.includes('complet') || s.includes('done'))     return 'badge-success';
    if (s.includes('cancel') || s.includes('void'))      return 'badge-danger';
    if (s.includes('hold') || s.includes('pending'))     return 'badge-warning';
    return 'badge-neutral';
  }

  payBadgeClass(status: string): string {
    const s = (status || '').toLowerCase();
    if (s.includes('paid') && !s.includes('unpaid'))     return 'badge-success';
    if (s.includes('unpaid') || s.includes('outstanding')) return 'badge-danger';
    if (s.includes('partial'))                           return 'badge-warning';
    return 'badge-neutral';
  }
}
