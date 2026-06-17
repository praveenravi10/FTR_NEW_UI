import { Component, OnInit, OnDestroy, AfterViewChecked, ChangeDetectorRef, HostListener, ViewChild, ElementRef, Renderer2 } from '@angular/core';
import { Router } from '@angular/router';
import { SessionHelper } from '../../Helpers/SessionHelper';
import { CommonController } from '../../Controllers/CommonController';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { ApiClientService } from '../../Services/ApiClient.service';
import { DataService } from '../../Services/Data.service';
import { FormGroup, FormControl, Validators, FormArray, FormBuilder, FormsModule, AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';
import { MomentDateAdapter } from '@angular/material-moment-adapter';
import { DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE } from '@angular/material/core';
import {
  DetailedReportWriter, PhotoInfo, TaxRecordInfo, Salutation, FloodZoneDescriptions, FloodZones, Estate
  , IRSIndustryType, PropertyType, ExcelInput, State, Cities, SalesPerson, AllShortLifeItems, AppraiserDetails
  , ClientInformation, CostSegregationSpecialist, ExcelUploadInfo, GISMapInfo,
  FloodMapInfo
} from '../../Models/DetailedReportWriter/DetailedReportWriter';
import { VERSION } from '@angular/material/core';
import * as _moment from 'moment';
// import $ from "jquery";
import 'select2';
import 'jsuites';
import * as bootstrap from 'bootstrap';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

import { Observable, of } from 'rxjs';
import { debounceTime, distinctUntilChanged, switchMap, tap, catchError } from 'rxjs/operators';

import { CityService } from 'src/app/Services/City.service';
import { RotatePdfService } from 'src/app/Services/rotatepdf.service';

// import { EditorComponent, TINYMCE_SCRIPT_SRC, EditorModule } from '@tinymce/tinymce-angular';

declare var $: any;

export const MY_Date_FORMATS = {
  parse: {
    dateInput: 'MM-DD-YYYY',
  },
  display: {
    dateInput: 'MM-DD-YYYY',
    monthYearLabel: 'MMM YYYY',
    dateA11yLabel: 'LL',
    monthYearA11yLabel: 'MMMM YYYY',
  },
};

@Component({
  selector: 'app-detailedreportwriter',
  templateUrl: './detailedreportwriter.component.html',
  styleUrls: ['./detailedreportwriter.component.css'],
  providers: [
    { provide: DateAdapter, useClass: MomentDateAdapter, deps: [MAT_DATE_LOCALE] },
    { provide: MAT_DATE_FORMATS, useValue: MY_Date_FORMATS },
    // { provide: TINYMCE_SCRIPT_SRC, useValue: 'tinymce/tinymce.min.js' }
  ],
})

export class DetailedreportwriterComponent implements OnInit, OnDestroy, AfterViewChecked {
  @ViewChild('closeImageEditorModal') closeImageEditorModal!: ElementRef<HTMLButtonElement>;

  form: FormGroup;
  filteredCities$: Observable<any[]>;
  filteredClientCities$: Observable<any[]>;

  @HostListener('window:beforeunload', ['$event'])
  showMessage($event) {
    $event.returnValue = 'Your data will be lost!';
  }

  @HostListener('document:click')
  onDocumentClick() {
    this.docTypePickerOpen = false;
    this.photoTypePickerOpen = false;
    this.excelTemplatePickerOpen = false;
    this.excelUploadPickerOpen = false;
  }

  @ViewChild('canvas') canvasRef!: ElementRef<HTMLCanvasElement>;
  private ctx!: CanvasRenderingContext2D;
  private img = new Image();
  private angle = 0;

  DocuTypeId: string = "";
  DocuFileName: string = "";

  version = VERSION;
  date = new Date();
  chosenYearDate: Date;
  chosenMonthDate: Date = new Date(2020, 0, 1);
  chosenSemesterDate: Date;
  chosenWeekDate: Date;
  chosenDate: Date;
  monthInputCtrl: FormControl = new FormControl(new Date(2020, 0, 1));
  visible = true;
  excelType: string = "";
  OuterHTML: string = "";
  showTIYearDD = true;
  EditedReportSrc: string = "";
  imagesrc: any;

  imageOnlyUpload: string = "image/jpeg, image/png, image/heic, image/heif";
  documentsOnlyUpload: string = "application/pdf, image/jpeg, image/png, image/heic, image/heif";

  docUploadInfo: string = "Upload <b>PDF, Jpeg or HEIC</b> File";
  imgUploadInfo: string = "Upload <b>Jpeg or HEIC</b> File";
  excelUploadInfo: string = "Upload <b>Excel</b> File";

  ApiClint: any;

  tickMarkImage: string = "assets/images/tick-mark.png";
  redcrossmarkImage: string = "assets/images/red-cross-mark.png";
  fileImage: string = "assets/images/file.png";
  pdfIcon: string = "assets/images/pdf-icon.png";
  wordIcon: string = "assets/images/word-icon.png";
  excelIcon: string = "assets/images/excel-icon.png";
  forgetImage: string = "assets/images/forgot.png";
  loginIcon: string = "assets/images/login.png";
  logo1Icon: string = "assets/images/logo1.png";
  profilePic: string = "assets/images/profilePic.png";
  logo1: string = "assets/images/logo1.png";
  Progressbar: string = "assets/images/Progressbar.gif";
  selectedYear: number;
  years: number[] = [];

  downloadEdReport: boolean = false;

  initialFile: File | null = null;
  selectedFile: File | null = null;
  arrayBuffer: ArrayBuffer | null = null;
  rotatedBytes: Uint8Array | null = null;
  rotatedUrl: string | null = null;
  rotationAngle: number = 0;
  private pdfModal: any;
  private localPdfBlobUrls: { [key: string]: string } = {};

  // Image editor crop state
  isCropMode: boolean = false;
  cropRect = { x: 0, y: 0, w: 0, h: 0 };
  private cropDragging = false;
  private cropDragStart = { x: 0, y: 0 };
  totalSteps: number = 5;
  activeStep: number = 1;
  savedSteps: number[] = [];
  toastVisible: boolean = false;
  toastMessage: string = '';
  toastType: 'success' | 'error' | 'warning' = 'success';
  private toastTimer: any;
  private suppressNextToast = false;
  private stepTabIds: string[] = [
    'nav-appraisel-tab',
    'nav-property-tab',
    'nav-documents-tab',
    'nav-excel-tab',
    'nav-report-tab'
  ];
  docTypePickerOpen: boolean = false;
  pickerTop: number = 0;
  pickerRight: number = 0;
  uploadedDocuments: Array<{ id: string; name: string; type: string; kind: string; arr?: string; uploadDate?: string }> = [];
  uploadedExcelFiles: Array<{ id: string; name: string; type: string; jobNo: string; preparedFor: string; inServiceDate: string; yearBuilt: string; version: string; selected: boolean; uploadDate?: string }> = [];
  uploadDates: { [id: string]: string } = {};
  // Excel export format (single selection). Default: all rows & all columns (un-hide).
  excelExportFormat: string = 'unhide';
  docTypeOptions: Array<any> = [
    { label: 'Invoice & Engagement Letter', icon: 'fas fa-file-alt', kind: 'single', id: 'invoice' },
    { label: 'Appraiser License', icon: 'fas fa-id-card', kind: 'single', id: 'AppraiserLicenseCopy' },
    { label: 'Appraiser Credentials', icon: 'fas fa-certificate', kind: 'single', id: 'AppraiserCredentials' },
    { label: 'Area Map', icon: 'fas fa-map', kind: 'single', id: 'areaMap' },
    { label: 'Flood Map', icon: 'fas fa-water', kind: 'array', arr: 'FTR_MultiFloodMap', idKey: 'FloodMapId', addFn: 'addFloodMap' },
    { label: 'GIS Map', icon: 'fas fa-map-marker-alt', kind: 'array', arr: 'FTR_MultiGISMap', idKey: 'GISMapId', addFn: 'addGISMap' },
    { label: 'Tax Record', icon: 'fas fa-receipt', kind: 'array', arr: 'FTR_MultiTaxRecord', idKey: 'TaxRecordId', addFn: 'addTaxRecord' }
  ];

  photoTypePickerOpen: boolean = false;
  uploadedPhotos: Array<{ id: string; name: string; type: string; kind: string; arr?: string; descId?: string }> = [];
  photoTypeOptions: Array<any> = [
    { label: 'Cover Page Photo', icon: 'far fa-image', kind: 'single', id: 'coverPagePhoto' },
    { label: 'Other Photo', icon: 'far fa-images', kind: 'array', arr: 'FTR_OtherPhotos', idKey: 'id', addFn: 'addNewPhotoFunc' }
  ];

  excelTemplatePickerOpen: boolean = false;
  excelUploadPickerOpen: boolean = false;

  // Stable arrays — set once when the picker opens, never re-computed during change detection.
  // Getters that return new arrays each call were causing *ngFor to destroy/recreate buttons on
  // every CD cycle, making clicks land on elements being torn down.
  excelTemplateOptions: Array<any> = [
    { label: 'Acquisition',        icon: 'fas fa-building',    reportType: 1 },
    { label: 'New Construction',   icon: 'fas fa-hard-hat',    reportType: 2 },
    { label: 'Tenant Improvement', icon: 'fas fa-tools',       reportType: 3 },
    { label: 'Acquisition + TI',   icon: 'fas fa-layer-group', reportType: 0 }
  ];
  excelUploadTypeOptions: Array<any> = [
    { label: 'Acquisition',        icon: 'fas fa-building' },
    { label: 'Tenant Improvement', icon: 'fas fa-tools' },
    { label: 'Others',             icon: 'fas fa-file-excel' }
  ];

  private refreshPickerOptions() {
    const domEl = document.getElementById('FTR_ReportType') as HTMLSelectElement;
    const val = (domEl?.value || '').trim();
    if (val === '1') {
      this.excelTemplateOptions = [{ label: 'Acquisition', icon: 'fas fa-building', reportType: 1 }];
      this.excelUploadTypeOptions = [{ label: 'Acquisition', icon: 'fas fa-building' }, { label: 'Others', icon: 'fas fa-file-excel' }];
    } else if (val === '2') {
      this.excelTemplateOptions = [{ label: 'New Construction', icon: 'fas fa-hard-hat', reportType: 2 }];
      this.excelUploadTypeOptions = [{ label: 'New Construction', icon: 'fas fa-hard-hat' }, { label: 'Others', icon: 'fas fa-file-excel' }];
    } else if (val === '3') {
      this.excelTemplateOptions = [{ label: 'Tenant Improvement', icon: 'fas fa-tools', reportType: 3 }];
      this.excelUploadTypeOptions = [{ label: 'Tenant Improvement', icon: 'fas fa-tools' }, { label: 'Others', icon: 'fas fa-file-excel' }];
    } else if (val === '4') {
      this.excelTemplateOptions = [
        { label: 'Acquisition',        icon: 'fas fa-building', reportType: 1 },
        { label: 'Tenant Improvement', icon: 'fas fa-tools',    reportType: 3 }
      ];
      this.excelUploadTypeOptions = [
        { label: 'Acquisition',        icon: 'fas fa-building' },
        { label: 'Tenant Improvement', icon: 'fas fa-tools' }
      ];
    } else {
      this.excelTemplateOptions = [
        { label: 'Acquisition',        icon: 'fas fa-building',    reportType: 1 },
        { label: 'New Construction',   icon: 'fas fa-hard-hat',    reportType: 2 },
        { label: 'Tenant Improvement', icon: 'fas fa-tools',       reportType: 3 },
        { label: 'Acquisition + TI',   icon: 'fas fa-layer-group', reportType: 0 }
      ];
      this.excelUploadTypeOptions = [
        { label: 'Acquisition',        icon: 'fas fa-building' },
        { label: 'Tenant Improvement', icon: 'fas fa-tools' },
        { label: 'Others',             icon: 'fas fa-file-excel' }
      ];
    }
  }

  constructor(private router: Router, private httpClient: HttpClient, private cdRef: ChangeDetectorRef
    , private formBuilder: FormBuilder, private dataService: DataService, private cityService: CityService, private rotatePdfService: RotatePdfService, private renderer: Renderer2) {

    this.selectedYear = new Date().getFullYear();
    for (let year = this.selectedYear; year >= 1900; year--) {
      this.years.push(year);
    }
  }

  setActiveStep(step: number) {
    this.activeStep = step;
    if (step === 3) {
      setTimeout(() => this.refreshUploadedDocuments(), 120);
    }
    if (step === 4) {
      setTimeout(() => this.refreshUploadedExcelFiles(), 120);
    }
    if (step === 5) {
      // Reset Word embed state so each visit starts fresh
      this._wordEditUrl      = null;
      this._wordEmbedUrl     = null;
      this._wordLastModified = null;
      if (this._wordPollTimer) { clearInterval(this._wordPollTimer); this._wordPollTimer = null; }

      this.syncAllSharePointExcels().then(() => {
        if (this._wordEmbedEnabled) {
          // Word embed enabled — skip HTML, load Word directly in iframe.
          // To revert to HTML-only: set _wordEmbedEnabled = false above.
          this.autoLoadWordInIframe();
        } else {
          // Fallback: existing HTML preview behavior (unchanged)
          setTimeout(() => this.SaveDetailedReportWriter('Preview'), 150);
        }
      });
    }
  }

  toggleDocTypePicker(event?: MouseEvent) {
    const next = !this.docTypePickerOpen;
    this.docTypePickerOpen = false;
    this.photoTypePickerOpen = false;
    this.excelTemplatePickerOpen = false;
    this.excelUploadPickerOpen = false;
    if (next && event) {
      const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
      this.pickerTop = rect.bottom + 8;
      this.pickerRight = window.innerWidth - rect.right;
    }
    this.docTypePickerOpen = next;
  }

  onSelectDocType(opt: any) {
    this.docTypePickerOpen = false;

    if (opt.kind === 'single') {
      const el = document.getElementById(opt.id) as HTMLInputElement;
      if (el) { el.value = ''; el.click(); }
      return;
    }

    // Array type: reuse the first empty slot. A spare empty slot is kept ready
    // at all times (see ensureSpareDocSlots) so the file dialog can be opened
    // synchronously within this user gesture rather than from a setTimeout,
    // which browsers would block.
    const fa = this.DetailedReportWriter.get(opt.arr) as FormArray;
    let targetId: string | null = null;
    if (fa) {
      for (const c of fa.controls) {
        const id = c.get(opt.idKey).value;
        if (!this.isDocUploaded(id)) { targetId = id; break; }
      }
    }
    if (targetId) {
      const el = document.getElementById(targetId) as HTMLInputElement;
      if (el) { el.value = ''; el.click(); }
      return;
    }

    // Fallback: no spare slot was available — create one (loses the gesture,
    // so the dialog may need a second click on rare occasions).
    (this as any)[opt.addFn]();
    this.cdRef.detectChanges();
    const ctrls = (this.DetailedReportWriter.get(opt.arr) as FormArray).controls;
    const idToClick = ctrls[ctrls.length - 1].get(opt.idKey).value;
    setTimeout(() => {
      const el = document.getElementById(idToClick as string) as HTMLInputElement;
      if (el) { el.value = ''; el.click(); }
    }, 60);
  }

  private ensureSpareDocSlots() {
    this.docTypeOptions.forEach(opt => {
      if (opt.kind !== 'array') { return; }
      const fa = this.DetailedReportWriter.get(opt.arr) as FormArray;
      if (!fa) { return; }
      const hasEmpty = fa.controls.some(c => !this.isDocUploaded(c.get(opt.idKey).value));
      if (!hasEmpty) {
        (this as any)[opt.addFn]();
      }
    });
  }

  private getDocFileName(id: string): string {
    const lbl = document.getElementById(id + 'Lbl');
    return lbl ? (lbl.textContent || '').trim() : '';
  }

  isDocUploaded(id: string): boolean {
    const name = this.getDocFileName(id);
    if (!name) { return false; }
    // Default placeholder labels all start with "Upload ... File".
    return !/^upload\b/i.test(name);
  }

  refreshUploadedDocuments() {
    const docs: Array<{ id: string; name: string; type: string; kind: string; arr?: string; uploadDate?: string }> = [];

    this.docTypeOptions.forEach(opt => {
      if (opt.kind === 'single') {
        if (this.isDocUploaded(opt.id)) {
          docs.push({ id: opt.id, type: opt.label, name: this.getDocFileName(opt.id), kind: 'single', uploadDate: this.uploadDates[opt.id] || '' });
        }
      } else {
        const fa = this.DetailedReportWriter.get(opt.arr) as FormArray;
        if (fa) {
          fa.controls.forEach(c => {
            const id = c.get(opt.idKey).value;
            if (this.isDocUploaded(id)) {
              docs.push({ id, type: opt.label, name: this.getDocFileName(id), kind: 'array', arr: opt.arr, uploadDate: this.uploadDates[id] || '' });
            }
          });
        }
      }
    });

    this.uploadedDocuments = docs;
    this.ensureSpareDocSlots();
    this.refreshUploadedPhotos();
    this.cdRef.detectChanges();
  }

  getThumb(id: string): string {
    const img = document.getElementById(id + 'UploadFile') as HTMLImageElement;
    const src = img ? img.src : '';
    return src ? src : this.fileImage;
  }

  viewDocument(doc: any) {
    const img = document.getElementById(doc.id + 'UploadFile') as HTMLElement;
    if (img) { img.click(); }
  }

  // ── Confirmation dialog state ──────────────────────────────────────────────
  confirmDeleteVisible  = false;
  confirmDeleteFileName = '';
  private _pendingDeleteFn: (() => void) | null = null;

  private showDeleteConfirm(fileName: string, deleteFn: () => void) {
    this.confirmDeleteFileName = fileName || 'this file';
    this._pendingDeleteFn      = deleteFn;
    this.confirmDeleteVisible  = true;
  }

  onConfirmDelete() {
    this.confirmDeleteVisible = false;
    if (this._pendingDeleteFn) { this._pendingDeleteFn(); }
    this._pendingDeleteFn = null;
  }

  onCancelDelete() {
    this.confirmDeleteVisible = false;
    this._pendingDeleteFn = null;
  }
  // ───────────────────────────────────────────────────────────────────────────

  deleteDocument(doc: any) {
    this.showDeleteConfirm(doc.name, () => {
      this.DeletePic(doc.id);
      if (doc.kind === 'array') {
        const opt = this.docTypeOptions.find(o => o.arr === doc.arr);
        if (opt && opt.addFn === 'addFloodMap') { this.removeFloodMapFunc(doc.id); }
        else if (opt && opt.addFn === 'addGISMap') { this.removeGISMapFunc(doc.id); }
        else if (opt && opt.addFn === 'addTaxRecord') { this.removeTaxRecordFunc(doc.id); }
      }
      this.refreshUploadedDocuments();
    });
  }

  openExcelUpload(id: string) {
    const el = document.getElementById(id) as HTMLInputElement;
    if (el) {
      el.value = '';
      el.click();
    }
  }

  toggleExcelTemplatePicker(event?: MouseEvent) {
    const next = !this.excelTemplatePickerOpen;
    this.docTypePickerOpen = false;
    this.photoTypePickerOpen = false;
    this.excelTemplatePickerOpen = false;
    this.excelUploadPickerOpen = false;
    if (next && event) {
      this.refreshPickerOptions();
      const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
      this.pickerTop = rect.bottom + 8;
      this.pickerRight = window.innerWidth - rect.right;
    }
    this.excelTemplatePickerOpen = next;
  }

  toggleExcelUploadPicker(event?: MouseEvent) {
    const next = !this.excelUploadPickerOpen;
    this.docTypePickerOpen = false;
    this.photoTypePickerOpen = false;
    this.excelTemplatePickerOpen = false;
    this.excelUploadPickerOpen = false;
    if (next && event) {
      this.refreshPickerOptions();
      const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
      this.pickerTop = rect.bottom + 8;
      this.pickerRight = window.innerWidth - rect.right;
    }
    this.excelUploadPickerOpen = next;
  }

  onDownloadTemplate(opt: any) {
    this.excelTemplatePickerOpen = false;
    if (opt.reportType === 0) {
      // Both: Acquisition (1) + Tenant Improvement (3)
      this.requestExcelTemplate(1);
      this.requestExcelTemplate(3);
    } else {
      this.requestExcelTemplate(opt.reportType);
    }
  }

  requestExcelTemplate(reportType: number) {
    this.ShowHideLoader(true);

    let Input = {};
    Input["FTR_UserID"] = this.UserID;
    Input["FTR_AddressID"] = this.AddressID;
    Input["FTR_ReportType"] = reportType;

    let ApiClint = new ApiClientService(this.httpClient);
    ApiClint.PostAsJsonAsyn("/ReportWriter/DownloadDefaultExcelFile", Input)
      .subscribe(
        Response => {
          let base64String: any = Response;
          if (base64String != "") {
            var _result = JSON.parse(base64String);
            _result.forEach((res) => {
              this.triggerDownload(res.base64, res.FileName);
            });
          }
          this.cdRef.detectChanges();
          this.ShowHideLoader(false);
        },
        error => {
          console.log("Error occured while Downloading excel : " + error);
          this.ShowHideLoader(false);
        });
  }

  chooseExcelUploadType(opt: any) {
    this.excelUploadPickerOpen = false;

    // Reuse the first empty FTR_MultipleExcel slot so the file dialog can open
    // synchronously within this click gesture (a spare slot is kept ready by
    // ensureSpareExcelSlot). Tag it with the chosen template type first.
    const fa = this.DetailedReportWriter.get('FTR_MultipleExcel') as FormArray;
    let target: any = null;
    if (fa) {
      for (const c of fa.controls) {
        if (!this.isDocUploaded(c.get('ExcelId').value)) { target = c; break; }
      }
    }

    if (target) {
      // Click the file input FIRST (must happen within the user gesture before any
      // form setValue calls that can consume the browser's gesture token via Zone.js).
      const el = document.getElementById(target.get('ExcelId').value) as HTMLInputElement;
      if (el) { el.value = ''; el.click(); }
      // Set template type after click — the upload handler fires only after the user
      // picks a file, so the value will already be set by then.
      target.get('ExcelTemplateType').setValue(opt.label);
      return;
    }

    // Fallback: no spare slot — create one (loses the gesture, may need a
    // second click on rare occasions).
    this.addExcel();
    this.cdRef.detectChanges();
    const ctrls = (this.DetailedReportWriter.get('FTR_MultipleExcel') as FormArray).controls;
    const newCtrl: any = ctrls[ctrls.length - 1];
    newCtrl.get('ExcelTemplateType').setValue(opt.label);
    const idToClick = newCtrl.get('ExcelId').value;
    setTimeout(() => {
      const el = document.getElementById(idToClick as string) as HTMLInputElement;
      if (el) { el.value = ''; el.click(); }
    }, 60);
  }

  private ensureSpareExcelSlot() {
    const fa = this.DetailedReportWriter.get('FTR_MultipleExcel') as FormArray;
    if (!fa) { return; }
    const hasEmpty = fa.controls.some(c => !this.isDocUploaded(c.get('ExcelId').value));
    if (!hasEmpty) { this.addExcel(); }
  }

  getExcelMetaText(id: string, suffix: string): string {
    const el = document.getElementById(id + suffix);
    const t = el ? (el.textContent || '').trim() : '';
    return t ? t : '—';
  }

  refreshUploadedExcelFiles() {
    const files: Array<{ id: string; name: string; type: string; jobNo: string; preparedFor: string; inServiceDate: string; yearBuilt: string; version: string; selected: boolean; uploadDate?: string }> = [];

    // Preserve any existing selection state across a refresh.
    const prevSelected = new Set(this.uploadedExcelFiles.filter(f => f.selected).map(f => f.id));

    const fa = this.DetailedReportWriter.get('FTR_MultipleExcel') as FormArray;
    if (fa) {
      fa.controls.forEach(c => {
        const id = c.get('ExcelId').value;
        if (this.isDocUploaded(id)) {
          files.push({
            id,
            name: this.getDocFileName(id),
            type: c.get('ExcelTemplateType').value || 'Excel',
            jobNo: this.getExcelMetaText(id, 'JobNo'),
            preparedFor: this.getExcelMetaText(id, 'PreparedFor'),
            inServiceDate: this.getExcelMetaText(id, 'InServiceDate'),
            yearBuilt: this.getExcelMetaText(id, 'YearBuilt'),
            version: '—',
            selected: prevSelected.has(id),
            uploadDate: this.uploadDates[id] || ''
          });
        }
      });
    }

    this.uploadedExcelFiles = files;
    this.ensureSpareExcelSlot();
    this.cdRef.detectChanges();
  }

  /** True when at least one uploaded Excel file is selected (gates the export options). */
  get hasSelectedExcelFiles(): boolean {
    return this.uploadedExcelFiles.some(f => f.selected);
  }

  /** True when every uploaded Excel file is selected (drives the header select-all checkbox). */
  get allExcelSelected(): boolean {
    return this.uploadedExcelFiles.length > 0 && this.uploadedExcelFiles.every(f => f.selected);
  }

  toggleAllExcelSelection(checked: boolean) {
    this.uploadedExcelFiles.forEach(f => f.selected = checked);
  }

  /** Single-selection switch for the Excel export format. */
  setExcelExportFormat(format: string) {
    this.excelExportFormat = format;
    this.DetailedReportWriter.get('FTR_UnHideFormatChk').setValue(format === 'unhide');
    this.DetailedReportWriter.get('FTR_ReviewFormatChk').setValue(format === 'review');
    this.DetailedReportWriter.get('FTR_ClientFormatChk').setValue(format === 'client');
    this.DetailedReportWriter.get('FTR_ClientCopyChk').setValue(format === 'clientcopy');
  }

  viewExcelFile(excel: any) {
    // Open a blank tab NOW (synchronous, trusted click context) — avoids popup blocker.
    // We'll navigate it to the Office 365 URL once the API responds.
    const newTab = window.open('', '_blank');
    if (newTab) {
      newTab.document.write('<p style="font-family:sans-serif;padding:20px">Opening Excel in Office 365, please wait...</p>');
    }

    this.ShowHideLoader(true);
    let ApiClnt = new ApiClientService(this.httpClient);
    const jobNo = (this.DetailedReportWriter.get('FTR_JobNumber').value || '').toString().trim();
    const params = '?addressId=' + this.AddressID
      + '&excelFileName=' + encodeURIComponent(excel.name)
      + '&jobNumber=' + encodeURIComponent(jobNo);
    ApiClnt.GetAsyn('/ReportWriter/GetExcelOnlineUrl' + params)
      .subscribe({
        next: (res: any) => {
          this.ShowHideLoader(false);
          if (res && res.webUrl) {
            this._excelOpenedInO365.add(excel.id);
            if (newTab) {
              newTab.location.href = res.webUrl;
            } else {
              window.open(res.webUrl, '_blank');
            }
          } else {
            if (newTab) newTab.close();
            const msg = (res && res.error) ? res.error : 'SharePoint upload failed. Check API logs.';
            alert('Unable to open in Office 365: ' + msg);
          }
        },
        error: (err: any) => {
          if (newTab) newTab.close();
          this.ShowHideLoader(false);
          alert('API error: ' + (err?.message || err));
        }
      });
  }

  deleteExcelFile(excel: any) {
    this.showDeleteConfirm(excel.name, () => {
      // Step 1: Remove from UI immediately (instant feedback)
      this._excelOpenedInO365.delete(excel.id);
      this.DeletePic(excel.id);
      this.removeExcelFunc(excel.id);
      this.refreshUploadedExcelFiles();

      // Step 2 + Step 3 run simultaneously:
      //   • Save to DB (suppresses its own toast so we show one combined message)
      //   • Delete from SharePoint
      // No extra loader — the save loader from SaveDetailedReportWriter is enough.
      this.suppressNextToast = true;
      this.SaveDetailedReportWriter('Save');

      const spParams = '?addressId=' + this.AddressID + '&excelFileName=' + encodeURIComponent(excel.name);
      new ApiClientService(this.httpClient)
        .GetAsyn('/ReportWriter/DeleteExcelFromSharePoint' + spParams)
        .subscribe({
          next: (res: any) => {
            if (res && res.success) {
              this.showToast('File deleted successfully from app and SharePoint.', 'success');
            } else {
              this.showToast('File deleted from app. File was not in SharePoint.', 'warning');
            }
          },
          error: () => {
            this.showToast('File deleted from app. SharePoint removal failed.', 'error');
          }
        });
    });
  }

  // Tracks which Excel files (by id) have been opened in Office 365 this session.
  private _excelOpenedInO365 = new Set<string>();

  // Syncs all Office 365-opened Excel files back to the server before report generation.
  // Returns a Promise that resolves regardless of individual sync failures.
  syncAllSharePointExcels(): Promise<void> {
    const toSync = this.uploadedExcelFiles.filter(f => this._excelOpenedInO365.has(f.id));
    if (toSync.length === 0) return Promise.resolve();

    const calls = toSync.map(excel => new Promise<void>(resolve => {
      const params = '?addressId=' + this.AddressID + '&excelFileName=' + encodeURIComponent(excel.name);
      new ApiClientService(this.httpClient)
        .GetAsyn('/ReportWriter/SyncExcelFromSharePoint' + params)
        .subscribe({ next: () => resolve(), error: () => resolve() });
    }));
    return Promise.all(calls).then(() => {});
  }

  togglePhotoTypePicker(event?: MouseEvent) {
    const next = !this.photoTypePickerOpen;
    this.docTypePickerOpen = false;
    this.photoTypePickerOpen = false;
    this.excelTemplatePickerOpen = false;
    this.excelUploadPickerOpen = false;
    if (next && event) {
      const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
      this.pickerTop = rect.bottom + 8;
      this.pickerRight = window.innerWidth - rect.right;
    }
    this.photoTypePickerOpen = next;
  }

  refreshUploadedPhotos() {
    const photos: Array<{ id: string; name: string; type: string; kind: string; arr?: string; descId?: string }> = [];

    if (this.isDocUploaded('coverPagePhoto')) {
      photos.push({ id: 'coverPagePhoto', type: 'Cover Page Photo', name: this.getDocFileName('coverPagePhoto'), kind: 'single' });
    }

    const fa = this.DetailedReportWriter.get('FTR_OtherPhotos') as FormArray;
    if (fa) {
      fa.controls.forEach(c => {
        const id = c.get('id').value;
        if (this.isDocUploaded(id)) {
          photos.push({ id, type: 'Other Photo', name: this.getDocFileName(id), kind: 'array', arr: 'FTR_OtherPhotos', descId: c.get('photoDesc').value });
        }
      });
    }

    this.uploadedPhotos = photos;
    this.ensureSparePhotoSlots();
  }

  private ensureSparePhotoSlots() {
    const fa = this.DetailedReportWriter.get('FTR_OtherPhotos') as FormArray;
    if (!fa) { return; }
    const hasEmpty = fa.controls.some(c => !this.isDocUploaded(c.get('id').value));
    if (!hasEmpty) { this.addNewPhotoFunc(); }
  }

  getPhotoDesc(descId: string): string {
    const el = document.getElementById(descId) as HTMLInputElement;
    return el ? el.value : '';
  }

  // Tracks unsaved description edits on tab 3 (Documents & Photos).
  // Enables the footer Save button when true.
  tab3HasChanges = false;

  // Auto-save subscription — fires 30 s after the user stops changing any form field.
  private _autoSaveSub: any = null;

  setPhotoDesc(descId: string, val: string) {
    const el = document.getElementById(descId) as HTMLInputElement;
    if (el) {
      el.value = val;
      this.tab3HasChanges = true;
    }
  }

  deletePhoto(photo: any) {
    this.showDeleteConfirm(photo.name, () => {
      this.DeletePic(photo.id);
      if (photo.kind === 'array') {
        this.removePhotoFunc(photo.id);
      }
      this.refreshUploadedPhotos();
      this.cdRef.detectChanges();
    });
  }

  getSavedStepCount() {
    return this.savedSteps.length;
  }

  getWorkCompletedPercent() {
    return Math.round((this.getSavedStepCount() / this.totalSteps) * 100);
  }

  private getTodayFormatted(): string {
    const now = new Date();
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    return `${mm}/${dd}/${now.getFullYear()}`;
  }

  showToast(message: string, type: 'success' | 'error' | 'warning' = 'success') {
    if (this.suppressNextToast) {
      this.suppressNextToast = false;
      return;
    }
    this.toastMessage = message;
    this.toastType = type;
    this.toastVisible = true;
    if (this.toastTimer) { clearTimeout(this.toastTimer); }
    this.toastTimer = setTimeout(() => {
      this.toastVisible = false;
      this.cdRef.detectChanges();
    }, 4000);
  }

  hideToast() {
    this.toastVisible = false;
    if (this.toastTimer) { clearTimeout(this.toastTimer); }
  }

  saveCurrentStep() {
    if (this.savedSteps.indexOf(this.activeStep) === -1) {
      this.savedSteps = [...this.savedSteps, this.activeStep];
    }
    this.tab3HasChanges = false;
    this.SaveDetailedReportWriter('Save');
  }

  saveAndContinue() {
    this.saveCurrentStep();
    this.goToNextStep();
  }

  goToNextStep() {
    if (this.activeStep >= this.totalSteps) {
      return;
    }

    const nextStep = this.activeStep + 1;
    const tabId = this.stepTabIds[nextStep - 1];
    const tabElement = document.getElementById(tabId) as HTMLButtonElement;

    if (tabElement) {
      tabElement.click();
    }

    this.activeStep = nextStep;
  }

  goToPreviousStep() {
    if (this.activeStep <= 1) {
      return;
    }

    const previousStep = this.activeStep - 1;
    const tabId = this.stepTabIds[previousStep - 1];
    const tabElement = document.getElementById(tabId) as HTMLButtonElement;

    if (tabElement) {
      tabElement.click();
    }

    this.activeStep = previousStep;
  }

  backToProperties() {
    this.router.navigate(['/Detailedreportsummary']);
  }

  AppraiserList: any[] = [];

  otherPhotos: any[] = [
    {
      'randId': 1,
      'id': "otherPhoto1",
      'photoId': "otherPhoto1Photo",
      'imgId': "otherPhoto1UploadFile",
      'photoLbl': "otherPhoto1Lbl",
      'photoDelete': "otherPhoto1Delete",
      'addPhoto': "addPhoto1",
      'removePhoto': "removePhoto1",
      'mainPhoto': "mainPhoto1",
      'photoDesc': "photoDesc1"
    }
  ];

  mainPhtos: PhotoInfo[] = []
  MultiTaxRecords: TaxRecordInfo[] = []
  MultipleExcel: ExcelUploadInfo[] = []
  MultiGISMaps: GISMapInfo[] = []
  MultiFloodMaps: FloodMapInfo[] = []

  public ErrorLabel: boolean = false;
  public APlusTI: boolean = false;
  public IsAcquisition: boolean = false;

  public TIExcelData: any;
  public acquisitionExcelConclusions = { y5: 0, y7: 0, y15: 0 };
  public tiExcelConclusions = { y5: 0, y7: 0, y15: 0 };
  public combinedExcelConclusions = { y5: 0, y7: 0, y15: 0 };
  public multipleExcelValues: { [excelId: string]: { y5: number, y7: number, y15: number } } = {};

  private objCommonController = new CommonController(this.httpClient);
  public DateOfReport = this.objCommonController.getDate();

  effeDates: FormArray;

  effeDatesCount: number = 0;
  taxRecordCount: number = 0;
  gisMapCount: number = 0;
  floodMapCount: number = 0;
  excelCount: number = 0;

  othrPhtos: FormArray;

  photos: FormArray;

  ExcelUtility: any;

  public filesUploaded: { [key: string]: string } = {};
  Salutations: Salutation[] = [];
  FloodZones: FloodZones[] = [];
  FloodZoneDescriptions: FloodZoneDescriptions[] = [];
  Estates: Estate[] = [];
  PropertyTypes: PropertyType[] = [];
  CostSegregationSpecialistNames: CostSegregationSpecialist[] = [];
  IRSIndustryTypes: IRSIndustryType[] = [];
  AppraiserStates: AppraiserDetails[] = [];
  AllAppraiserNames: AppraiserDetails[] = [];
  AppraiserDetail: AppraiserDetails;
  ProposalIdList: string[] = [];
  OMSClientInformation: ClientInformation;

  States: State[] = [];
  public ClientStates: State[] = [];
  ShortLifeItems: AllShortLifeItems;
  objsessionHelper: SessionHelper;

  UserID: number = 0;
  AddressID: number = parseInt(localStorage.getItem("AddressID")!);
  ReportTypeId: string = "";
  signatureType: string;
  pdfSource: string;
  pdfReportSource: string;
  ReportType: string;
  Cities: Cities[] = [];
  public ClientCities: Cities[] = [];
  public SalesPersons: SalesPerson[] = [];

  PropertyCities: Cities[] = [];

  FiveYearDepItems: string[] = [];
  SevenYearDepItems: string[] = [];
  FifteenYearDepItems: string[] = [];
  ThirtyNineYearDepItems: string[] = [];

  selectedMonth = new Date();

  errorInvoice: boolean;

  tinymceInit: any;
  tinyHtml: string = "";

  ngOnInit() {
    // Prevent the outer browser scrollbar — all scrolling is inside #nav-tabContent.
    // Both html AND body must be hidden; setting only body is not enough in all browsers.
    // Restored in ngOnDestroy so every other page is unaffected.
    this.renderer.setStyle(document.documentElement, 'overflow', 'hidden');
    this.renderer.setStyle(document.body,            'overflow', 'hidden');

    this.dataService.onFrmSubmitted.emit(true);
    let ApiClint = new ApiClientService(this.httpClient);
    let cdref = this.cdRef;

    const cityControl = this.DetailedReportWriter.get('FTR_CityPropInfo');
    const ClientCityControl = this.DetailedReportWriter.get('FTR_City');

    $(".btn-close").on("click", function () {
      (<any>$(".modal")).modal('hide');
    });

    $(".select2").select2({
      placeholder: "Select",
      closeOnSelect: true
    });

    $(".select2").on("select2:open", function (e) {
      (document.getElementsByClassName("select2-search__field")[0] as HTMLInputElement).focus();
    });

    // Bootstrap tooltip initialization (static elements only — *ngIf elements handled by ngAfterViewChecked)
    this.initTooltips();

    $(".date").each(function (ev) {
      $(this).attr("placeholder", "mm-dd-yyyy");
    });

    var DetailedReportWriter = this.DetailedReportWriter;

    var _this = this;

    //#FTR_Exchange, #FTR_State, #FTR_City, #FTR_StatePropInfo, #FTR_CityPropInfo
    $("#FTR_Salution01, #FTR_ProposalID, #FTR_PointofContactAccompanied, #FTR_AppraiserVistedthesite"
      + ", #FTR_Appraiser, #FTR_AppraiserState, #FTR_CostSegregationSpecialist"
      + ", #FTR_IRSIndustryType, #FTR_PropertyType, #FTR_FloodZoneDescription"
      + ", #FTR_FloodMapZone, #FTR_Estate, #FTR_Region")
      .select2({
        placeholder: "Select",
        closeOnSelect: true
      }).on('change', function (event) {

        if (event.currentTarget.id == "FTR_PropertyType") {
          DetailedReportWriter.get("FTR_OtherPropertyType")!.setValue("");
        }
        else if (event.currentTarget.id == "FTR_ProposalID") {
          DetailedReportWriter.get("FTR_NewProposalID")!.setValue("");
        } else if (event.currentTarget.id == "FTR_CostSegregationSpecialist") {
          DetailedReportWriter.get("FTR_OtherCostSegregationSpecialist")!.setValue("");
        }
        else {
          var selElem = (event.currentTarget as HTMLInputElement);
          var nextSib = (selElem.nextElementSibling as HTMLSpanElement)
          var errMsg = (document.getElementById("err" + selElem.id) as HTMLElement);

          if (selElem.value.trim() == "") {
            errMsg.style.display = "block";
            nextSib.classList.add("select2Border");
          } else {
            errMsg.style.display = "none";
            nextSib.classList.remove("select2Border");
          }
        }
      });

    // $("#FTR_State")
    //   .select2({
    //     placeholder: "Select",
    //     closeOnSelect: true
    //   }).on('change', function (event) {
    //     let stateID = (event.currentTarget as HTMLInputElement).value;

    //     if (stateID != "" && stateID != null) {
    //       if (parseInt(stateID) == 0) {
    //         $("#FTR_City").empty();
    //         return false;
    //       }

    //       ApiClint.GetAsyn("/ReportWriter/GetCities?stateID=" + stateID)
    //         .subscribe(
    //           Response => {
    //             let res: any = Response;
    //             if (res.length > 0) {
    //               this.ClientCities = res;
    //               $("#FTR_City").empty();
    //               $("#FTR_City").append('<option value="">Select</option>');

    //               this.ClientCities.forEach(element => {
    //                 $("#FTR_City").append('<option value="' + element.CityID + '">' + element.CityName + '</option>');
    //               });
    //               $("#FTR_City").val(DetailedReportWriter.controls["FTR_City"].value).trigger('change');
    //             }
    //             else {
    //               $("#FTR_City").empty();
    //               $("#FTR_City").append('<option>Select</option>');
    //               console.log("No records found");
    //             }
    //           },
    //           error => {
    //             console.log("Error occured while calling the API GetCities : " + error);
    //           });
    //     }
    //   });

    // $("#FTR_StatePropInfo")
    //   .select2({
    //     placeholder: "Select",
    //     closeOnSelect: true
    //   }).on('change', function (event) {
    //     let stateID = (event.currentTarget as HTMLInputElement).value;
    //     if (stateID != "" && stateID != null) {
    //       if (parseInt(stateID) == 0) {
    //         $("#FTR_City").empty();
    //         return false;
    //       }

    //       ApiClint.GetAsyn("/ReportWriter/GetCities?stateID=" + stateID)
    //         .subscribe(
    //           Response => {
    //             let res: any = Response;
    //             if (res.length > 0) {
    //               this.PropertyCities = res;

    //               $("#FTR_CityPropInfo").empty();
    //               $("#FTR_CityPropInfo").append('<option>Select</option>');

    //               this.PropertyCities.forEach(element => {
    //                 $("#FTR_CityPropInfo").append('<option value="' + element.CityID + '">' + element.CityName + '</option>');
    //               });
    //               $("#FTR_CityPropInfo").val(DetailedReportWriter.controls["FTR_CityPropInfo"].value).trigger('change');
    //             }
    //             else {
    //               $("#FTR_CityPropInfo").empty();
    //               $("#FTR_CityPropInfo").append('<option>Select</option>');
    //               console.log("No records found");
    //             }
    //           },
    //           error => {
    //             console.log("Error occured while calling the API GetCities : " + error);
    //           });
    //     }
    //   });

    $("#FTR_Appraiser")
      .select2({
        placeholder: "Select",
        closeOnSelect: true
      }).on('change', function (event) {
        let appraiserName = (event.currentTarget as HTMLInputElement).value;
        if (appraiserName != "" && appraiserName != null) {
          if (parseInt(appraiserName) == 0) {
            $("#FTR_AppraiserState").empty();
            return;
          }

          ApiClint.GetAsyn("/ReportWriter/GetAppraiserState?appraiserName=" + appraiserName)
            .subscribe(
              Response => {
                let res: any = Response;
                if (res.length > 0) {
                  this.AppraiserStateList = res;

                  $("#FTR_AppraiserState").empty();
                  $("#FTR_AppraiserState").append('<option>Select</option>');

                  this.AppraiserStateList.forEach(element => {
                    $("#FTR_AppraiserState").append('<option value="' + element.AppraiserStateName + '">' + element.AppraiserStateName + '</option>');
                  });
                  $("#FTR_AppraiserState").val(DetailedReportWriter.controls["FTR_AppraiserState"].value).trigger('change');
                }
                else {
                  $("#FTR_AppraiserState").empty();
                  $("#FTR_AppraiserState").append('<option>Select</option>');
                  console.log("No records found");
                }
              },
              error => {
                console.log("Error occured while calling the API GetAppraiserState : " + error);
              });
        }
      });

    $("#FTR_AppraiserState")
      .select2({
        placeholder: "Select",
        closeOnSelect: true
      }).on('change', function (event) {
        let appraiserState = (event.currentTarget as HTMLInputElement).value;
        if (appraiserState != "" && appraiserState != null) {
          if (parseInt(appraiserState) == 0) {
            $("#FTR_AppraiserState").empty();
            return;
          }

          var appraiserName = (document.getElementById("FTR_Appraiser") as HTMLInputElement).value;

          ApiClint.GetAsyn("/ReportWriter/GetAppraiserDetails?appraiserName=" + appraiserName + "&appraiserState=" + appraiserState)
            .subscribe(
              Response => {
                let key: any = Response;
                if (key != null) {
                  DetailedReportWriter.controls["FTR_AppraiserName"].setValue(key.AppraiserName);
                  DetailedReportWriter.controls["FTR_AppraiserLicenseNumber"].setValue(key.AppraiserLicenseNumber);
                  DetailedReportWriter.controls["FTR_AppraiserTitle"].setValue(key.AppraiserTitle);
                } else {
                  console.log("No records found");
                }
              },
              error => {
                console.log("Error occured while calling the API GetAppraiserState : " + error);
              });
        }
      });

    $("#FTR_ProposalID")
      .select2({
        placeholder: "Select",
        closeOnSelect: true
      }).on('change', function (event) {
        _this.ShowHideLoader(true);
        let proposalID = (event.currentTarget as HTMLInputElement).value;
        if (proposalID != "" && proposalID != null) {

          ApiClint.GetAsyn("/ReportWriter/GetClientinformationFromOMS?proposalID=" + proposalID)
            .subscribe(
              Response => {
                let key: ClientInformation;
                this.key = Response;
                if (this.key != null) {
                  DetailedReportWriter.controls["FTR_FirstName01"].setValue(this.key.FirstName);
                  DetailedReportWriter.controls["FTR_LastName01"].setValue(this.key.LastName);
                  DetailedReportWriter.controls["FTR_Company"].setValue(this.key.CompanyName);
                  DetailedReportWriter.controls["FTR_Address"].setValue(this.key.ClientAddress);
                  DetailedReportWriter.controls["FTR_Zip"].setValue(this.key.ClientZip);

                  //DetailedReportWriter.controls["FTR_WhoprovidedCurrentOwnerInformation"].setValue(this.key.FirstName + " " + this.key.LastName);

                  if (this.key.ClientStateID && this.key.ClientCityID)
                    _this.GetCities(this.key.ClientStateID, this.key.ClientCityID);
                  if (this.key.ClientCityID)
                    _this.ClientgetStateByCity(this.key.ClientStateID);

                  // DetailedReportWriter.controls["FTR_State"].setValue(this.key.ClientStateID);
                  // $("#FTR_State").val(this.key.ClientStateID).trigger('change');
                  // DetailedReportWriter.controls["FTR_City"].setValue(this.key.ClientCityID);
                  // $("#FTR_City").val(this.key.ClientCityID).trigger('change');
                  DetailedReportWriter.controls["FTR_SalesPerson"].setValue(this.key.SalesPerson);
                  $("#FTR_SalesPerson").val(this.key.SalesPerson).trigger('change');
                  _this.ShowHideLoader(false);
                } else {
                  alert("No records found")
                  console.log("No records found");
                  _this.ShowHideLoader(false);
                }
              },
              error => {
                console.log("Error occured while calling the API GetClientinformationFromOMS : " + error);
                _this.ShowHideLoader(false);
              });
        }
      });

    $("#FTR_ReportType")
      .select2({
        placeholder: "Select",
        closeOnSelect: true
      }).on('change', function (event) {
        var _vall = (event.target as HTMLInputElement).value;

        _this.APlusTI = false;

        _this.IsAcquisition = false;

        if (_vall == "1" || _vall == "4") {
          _this.IsAcquisition = true;
        }

        if (_vall == "4") {
          _this.APlusTI = true;
        }
        else {
          (_this.DetailedReportWriter.get('FTR_EffectiveDate') as FormArray).controls
            = (_this.DetailedReportWriter.get('FTR_EffectiveDate') as FormArray).controls.filter((elem, idx) => { return idx == 0; });

          _this.effeDatesCount = (_this.DetailedReportWriter.get('FTR_EffectiveDate') as FormArray).controls.length;
        }

        if (_vall == "1" || _vall == "4") {
          _this.excelType = "Acquisition";
        }
        else if (_vall == "2") {
          _this.excelType = "New Construction";
        }
        else if (_vall == "3") {
          _this.excelType = "Tenant Improvement";
        }

        _this.ReportTypeId = _vall

        var _prop = "";
        if (_vall == "3" || _vall == "4") {
          _prop = "block";
          this.showTIYearDD = true;
        } else {
          _prop = "none";
          this.showTIYearDD = false;
          $('#FTR_TIYear').val("").trigger('change');
        }

        const _landB = DetailedReportWriter.get("FTR_LandBasics")!;

        if (_vall != '2') {
          _landB.setValidators([
            Validators.required,
            Validators.pattern(/^-{0,1}\d*\.{0,1}\d+$/)
          ]);
        }
        else {
          _landB.clearValidators();
          _landB.setValidators([
            Validators.nullValidator,
            Validators.pattern(/^-{0,1}\d*\.{0,1}\d+$/)
          ]);
        }
        _landB.updateValueAndValidity();

        (document.getElementById("showTIYearDD") as HTMLElement).style.display = _prop;
      });

    $("#FTR_ReportFormat")
      .select2({
        placeholder: "Select",
        closeOnSelect: true
      }).on('change', function (event) {
        _this.ReportFormatValidation();
      });

    this.filteredCities$ = cityControl.valueChanges.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      switchMap(value => {
        if (typeof value === 'string') {
          return this.cityService.searchCities(value); // API returns [{CityID, CityName}]
        } else {
          return of([]);
        }
      })
    );

    this.filteredClientCities$ = ClientCityControl.valueChanges.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      switchMap(value => {
        if (typeof value === 'string') {
          return this.cityService.searchCities(value); // API returns [{CityID, CityName}]
        } else {
          return of([]);
        }
      })
    );

    // Auto-save: 30 s after the user stops changing any field, silently save if dirty.
    // Only fires when form is dirty (programmatic setValue/patchValue never sets dirty).
    // Skips tab 5 (Generate Report) to avoid triggering an HTML preview re-generation.
    this._autoSaveSub = this.DetailedReportWriter.valueChanges.pipe(
      debounceTime(30000)
    ).subscribe(() => {
      if (this.activeStep !== 5 && this.DetailedReportWriter.dirty) {
        this.DetailedReportWriter.markAsPristine();
        this.tab3HasChanges = false;
        this.suppressNextToast = true;
        this.SaveDetailedReportWriter('Save');
      }
    });
  }

  SetValidation(event: any) {
    alert("HITTT");
  }

  onFileChange(event: any) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e: any) => {
      this.img.src = e.target.result;
      this.img.onload = () => {
        this.drawImage();
      };
    };
    reader.readAsDataURL(file);
  }

  drawImage() {
    const canvas = this.canvasRef.nativeElement;
    const ctx = canvas.getContext('2d')!;

    const MAX_W = 640;
    const MAX_H = 420;

    const angleInRad = (this.angle * Math.PI) / 180;
    const sin = Math.abs(Math.sin(angleInRad));
    const cos = Math.abs(Math.cos(angleInRad));

    // Bounding box of rotated image at natural size
    const natW = this.img.width * cos + this.img.height * sin;
    const natH = this.img.width * sin + this.img.height * cos;

    // Scale down to fit MAX_W × MAX_H, but never upscale
    const scale = Math.min(MAX_W / natW, MAX_H / natH, 1);
    const dispW = Math.max(1, Math.round(natW * scale));
    const dispH = Math.max(1, Math.round(natH * scale));

    canvas.width = dispW;
    canvas.height = dispH;

    ctx.clearRect(0, 0, dispW, dispH);
    ctx.save();
    ctx.translate(dispW / 2, dispH / 2);
    ctx.rotate(angleInRad);
    // Draw image at display scale
    ctx.drawImage(
      this.img,
      -(this.img.width * scale) / 2,
      -(this.img.height * scale) / 2,
      this.img.width * scale,
      this.img.height * scale
    );
    ctx.restore();
  }

  rotateImage() {
    this.angle = (this.angle + 90) % 360;
    if (this.isCropMode) { this.isCropMode = false; this.cropRect = { x: 0, y: 0, w: 0, h: 0 }; }
    this.drawImage();
  }

  toggleCropMode() {
    this.isCropMode = !this.isCropMode;
    this.cropRect = { x: 0, y: 0, w: 0, h: 0 };
    this.drawImage();
  }

  onCanvasMouseDown(event: MouseEvent) {
    if (!this.isCropMode) return;
    const canvas = this.canvasRef.nativeElement;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    this.cropDragging = true;
    this.cropDragStart = {
      x: (event.clientX - rect.left) * scaleX,
      y: (event.clientY - rect.top) * scaleY
    };
    this.cropRect = { x: this.cropDragStart.x, y: this.cropDragStart.y, w: 0, h: 0 };
  }

  onCanvasMouseMove(event: MouseEvent) {
    if (!this.isCropMode || !this.cropDragging) return;
    const canvas = this.canvasRef.nativeElement;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const cx = (event.clientX - rect.left) * scaleX;
    const cy = (event.clientY - rect.top) * scaleY;
    this.cropRect = {
      x: Math.min(this.cropDragStart.x, cx),
      y: Math.min(this.cropDragStart.y, cy),
      w: Math.abs(cx - this.cropDragStart.x),
      h: Math.abs(cy - this.cropDragStart.y)
    };
    this.drawImageWithCropOverlay();
  }

  onCanvasMouseUp() {
    this.cropDragging = false;
  }

  private drawImageWithCropOverlay() {
    // Step 1: draw clean image at display scale
    this.drawImage();
    const canvas = this.canvasRef.nativeElement;
    const ctx = canvas.getContext('2d')!;

    if (this.cropRect.w <= 0 || this.cropRect.h <= 0) return;

    const rx = Math.round(this.cropRect.x);
    const ry = Math.round(this.cropRect.y);
    const rw = Math.round(this.cropRect.w);
    const rh = Math.round(this.cropRect.h);

    // Step 2: snapshot the crop region BEFORE adding the overlay
    const saved = ctx.getImageData(rx, ry, rw, rh);

    // Step 3: dark overlay over the full canvas
    ctx.fillStyle = 'rgba(0,0,0,0.55)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Step 4: restore the crop region (overlay removed inside selection)
    ctx.putImageData(saved, rx, ry);

    // Step 5: draw the green dashed selection border
    ctx.strokeStyle = '#27b24d';
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 3]);
    ctx.strokeRect(rx, ry, rw, rh);
    ctx.setLineDash([]);
  }

  applyCrop() {
    if (this.cropRect.w < 4 || this.cropRect.h < 4) return;
    const canvas = this.canvasRef.nativeElement;
    // Redraw clean image first (removes overlay dark pixels)
    this.drawImage();
    const rx = Math.round(this.cropRect.x);
    const ry = Math.round(this.cropRect.y);
    const rw = Math.round(this.cropRect.w);
    const rh = Math.round(this.cropRect.h);
    const tmp = document.createElement('canvas');
    tmp.width = rw;
    tmp.height = rh;
    tmp.getContext('2d')!.drawImage(canvas, rx, ry, rw, rh, 0, 0, rw, rh);
    canvas.width = rw;
    canvas.height = rh;
    canvas.getContext('2d')!.drawImage(tmp, 0, 0);
    const croppedUrl = canvas.toDataURL();
    this.img = new Image();
    this.img.onload = () => {
      this.angle = 0;
      this.isCropMode = false;
      this.cropRect = { x: 0, y: 0, w: 0, h: 0 };
      this.drawImage();
    };
    this.img.src = croppedUrl;
  }

  private dismissImageEditor() {
    // Reset all crop & rotation state
    this.isCropMode = false;
    this.cropRect = { x: 0, y: 0, w: 0, h: 0 };
    this.angle = 0;
    // Reset the Image object so onload fires reliably next time
    this.img = new Image();
    // Hide modal and remove backdrop / body lock
    const modalEl = document.getElementById('ImageEditorModal');
    if (modalEl) {
      modalEl.classList.remove('show');
      (modalEl as HTMLElement).style.display = 'none';
    }
    document.querySelectorAll('.modal-backdrop').forEach(el => el.remove());
    document.body.classList.remove('modal-open');
    document.body.style.overflow = '';
    document.body.style.paddingRight = '';
  }

  changeImage() {
    const canvas = this.canvasRef.nativeElement;

    // If crop selection is active, redraw clean first then crop
    if (this.isCropMode && this.cropRect.w > 3 && this.cropRect.h > 3) {
      this.drawImage();
      const rx = Math.round(this.cropRect.x);
      const ry = Math.round(this.cropRect.y);
      const rw = Math.round(this.cropRect.w);
      const rh = Math.round(this.cropRect.h);
      const tmp = document.createElement('canvas');
      tmp.width = rw;
      tmp.height = rh;
      tmp.getContext('2d')!.drawImage(canvas, rx, ry, rw, rh, 0, 0, rw, rh);
      canvas.width = rw;
      canvas.height = rh;
      canvas.getContext('2d')!.drawImage(tmp, 0, 0);
    }

    let filename = this.DocuFileName;
    if (filename.toLowerCase().endsWith('.heic') || filename.toLowerCase().endsWith('.heif')) {
      filename = filename.replace(/\.heic$/i, '.jpg').replace(/\.heif$/i, '.jpg');
    }

    // Capture the doc ID before dismissing (dismissImageEditor resets component state)
    const capturedDocuTypeId = this.DocuTypeId;

    // canvas.toBlob() reads from the pixel buffer in memory — it works even
    // after the canvas is hidden (display:none does NOT clear the buffer).
    canvas.toBlob((blob) => {
      if (blob) {
        const file = new File([blob], filename, { type: 'image/jpeg' });
        this.UploadPhotos(file, capturedDocuTypeId);
      } else {
        console.error('changeImage: canvas.toBlob returned null');
      }
    }, 'image/jpeg', 0.92);

    // Close modal immediately — safe because toBlob reads from memory, not DOM
    this.dismissImageEditor();
  }

  CloseRotateImageBox() {
    this.dismissImageEditor();
  }

  displayCityName(city: any): string {
    if (!city) return '';
    return typeof city === 'string' ? city : city.CityName;
  }

  onCitySelect(city: any) {
    this.DetailedReportWriter.get('FTR_CityPropInfo').setValue(city);
    this.getStateByCity(city.StateID);
  }

  displayClientCityName(city: any): string {
    if (!city) return '';
    return typeof city === 'string' ? city : city.CityName;
  }
  onClientCitySelect(city: any) {
    this.DetailedReportWriter.get('FTR_City').setValue(city);
    this.ClientgetStateByCity(city.StateID);
  }

  getStateByCity(stateId: number) {
    let ApiClint = new ApiClientService(this.httpClient);
    ApiClint.GetAsyn("/ReportWriter/GetStateByCity?stateId=" + stateId)
      .subscribe(
        Response => {
          let res: any = Response;
          this.States = res;
          this.DetailedReportWriter.get("FTR_StatePropInfo").setValue(res[0].StateID);
        },
        error => {
          console.log(error);
          this.ErrorLabel = true;
        }
      );
  }

  ClientgetStateByCity(stateId: number) {
    let ApiClint = new ApiClientService(this.httpClient);
    ApiClint.GetAsyn("/ReportWriter/GetStateByCity?stateId=" + stateId)
      .subscribe(
        Response => {
          let res: any = Response;
          this.ClientStates = res;
          this.DetailedReportWriter.get("FTR_State").setValue(res[0].StateID);
        },
        error => {
          console.log(error);
          this.ErrorLabel = true;
        }
      );
  }

  GetSalesPerson() {
    let ApiClint = new ApiClientService(this.httpClient);
    ApiClint.GetAsyn("/ReportWriter/GetAllSalesPersons")
      .subscribe(
        Response => {
          let res: any = Response;
          if (res.length > 0) {
            var FTR_SalesPersonList = res;

            $("#FTR_SalesPerson").empty();
            $("#FTR_SalesPerson").append('<option value="">Select</option>');

            FTR_SalesPersonList.forEach(element => {
              $("#FTR_SalesPerson").append('<option value="' + element.SalesPersonName + '">' + element.SalesPersonName + '</option>');
            });
            $("#FTR_SalesPerson").val(this.DetailedReportWriter.controls["FTR_SalesPerson"].value).trigger('change');
          }
          else {
            $("#FTR_SalesPerson").empty();
            $("#FTR_SalesPerson").append('<option>Select</option>');
            console.log("No records found");
          }
        },
        error => {
          console.log("Error occured while calling the API GetSalesPerson : " + error);
        });
  }

  GetAppraiserState(appraiserName) {
    let ApiClint = new ApiClientService(this.httpClient);
    ApiClint.GetAsyn("/ReportWriter/GetAppraiserState?appraiserName=" + appraiserName)
      .subscribe(
        Response => {
          let res: any = Response;
          if (res.length > 0) {
            var AppraiserStateList = res;

            $("#FTR_AppraiserState").empty();
            $("#FTR_AppraiserState").append('<option>Select</option>');

            AppraiserStateList.forEach(element => {
              $("#FTR_AppraiserState").append('<option value="' + element.AppraiserStateName + '">' + element.AppraiserStateName + '</option>');
            });
            $("#FTR_AppraiserState").val(this.DetailedReportWriter.controls["FTR_AppraiserState"].value).trigger('change');
          }
          else {
            $("#FTR_AppraiserState").empty();
            $("#FTR_AppraiserState").append('<option>Select</option>');
            console.log("No records found");
          }
        },
        error => {
          console.log("Error occured while calling the API GetAppraiserState : " + error);
        });
  }

  GetCities(stateID: any, cityId: any) {
    let ApiClint = new ApiClientService(this.httpClient);
    ApiClint.GetAsyn("/ReportWriter/GetCities?stateID=" + stateID)
      .subscribe(
        Response => {
          let res: any = Response;

          if (res.length > 0) {

            this.Cities = res.filter(c => c.CityID === cityId);
            const firstCity = this.Cities[0];
            this.cityService.searchCities(firstCity.CityName).subscribe(cities => {
              var selectedCity = cities.find(c => c.CityID === cityId);
              if (selectedCity) {
                this.DetailedReportWriter.get('FTR_City').setValue(selectedCity, { emitEvent: false });
              }
            });
          }
          else {

            console.log("No records found");
          }
        },
        error => {
          console.log("Error occured while calling the API GetCities : " + error);
        });
  }

  // NEW: Called automatically when tab 5 is opened with _wordEmbedEnabled = true.
  // Skips the HTML preview — uploads the filled Word to SharePoint and
  // shows it directly in the iframe. Falls back to HTML on any error.
  private autoLoadWordInIframe() {
    const iframe = document.getElementById('htmlDocContent') as HTMLIFrameElement;
    if (iframe) {
      iframe.removeAttribute('src');
      iframe.srcdoc = '<div style="font-family:-apple-system,BlinkMacSystemFont,\'Segoe UI\',sans-serif;'
        + 'padding:60px;text-align:center;color:#64748b">'
        + '<p style="font-size:15px">Loading Word report preview…</p></div>';
    }

    this.ShowHideLoader(true);
    const params = '?addressId=' + this.AddressID
      + '&userId=' + this.objsessionHelper.UserDetail.UserID;

    new ApiClientService(this.httpClient)
      .PostAsJsonAsyn('/ReportWriter/UploadWordReportToSharePoint' + params, {})
      .subscribe({
        next: (res: any) => {
          this.ShowHideLoader(false);
          if (res && res.embedUrl) {
            this._wordEmbedUrl     = res.embedUrl;
            this._wordEditUrl      = res.editUrl      || null;
            this._wordLastModified = res.lastModified || null;
            this.downloadEdReport  = true;  // shows "Open in SharePoint" button
            this.cdRef.detectChanges();
            if (iframe) { iframe.removeAttribute('srcdoc'); iframe.src = res.embedUrl; }
            this.startWordChangePolling();
          } else {
            // Upload failed — fall back to HTML preview silently
            setTimeout(() => this.SaveDetailedReportWriter('Preview'), 150);
          }
        },
        error: () => {
          this.ShowHideLoader(false);
          setTimeout(() => this.SaveDetailedReportWriter('Preview'), 150);
        }
      });
  }

  // ── Word file change polling ──────────────────────────────────────────────
  // Polls Graph API (via backend) every 10s to detect SharePoint edits.
  // When a change is detected, the iframe reloads to show the latest version.
  // REVERT: disable by setting _wordEmbedEnabled = false above.
  private startWordChangePolling() {
    if (this._wordPollTimer) clearInterval(this._wordPollTimer);
    this._wordPollTimer = setInterval(() => {
      if (!this._wordEmbedEnabled || !this._wordEmbedUrl) return;
      new ApiClientService(this.httpClient)
        .GetAsyn('/ReportWriter/CheckWordFileModified?addressId=' + this.AddressID)
        .subscribe({
          next: (res: any) => {
            if (res && res.modified && this._wordEmbedUrl) {
              this._wordLastModified = res.lastModified;
              // Reload iframe by re-setting src (forces Word Online to refresh)
              const iframe = document.getElementById('htmlDocContent') as HTMLIFrameElement;
              if (iframe) {
                const currentSrc = this._wordEmbedUrl;
                iframe.src = '';
                setTimeout(() => { if (iframe) iframe.src = currentSrc; }, 100);
              }
              this.showToast('Preview updated with your SharePoint edits.', 'success');
            }
          },
          error: () => {} // silent — polling continues
        });
    }, 10000); // every 10 seconds
  }
  // ─────────────────────────────────────────────────────────────────────────

  // Polls backend for edits saved by the "Save to App" button in SharePoint
  private _spPollTimer: any = null;
  private _sharePointMsgHandler: ((e: MessageEvent) => void) | null = null; // kept for postMessage fallback

  private registerSharePointMessageListener() {
    if (this._spPollTimer) return; // already polling

    // Start polling every 3 seconds for pending SharePoint edits
    this._spPollTimer = setInterval(() => {
      if (!this.reportInSharePoint) return;
      new ApiClientService(this.httpClient)
        .GetAsyn('/ReportWriter/GetSharePointEdit?addressId=' + this.AddressID)
        .subscribe({
          next: (res: any) => {
            if (res && res.hasEdit && res.html) {
              this.applySharePointEdits(res.html);
            }
          },
          error: () => {} // silent — polling
        });
    }, 3000);

    // Also keep postMessage as fallback (works when HTML loads directly, not in iframe)
    if (!this._sharePointMsgHandler) {
      this._sharePointMsgHandler = (event: MessageEvent) => {
        if (!event.data || event.data.type !== 'ftr-report-save') return;
        if (event.data.html) this.applySharePointEdits(event.data.html);
      };
      window.addEventListener('message', this._sharePointMsgHandler);
    }
  }

  private applySharePointEdits(html: string) {
    this._sharePointReportHtml = html;
    const iframe = document.getElementById('htmlDocContent') as HTMLIFrameElement;
    if (iframe) {
      const blob = new Blob([html], { type: 'text/html; charset=utf-8' });
      const blobUrl = URL.createObjectURL(blob);
      iframe.onload = () => URL.revokeObjectURL(blobUrl);
      iframe.src = blobUrl;
    }
    this.reportLastSyncedAt = new Date();
    this.cdRef.detectChanges();
    this.showToast('Preview updated from SharePoint edits.', 'success');
  }

  ngOnDestroy() {
    this.renderer.removeStyle(document.documentElement, 'overflow');
    this.renderer.removeStyle(document.body,            'overflow');

    if (this._autoSaveSub)   { this._autoSaveSub.unsubscribe(); this._autoSaveSub = null; }
    if (this._spPollTimer)   { clearInterval(this._spPollTimer);   this._spPollTimer = null; }
    if (this._wordPollTimer) { clearInterval(this._wordPollTimer); this._wordPollTimer = null; }
    if (this._sharePointMsgHandler) {
      window.removeEventListener('message', this._sharePointMsgHandler);
      this._sharePointMsgHandler = null;
    }
  }

  // Initializes Bootstrap tooltips on any [data-bs-toggle="tooltip"] element not yet initialized.
  // Safe to call multiple times — uses Bootstrap's getInstance guard to skip already-initialized elements.
  private initTooltips() {
    document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach((el: Element) => {
      if (!bootstrap.Tooltip.getInstance(el as HTMLElement)) {
        new bootstrap.Tooltip(el as HTMLElement, { trigger: 'hover' });
      }
    });
  }

  // Re-initializes tooltips for elements that appear via *ngIf after the initial ngOnInit run.
  // Uses a one-shot setTimeout so it runs at most once per change-detection cycle.
  private _tooltipInitPending = false;
  ngAfterViewChecked() {
    if (!this._tooltipInitPending) {
      this._tooltipInitPending = true;
      setTimeout(() => {
        this._tooltipInitPending = false;
        this.initTooltips();
      }, 0);
    }
  }

  ngAfterViewInit() {

    this.objsessionHelper = JSON.parse(sessionStorage.getItem("FTR_Session_UAT") || '{}');

    if (this.objsessionHelper != null
      && this.objsessionHelper.UserDetail != null
      && this.objsessionHelper.UserDetail.UserID != null) {

      this.UserID = this.objsessionHelper.UserDetail.UserID;

      console.log("WebConfig from session : ", this.objsessionHelper.WebConfig.AssetPath);
      console.log("fileImage : ", this.fileImage);

      this.tickMarkImage = this.objsessionHelper.WebConfig.AssetPath + this.tickMarkImage;
      this.redcrossmarkImage = this.objsessionHelper.WebConfig.AssetPath + this.redcrossmarkImage;
      this.fileImage = this.objsessionHelper.WebConfig.AssetPath + this.fileImage;
      this.pdfIcon = this.objsessionHelper.WebConfig.AssetPath + this.pdfIcon;
      this.wordIcon = this.objsessionHelper.WebConfig.AssetPath + this.wordIcon;
      this.excelIcon = this.objsessionHelper.WebConfig.AssetPath + this.excelIcon;
      this.Progressbar = this.objsessionHelper.WebConfig.AssetPath + this.Progressbar;

      // this.GetAllStates();
      this.LoadDetailedReportWriter();

      //this.dataService.change_PageLoaderVisibility(false);
      // }
    }
    else {
      this.router.navigate(['/Login']);
    }

    this.dataService.onFormSubmitted.subscribe((formData: any) => {
      this.SaveDetailedReportWriter('Save');
    });

    const modalEl = document.getElementById('pdfPreviewModal');
    this.pdfModal = new bootstrap.Modal(modalEl);

    const checkboxes: NodeListOf<HTMLInputElement> =
      document.querySelectorAll('.option-client-check');

    checkboxes.forEach(checkbox => {
      var _this = this;
      checkbox.addEventListener('change', function (this: HTMLInputElement) {
        if (this.checked) {
          checkboxes.forEach(other => {
            if (other !== this) {
              other.checked = false;
              _this.DetailedReportWriter.get(other.id).setValue(false);
            }
          });
        }
      });
    });
  }

  // public DetailedReportWriter = new FormGroup({
  //   FTR_JobNumber: new FormControl('', Validators.required),
  //   FTR_DateOfReport: new FormControl('', Validators.required),
  //   FTR_DateofSiteVisit: new FormControl('', Validators.required),
  //   FTR_EffectiveDate: new FormArray([], Validators.required),
  //   FTR_PrimaryEffectiveDate: new FormControl('', Validators.required),
  //   FTR_DepreciableBasis: new FormArray([], Validators.required),
  //   FTR_InvoiceEngagementLetter: new FormControl('', Validators.nullValidator),
  //   FTR_ReportType: new FormControl('', Validators.required),
  //   FTR_ReportFormat: new FormControl('', Validators.required),
  //   FTR_TIYear: new FormControl('', Validators.nullValidator),

  //   FTR_Salution01: new FormControl('', Validators.required),
  //   FTR_FirstName01: new FormControl('', Validators.required),
  //   FTR_LastName01: new FormControl('', Validators.required),
  //   FTR_Salution02: new FormControl('', Validators.nullValidator),
  //   FTR_FirstName02: new FormControl('', Validators.nullValidator),
  //   FTR_LastName02: new FormControl('', Validators.nullValidator),
  //   FTR_Company: new FormControl('', Validators.nullValidator),
  //   FTR_Address: new FormControl('', Validators.required),
  //   FTR_City: new FormControl('', Validators.required),
  //   FTR_State: new FormControl('', Validators.required),
  //   FTR_Zip: new FormControl('', [
  //     Validators.required,
  //     Validators.pattern("^[0-9]*$")
  //   ]),
  //   FTR_PointofContact: new FormControl('', Validators.nullValidator),
  //   FTR_PointofContactAccompanied: new FormControl('', Validators.nullValidator),
  //   FTR_SalesPerson: new FormControl('', Validators.required),
  //   FTR_ProposalID: new FormControl(''),
  //   FTR_NewProposalID: new FormControl(''),

  //   FTR_Appraiser: new FormControl('', Validators.required),
  //   FTR_AppraiserState: new FormControl('', Validators.required),
  //   FTR_AppraiserName: new FormControl('', Validators.required),
  //   FTR_AppraiserLicenseNumber: new FormControl('', Validators.required),
  //   FTR_AppraiserTitle: new FormControl('', Validators.required),
  //   FTR_AppraiserVistedthesite: new FormControl('', Validators.required),
  //   //FTR_SignatureCopy: new FormControl('', Validators.nullValidator),
  //   FTR_AppraiserLicenseCopy: new FormControl('', Validators.nullValidator),
  //   FTR_AppraiserCredentials: new FormControl('', Validators.nullValidator),
  //   FTR_CostSegregationSpecialist: new FormControl(),
  //   FTR_OtherCostSegregationSpecialist: new FormControl(),
  //   //FTR_SignatureType: new FormControl(),

  //   // FTR_Reviewer: new FormControl('', Validators.required),
  //   // FTR_ReviewerLicenseNumber: new FormControl('', Validators.required),
  //   // FTR_ReviewerTitle: new FormControl('', Validators.required),

  //   // FTR_SiteVisitedPersonName: new FormControl('', Validators.required),
  //   // FTR_AppraiserProvidedAssistance: new FormControl('', Validators.required),

  //   FTR_PropertyName: new FormControl('', Validators.required),
  //   FTR_PropertyType: new FormControl(),
  //   FTR_OtherPropertyType: new FormControl(),
  //   FTR_IRSIndustryType: new FormControl('', Validators.required),
  //   FTR_NoOfUnits: new FormControl('', [
  //     Validators.pattern("^[0-9]*$")
  //     , Validators.required
  //   ]),
  //   FTR_BuildingDescription: new FormControl('', Validators.required),
  //   FTR_ParkingDescription: new FormControl('', Validators.required),
  //   FTR_SiteLocation: new FormControl('', Validators.required),
  //   FTR_SiteDescription: new FormControl('', Validators.required),
  //   FTR_PhysicalAddress: new FormControl('', Validators.required),
  //   FTR_CityPropInfo: new FormControl('', Validators.required),
  //   FTR_StatePropInfo: new FormControl('', Validators.required),
  //   FTR_ZipPropInfo: new FormControl('', [
  //     Validators.required,
  //     Validators.pattern("^[0-9]*$")
  //   ]),
  //   FTR_CountryorParish: new FormControl('', Validators.required),
  //   FTR_Tracks: new FormControl('', [
  //     Validators.required,
  //     Validators.pattern(/^[1-9][0-9]*$/)
  //   ]),
  //   FTR_Source: new FormControl('', Validators.required),
  //   FTR_AccountNumber: new FormControl('', Validators.required),
  //   FTR_LandAreaSqft: new FormControl('', [
  //     Validators.required,
  //     Validators.pattern(/^(0*[1-9][0-9]*(\.[0-9]+)?|0+\.[0-9]*[1-9][0-9]*)$/)
  //   ]),
  //   FTR_LandAreaAcres: new FormControl('', [
  //     Validators.required,
  //     Validators.pattern(/^-{0,1}\d*\.{0,1}\d+$/)
  //   ]),
  //   FTR_BuildingAreaSqft: new FormControl('', [
  //     Validators.required,
  //     Validators.pattern(/^(0*[1-9][0-9]*(\.[0-9]+)?|0+\.[0-9]*[1-9][0-9]*)$/)
  //   ]),
  //   FTR_YearBuilt: new FormControl('', Validators.required),

  //   FTR_FloodMapPanel: new FormControl('', Validators.required),
  //   FTR_FloodMapdate: new FormControl('', Validators.required),
  //   FTR_FloodMapZone: new FormControl('', Validators.required),
  //   FTR_FloodZoneDescription: new FormControl('', Validators.required),

  //   FTR_PriorOwner: new FormControl('', Validators.required),
  //   FTR_OwnerofRecord: new FormControl('', Validators.required),
  //   FTR_PurchasePrice: new FormControl('', [
  //     Validators.required,
  //     Validators.pattern(/^-{0,1}\d*\.{0,1}\d+$/)
  //   ]),
  //   FTR_LandBasics: new FormControl('', [
  //     Validators.nullValidator,
  //     Validators.pattern(/^-{0,1}\d*\.{0,1}\d+$/)
  //   ]),
  //   FTR_Estate: new FormControl('', Validators.required),
  //   FTR_WhoprovidedCurrentOwnerInformation: new FormControl('', Validators.required),

  //   FTR_CoverPagePhoto: new FormControl('', Validators.nullValidator),
  //   FTR_CoverPagePhotoDescription: new FormControl('', Validators.nullValidator),
  //   //FTR_OtherPhotos: new FormArray([this.createPhoto(this.getRandId())]),
  //   FTR_OtherPhotos: new FormArray([]),

  //   FTR_AreaMap: new FormControl('', Validators.nullValidator),
  //   FTR_FloodMap: new FormControl('', Validators.nullValidator),
  //   FTR_GISMap: new FormControl('', Validators.nullValidator),
  //   //FTR_TaxRecord: new FormControl('', Validators.nullValidator),
  //   FTR_MultiTaxRecord: new FormArray([]),
  //   FTR_MultiGISMap: new FormArray([]),
  //   FTR_MultiFloodMap: new FormArray([]),
  //   FTR_MultipleExcel: new FormArray([]),
  //   //FTR_IRSDividers: new FormControl('', Validators.nullValidator),
  //   //FTR_ParcelDetails: new FormControl('', Validators.nullValidator),

  //   FTR_AssetClassLife: new FormControl('', [
  //     Validators.required,
  //     Validators.pattern(/^(0*[1-9][0-9]*(\.[0-9]+)?|0+\.[0-9]*[1-9][0-9]*)$/)
  //   ]),
  //   //FTR_Exchange: new FormControl('', Validators.required),
  //   FTR_Region: new FormControl('', Validators.required),
  //   FTR_LocalMultiplier: new FormControl('', [
  //     Validators.required,
  //     Validators.pattern(/^(0*[1-9][0-9]*(\.[0-9]+)?|0*\.[0-9]*[1-9][0-9]*)$/)
  //     // Validators.pattern(/^(0*[1-9][0-9]*(\.[0-9]+)?|0+\.[0-9]*[1-9][0-9]*)$/)
  //     //Validators.pattern(/^(-\d*\.?\d+|0|1|0?\.\d{1,})$/),
  //     //Validators.pattern(/^(0*[1-9][0-9]*(\.[0-9]+)?|0+\.[0-9]*[1-9][0-9]*)$/)
  //   ]),
  //   FTR_RCNFactor: new FormControl('', [
  //     Validators.required,
  //     Validators.pattern(/^(0*[1-9][0-9]*(\.[0-9]+)?|0+\.[0-9]*[1-9][0-9]*)$/)
  //   ]),
  //   FTR_TotalnumberofFloors: new FormControl('', [
  //     Validators.required,
  //     Validators.pattern(/^(0*[1-9][0-9]*(\.[0-9]+)?|0+\.[0-9]*[1-9][0-9]*)$/)
  //   ]),
  //   FTR_BuildingFootprint: new FormControl('', [
  //     Validators.nullValidator,
  //     Validators.pattern(/^(0*[1-9][0-9]*(\.[0-9]+)?|0+\.[0-9]*[1-9][0-9]*)$/)
  //   ]),
  //   // FTR_Garagefootprint: new FormControl('', [
  //   //   Validators.required,
  //   //   Validators.pattern(/^-{0,1}\d*\.{0,1}\d+$/)
  //   // ]),
  //   FTR_UndevelopedLand: new FormControl('', [
  //     Validators.nullValidator,
  //     Validators.pattern(/^-{0,1}\d*\.{0,1}\d+$/)
  //   ]),

  //   FTR_UnHideFormatChk: new FormControl(false, Validators.nullValidator),
  //   FTR_ReviewFormatChk: new FormControl(false, Validators.nullValidator),
  //   FTR_ClientFormatChk: new FormControl(false, Validators.nullValidator),
  //   FTR_ClientCopyChk: new FormControl(false, Validators.nullValidator),

  //   FTR_ExcelUpload: new FormControl('', Validators.nullValidator),
  //   FTR_TIExcelUpload: new FormControl('', Validators.nullValidator)
  // });

  public DetailedReportWriter = new FormGroup({
    FTR_JobNumber: new FormControl('', Validators.nullValidator),
    FTR_DateOfReport: new FormControl('', Validators.nullValidator),
    FTR_DateofSiteVisit: new FormControl('', Validators.nullValidator),
    FTR_EffectiveDate: new FormArray([], Validators.nullValidator),
    FTR_PrimaryEffectiveDate: new FormControl('', Validators.nullValidator),
    FTR_DepreciableBasis: new FormArray([], Validators.nullValidator),
    FTR_InvoiceEngagementLetter: new FormControl('', Validators.nullValidator),
    FTR_ReportType: new FormControl('', Validators.nullValidator),
    FTR_ReportFormat: new FormControl('', Validators.nullValidator),
    FTR_TIYear: new FormControl('', Validators.nullValidator),

    FTR_Salution01: new FormControl('', Validators.nullValidator),
    FTR_FirstName01: new FormControl('', Validators.nullValidator),
    FTR_LastName01: new FormControl('', Validators.nullValidator),
    FTR_Salution02: new FormControl('', Validators.nullValidator),
    FTR_FirstName02: new FormControl('', Validators.nullValidator),
    FTR_LastName02: new FormControl('', Validators.nullValidator),
    FTR_Company: new FormControl('', Validators.nullValidator),
    FTR_Address: new FormControl('', Validators.nullValidator),
    FTR_City: new FormControl('', Validators.nullValidator),
    FTR_State: new FormControl('', Validators.nullValidator),
    FTR_Zip: new FormControl('', [
      Validators.nullValidator,
      Validators.pattern("^[0-9]*$")
    ]),
    FTR_PointofContact: new FormControl('', Validators.nullValidator),
    FTR_PointofContactAccompanied: new FormControl('', Validators.nullValidator),
    FTR_SalesPerson: new FormControl('', Validators.nullValidator),
    FTR_ProposalID: new FormControl(''),
    FTR_NewProposalID: new FormControl(''),

    FTR_Appraiser: new FormControl('', Validators.nullValidator),
    FTR_AppraiserState: new FormControl('', Validators.nullValidator),
    FTR_AppraiserName: new FormControl('', Validators.nullValidator),
    FTR_AppraiserLicenseNumber: new FormControl('', Validators.nullValidator),
    FTR_AppraiserTitle: new FormControl('', Validators.nullValidator),
    FTR_AppraiserVistedthesite: new FormControl('', Validators.nullValidator),
    //FTR_SignatureCopy: new FormControl('', Validators.nullValidator),
    FTR_AppraiserLicenseCopy: new FormControl('', Validators.nullValidator),
    FTR_AppraiserCredentials: new FormControl('', Validators.nullValidator),
    FTR_CostSegregationSpecialist: new FormControl(),
    FTR_OtherCostSegregationSpecialist: new FormControl(),
    //FTR_SignatureType: new FormControl(),

    // FTR_Reviewer: new FormControl('', Validators.nullValidator),
    // FTR_ReviewerLicenseNumber: new FormControl('', Validators.nullValidator),
    // FTR_ReviewerTitle: new FormControl('', Validators.nullValidator),

    // FTR_SiteVisitedPersonName: new FormControl('', Validators.nullValidator),
    // FTR_AppraiserProvidedAssistance: new FormControl('', Validators.nullValidator),

    FTR_PropertyName: new FormControl('', Validators.nullValidator),
    FTR_PropertyType: new FormControl(),
    FTR_OtherPropertyType: new FormControl(),
    FTR_IRSIndustryType: new FormControl('', Validators.nullValidator),
    FTR_NoOfUnits: new FormControl('', [
      Validators.pattern("^[0-9]*$")
      , Validators.nullValidator
    ]),
    FTR_BuildingDescription: new FormControl('', Validators.nullValidator),
    FTR_ParkingDescription: new FormControl('', Validators.nullValidator),
    FTR_SiteLocation: new FormControl('', Validators.nullValidator),
    FTR_SiteDescription: new FormControl('', Validators.nullValidator),
    FTR_PhysicalAddress: new FormControl('', Validators.nullValidator),
    FTR_CityPropInfo: new FormControl('', Validators.nullValidator),
    FTR_StatePropInfo: new FormControl('', Validators.nullValidator),
    FTR_ZipPropInfo: new FormControl('', [
      Validators.nullValidator,
      Validators.pattern("^[0-9]*$")
    ]),
    FTR_CountryorParish: new FormControl('', Validators.nullValidator),
    FTR_Tracks: new FormControl('', [
      Validators.nullValidator,
      Validators.pattern(/^[1-9][0-9]*$/)
    ]),
    FTR_Source: new FormControl('', Validators.nullValidator),
    FTR_AccountNumber: new FormControl('', Validators.nullValidator),
    FTR_LandAreaSqft: new FormControl('', [
      Validators.nullValidator,
      Validators.pattern(/^(0*[1-9][0-9]*(\.[0-9]+)?|0+\.[0-9]*[1-9][0-9]*)$/)
    ]),
    FTR_LandAreaAcres: new FormControl('', [
      Validators.nullValidator,
      Validators.pattern(/^-{0,1}\d*\.{0,1}\d+$/)
    ]),
    FTR_BuildingAreaSqft: new FormControl('', [
      Validators.nullValidator,
      Validators.pattern(/^(0*[1-9][0-9]*(\.[0-9]+)?|0+\.[0-9]*[1-9][0-9]*)$/)
    ]),
    FTR_YearBuilt: new FormControl('', Validators.nullValidator),

    FTR_FloodMapPanel: new FormControl('', Validators.nullValidator),
    FTR_FloodMapdate: new FormControl('', Validators.nullValidator),
    FTR_FloodMapZone: new FormControl('', Validators.nullValidator),
    FTR_FloodZoneDescription: new FormControl('', Validators.nullValidator),

    FTR_PriorOwner: new FormControl('', Validators.nullValidator),
    FTR_OwnerofRecord: new FormControl('', Validators.nullValidator),
    FTR_PurchasePrice: new FormControl('', [
      Validators.nullValidator,
      Validators.pattern(/^-{0,1}\d*\.{0,1}\d+$/)
    ]),
    FTR_LandBasics: new FormControl('', [
      Validators.nullValidator,
      Validators.pattern(/^-{0,1}\d*\.{0,1}\d+$/)
    ]),
    FTR_Estate: new FormControl('', Validators.nullValidator),
    FTR_WhoprovidedCurrentOwnerInformation: new FormControl('', Validators.nullValidator),

    FTR_CoverPagePhoto: new FormControl('', Validators.nullValidator),
    FTR_CoverPagePhotoDescription: new FormControl('', Validators.nullValidator),
    //FTR_OtherPhotos: new FormArray([this.createPhoto(this.getRandId())]),
    FTR_OtherPhotos: new FormArray([]),

    FTR_AreaMap: new FormControl('', Validators.nullValidator),
    FTR_FloodMap: new FormControl('', Validators.nullValidator),
    FTR_GISMap: new FormControl('', Validators.nullValidator),
    //FTR_TaxRecord: new FormControl('', Validators.nullValidator),
    FTR_MultiTaxRecord: new FormArray([]),
    FTR_MultiGISMap: new FormArray([]),
    FTR_MultiFloodMap: new FormArray([]),
    FTR_MultipleExcel: new FormArray([]),
    //FTR_IRSDividers: new FormControl('', Validators.nullValidator),
    //FTR_ParcelDetails: new FormControl('', Validators.nullValidator),

    FTR_AssetClassLife: new FormControl('', [
      Validators.nullValidator,
      Validators.pattern(/^(0*[1-9][0-9]*(\.[0-9]+)?|0+\.[0-9]*[1-9][0-9]*)$/)
    ]),
    //FTR_Exchange: new FormControl('', Validators.nullValidator),
    FTR_Region: new FormControl('', Validators.nullValidator),
    FTR_LocalMultiplier: new FormControl('', [
      Validators.nullValidator,
      Validators.pattern(/^(0*[1-9][0-9]*(\.[0-9]+)?|0*\.[0-9]*[1-9][0-9]*)$/)
      // Validators.pattern(/^(0*[1-9][0-9]*(\.[0-9]+)?|0+\.[0-9]*[1-9][0-9]*)$/)
      //Validators.pattern(/^(-\d*\.?\d+|0|1|0?\.\d{1,})$/),
      //Validators.pattern(/^(0*[1-9][0-9]*(\.[0-9]+)?|0+\.[0-9]*[1-9][0-9]*)$/)
    ]),
    FTR_RCNFactor: new FormControl('', [
      Validators.nullValidator,
      Validators.pattern(/^(0*[1-9][0-9]*(\.[0-9]+)?|0+\.[0-9]*[1-9][0-9]*)$/)
    ]),
    FTR_TotalnumberofFloors: new FormControl('', [
      Validators.nullValidator,
      Validators.pattern(/^(0*[1-9][0-9]*(\.[0-9]+)?|0+\.[0-9]*[1-9][0-9]*)$/)
    ]),
    FTR_BuildingFootprint: new FormControl('', [
      Validators.nullValidator,
      Validators.pattern(/^(0*[1-9][0-9]*(\.[0-9]+)?|0+\.[0-9]*[1-9][0-9]*)$/)
    ]),
    // FTR_Garagefootprint: new FormControl('', [
    //   Validators.nullValidator,
    //   Validators.pattern(/^-{0,1}\d*\.{0,1}\d+$/)
    // ]),
    FTR_UndevelopedLand: new FormControl('', [
      Validators.nullValidator,
      Validators.pattern(/^-{0,1}\d*\.{0,1}\d+$/)
    ]),

    FTR_UnHideFormatChk: new FormControl(true, Validators.nullValidator),
    FTR_ReviewFormatChk: new FormControl(false, Validators.nullValidator),
    FTR_ClientFormatChk: new FormControl(false, Validators.nullValidator),
    FTR_ClientCopyChk: new FormControl(false, Validators.nullValidator),

    FTR_ExcelUpload: new FormControl('', Validators.nullValidator),
    FTR_TIExcelUpload: new FormControl('', Validators.nullValidator)
  });

  ShowHideDDError(field) {
    var selElem = (document.getElementById(field) as HTMLSelectElement);
    var nextSib = (selElem.nextElementSibling as HTMLSpanElement)
    var errMsg = (document.getElementById("err" + field) as HTMLElement);

    if (selElem.value.trim() == "") {
      errMsg.style.display = "block";
      nextSib.classList.add("select2Border");
    } else {
      errMsg.style.display = "none";
      nextSib.classList.remove("select2Border");
    }
  }

  ShowHideLoader(disp) {
    var display = disp ? "flex" : "none";

    (document.getElementById("DRRPreLoaderOverlay") as HTMLElement).style.display = display;

    if (disp) {
      document.body.classList.add("pageOverlay");
    } else {
      document.body.classList.remove("pageOverlay");
    }
  }

  DownloadExcelTemplate(event: any) {
    this.ShowHideLoader(true);

    let Input = {};
    Input["FTR_UserID"] = this.UserID;
    Input["FTR_AddressID"] = this.AddressID;

    // var Elem = document.getElementById("FTR_ReportType") as HTMLInputElement;
    let rptTyp = event.currentTarget.value;
    rptTyp = rptTyp == 4 ? 1 : rptTyp;
    Input["FTR_ReportType"] = rptTyp;

    // Input["FTR_ReportType"] = this.DetailedReportWriter.controls["FTR_ReportType"].value;

    let ApiClint = new ApiClientService(this.httpClient);
    ApiClint.PostAsJsonAsyn("/ReportWriter/DownloadDefaultExcelFile", Input)
      .subscribe(
        Response => {
          let base64String: any = Response;
          if (base64String != "") {
            var _result = JSON.parse(base64String);
            _result.forEach((res) => {
              this.triggerDownload(res.base64, res.FileName);
            });
          }
          this.cdRef.detectChanges();
          this.ShowHideLoader(false);
        },
        error => {
          console.log("Error occured while Downloading excel : " + error);
          this.ShowHideLoader(false);
        });
  }

  GenerateExcelUtility() {
    var errMsg = "";
    this.ShowHideLoader(true);
    let Input: ExcelInput = new ExcelInput();

    var e = (document.getElementById("FTR_PropertyType")) as HTMLSelectElement;
    this.ShowHideDDError("FTR_PropertyType");
    var sel = e.selectedIndex;
    var opt = e.options[sel];

    Input.FTR_UserID = this.UserID;
    Input.FTR_AddressID = this.AddressID;
    Input.InServiceDate = "";

    if (opt.innerText == "") {
      var otherPropType = (document.getElementById("FTR_OtherPropertyType") as HTMLInputElement).value;
      if (otherPropType.trim() == "") {
        errMsg = errMsg + (Input.FTR_PropertyTypeName.trim() != "" ? "" : " Property Type Required <br>");
      } else {
        Input.FTR_PropertyTypeName = otherPropType;
      }
    }
    else {
      Input.FTR_PropertyTypeName = opt.innerText;
    }

    // #region AssignValues
    Input.FTR_NoOfUnits = (document.getElementById("FTR_NoOfUnits") as HTMLInputElement).value;
    errMsg = errMsg + (Input.FTR_NoOfUnits.trim() != "" ? "" : " NoOfUnits Required <br>");
    this.DetailedReportWriter.controls["FTR_NoOfUnits"].markAsTouched({ onlySelf: true });

    var element = (document.getElementById("FTR_YearBuilt") as HTMLInputElement)
    errMsg = errMsg + (element.value.trim() != "" ? "" : " Year Built Required <br>");
    Input.FTR_YearBuilt = element.value;
    this.ShowHideError(element);

    Input.FTR_AssetClassLife = (document.getElementById("FTR_AssetClassLife") as HTMLInputElement).value;
    // errMsg = errMsg + (Input.FTR_AssetClassLife.trim() != "" && parseFloat(Input.FTR_AssetClassLife) > 0 ? "" : " Asset Class Life Rrequired <br>");
    // this.DetailedReportWriter.controls["FTR_AssetClassLife"].markAsTouched({ onlySelf: true });

    Input.FTR_TotalnumberofFloors = (document.getElementById("FTR_TotalnumberofFloors") as HTMLInputElement).value;
    // errMsg = errMsg + (Input.FTR_TotalnumberofFloors.toString().trim() != "" && parseFloat(Input.FTR_TotalnumberofFloors) > 0 ? "" : " Total number of Floors Required <br>");
    // this.DetailedReportWriter.controls["FTR_TotalnumberofFloors"].markAsTouched({ onlySelf: true });

    Input.FTR_LocalMultiplier = (document.getElementById("FTR_LocalMultiplier") as HTMLInputElement).value;
    // errMsg = errMsg + (Input.FTR_LocalMultiplier.trim() != "" && parseFloat(Input.FTR_LocalMultiplier) > 0 ? "" : " Local Multiplier Required <br>");
    // this.DetailedReportWriter.controls["FTR_LocalMultiplier"].markAsTouched({ onlySelf: true });

    Input.FTR_RCNFactor = (document.getElementById("FTR_RCNFactor") as HTMLInputElement).value;
    // errMsg = errMsg + (Input.FTR_RCNFactor.trim() != "" && parseFloat(Input.FTR_RCNFactor) > 0 ? "" : " RCN Factor Required <br>");
    // this.DetailedReportWriter.controls["FTR_RCNFactor"].markAsTouched({ onlySelf: true });

    Input.FTR_Region = $("#FTR_Region").val()!.toString();
    // errMsg = errMsg + (Input.FTR_Region.trim() != "" ? "" : " Region Required <br>");
    // this.ShowHideDDError("FTR_Region");

    Input.FTR_BuildingFootprint = (document.getElementById("FTR_BuildingFootprint") as HTMLInputElement).value;
    // errMsg = errMsg + (Input.FTR_BuildingFootprint.trim() != "" && parseFloat(Input.FTR_BuildingFootprint) > 0 ? "" : " Building Footprint Required <br>");
    // this.DetailedReportWriter.controls["FTR_BuildingFootprint"].markAsTouched({ onlySelf: true });

    Input.FTR_UndevelopedLand = (document.getElementById("FTR_UndevelopedLand") as HTMLInputElement).value;
    // errMsg = errMsg + (Input.FTR_UndevelopedLand.trim() != "" ? "" : " Undeveloped Land Required <br>");
    // this.DetailedReportWriter.controls["FTR_UndevelopedLand"].markAsTouched({ onlySelf: true });

    if (this.IsAcquisition) {
      var Elem = document.getElementById("FTR_PrimaryEffectiveDate") as HTMLInputElement;
      this.DetailedReportWriter.controls["FTR_PrimaryEffectiveDate"].markAsTouched({ onlySelf: true });
      errMsg = errMsg + (Elem.value.trim() != "" ? "" : " Effective Date Required <br>");
      Input["FTR_PrimaryEffectiveDate"] = Elem.value;
    }

    var effDates: string[] = [];
    if (!this.IsAcquisition || this.APlusTI) {
      (this.DetailedReportWriter.get('FTR_EffectiveDate') as FormArray).controls.forEach(element => {
        if (element.value.FTR_EffectiveDate != null
          && element.value.FTR_EffectiveDate != ""
          && element.value.FTR_EffectiveDate != undefined) {
          var effDt = (document.getElementById(element.value.effDateId) as HTMLInputElement).value;
          var elemDepB = (document.getElementById(element.value.depBasisId) as HTMLInputElement)
          var depBasis = elemDepB ? (document.getElementById(element.value.depBasisId) as HTMLInputElement).value : "";

          effDates.push('"' + effDt + '|' + depBasis + '"');
        }
      });

      errMsg = errMsg + (effDates.length > 0 ? "" : " Effective Date(s) Required <br>");
      this.DetailedReportWriter.controls["FTR_EffectiveDate"].markAsTouched({ onlySelf: true });
    }
    Input["FTR_EffectiveDates"] = "[" + effDates.toString() + "]";

    var Elem = document.getElementById("FTR_YearBuilt") as HTMLInputElement;
    this.DetailedReportWriter.controls["FTR_YearBuilt"].markAsTouched({ onlySelf: true });
    errMsg = errMsg + (Elem.value.trim() != "" ? "" : " Year Built Required <br>");
    Input["FTR_YearBuilt"] = Elem.value;

    Elem = document.getElementById("FTR_JobNumber") as HTMLInputElement;
    this.DetailedReportWriter.controls["FTR_JobNumber"].markAsTouched({ onlySelf: true });
    errMsg = errMsg + (Elem.value.trim() != "" ? "" : " Job Number Required <br>");
    Input["FTR_JobNumber"] = Elem.value;

    Elem = document.getElementById("FTR_Company") as HTMLInputElement;
    // this.DetailedReportWriter.controls["FTR_Company"].markAsTouched({ onlySelf: true });
    // errMsg = errMsg + (Elem.value != "" ? "" : " Company Name Required <br>");
    Input["FTR_Company"] = Elem.value;

    Elem = document.getElementById("FTR_Salution01") as HTMLInputElement;
    this.DetailedReportWriter.controls["FTR_Salution01"].markAsTouched({ onlySelf: true });
    errMsg = errMsg + (Elem.value.trim() != "" ? "" : " Salution01 Required <br>");
    Input["FTR_Salution01"] = Elem.value;

    Elem = document.getElementById("FTR_FirstName01") as HTMLInputElement;
    this.DetailedReportWriter.controls["FTR_FirstName01"].markAsTouched({ onlySelf: true });
    errMsg = errMsg + (Elem.value.trim() != "" ? "" : " FirstName01 Required <br>");
    Input["FTR_FirstName01"] = Elem.value;

    Elem = document.getElementById("FTR_LastName01") as HTMLInputElement;
    this.DetailedReportWriter.controls["FTR_LastName01"].markAsTouched({ onlySelf: true });
    errMsg = errMsg + (Elem.value.trim() != "" ? "" : " LastName01 Required <br>");
    Input["FTR_LastName01"] = Elem.value;

    if (this.IsAcquisition) {
      Elem = document.getElementById("FTR_PurchasePrice") as HTMLInputElement;
      this.DetailedReportWriter.controls["FTR_PurchasePrice"].markAsTouched({ onlySelf: true });
      errMsg = errMsg + (Elem.value.trim() != "" ? "" : " Purchase Price Required <br>");
      Input["FTR_PurchasePrice"] = Elem.value;

      Elem = document.getElementById("FTR_LandBasics") as HTMLInputElement;
      this.DetailedReportWriter.controls["FTR_LandBasics"].markAsTouched({ onlySelf: true });
      errMsg = errMsg + (Elem.value.trim() != "" ? "" : " Land Basics Required <br>");
      Input["FTR_LandBasics"] = Elem.value;
    }

    Elem = document.getElementById("FTR_ReportType") as HTMLInputElement;
    this.DetailedReportWriter.controls["FTR_ReportType"].markAsTouched({ onlySelf: true });
    errMsg = errMsg + (Elem.value.trim() != "" ? "" : " Report Type Required <br/>");
    Input["FTR_ReportType"] = Elem.value;

    if (Elem.value == "3" || Elem.value == "4") {
      Elem = document.getElementById("FTR_TIYear") as HTMLInputElement;
      this.DetailedReportWriter.controls["FTR_TIYear"].markAsTouched({ onlySelf: true });
      errMsg = errMsg + (Elem.value.trim() != "" ? "" : " TI Year Required <br/>");
      Input["FTR_TIYear"] = Elem.value;
    }

    Elem = document.getElementById("FTR_LandAreaSqft") as HTMLInputElement;
    this.DetailedReportWriter.controls["FTR_LandAreaSqft"].markAsTouched({ onlySelf: true });
    errMsg = errMsg + (Elem.value.trim() != "" ? "" : " Land Area Sqft Required <br/>");
    Input["FTR_LandAreaSqft"] = Elem.value;

    Elem = document.getElementById("FTR_LandAreaAcres") as HTMLInputElement;
    this.DetailedReportWriter.controls["FTR_LandAreaAcres"].markAsTouched({ onlySelf: true });
    errMsg = errMsg + (Elem.value.trim() != "" ? "" : " Land Area(Acres) Required <br/>");
    Input["FTR_LandAreaAcres"] = Elem.value;

    Elem = document.getElementById("FTR_BuildingAreaSqft") as HTMLInputElement;
    this.DetailedReportWriter.controls["FTR_BuildingAreaSqft"].markAsTouched({ onlySelf: true });
    errMsg = errMsg + (Elem.value.trim() != "" ? "" : " Building Area Sqft Required <br>");
    Input["FTR_BuildingAreaSqft"] = Elem.value;

    Elem = document.getElementById("FTR_PhysicalAddress") as HTMLInputElement;
    this.DetailedReportWriter.controls["FTR_PhysicalAddress"].markAsTouched({ onlySelf: true });
    errMsg = errMsg + (Elem.value.trim() != "" ? "" : " Physical Address Required <br/>");
    Input["FTR_PhysicalAddress"] = Elem.value;

    // Elem = document.getElementById("FTR_StatePropInfo") as HTMLInputElement;
    // this.DetailedReportWriter.controls["FTR_StatePropInfo"].markAsTouched({ onlySelf: true });
    // errMsg = errMsg + (Elem.value.trim() != "" ? "" : " Property State Required <br>");
    // Input["FTR_StatePropInfo"] = Elem.value;

    if (this.States == null || this.States.length == 0) {
      errMsg = errMsg + " Property State Required <br>";
    }
    else {
      Input["FTR_StatePropInfo"] = this.States[0].StateID;
    }

    Elem = document.getElementById("FTR_ZipPropInfo") as HTMLInputElement;
    this.DetailedReportWriter.controls["FTR_ZipPropInfo"].markAsTouched({ onlySelf: true });
    errMsg = errMsg + (Elem.value.trim() != "" ? "" : " Property Zip Required <br>");
    Input["FTR_ZipPropInfo"] = Elem.value;

    Elem = document.getElementById("FTR_PropertyType") as HTMLInputElement;
    this.DetailedReportWriter.controls["FTR_PropertyType"].markAsTouched({ onlySelf: true });
    errMsg = errMsg + (Elem.value.trim() != "" ? "" : " Property Type Required <br/>");
    Input["FTR_PropertyType"] = Elem.value;

    // Elem = document.getElementById("FTR_CityPropInfo") as HTMLInputElement;
    // this.DetailedReportWriter.controls["FTR_CityPropInfo"].markAsTouched({ onlySelf: true });
    // errMsg = errMsg + (Elem.value.trim() != "" ? "" : " Property City Required <br>");
    // Input["FTR_CityPropInfo"] = Elem.value;

    let PropCityElem: any = this.DetailedReportWriter.get('FTR_CityPropInfo').value;
    this.DetailedReportWriter.controls["FTR_CityPropInfo"].markAsTouched({ onlySelf: true });
    errMsg = errMsg + (PropCityElem && PropCityElem.CityID ? "" : " Property City Required <br>");
    Input["FTR_CityPropInfo"] = PropCityElem.CityID;

    Input["FTR_UnHideFormatChk"] = this.DetailedReportWriter.get('FTR_UnHideFormatChk').value;
    Input["FTR_ReviewFormatChk"] = this.DetailedReportWriter.get('FTR_ReviewFormatChk').value;
    Input["FTR_ClientFormatChk"] = this.DetailedReportWriter.get('FTR_ClientFormatChk').value;
    Input["FTR_ClientCopyChk"] = this.DetailedReportWriter.get('FTR_ClientCopyChk').value;
    // #endregion

    // if (errMsg != "") {
    //   var note = "The below listed inputs are required to generate excel utility, <br>";
    //   (document.getElementById("ErrorInfo") as HTMLDivElement).innerHTML = note + errMsg;
    //   //document.getElementById("ErrorViewer").style.display = "block";
    //   (<any>$("#ErrorViewer")).modal('show');
    //   this.ShowHideLoader(false);
    //   return false;
    // }

    // When a specific row is selected in the MultipleExcel table, download only that file type.
    const _selExcels = this.uploadedExcelFiles.filter(f => f.selected);
    if (_selExcels.length > 0) {
      const _hasTI    = _selExcels.some(f => f.type === 'Tenant Improvement');
      const _hasNonTI = _selExcels.some(f => f.type !== 'Tenant Improvement');
      if (_hasTI !== _hasNonTI) {
        // Single type selected — restrict download to that type only
        Input["IsTIExcel"] = _hasTI;
        Input["DownloadSingleType"] = true;
      }
      // Mixed selection falls through without DownloadSingleType (downloads all for report type)
    }

    let ApiClint = new ApiClientService(this.httpClient);

    var _this = this;

    ApiClint.PostAsJsonAsyn("/ReportWriter/SaveAndDownloadExcelUtility", Input)
      .subscribe(
        Response => {
          let base64String: any = Response;
          if (base64String != "") {
            var _result = JSON.parse(base64String);
            _result.forEach((res) => {
              this.triggerDownload(res.base64, res.FileName);
            });
          } else {
            alert("Unable to save data.");
          }
          this.cdRef.detectChanges();
          this.ShowHideLoader(false);
        },
        error => {
          console.log("Unable to Generate ExcelUtility. Error : " + error);
          alert("Unable to Generate ExcelUtility");
          this.ShowHideLoader(false);
        }
      );
  }



  LoadDetailedReportWriter() {
    this.ShowHideLoader(true);
    var reportInfo = { FTR_UserID: this.UserID, FTR_AddressID: this.AddressID, ToGenerateReport: false }

    let ApiClint = new ApiClientService(this.httpClient);
    ApiClint.PostAsJsonAsyn("/ReportWriter/FetchDetailedReportWriter", reportInfo)
      .subscribe(
        Response => {

          (document.getElementById("mainContentPage") as HTMLLIElement).style.display = "block";
          (document.getElementById("errorContent") as HTMLLIElement).style.display = "none";

          let res: any = Response;

          this.InitiateTinyEditor(res.HTMLContent);

          this.Salutations = res.AllSalutation;
          this.FloodZones = res.AllFloodZones;
          this.FloodZoneDescriptions = res.AllFloodZoneDescriptions;
          this.Estates = res.AllEstates;
          this.PropertyTypes = res.AllPropertyTypes;
          this.IRSIndustryTypes = res.AllIRSIndustryTypes;
          this.AllAppraiserNames = res.AllAppraiserNames;
          this.CostSegregationSpecialistNames = res.AllCostSegregationSpecialist;
          // this.States = res.AllStates;
          this.ProposalIdList = res.ProposalIds;
          this.cdRef.detectChanges();
          this.ShortLifeItems = res.ShortLifeItems;

          if (res["FTR_ReportType"] == "1" || res["FTR_ReportType"] == "4") {
            this.IsAcquisition = true;
          }
          this.cdRef.detectChanges();

          Object.keys(this.DetailedReportWriter.controls).forEach(key => {
            try {
              if (key == "FTR_Company") {
                var _comp = res[key];
                this.DetailedReportWriter.controls[key].setValue(_comp);
              }
              else if (key == "FTR_InvoiceEngagementLetter" || key == "FTR_AppraiserLicenseCopy"
                || key == "FTR_AppraiserCredentials" || key == "FTR_AreaMap" || key == "FTR_GISMap"
                || key == "FTR_TaxRecord" || key == "FTR_FloodMap"
                || key == "FTR_ExcelUpload" || key == "FTR_TIExcelUpload") {
                if (res[key] != null && res[key] != "") {
                  var idd = this.getUploadId(key);

                  var re = /(?:\.([^.]+))?$/;
                  var extn = re.exec(res[key])![1];
                  var fileDetails = this.GetImage(extn);
                  var type = fileDetails["fileType"];

                  if (fileDetails["fileType"] != "img") {
                    (document.getElementById(idd + 'UploadFile') as HTMLImageElement).src = type;
                  } else {
                    (document.getElementById(idd + 'UploadFile') as HTMLImageElement).src = res[key].toString();
                  }

                  (document.getElementById(idd) as HTMLImageElement).src = res[key].toString();

                  (document.getElementById(idd + "Lbl") as HTMLElement).textContent = res[key + "Name"];

                  var modal = document.getElementById(idd + 'UploadFile') as HTMLInputElement;
                  modal.setAttribute("data-bs-target", fileDetails["modalViewer"]);
                  modal.setAttribute("data-bs-toggle", "modal");

                  modal.addEventListener('click', () => {
                    this.ViewPic(idd, fileDetails["modalViewer"], res[key + "Name"]);
                  });

                  var fileFor = document.getElementById(idd + 'Photo') as HTMLLabelElement;
                  fileFor.removeAttribute("for");

                  (document.getElementById(idd + "Delete") as HTMLLabelElement).style.display = "block";
                }
              } else if (key == "FTR_DateOfReport" || key == "FTR_DateofSiteVisit" || key == "FTR_FloodMapdate"
                || key == "FTR_PrimaryEffectiveDate"
              ) {
                var _res = (res[key] != null && res[key] != "" && res[key] != undefined);
                if (_res) {
                  var dor = (document.getElementById(key) as HTMLInputElement);
                  dor.value = res[key];
                }
                if (key == "FTR_DateofSiteVisit")
                  this.ChangePointOfContactValidation(_res);
              } else if (key == "FTR_EffectiveDate") {

                if (res["FTR_ReportType"] == "4") {
                  this.APlusTI = true;
                }

                var effDates = JSON.parse(res["FTR_EffectiveDates"]);
                if (effDates != null && effDates.length > 0) {
                  (this.DetailedReportWriter.get('FTR_EffectiveDate') as FormArray).controls = [];
                  effDates.forEach(element => {
                    var randId = this.getRandId();

                    var _elem = element.split('|');
                    var _effDate = _elem.length > 1 ? _elem[0] : _elem;
                    var _depBasisAmt = _elem.length > 1 ? _elem[1] : "";

                    (this.DetailedReportWriter.get('FTR_EffectiveDate') as FormArray)
                      .controls.push(this.createItem(randId, _effDate, _depBasisAmt));
                    this.cdRef.detectChanges();

                    var eff = (document.getElementById("EffDat" + randId) as HTMLInputElement);
                    eff.value = _effDate;
                    this.cdRef.detectChanges();

                    // var _depBasis = (document.getElementById("depBasisId" + randId) as HTMLInputElement);
                    // _depBasis.value = _depBasisAmt;
                    // this.cdRef.detectChanges();
                  });
                } else {
                  var randId = this.getRandId();
                  (this.DetailedReportWriter.get('FTR_EffectiveDate') as FormArray).controls.push(this.createItem(randId, null, null));
                }
                this.effeDatesCount = (this.DetailedReportWriter.get('FTR_EffectiveDate') as FormArray).controls.length;
              } else if (key == "FTR_OtherPhotos") {
                if (res.FTR_MainPhotos != "" && res.FTR_MainPhotos != null && res.FTR_MainPhotos != undefined) {
                  this.mainPhtos = JSON.parse(res.FTR_MainPhotos);
                  var cvrPhto = this.mainPhtos.filter(a => a.PhotoType == "COVER");
                  if (cvrPhto.length > 0) {
                    this.setPhotoProps("coverPagePhoto", cvrPhto[0], null);
                    this.cdRef.detectChanges();
                  }

                  (this.DetailedReportWriter.get('FTR_OtherPhotos') as FormArray).controls = [];

                  var othPhto = this.mainPhtos.filter(a => a.PhotoType != "COVER");
                  if (othPhto.length > 0) {
                    for (var i = 0; i < othPhto.length; i++) {
                      var randId = this.getRandId();
                      var _crPhto = this.createPhoto(randId);
                      var _othPhto = (this.DetailedReportWriter.get('FTR_OtherPhotos') as FormArray);
                      _othPhto.controls.push(_crPhto);
                      this.cdRef.detectChanges();
                      this.setPhotoProps("otherPhoto" + randId, othPhto[i], i == othPhto.length - 1);
                      this.cdRef.detectChanges();
                    }
                  } else {
                    var randId = this.getRandId();
                    (this.DetailedReportWriter.get('FTR_OtherPhotos') as FormArray).controls
                      .push(this.createPhoto(randId));
                  }
                } else {
                  if ((this.DetailedReportWriter.get('FTR_OtherPhotos') as FormArray).controls.length == 0) {
                    var randId = this.getRandId();
                    (this.DetailedReportWriter.get('FTR_OtherPhotos') as FormArray).controls
                      .push(this.createPhoto(randId));
                  }
                }
              }

              else if (key == "FTR_MultiTaxRecord") {
                (this.DetailedReportWriter.get('FTR_MultiTaxRecord') as FormArray).controls = [];
                if (res.FTR_MultiTaxRecord != "" && res.FTR_MultiTaxRecord != null && res.FTR_MultiTaxRecord != undefined) {
                  this.MultiTaxRecords = JSON.parse(res.FTR_MultiTaxRecord);
                  if (this.MultiTaxRecords.length > 0) {
                    for (var i = 0; i < this.MultiTaxRecords.length; i++) {
                      try {
                        var randId = this.getRandId();
                        var _newTxRec = this.createTaxRecordItem(randId, this.MultiTaxRecords[i].TaxRecordSrc
                          , this.MultiTaxRecords[i].TaxRecordFileName);

                        var _mTxRec = (this.DetailedReportWriter.get('FTR_MultiTaxRecord') as FormArray);
                        _mTxRec.controls.push(_newTxRec);
                        this.cdRef.detectChanges();
                        if (this.MultiTaxRecords[i].UploadedDate) {
                          this.uploadDates['TaxRecord' + randId] = this.MultiTaxRecords[i].UploadedDate;
                        }
                        this.setTaxRecordProps("TaxRecord" + randId, this.MultiTaxRecords[i]
                          , i == this.MultiTaxRecords.length - 1);
                        this.cdRef.detectChanges();
                      } catch (err) {
                                      console.log("");
                      }
                    }
                  }
                } else {
                  var randId = this.getRandId();
                  (this.DetailedReportWriter.get('FTR_MultiTaxRecord') as FormArray).controls
                    .push(this.createTaxRecordItem(randId, null, null));
                }

                this.taxRecordCount = (this.DetailedReportWriter.get('FTR_MultiTaxRecord') as FormArray).controls.length;
              }

              else if (key == "FTR_MultiGISMap") {
                (this.DetailedReportWriter.get('FTR_MultiGISMap') as FormArray).controls = [];
                if (res.FTR_MultiGISMap != "" && res.FTR_MultiGISMap != null && res.FTR_MultiGISMap != undefined) {
                  this.MultiGISMaps = JSON.parse(res.FTR_MultiGISMap);
                  if (this.MultiGISMaps.length > 0) {
                    for (var i = 0; i < this.MultiGISMaps.length; i++) {
                      try {
                        var randId = this.getRandId();
                        var _newTxRec = this.createGISMapItem(randId, this.MultiGISMaps[i].GISMapSrc
                          , this.MultiGISMaps[i].GISMapFileName);

                        var _mTxRec = (this.DetailedReportWriter.get('FTR_MultiGISMap') as FormArray);
                        _mTxRec.controls.push(_newTxRec);
                        this.cdRef.detectChanges();
                        if (this.MultiGISMaps[i].UploadedDate) {
                          this.uploadDates['GISMap' + randId] = this.MultiGISMaps[i].UploadedDate;
                        }
                        this.setGISMapProps("GISMap" + randId, this.MultiGISMaps[i]
                          , i == this.MultiGISMaps.length - 1);
                        this.cdRef.detectChanges();
                      } catch (err) {
                                      console.log("");
                      }
                    }
                  }
                } else {
                  var randId = this.getRandId();
                  (this.DetailedReportWriter.get('FTR_MultiGISMap') as FormArray).controls
                    .push(this.createGISMapItem(randId, null, null));
                }

                this.gisMapCount = (this.DetailedReportWriter.get('FTR_MultiGISMap') as FormArray).controls.length;
              }

              else if (key == "FTR_MultiFloodMap") {
                (this.DetailedReportWriter.get('FTR_MultiFloodMap') as FormArray).controls = [];
                if (res.FTR_MultiFloodMap != "" && res.FTR_MultiFloodMap != null && res.FTR_MultiFloodMap != undefined) {
                  this.MultiFloodMaps = JSON.parse(res.FTR_MultiFloodMap);
                  if (this.MultiFloodMaps.length > 0) {
                    for (var i = 0; i < this.MultiFloodMaps.length; i++) {
                      try {
                        var randId = this.getRandId();
                        var _newTxRec = this.createFloodMapItem(randId, this.MultiFloodMaps[i].FloodMapSrc
                          , this.MultiFloodMaps[i].FloodMapFileName);

                        var _mTxRec = (this.DetailedReportWriter.get('FTR_MultiFloodMap') as FormArray);
                        _mTxRec.controls.push(_newTxRec);
                        this.cdRef.detectChanges();
                        if (this.MultiFloodMaps[i].UploadedDate) {
                          this.uploadDates['FloodMap' + randId] = this.MultiFloodMaps[i].UploadedDate;
                        }
                        this.setFloodMapProps("FloodMap" + randId, this.MultiFloodMaps[i]
                          , i == this.MultiFloodMaps.length - 1);
                        this.cdRef.detectChanges();
                      } catch (err) {
                                      console.log("");
                      }
                    }
                  }
                } else {
                  var randId = this.getRandId();
                  (this.DetailedReportWriter.get('FTR_MultiFloodMap') as FormArray).controls
                    .push(this.createFloodMapItem(randId, null, null));
                }

                this.floodMapCount = (this.DetailedReportWriter.get('FTR_MultiFloodMap') as FormArray).controls.length;
              }


              else if (key == "FTR_MultipleExcel") {
                (this.DetailedReportWriter.get('FTR_MultipleExcel') as FormArray).controls = [];
                if (res.FTR_MultipleExcel != "" && res.FTR_MultipleExcel != null && res.FTR_MultipleExcel != undefined) {
                  this.MultipleExcel = JSON.parse(res.FTR_MultipleExcel);
                  this.multipleExcelValues = {};
                  if (this.MultipleExcel.length > 0) {
                    for (var i = 0; i < this.MultipleExcel.length; i++) {
                      try {
                        var randId = this.getRandId();
                        var _excelInfo = this.MultipleExcel[i];
                        var _newTxRec = this.createExcelItem(randId, _excelInfo.ExcelSrc
                          , _excelInfo.ExcelFileName, _excelInfo.ExcelTemplateType);

                        var _mTxRec = (this.DetailedReportWriter.get('FTR_MultipleExcel') as FormArray);
                        _mTxRec.controls.push(_newTxRec);
                        this.cdRef.detectChanges();
                        if (_excelInfo.UploadedDate) {
                          this.uploadDates['Excel' + randId] = _excelInfo.UploadedDate;
                        }
                        this.setExcelProps("Excel" + randId, _excelInfo
                          , i == this.MultipleExcel.length - 1);
                        this.cdRef.detectChanges();

                        (document.getElementById("Excel" + randId + "JobNo") as HTMLElement).textContent = _excelInfo.JobNo;
                        (document.getElementById("Excel" + randId + "PreparedFor") as HTMLElement).textContent = _excelInfo.PreparedFor;
                        (document.getElementById("Excel" + randId + "InServiceDate") as HTMLElement).textContent = _excelInfo.InServiceDate;
                        (document.getElementById("Excel" + randId + "YearBuilt") as HTMLElement).textContent = _excelInfo.YearBuilt;

                        if (_excelInfo.Excel5YearValue || _excelInfo.Excel7YearValue || _excelInfo.Excel15YearValue) {
                          this.multipleExcelValues["Excel" + randId] = {
                            y5: Number(_excelInfo.Excel5YearValue) || 0,
                            y7: Number(_excelInfo.Excel7YearValue) || 0,
                            y15: Number(_excelInfo.Excel15YearValue) || 0
                          };
                        }

                        this.cdRef.detectChanges();
                      } catch (err) {
                                      console.log("");
                      }
                    }
                    this.computeCombinedExcelConclusions();
                  }
                } else {
                  var randId = this.getRandId();
                  (this.DetailedReportWriter.get('FTR_MultipleExcel') as FormArray).controls
                    .push(this.createExcelItem(randId, null, null));
                }

                this.excelCount = (this.DetailedReportWriter.get('FTR_MultipleExcel') as FormArray).controls.length;
              }

              //|| key == "FTR_Exchange" || key == "FTR_City" || key == "FTR_CityPropInfo"
              else if (key == "FTR_Salution01" || key == "FTR_Salution02" || key == "FTR_State"
                || key == "FTR_PointofContactAccompanied" || key == "FTR_AppraiserVistedthesite"
                || key == "FTR_Appraiser" || key == "FTR_AppraiserState"
                || key == "FTR_ProposalID"
                || key == "FTR_PropertyType" || key == "FTR_IRSIndustryType"
                || key == "FTR_StatePropInfo"
                || key == "FTR_FloodZoneDescription" || key == "FTR_FloodMapZone"
                || key == "FTR_Estate" || key == "FTR_Region" || key == "FTR_CostSegregationSpecialist"
                || key == "FTR_ReportFormat" || key == "FTR_ReportType"
              ) {
                var _res = (res[key] != null && res[key] != "");
                var _type = (key == "FTR_ReportFormat" || key == "FTR_ReportType");

                var _value = !_res && _type ? 1 : res[key];

                this.setDropDownValues(_value, key);
                this.cdRef.detectChanges();

                if (key == "FTR_ReportType") {

                  this.ReportTypeId = res[key] == "4" ? 1 : res[key];

                  if (res[key] == "4") {
                    this.APlusTI = true;
                  }

                  if (res[key] == "1" || res[key] == "4") {
                    this.excelType = "Acquisition";
                  }
                  else if (res[key] == "2") {
                    this.excelType = "New Construction";
                  }
                  else if (res[key] == "3") {
                    this.excelType = "Tenant Improvement";
                  }

                  var _prop = res[key] == "3" || res[key] == "4" ? "block" : "none";
                  (document.getElementById("showTIYearDD") as HTMLElement).style.display = _prop;
                  if (res[key] == "3" || res[key] == "4") {
                    var _TIYear = res["FTR_TIYear"];
                    this.setDropDownValues(_TIYear, "FTR_TIYear");
                  }
                }
              }
              else if (key == "FTR_TIYear") {
              }
              else if (key == "FTR_YearBuilt") {
                var yearElem = document.getElementById("FTR_YearBuilt") as HTMLInputElement;
                yearElem.value = res[key];
              }
              else if (key == "FTR_AssetClassLife" || key == "FTR_LocalMultiplier" || key == "FTR_RCNFactor"
                || key == "FTR_TotalnumberofFloors" || key == "FTR_BuildingFootprint" || key == "FTR_NoOfUnits") {
                if (res[key] != 0 && res[key] != "0") {
                  this.DetailedReportWriter.controls[key].setValue(res[key]);
                }
              }
              else if (key == "FTR_CityPropInfo") {

                var cityName = res["FTR_PropCityName"];
                var cityId = res["FTR_CityPropInfo"];
                this.cityService.searchCities(cityName).subscribe(cities => {
                  var selectedCity = cities.find(c => c.CityID === cityId);
                  if (selectedCity) {
                    this.DetailedReportWriter.get('FTR_CityPropInfo').setValue(selectedCity, { emitEvent: false });
                  }
                });
              }
              else if (key == "FTR_City") {
                var city = res["FTR_ClientCityName"];
                var cityID = res["FTR_City"];
                this.cityService.searchCities(city).subscribe(cities => {
                  var selectedCity = cities.find(c => c.CityID === cityID);
                  if (selectedCity) {
                    this.DetailedReportWriter.get('FTR_City').setValue(selectedCity, { emitEvent: false });
                  }
                });
              }
              else {
                this.DetailedReportWriter.controls[key].setValue(res[key]);
              }
            }
            catch (Error) {
              console.log("Error Message : " + Error.message);
            }
          });

          this.ShowHideLoader(true);
          this.cdRef.detectChanges();

          var _stateId = this.DetailedReportWriter.controls["FTR_State"].value;
          // this.GetCities(_stateId, "FTR_City");
          this.ClientgetStateByCity(Number(_stateId));

          var _propStateId = this.DetailedReportWriter.controls["FTR_StatePropInfo"].value;
          // this.GetCities(_propStateId, "FTR_CityPropInfo");
          this.getStateByCity(Number(_propStateId));

          var _appr = this.DetailedReportWriter.controls["FTR_Appraiser"].value;
          this.GetAppraiserState(_appr);
          this.cdRef.detectChanges();

          this.GetSalesPerson();
          this.cdRef.detectChanges();

          // this.ChangeLandBasicsValidation();
          var _rFormat = this.DetailedReportWriter.controls["FTR_ReportFormat"].value;
          this.ElementsForReportFormatValidation(_rFormat);

          // restore single-file document upload dates from localStorage
          const _singleDocs = ['invoice', 'AppraiserLicenseCopy', 'AppraiserCredentials', 'areaMap'];
          _singleDocs.forEach(docType => {
            const _stored = localStorage.getItem('ftr_uploadDate_' + this.AddressID + '_' + docType);
            if (_stored) { this.uploadDates[docType] = _stored; }
          });

          this.ShowHideLoader(false);
        },
        error => {
          this.dataService.onFrmSubmitted.emit(false);
          console.log(error);
          var mainContent = (document.getElementById("mainContentPage") as HTMLLIElement);
          mainContent.style.display = "none";
          var mainContent = (document.getElementById("errorContent") as HTMLLIElement);
          mainContent.innerHTML = '<div class="tab-content bg-ligh mt-4 pt-3 mx-4 px-3">' +
            '<div class="tab-pane fade show active"><div class="row"><div class="col-12">' +
            '<h6 class="border-bottom pb-2 mb-4"><b>Error Loading Data</b></h6></div>' +
            '<div class="col-lg-9 col-md-12">' +
            '<div class="row"><div class="col-md-4 col-sm-12"><div class="mb-4">' + error + '</div>' +
            '</div></div></div></div></div>';
          mainContent.style.display = "block";
          this.ShowHideLoader(false);
        }
      );
  }

  InitiateTinyEditor(htmlContent) {
    // this.tinymceInit = {
    //   plugins: 'lists link image table code help wordcount',
    //   base_url: '/tinymce', // Root for resources
    //   suffix: '.min'        // Suffix to use when loading resources
    // };
    // this.tinymceInit = {
    //   //base_url: '/src/assets/HTML/AR_Template_Appraisal.html',
    //   height: 1500,
    //   plugins: [
    //     'a11ychecker', 'advlist', 'advcode', 'advtable', 'autolink', 'checklist', 'export',
    //     'lists', 'link', 'image', 'charmap', 'preview', 'anchor', 'searchreplace', 'visualblocks',
    //     'powerpaste', 'fullscreen', 'formatpainter', 'insertdatetime', 'media', 'table', 'help', 'wordcount'
    //   ],
    //   toolbar: ['undo redo | formatselect | bold italic backcolor | alignleft aligncenter alignright alignjustify | bullist numlist outdent indent | removeformat | newdocument | table | importhtml']
    //   //['undo redo | casechange blocks | bold italic backcolor | alignleft aligncenter alignright alignjustify | bullist numlist checklist outdent indent | removeformat | a11ycheck code table help']
    // }

    // this.tinymceInit = {
    //   plugins: [
    //     'anchor', 'autolink', 'charmap', 'codesample', 'emoticons', 'image', 'link', 'lists', 'media',
    //     'searchreplace', 'table', 'visualblocks', 'wordcount', 'checklist', 'mediaembed', 'casechange',
    //     'export', 'formatpainter', 'pageembed', 'a11ychecker', 'tinymcespellchecker', 'permanentpen', 'powerpaste',
    //     'advtable', 'advcode', 'editimage', 'advtemplate', 'ai', 'mentions', 'tinycomments', 'tableofcontents',
    //     'footnotes', 'mergetags', 'autocorrect', 'typography', 'inlinecss', 'markdown', 'preview'
    //   ],
    //   toolbar: 'undo redo | blocks fontfamily fontsize | bold italic underline strikethrough | link image media table mergetags | addcomment showcomments | spellcheckdialog a11ycheck typography | align lineheight | checklist numlist bullist indent outdent | emoticons charmap | removeformat',
    //   //toolbar: 'undo redo | formatselect | bold italic backcolor | alignleft aligncenter alignright alignjustify | bullist numlist outdent indent | removeformat | help',
    //   tinycomments_mode: 'embedded',
    //   tinycomments_author: 'Author name',
    //   mergetags_list: [
    //     { value: 'First.Name', title: 'First Name' },
    //     { value: 'Email', title: 'Email' }
    //   ]
    // };

    this.tinyHtml = "<html><body><p>Initial Content</p></body></html>";

    //tinymce.activeEditor.setContent("Initial Content");
  }

  UploadExcelUtility(isTIExcel, multipleExcelId?: string) {
    this.ShowHideLoader(true);

    var _excelId = multipleExcelId ? multipleExcelId : (isTIExcel ? "TIExcelUpload" : "ExcelUpload");

    var files = (document.getElementById(_excelId) as HTMLInputElement).files;

    if (files.length <= 0) {
      this.showToast('Please select an Excel file to upload.', 'warning');
      this.ShowHideLoader(false);
      return;
    }

    var fileType = files[0].type;
    var fileDetails = this.GetImage(fileType);

    var file = files[0];
    var fileImage = this.fileImage;

    let formData = new FormData();
    formData.append("Excel", file);

    let headers = new HttpHeaders();
    headers.append("Content-Type", "application/json");
    const httpOptions = {
      headers: headers,
    };

    var _fileName = (document.getElementById(_excelId + "Lbl") as HTMLElement).innerHTML;

    var Input = {
      FTR_UserID: this.objsessionHelper.UserDetail.UserID,
      FTR_AddressID: this.AddressID,
      //FTR_ExcelUtility: _source,
      FTR_ExcelUtilityName: _fileName,
      IsTIExcel: isTIExcel
    };

    formData.append("Input", JSON.stringify(Input));
    var _url = this.objsessionHelper.WebConfig.ApiLink + "/ReportWriter/UploadExcelUtility?";

    var _excelUploadDate = this.getTodayFormatted();
    var params = "UserId=" + this.objsessionHelper.UserDetail.UserID;
    params = params + "&AddressId=" + this.AddressID;
    params = params + "&FileName=" + _fileName;
    params = params + "&IsTIExcel=" + isTIExcel;
    params = params + "&UploadedDate=" + encodeURIComponent(_excelUploadDate);

    _url = _url + params;

    this.httpClient.post<string>(_url, formData, httpOptions).subscribe(
      (Response) => {

        let res: any = Response;

        (document.getElementById(_excelId) as HTMLInputElement).src = res.HostingFilePath;

        if (res.UploadExcelResult == "ErrorOccured") {
          if (!isTIExcel) {
            this.showToast('Error occurred while uploading Excel file. Please check the file is a valid Excel utility and all required values are provided in the correct format.', 'error');
          } else {
            this.showToast('Error occurred while uploading TI Excel file. Please check the file is a valid TI Excel utility and all required values are provided in the correct format.', 'error');
          }
        } else if (res.UploadExcelResult == "Success") {
          this.uploadDates[_excelId] = _excelUploadDate;

          if (multipleExcelId) {  // MULTIPLE EXCEL ROW
            // Parse display metadata read directly from Excel header cells (N2, N3, C10, C11)
            let _dJobNo = '', _dPrepFor = '', _dInSvcDate = '', _dYearBuilt = '';
            if (res.ExcelDisplayData) {
              try {
                const _d = JSON.parse(res.ExcelDisplayData);
                _dJobNo     = _d.JobNumber     || '';
                _dPrepFor   = _d.PreparedFor   || '';
                _dInSvcDate = _d.InServiceDate || '';
                _dYearBuilt = _d.YearBuilt     || '';
              } catch {}
            }
            // Update icon
            if (fileDetails["fileType"] !== "img") {
              const _mIconEl = document.getElementById(multipleExcelId + 'UploadFile') as HTMLImageElement;
              if (_mIconEl) _mIconEl.src = fileDetails["fileType"];
            }
            // Update metadata spans so refreshUploadedExcelFiles reads correct values
            const _mJobEl = document.getElementById(multipleExcelId + "JobNo") as HTMLElement;
            const _mPrepEl = document.getElementById(multipleExcelId + "PreparedFor") as HTMLElement;
            const _mDateEl = document.getElementById(multipleExcelId + "InServiceDate") as HTMLElement;
            const _mYrEl = document.getElementById(multipleExcelId + "YearBuilt") as HTMLElement;
            if (_mJobEl) _mJobEl.textContent = _dJobNo || res.FTR_JobNumber || '';
            if (_mPrepEl) _mPrepEl.textContent = _dPrepFor || [res.FTR_Salution01, res.FTR_FirstName01, res.FTR_LastName01].filter(Boolean).join(' ');
            if (_mDateEl) _mDateEl.textContent = _dInSvcDate || res.FTR_PrimaryEffectiveDate || '';
            if (_mYrEl) _mYrEl.textContent = _dYearBuilt || (res.FTR_YearBuilt ? String(Math.round(Number(res.FTR_YearBuilt))) : '');
            this.multipleExcelValues[multipleExcelId] = {
              y5: Number(res.FTR_Excel5YearValue) || 0,
              y7: Number(res.FTR_Excel7YearValue) || 0,
              y15: Number(res.FTR_Excel15YearValue) || 0
            };
            this.computeCombinedExcelConclusions();
            this.refreshUploadedExcelFiles();  // rebuild table AFTER spans are populated with values
            this.showToast('Multiple Excel data updated successfully. Combined totals have been recalculated.', 'success');
          } else if (!isTIExcel) {  // ACQUISITION
            this.DetailedReportWriter.controls["FTR_AssetClassLife"].setValue(res.FTR_AssetClassLife);
            this.DetailedReportWriter.controls["FTR_LocalMultiplier"].setValue(res.FTR_LocalMultiplier);
            this.DetailedReportWriter.controls["FTR_RCNFactor"].setValue(res.FTR_RCNFactor);
            this.setDropDownValues(res.FTR_Region, "FTR_Region");
            this.ShowHideDDError("FTR_Region");
            this.DetailedReportWriter.controls["FTR_TotalnumberofFloors"].setValue(res.FTR_TotalnumberofFloors);
            this.DetailedReportWriter.controls["FTR_BuildingFootprint"].setValue(res.FTR_BuildingFootprint);
            this.DetailedReportWriter.controls["FTR_UndevelopedLand"].setValue(res.FTR_UndevelopedLand);

            const _rptTypeVal = (document.getElementById("FTR_ReportType") as HTMLInputElement).value;
            const _rptTypeLabels: { [key: string]: string } = { "1": "Acquisition", "2": "New Construction", "3": "Tenant Improvement", "4": "Acquisition + TI" };
            const _rptTypeLabel = _rptTypeLabels[_rptTypeVal] || "Report";
            this.showToast(_rptTypeLabel + ' Excel data updated successfully. Check updated values are reflecting in the application.', 'success');

            this.acquisitionExcelConclusions = {
              y5: Number(res.FTR_Excel5YearValue) || 0,
              y7: Number(res.FTR_Excel7YearValue) || 0,
              y15: Number(res.FTR_Excel15YearValue) || 0
            };
            this.computeCombinedExcelConclusions();
          } else {  // TI - Parse JSON and populate TI-specific form fields
            if (res.TI_ExcelData) {
              let tiData = JSON.parse(res.TI_ExcelData);
              // Store TI data in a component property for later use
              this.TIExcelData = tiData;
              this.tiExcelConclusions = {
                y5: Number(tiData.TI_5YearValue) || 0,
                y7: Number(tiData.TI_7YearValue) || 0,
                y15: Number(tiData.TI_15YearValue) || 0
              };
              this.computeCombinedExcelConclusions();
              this.showToast('TI Excel data stored successfully. Both Acquisition and TI data are now effective.', 'success');
            }
          }
        } else if (res.UploadExcelResult == "InsertFailed") {
          this.showToast('Unable to insert Excel data, please try again.', 'error');
        } else {
          var _errMsgs = "Please check the below listed values are provided and with correct format, <br> ";
          (document.getElementById("ErrorInfo") as HTMLDivElement).innerHTML = _errMsgs + res.UploadExcelResult;
          (<any>$("#ErrorViewer")).modal('show');
          this.ShowHideLoader(false);
        }


        this.cdRef.detectChanges();
        this.ShowHideLoader(false);
      },
      error => {
        console.log("Unable to Upload Excel Utility. Error : " + error);
        this.showToast('Unable to upload Excel utility. Please try again.', 'error');
        this.ShowHideLoader(false);
      }
    );
  }

  private parseConclusionValues(source: any) {
    const result = { y5: 0, y7: 0, y15: 0 };
    if (!source) {
      return result;
    }

    result.y5 = this.findNumericValue(source, /(5\s*[-_ ]?year).*conclusion|conclusion.*(5\s*[-_ ]?year)|specified_npv5years/i);
    result.y7 = this.findNumericValue(source, /(7\s*[-_ ]?year).*conclusion|conclusion.*(7\s*[-_ ]?year)|specified_npv7years/i);
    result.y15 = this.findNumericValue(source, /(15\s*[-_ ]?year).*conclusion|conclusion.*(15\s*[-_ ]?year)|specified_npv15years/i);

    return result;
  }

  private findNumericValue(obj: any, regex: RegExp): number {
    if (obj == null) {
      return 0;
    }

    if (typeof obj === 'number') {
      return obj;
    }

    if (typeof obj === 'string') {
      const text = obj.trim();
      if (text === '') {
        return 0;
      }
      const parsed = parseFloat(text.replace(/[$,]/g, ''));
      return isNaN(parsed) ? 0 : parsed;
    }

    if (Array.isArray(obj)) {
      for (const item of obj) {
        const value = this.findNumericValue(item, regex);
        if (value !== 0) {
          return value;
        }
      }
      return 0;
    }

    for (const key of Object.keys(obj)) {
      if (regex.test(key)) {
        const value = this.findNumericValue(obj[key], regex);
        if (value !== 0) {
          return value;
        }
      }

      const nested = obj[key];
      if (nested && typeof nested === 'object') {
        const value = this.findNumericValue(nested, regex);
        if (value !== 0) {
          return value;
        }
      }
    }

    return 0;
  }

  private computeCombinedExcelConclusions() {
    let multipleY5 = 0, multipleY7 = 0, multipleY15 = 0;
    Object.keys(this.multipleExcelValues).forEach(key => {
      const v = this.multipleExcelValues[key];
      multipleY5 += Number(v.y5 || 0);
      multipleY7 += Number(v.y7 || 0);
      multipleY15 += Number(v.y15 || 0);
    });
    this.combinedExcelConclusions.y5 = Number(this.acquisitionExcelConclusions.y5 || 0) + Number(this.tiExcelConclusions.y5 || 0) + multipleY5;
    this.combinedExcelConclusions.y7 = Number(this.acquisitionExcelConclusions.y7 || 0) + Number(this.tiExcelConclusions.y7 || 0) + multipleY7;
    this.combinedExcelConclusions.y15 = Number(this.acquisitionExcelConclusions.y15 || 0) + Number(this.tiExcelConclusions.y15 || 0) + multipleY15;
  }

  GetSpanContent(id) {
    var _iFrameContent = (document.getElementById("htmlDocContent") as HTMLIFrameElement).contentWindow;
    var _content = (_iFrameContent.document.getElementById(id) as HTMLSpanElement).textContent;
    return _content;
  }

  // Tracks whether the report has been uploaded to SharePoint this session.
  reportInSharePoint  = false;
  reportSyncing       = false;
  reportLastSyncedAt: Date | null = null;
  // Latest HTML synced from SharePoint — used by DownloadEditedReport if available.
  private _sharePointReportHtml: string | null = null;

  syncReportFromSharePoint() {
    if (this.reportSyncing) return;
    this.reportSyncing = true;
    this.showToast('Syncing from SharePoint...', 'warning');

    new ApiClientService(this.httpClient)
      .GetAsyn('/ReportWriter/SyncReportFromSharePoint?addressId=' + this.AddressID)
      .subscribe({
        next: (res: any) => {
          this.reportSyncing = false;
          if (res && res.success && res.html) {
            this._sharePointReportHtml = res.html;

            const iframe = document.getElementById('htmlDocContent') as HTMLIFrameElement;
            if (iframe) {
              // Use blob URL — bypasses srcdoc caching and guarantees a fresh load
              const blob = new Blob([res.html], { type: 'text/html; charset=utf-8' });
              const blobUrl = URL.createObjectURL(blob);
              iframe.onload = () => URL.revokeObjectURL(blobUrl); // clean up after load
              iframe.src = blobUrl;
            }
            this.reportLastSyncedAt = new Date();
            this.cdRef.detectChanges();
            this.showToast('Preview updated with your SharePoint edits.', 'success');
          } else {
            this.showToast('No SharePoint version found to sync.', 'warning');
          }
        },
        error: () => {
          this.reportSyncing = false;
          this.showToast('Sync from SharePoint failed. Please try again.', 'error');
        }
      });
  }

  // ── Word SharePoint embed feature ────────────────────────────────────────
  // To REVERT to HTML-only preview: set _wordEmbedEnabled = false.
  // All HTML preview logic (SaveDetailedReportWriter / PreviewReport) is untouched.
  // SET TO false — reverted to HTML preview. Set back to true to re-enable Word embed.
  readonly _wordEmbedEnabled = false;   // public — used in template *ngIf

  _wordEmbedUrl: string | null = null; // public — used in template *ngIf
  private _wordEditUrl: string | null = null;
  private _wordLastModified: string | null = null;
  private _wordPollTimer: any = null;
  // ─────────────────────────────────────────────────────────────────────────

  // NEW: Loads AR_Template_Appraisal_Word.docx into the preview iframe via Word Online embed.
  // Called automatically when navigating to tab 5. No new tab is opened here.
  loadWordPreviewInIframe() {
    const params = '?addressId=' + this.AddressID
      + '&userId=' + this.objsessionHelper.UserDetail.UserID;
    new ApiClientService(this.httpClient)
      .PostAsJsonAsyn('/ReportWriter/UploadWordReportToSharePoint' + params, {})
      .subscribe({
        next: (res: any) => {
          if (res && res.embedUrl) {
            this._wordEditUrl = res.editUrl || null;
            const iframe = document.getElementById('htmlDocContent') as HTMLIFrameElement;
            if (iframe) {
              iframe.removeAttribute('srcdoc');
              iframe.src = res.embedUrl;
            }
          }
        },
        error: () => {} // silent — HTML preview remains as fallback
      });
  }

  // Opens Word Online in a new tab for editing.
  // If autoLoadWordInIframe() already ran (tab 5 auto-load), uses cached _wordEditUrl instantly.
  // Otherwise uploads first (edge case: button clicked before auto-load finished).
  OpenWordReportInSharePoint() {
    const newTab = window.open('', '_blank');
    if (newTab) {
      newTab.document.write('<p style="font-family:sans-serif;padding:20px">Opening Word document in SharePoint, please wait...</p>');
    }

    // Fast path — auto-load already completed and cached the edit URL
    if (this._wordEditUrl) {
      if (newTab) { newTab.location.href = this._wordEditUrl; }
      else { window.open(this._wordEditUrl, '_blank'); }
      return;
    }

    // Upload the Word file to SharePoint, show it in the iframe, open edit in new tab.
    this.ShowHideLoader(true);
    const params = '?addressId=' + this.AddressID
      + '&userId=' + this.objsessionHelper.UserDetail.UserID;

    new ApiClientService(this.httpClient)
      .PostAsJsonAsyn('/ReportWriter/UploadWordReportToSharePoint' + params, {})
      .subscribe({
        next: (res: any) => {
          this.ShowHideLoader(false);

          // ── WORD EMBED — set _wordEmbedEnabled = false to revert to HTML preview ──
          if (this._wordEmbedEnabled && res && res.embedUrl) {
            this._wordEmbedUrl    = res.embedUrl;
            this._wordLastModified = res.lastModified || null;
            const iframe = document.getElementById('htmlDocContent') as HTMLIFrameElement;
            if (iframe) {
              iframe.removeAttribute('srcdoc');
              iframe.src = res.embedUrl;
            }
            this.startWordChangePolling();  // poll every 10s for edits
          }
          // ── END WORD EMBED ──────────────────────────────────────────────────

          if (res && res.editUrl) {
            this._wordEditUrl = res.editUrl;
            if (newTab) { newTab.location.href = res.editUrl; }
            else { window.open(res.editUrl, '_blank'); }
          } else {
            if (newTab) newTab.close();
            alert('Unable to open in SharePoint: ' + (res?.error || 'Upload failed.'));
          }
        },
        error: (err: any) => {
          if (newTab) newTab.close();
          this.ShowHideLoader(false);
          alert('API error: ' + (err?.message || err));
        }
      });
  }

  OpenReportInSharePoint() {
    // Open a blank tab immediately (trusted click context) — avoids popup blocker
    const newTab = window.open('', '_blank');
    if (newTab) {
      newTab.document.write('<p style="font-family:sans-serif;padding:24px;color:#374151">Uploading report to SharePoint, please wait...</p>');
    }

    var OuterHTML = '';
    try {
      var _iFrame = document.getElementById('htmlDocContent') as HTMLIFrameElement;
      var _doc = _iFrame && _iFrame.contentWindow ? _iFrame.contentWindow.document : null;
      if (!_doc || !_doc.body || !_doc.body.innerHTML.trim()) {
        if (newTab) newTab.close();
        alert('The report is still loading. Please wait for the preview to appear, then try again.');
        return;
      }
      var _wrapper = _doc.getElementById('AppraisalReportHtml') as HTMLElement;
      OuterHTML = (_wrapper ? _wrapper.outerHTML : _doc.documentElement.outerHTML)
        .replace(/\n/g, '').replace(/\t/g, '');
    } catch (e) {
      if (newTab) newTab.close();
      alert('Unable to read the report preview. Please reload and try again.');
      return;
    }

    this.ShowHideLoader(true);
    const reportType = (document.getElementById('FTR_ReportFormat') as HTMLInputElement)?.value || '';
    const ReportInput = {
      ReportID:    reportType,
      AddressID:   this.AddressID,
      UserID:      this.objsessionHelper.UserDetail.UserID,
      HTMLContent: OuterHTML
    };

    new ApiClientService(this.httpClient)
      .PostAsJsonAsyn('/ReportWriter/UploadReportToSharePoint', ReportInput)
      .subscribe({
        next: (res: any) => {
          this.ShowHideLoader(false);
          if (res && res.webUrl) {
            this.reportInSharePoint = true;
            this._sharePointReportHtml = null;
            this.registerSharePointMessageListener(); // listen for "Save to App" postMessage
            if (newTab) {
              newTab.location.href = res.webUrl;
            } else {
              window.open(res.webUrl, '_blank');
            }
          } else {
            if (newTab) newTab.close();
            const msg = (res && res.error) ? res.error : 'SharePoint upload failed.';
            alert('Unable to open in SharePoint: ' + msg);
          }
        },
        error: (err: any) => {
          if (newTab) newTab.close();
          this.ShowHideLoader(false);
          alert('Error: ' + (err?.message || err));
        }
      });
  }

  DownloadEditedReport() {
    this.ShowHideLoader(true);

    var OuterHTML = "";
    try {
      var reportType = (document.getElementById("FTR_ReportFormat") as HTMLInputElement).value;

      // If the user edited the report in SharePoint and it has been synced back,
      // use the SharePoint HTML (which contains their edits) instead of the iframe.
      if (this._sharePointReportHtml) {
        OuterHTML = this._sharePointReportHtml.replace(/\n/g, "").replace(/\t/g, "");
      } else {
        var _iFrame = document.getElementById("htmlDocContent") as HTMLIFrameElement;
        var _iFrameContent = _iFrame ? _iFrame.contentWindow : null;
        var _doc = (_iFrameContent && _iFrameContent.document) ? _iFrameContent.document : null;

        // The report preview must be fully loaded before it can be downloaded.
        if (!_doc || !_doc.body || !_doc.body.innerHTML.trim()) {
          this.ShowHideLoader(false);
          alert("The report is still loading. Please wait for the preview to appear, then click Download again.");
          return;
        }

        // Prefer the legacy wrapper element when present; otherwise capture the
        // full HTML document so all pages/sections and their CSS are included.
        var _wrapper = _doc.getElementById("AppraisalReportHtml") as HTMLElement;
        OuterHTML = (_wrapper ? _wrapper.outerHTML : _doc.documentElement.outerHTML).replace(/\n/g, "").replace(/\t/g, "");
      }
    } catch (e) {
      console.error("Error reading the report preview content. Error : ", e);
      this.ShowHideLoader(false);
      alert("Unable to read the report preview. Please reload the report and try again.");
      return;
    }

    let ApiClint = new ApiClientService(this.httpClient);

    var ReportInput = {
      ReportID: reportType,
      AddressID: this.AddressID,
      UserID: this.objsessionHelper.UserDetail.UserID,
      HTMLContent: OuterHTML
    };

    ApiClint.PostAsJsonAsyn("/ReportWriter/DownloadEditedReport", ReportInput)
      .subscribe(
        Response => {
          try {
            let res: any = Response;
            if (res != "" && res != undefined) {
              let reportInfo = JSON.parse(res);
              this.triggerDownload(reportInfo.base64, reportInfo.FileName);
              this.cdRef.detectChanges();
            } else {
              alert("No report content was returned to download. Please try again.");
            }
          } catch (e) {
            console.error("Error processing Download Edited Report response. Error : ", e);
            alert("Unable to Download Edited Report");
          } finally {
            this.ShowHideLoader(false);
          }
        },
        error => {
          console.log("Error occured while Download Edited Report. Error : " + error);
          alert("Unable to Download Edited Report");
          this.ShowHideLoader(false);
        }
      );

    // var _LocationInfo = this.GetSpanContent("LocationInfo");

    // var _SiteDescriptionInfo = this.GetSpanContent("SiteDescriptionInfo");
    // var _ImprovementDescriptionInfo = this.GetSpanContent("ImprovementDescriptionInfo");
    // var _FloodPlainInfo = this.GetSpanContent("FloodPlainInfo");
    // var _OwnershipHistoryInfo = this.GetSpanContent("OwnershipHistoryInfo");

    // var ReportInput = {
    //   ReportID: reportType,
    //   AddressID: this.AddressID,
    //   UserID: this.objsessionHelper.UserDetail.UserID,
    //   LocationInfo: _LocationInfo,
    //   SiteDescriptionInfo: _SiteDescriptionInfo,
    //   ImprovementDescriptionInfo: _ImprovementDescriptionInfo,
    //   FloodPlainInfo: _FloodPlainInfo,
    //   OwnershipHistoryInfo: _OwnershipHistoryInfo
    // };

    // if (reportType == '1') {
    //   var _PurposeOfAppraisalInfo = this.GetSpanContent("PurposeOfAppraisalInfo");
    //   ReportInput["PurposeOfAppraisalInfo"] = _PurposeOfAppraisalInfo;
    // }
    // else {
    //   var _PurposeOfEvaluationInfo = this.GetSpanContent("PurposeOfEvaluationInfo");
    //   ReportInput["PurposeOfEvaluationInfo"] = _PurposeOfEvaluationInfo;
    // }

    // let ApiClint = new ApiClientService(this.httpClient);

    // ApiClint.PostAsJsonAsyn("/ReportWriter/GenerateEditedReport", ReportInput)
    //   .subscribe(
    //     Response => {
    //       let res: any = Response;
    //       let source: any = res;
    //       let reportInfo = JSON.parse(source);
    //       const link = document.createElement("a");
    //       link.href = reportInfo.base64;
    //       link.download = reportInfo.FileName;
    //       link.click();

    //       this.cdRef.detectChanges();
    //       this.ShowHideLoader(false);
    //     },
    //     error => {
    //       console.log("Error occured while Generating Edited Report. Error : " + error);
    //       alert("Unable to Generate Edited Report");
    //       this.ShowHideLoader(false);
    //     }
    //   );

  }

  saveAndPreview() {
    this.SaveDetailedReportWriter('Preview');
  }

  PreviewReport() {
    this.ShowHideLoader(true);
    var reportType = (document.getElementById("FTR_ReportFormat") as HTMLInputElement).value.toString();

    // if (reportType != "1") {
    //   alert("Please select appraisal report type to preview report");
    //   this.ShowHideLoader(false);
    //   return;
    // }

    switch (reportType) {
      case "1": this.ReportType = "AppraisalReport.pdf";
        break;
      // case "2": this.ReportType = "NonAppraisalReport - With Site Visit.pdf";
      //   break;
      // case "3": this.ReportType = "NonAppraisalReport.pdf";
      //   break;
    }

    var fileName = (document.getElementById("FTR_JobNumber") as HTMLInputElement).value;
    this.ReportType = fileName + "_" + this.ReportType;

    var ReportInput = {
      ReportID: reportType,
      AddressID: this.AddressID,
      UserID: this.objsessionHelper.UserDetail.UserID
    };

    this.cdRef.detectChanges();

    let ApiClint = new ApiClientService(this.httpClient);
    ApiClint.PostAsJsonAsyn("/ReportWriter/PreviewReport", ReportInput)
      .subscribe(
        Response => {
          let res: any = Response;
          this.ShowHideLoader(false);
          this.downloadEdReport = true;

          res = res.replace(/\\n/g, '');
          res = res.replace(/\\r"/g, '');
          res = res.replace(/\\/g, '');
          res = res.replace(/\"/g, '"');

          var _iframe = document.getElementById("htmlDocContent") as HTMLIFrameElement;
          _iframe.srcdoc = res;

          // (document.getElementById("htmlDocContent") as HTMLIFrameElement).src = res;

          this.cdRef.detectChanges();
        },
        error => {
          console.log("Error occured while Previewing Report. Error : " + error);
          alert("Unable to Preview Report");
          this.ShowHideLoader(false);
        });
  }


  GenerateReport() {

    this.ShowHideLoader(true);
    var reportType = (document.getElementById("FTR_ReportFormat") as HTMLInputElement).value;

    if (reportType == "0") {
      alert("please select a report type");
      this.ShowHideLoader(false);
      return;
    }

    switch (reportType) {
      case "1": this.ReportType = "AppraisalReport.pdf";
        break;
      case "2": this.ReportType = "NonAppraisalReport - With Site Visit.pdf";
        break;
      case "3": this.ReportType = "NonAppraisalReport.pdf";
        break;
    }

    var fileName = (document.getElementById("FTR_JobNumber") as HTMLInputElement).value;
    this.ReportType = fileName + "_" + this.ReportType;

    var ReportInput = {
      ReportID: reportType,
      AddressID: this.AddressID,
      UserID: this.objsessionHelper.UserDetail.UserID
    };

    let ApiClint = new ApiClientService(this.httpClient);

    ApiClint.PostAsJsonAsyn("/ReportWriter/GenerateReport", ReportInput)
      .subscribe(
        Response => {

          let res: any = Response;

          console.log("Generate Report Response : ", Response);
          let source: any = res;

          if (source != "") {
            let reportInfo = JSON.parse(source);

            // if (task == "Generate") {
            //   var elemR = (document.getElementById("pdfReportViewer") as HTMLElement);
            //   elemR.style.display = "block";
            //   (document.getElementById("desc") as HTMLSpanElement).style.display = "none";
            //   this.pdfReportSource = reportInfo.base64;
            // } else {
            this.triggerDownload(reportInfo.base64, reportInfo.FileName);
            this.cdRef.detectChanges();
            // }
          }
          else {
            alert("Unable to generate report.\nPlease check all the required values are provided for report generation.");
          }
          this.cdRef.detectChanges();
          this.ShowHideLoader(false);
        },
        error => {
          console.log("Unable to Generate Report. Error : " + error);
          alert("Unable to Generate Report");
          this.ShowHideLoader(false);
        }
      );
  }

  setDropDownValues(val, key) {
    this.DetailedReportWriter.controls[key].setValue(val);

    // var e = (document.getElementById(key)) as HTMLSelectElement;
    // var sel = e.selectedIndex;
    // var opt = e.options[sel];
    // var CurValue = (<HTMLSelectElement><unknown>opt).value;
    // var CurText = (<HTMLSelectElement><unknown>opt).textContent;

    // (document.getElementById("select2-" + key + "-container") as HTMLSpanElement).innerText = opt.innerText;

    $("#" + key).val(val).trigger('change.select2');
  }

  setPhotoProps(idd, cvp, btn) {

    var defaultIcon = this.fileImage;

    var fileDetails = this.GetImage(cvp.Photo.split(';')[0].split(':')[1]);

    var re = /(?:\.([^.]+))?$/;
    var extn = re.exec(cvp.PhotoPath)[1];
    var fileDetails = this.GetImage(extn);
    var type = fileDetails["fileType"];

    if (type != "img") {
      (document.getElementById(idd + 'UploadFile') as HTMLImageElement).src
        = type == "" ? defaultIcon : type;
    } else {
      var img = (document.getElementById(idd + 'UploadFile') as HTMLImageElement);
      if (cvp.PhotoPath == "") {
        img.src = defaultIcon;
      } else if (/\.(heic|heif)$/i.test(cvp.PhotoPath)) {
        img.src = defaultIcon;
        fetch(cvp.PhotoPath)
          .then(r => r.blob())
          .then(blob => (window as any).heic2any ? (window as any).heic2any({ blob, toType: 'image/jpeg' }) : Promise.reject())
          .then((result: Blob) => { img.src = URL.createObjectURL(result); this.cdRef.detectChanges(); })
          .catch(() => { img.src = defaultIcon; });
      } else {
        img.src = cvp.PhotoPath;
      }
    }

    (document.getElementById(idd) as HTMLInputElement).src = cvp.PhotoPath;

    if (cvp.PhotoPath != "") {
      (document.getElementById(idd + "Lbl") as HTMLElement).textContent = cvp.PhotoName;

      var modal = document.getElementById(idd + 'UploadFile') as HTMLImageElement;
      modal.setAttribute("data-bs-target", "#photoModal");
      // modal.setAttribute("data-bs-target", "#ImageEditorModal");
      modal.setAttribute("data-bs-toggle", "modal");
      modal.addEventListener('click', () => {
        this.ViewPic(idd, fileDetails["modalViewer"], cvp.PhotoName);
      });
      var fileFor = document.getElementById(idd + 'Photo') as HTMLLabelElement;
      fileFor.removeAttribute("for");

      (document.getElementById(idd + "Delete") as HTMLLabelElement).style.display = "block";
    }


    if (btn != null) {
      var desc = (document.getElementById(idd + "Description") as HTMLInputElement);
      desc.value = cvp.PhotoDescription;
      //(document.getElementById(idd + "addPhoto") as HTMLButtonElement).style.display = btn ? "block" : "none";
      //(document.getElementById(idd + "removePhoto") as HTMLButtonElement).style.display = !btn ? "block" : "none";
      this.cdRef.detectChanges();
    }

    this.cdRef.detectChanges();
  }

  setTaxRecordProps(idd, cvp, btn) {
    try {
      var defaultIcon = this.fileImage;

      var fileDetails = this.GetImage(cvp.TaxRecordSrc.split(';')[0].split(':')[1]);

      var re = /(?:\.([^.]+))?$/;
      var extn = re.exec(cvp.TaxRecordSrc)[1];
      var fileDetails = this.GetImage(extn);
      var type = fileDetails["fileType"];

      if (type != "img") {
        (document.getElementById(idd + 'UploadFile') as HTMLImageElement).src
          = type == "" ? defaultIcon : type;
      } else {
        var img = (document.getElementById(idd + 'UploadFile') as HTMLImageElement);
        img.src = cvp.TaxRecordSrc == "" ? defaultIcon : cvp.TaxRecordSrc;
      }

      (document.getElementById(idd) as HTMLInputElement).src = cvp.TaxRecordSrc;

      if (cvp.TaxRecordSrc != "") {
        (document.getElementById(idd + "Lbl") as HTMLElement).textContent = cvp.TaxRecordFileName;

        var modal = document.getElementById(idd + 'UploadFile') as HTMLImageElement;
        modal.setAttribute("data-bs-target", fileDetails["modalViewer"]);
        modal.setAttribute("data-bs-toggle", "modal");
        modal.addEventListener('click', () => {
          this.ViewPic(idd, fileDetails["modalViewer"], cvp.TaxRecordFileName);
        });
        var fileFor = document.getElementById(idd + 'Photo') as HTMLLabelElement;
        fileFor.removeAttribute("for");

        (document.getElementById(idd + "Delete") as HTMLLabelElement).style.display = "block";
      }

      this.cdRef.detectChanges();
    }
    catch (ex) {
    }
  }

  setFloodMapProps(idd, cvp, btn) {
    try {
      var defaultIcon = this.fileImage;

      var fileDetails = this.GetImage(cvp.FloodMapSrc.split(';')[0].split(':')[1]);

      var re = /(?:\.([^.]+))?$/;
      var extn = re.exec(cvp.FloodMapSrc)[1];
      var fileDetails = this.GetImage(extn);
      var type = fileDetails["fileType"];

      if (type != "img") {
        (document.getElementById(idd + 'UploadFile') as HTMLImageElement).src
          = type == "" ? defaultIcon : type;
      } else {
        var img = (document.getElementById(idd + 'UploadFile') as HTMLImageElement);
        img.src = cvp.FloodMapSrc == "" ? defaultIcon : cvp.FloodMapSrc;
      }

      (document.getElementById(idd) as HTMLInputElement).src = cvp.FloodMapSrc;

      if (cvp.FloodMapSrc != "") {
        (document.getElementById(idd + "Lbl") as HTMLElement).textContent = cvp.FloodMapFileName;

        var modal = document.getElementById(idd + 'UploadFile') as HTMLImageElement;
        modal.setAttribute("data-bs-target", fileDetails["modalViewer"]);
        modal.setAttribute("data-bs-toggle", "modal");
        modal.addEventListener('click', () => {
          this.ViewPic(idd, fileDetails["modalViewer"], cvp.FloodMapFileName);
        });
        var fileFor = document.getElementById(idd + 'Photo') as HTMLLabelElement;
        fileFor.removeAttribute("for");

        (document.getElementById(idd + "Delete") as HTMLLabelElement).style.display = "block";
      }

      this.cdRef.detectChanges();
    }
    catch (ex) {
    }
  }
  setGISMapProps(idd, cvp, btn) {
    try {
      var defaultIcon = this.fileImage;

      var fileDetails = this.GetImage(cvp.GISMapSrc.split(';')[0].split(':')[1]);

      var re = /(?:\.([^.]+))?$/;
      var extn = re.exec(cvp.GISMapSrc)[1];
      var fileDetails = this.GetImage(extn);
      var type = fileDetails["fileType"];

      if (type != "img") {
        (document.getElementById(idd + 'UploadFile') as HTMLImageElement).src
          = type == "" ? defaultIcon : type;
      } else {
        var img = (document.getElementById(idd + 'UploadFile') as HTMLImageElement);
        img.src = cvp.GISMapSrc == "" ? defaultIcon : cvp.GISMapSrc;
      }

      (document.getElementById(idd) as HTMLInputElement).src = cvp.GISMapSrc;

      if (cvp.GISMapSrc != "") {
        (document.getElementById(idd + "Lbl") as HTMLElement).textContent = cvp.GISMapFileName;

        var modal = document.getElementById(idd + 'UploadFile') as HTMLImageElement;
        modal.setAttribute("data-bs-target", fileDetails["modalViewer"]);
        modal.setAttribute("data-bs-toggle", "modal");
        modal.addEventListener('click', () => {
          this.ViewPic(idd, fileDetails["modalViewer"], cvp.GISMapFileName);
        });
        var fileFor = document.getElementById(idd + 'Photo') as HTMLLabelElement;
        fileFor.removeAttribute("for");

        (document.getElementById(idd + "Delete") as HTMLLabelElement).style.display = "block";
      }

      this.cdRef.detectChanges();
    }
    catch (ex) {
    }
  }

  setExcelProps(idd, cvp, btn) {
    try {
      var defaultIcon = this.fileImage;

      var fileDetails = this.GetImage(cvp.ExcelSrc.split(';')[0].split(':')[1]);

      var re = /(?:\.([^.]+))?$/;
      var extn = re.exec(cvp.ExcelSrc)[1];
      var fileDetails = this.GetImage(extn);
      var type = fileDetails["fileType"];

      if (type != "img") {
        (document.getElementById(idd + 'UploadFile') as HTMLImageElement).src
          = type == "" ? defaultIcon : type;
      } else {
        var img = (document.getElementById(idd + 'UploadFile') as HTMLImageElement);
        img.src = cvp.ExcelSrc == "" ? defaultIcon : cvp.ExcelSrc;
      }

      (document.getElementById(idd) as HTMLInputElement).src = cvp.ExcelSrc;

      if (cvp.ExcelSrc != "") {
        (document.getElementById(idd + "Lbl") as HTMLElement).textContent = cvp.ExcelFileName;

        var modal = document.getElementById(idd + 'UploadFile') as HTMLImageElement;
        modal.setAttribute("data-bs-target", fileDetails["modalViewer"]);
        modal.setAttribute("data-bs-toggle", "modal");
        modal.addEventListener('click', () => {
          this.ViewPic(idd, fileDetails["modalViewer"], cvp.ExcelFileName);
        });
        var fileFor = document.getElementById(idd + 'Photo') as HTMLLabelElement;
        fileFor.removeAttribute("for");

        (document.getElementById(idd + "Delete") as HTMLLabelElement).style.display = "block";
      }

      this.cdRef.detectChanges();
    }
    catch (ex) {
    }
  }

  GetAllStates() {
    this.ApiClint.GetAsyn("/ReportWriter/GetAllStates")
      .subscribe(
        Response => {
          let res: any = Response;
          this.States = res;
        },
        error => {
          console.log(error);
          this.ErrorLabel = true;
        }
      );
  }

  SaveDetailedReportWriter(action) {
    // if (!this.validateAllFormFields(this.DetailedReportWriter)) {
    //   return false;
    // }
    //if (this.DetailedReportWriter.valid) {
    this.ShowHideLoader(true);
    var reportInfo = new DetailedReportWriter();

    var error = [];

    reportInfo["FTR_UserID"] = this.objsessionHelper.UserDetail.UserID;
    reportInfo["FTR_AddressID"] = this.AddressID;
    var re = /(?:\.([^.]+))?$/;

    try {
      Object.keys(this.DetailedReportWriter.controls).forEach(key => {
        try {
          if (key == "FTR_InvoiceEngagementLetter" || key == "FTR_AppraiserLicenseCopy" || key == "FTR_AppraiserCredentials"
            //|| key == "FTR_SignatureCopy"
            || key == "FTR_AreaMap" || key == "FTR_GISMap" || key == "FTR_TaxRecord" //|| key == "FTR_IRSDividers"
            || key == "FTR_FloodMap")// || key == "FTR_ParcelDetails") 
          {
            var idd = this.getUploadId(key);
            if (idd != "") {
              var label = (document.getElementById(idd + "Lbl") as HTMLElement).textContent;
              //var _src = (document.getElementById(idd + 'UploadFile') as HTMLImageElement).src;
              var _src = (document.getElementById(idd) as HTMLImageElement).src;
              if (_src != "") {
                reportInfo[key] = _src;
                reportInfo[key + "Name"] = label;
              } else {
                error.push(key);
                this.errorInvoice = true;
              }
            }
            this.cdRef.detectChanges();
          }
          else {
            if (key == "FTR_DateOfReport" || key == "FTR_DateofSiteVisit" || key == "FTR_FloodMapdate"
              || (key == "FTR_PrimaryEffectiveDate" && this.IsAcquisition)
            ) {
              var dat = (document.getElementById(key) as HTMLInputElement).value;
              if (dat != null && dat != "" && dat != undefined) {
                reportInfo[key] = (document.getElementById(key) as HTMLInputElement).value;
              }
              reportInfo[key] = dat;
            }
            else if (key == "FTR_EffectiveDate") {
              var effDates = [];
              if (!this.IsAcquisition || this.APlusTI) {
                (this.DetailedReportWriter.get('FTR_EffectiveDate') as FormArray).controls.forEach(element => {
                  if (element.value.FTR_EffectiveDate != null
                    && element.value.FTR_EffectiveDate != ""
                    && element.value.FTR_EffectiveDate != undefined) {
                    var effDt = (document.getElementById(element.value.effDateId) as HTMLInputElement).value;
                    var elemDepB = (document.getElementById(element.value.depBasisId) as HTMLInputElement)
                    var depBasis = elemDepB ? (document.getElementById(element.value.depBasisId) as HTMLInputElement).value : "";

                    effDates.push('"' + effDt + '|' + depBasis + '"');
                  }
                });
              }
              reportInfo["FTR_EffectiveDates"] = "[" + effDates.toString() + "]";
            }
            else if (key == "FTR_CoverPagePhoto") {

              var _src = (document.getElementById("coverPagePhoto") as HTMLInputElement).src;
              //var photoDesc = document.getElementById("FTR_CoverPagePhotoDescription") as HTMLInputElement;

              var label = (document.getElementById("coverPagePhotoLbl") as HTMLElement).textContent;

              if (_src != "") {
                var phto = new PhotoInfo();
                phto.UserID = this.objsessionHelper.UserDetail.UserID;
                phto.AddressId = this.AddressID;
                phto.Photo = _src;
                phto.PhotoName = label;
                //phto.PhotoDescription = photoDesc.value;
                phto.PhotoType = "COVER"

                reportInfo["FTR_OtherPhotoInfo"].push(phto);
              }
            }
            else if (key == "FTR_OtherPhotos") {
              (this.DetailedReportWriter.get('FTR_OtherPhotos') as FormArray).controls.forEach(element => {
                var _src = (document.getElementById(element.value.id) as HTMLInputElement).src;
                var photoDesc = document.getElementById(element.value.photoDesc) as HTMLInputElement;

                var label = (document.getElementById(element.value.id + "Lbl") as HTMLElement).textContent;
                var phto = new PhotoInfo();
                phto.UserID = this.objsessionHelper.UserDetail.UserID;
                phto.AddressId = this.AddressID;
                phto.Photo = _src;
                phto.PhotoName = label;
                phto.PhotoDescription = photoDesc.value;
                phto.PhotoType = "OTHER"

                reportInfo["FTR_OtherPhotoInfo"].push(phto);
              });
            }
            else if (key == "FTR_MultiTaxRecord") {
              (this.DetailedReportWriter.get('FTR_MultiTaxRecord') as FormArray).controls.forEach(element => {
                var _src = (document.getElementById(element.value.TaxRecordId) as HTMLInputElement).src;
                var _extn = re.exec(_src)[1];
                if (_extn != undefined) {

                  var label = (document.getElementById(element.value.TaxRecordLblId) as HTMLElement).textContent;

                  var txRec = new TaxRecordInfo();
                  txRec.UserID = this.objsessionHelper.UserDetail.UserID;
                  txRec.AddressId = this.AddressID;
                  txRec.TaxRecordSrc = _src;
                  txRec.TaxRecordFileName = label;
                  txRec.UploadedDate = this.uploadDates[element.value.TaxRecordId] || '';

                  reportInfo["FTR_MultiTaxRecordInfo"].push(txRec);
                }
              });
                }
            else if (key == "FTR_MultiGISMap") {
              (this.DetailedReportWriter.get('FTR_MultiGISMap') as FormArray).controls.forEach(element => {
                var _src = (document.getElementById(element.value.GISMapId) as HTMLInputElement).src;
                var _extn = re.exec(_src)[1];
                if (_extn != undefined) {

                  var label = (document.getElementById(element.value.GISMapLblId) as HTMLElement).textContent;

                  var gisMap = new GISMapInfo();
                  gisMap.UserID = this.objsessionHelper.UserDetail.UserID;
                  gisMap.AddressId = this.AddressID;
                  gisMap.GISMapSrc = _src;
                  gisMap.GISMapFileName = label;
                  gisMap.UploadedDate = this.uploadDates[element.value.GISMapId] || '';

                  reportInfo["FTR_MultiGISMapInfo"].push(gisMap);
                        }
              });
                }
            else if (key == "FTR_MultiFloodMap") {
              (this.DetailedReportWriter.get('FTR_MultiFloodMap') as FormArray).controls.forEach(element => {
                var _src = (document.getElementById(element.value.FloodMapId) as HTMLInputElement).src;
                var _extn = re.exec(_src)[1];
                if (_extn != undefined) {

                  var label = (document.getElementById(element.value.FloodMapLblId) as HTMLElement).textContent;

                  var txRec = new FloodMapInfo();
                  txRec.UserID = this.objsessionHelper.UserDetail.UserID;
                  txRec.AddressId = this.AddressID;
                  txRec.FloodMapSrc = _src;
                  txRec.FloodMapFileName = label;
                  txRec.UploadedDate = this.uploadDates[element.value.FloodMapId] || '';

                  reportInfo["FTR_MultiFloodMapInfo"].push(txRec);
                }
              });
                }
            else if (key == "FTR_MultipleExcel") {
              reportInfo["FTR_MultipleExcelInfo"] = [];
              (this.DetailedReportWriter.get('FTR_MultipleExcel') as FormArray).controls.forEach(element => {
                var _src = (document.getElementById(element.value.ExcelId) as HTMLInputElement).src;
                var _extn = re.exec(_src)[1];
                if (_extn != undefined) {
                  var label = (document.getElementById(element.value.ExcelLblId) as HTMLElement).textContent;

                  var exlInf = new ExcelUploadInfo();
                  exlInf.UserID = this.objsessionHelper.UserDetail.UserID;
                  exlInf.AddressId = this.AddressID;
                  exlInf.ExcelSrc = _src;
                  exlInf.ExcelFileName = label;

                  var _jobNum = (document.getElementById(element.value.ExcelId + "JobNo") as HTMLElement).textContent;
                  var _prepFor = (document.getElementById(element.value.ExcelId + "PreparedFor") as HTMLElement).textContent;
                  var _inServDt = (document.getElementById(element.value.ExcelId + "InServiceDate") as HTMLElement).textContent;
                  var _yrBuilt = (document.getElementById(element.value.ExcelId + "YearBuilt") as HTMLElement).textContent;

                  exlInf.JobNo = _jobNum;
                  exlInf.PreparedFor = _prepFor;
                  exlInf.InServiceDate = _inServDt;
                  exlInf.YearBuilt = _yrBuilt;
                  exlInf.ExcelTemplateType = element.value.ExcelTemplateType || '';
                  exlInf.UploadedDate = this.uploadDates[element.value.ExcelId] || '';

                  var _excelKey = element.value.ExcelId;
                  if (this.multipleExcelValues[_excelKey]) {
                    exlInf.Excel5YearValue = this.multipleExcelValues[_excelKey].y5;
                    exlInf.Excel7YearValue = this.multipleExcelValues[_excelKey].y7;
                    exlInf.Excel15YearValue = this.multipleExcelValues[_excelKey].y15;
                  }

                  reportInfo["FTR_MultipleExcelInfo"].push(exlInf);
                }
              });
                }
            else if (key == "FTR_ReportFormat") {
              reportInfo["FTR_ReportFormat"] = (document.getElementById("FTR_ReportFormat") as HTMLInputElement).value;
            }
            else if (key == "FTR_ReportType") {
              reportInfo["FTR_ReportType"] = (document.getElementById("FTR_ReportType") as HTMLInputElement).value;
            }
            else if (this.showTIYearDD && key == "FTR_TIYear") {
              reportInfo["FTR_TIYear"] = (document.getElementById("FTR_TIYear") as HTMLInputElement).value;
            }
            else if (key == "FTR_SalesPerson") {
              reportInfo["FTR_SalesPerson"] = (document.getElementById("FTR_SalesPerson") as HTMLInputElement).value;
            }
            else if (key == "FTR_Salution01") {
              reportInfo["FTR_Salution01"] = (document.getElementById("FTR_Salution01") as HTMLInputElement).value;
            } else if (key == "FTR_Salution02") {
              reportInfo["FTR_Salution02"] = (document.getElementById("FTR_Salution02") as HTMLInputElement).value;
            } else if (key == "FTR_IRSIndustryType") {
              reportInfo["FTR_IRSIndustryType"] = (document.getElementById("FTR_IRSIndustryType") as HTMLInputElement).value;
            } else if (key == "FTR_PropertyType") {
              reportInfo["FTR_PropertyType"] = (document.getElementById("FTR_PropertyType") as HTMLInputElement).value;
            } else if (key == "FTR_CostSegregationSpecialist") {
              reportInfo["FTR_CostSegregationSpecialist"] = (document.getElementById("FTR_CostSegregationSpecialist") as HTMLInputElement).value;
            } else if (key == "FTR_FloodZoneDescription") {
              reportInfo["FTR_FloodZoneDescription"] = (document.getElementById("FTR_FloodZoneDescription") as HTMLInputElement).value;
            } else if (key == "FTR_FloodMapZone") {
              reportInfo["FTR_FloodMapZone"] = (document.getElementById("FTR_FloodMapZone") as HTMLInputElement).value;
            } else if (key == "FTR_Estate") {
              var val = (document.getElementById("FTR_Estate") as HTMLInputElement).value;
              reportInfo["FTR_Estate"] = val == null || val == "" ? 0 : parseFloat(val);
            } else if (key == "FTR_ProposalID") {
              reportInfo["FTR_ProposalID"] = (document.getElementById("FTR_ProposalID") as HTMLInputElement).value;
            } else if (key == "FTR_NewProposalID") {
              reportInfo["FTR_NewProposalID"] = (document.getElementById("FTR_NewProposalID") as HTMLInputElement).value;
            } else if (key == "FTR_State") {
              //reportInfo["FTR_State"] = (document.getElementById("FTR_State") as HTMLInputElement).value;
              reportInfo["FTR_State"] = String(this.ClientStates[0].StateID);
            } else if (key == "FTR_City") {
              //reportInfo["FTR_City"] = (document.getElementById("FTR_City") as HTMLInputElement).value;
              const city: any = this.DetailedReportWriter.get('FTR_City').value;
              if (city.CityID) { reportInfo["FTR_City"] = city.CityID; }
              else {
                reportInfo["FTR_City"] = city.CityID;
              }
            } else if (key == "FTR_PointofContactAccompanied") {
              reportInfo["FTR_PointofContactAccompanied"] = (document.getElementById("FTR_PointofContactAccompanied") as HTMLInputElement).value;
            } else if (key == "FTR_Appraiser") {
              reportInfo["FTR_Appraiser"] = (document.getElementById("FTR_Appraiser") as HTMLInputElement).value;
            } else if (key == "FTR_AppraiserState") {
              reportInfo["FTR_AppraiserState"] = (document.getElementById("FTR_AppraiserState") as HTMLInputElement).value;
            } else if (key == "FTR_AppraiserVistedthesite") {
              reportInfo["FTR_AppraiserVistedthesite"] = (document.getElementById("FTR_AppraiserVistedthesite") as HTMLInputElement).value;
            } else if (key == "FTR_StatePropInfo") {
              //reportInfo["FTR_StatePropInfo"] = (document.getElementById("FTR_StatePropInfo") as HTMLInputElement).value;
              reportInfo["FTR_StatePropInfo"] = String(this.States[0].StateID);
            } else if (key == "FTR_CityPropInfo") {
              const city: any = this.DetailedReportWriter.get('FTR_CityPropInfo').value;
              if (city.CityID) { reportInfo["FTR_CityPropInfo"] = city.CityID; }
              else {
                reportInfo["FTR_CityPropInfo"] = city.CityID;
              }
              //  reportInfo["FTR_CityPropInfo"] = (document.getElementById("FTR_CityPropInfo") as HTMLInputElement).value;
            } else if (key == "FTR_AccountNumber") {
              reportInfo["FTR_AccountNumber"] = (document.getElementById("FTR_AccountNumber") as HTMLInputElement).value;
            } else if (key == "FTR_LandAreaSqft") {
              var val = (document.getElementById("FTR_LandAreaSqft") as HTMLInputElement).value;
              reportInfo["FTR_LandAreaSqft"] = val == null || val == "" ? 0 : parseFloat(val);
            } else if (key == "FTR_LandAreaAcres") {
              var val = (document.getElementById("FTR_LandAreaAcres") as HTMLInputElement).value;
              reportInfo["FTR_LandAreaAcres"] = val == null || val == "" ? 0 : parseFloat(val);
            } else if (key == "FTR_BuildingAreaSqft") {
              var val = (document.getElementById("FTR_BuildingAreaSqft") as HTMLInputElement).value;
              reportInfo["FTR_BuildingAreaSqft"] = val == null || val == "" ? 0 : parseFloat(val);
            }

            else if (key == "FTR_PurchasePrice") {
              if (this.IsAcquisition) {
                var val = (document.getElementById("FTR_PurchasePrice") as HTMLInputElement).value;
                reportInfo["FTR_PurchasePrice"] = val == null || val == "" ? 0 : parseFloat(val);
              }
            }
            else if (key == "FTR_LandBasics") {
              if (this.IsAcquisition) {
                var vall = this.DetailedReportWriter.get("FTR_LandBasics").value;
                (reportInfo as any)[key] = vall == null || vall == "" ? "" : vall;
              }
            }

            else if (key == "FTR_UndevelopedLand") {
              reportInfo["FTR_UndevelopedLand"] = (document.getElementById("FTR_UndevelopedLand") as HTMLInputElement).value;
            }
            else {
              var vall2 = this.DetailedReportWriter.get(key).value;
              (reportInfo as any)[key] = vall2 == null || vall2 == "" ? "" : vall2;
            }
          }
        } catch (e) {
          console.log("Error in key :" + key + " - " + e);
        }
      });
    } catch (e) {
      alert("Unable to save record");
      this.ShowHideLoader(false);
      return;
    }

    reportInfo["FTR_MainPhotos"] = JSON.stringify(reportInfo["FTR_OtherPhotoInfo"]);

    reportInfo["FTR_MultiTaxRecord"] = JSON.stringify(reportInfo["FTR_MultiTaxRecordInfo"]);

    reportInfo["FTR_MultiGISMap"] = JSON.stringify(reportInfo["FTR_MultiGISMapInfo"]);

    reportInfo["FTR_MultiFloodMap"] = JSON.stringify(reportInfo["FTR_MultiFloodMapInfo"]);

    reportInfo["FTR_MultipleExcel"] = JSON.stringify(reportInfo["FTR_MultipleExcelInfo"]);

    var yearElem = document.getElementById("FTR_YearBuilt") as HTMLInputElement;
    reportInfo["FTR_YearBuilt"] = yearElem.value;

    //reportInfo["FTR_SignatureType"] = $('input[name="SignatureType"]:checked').val();

    //reportInfo["FTR_Exchange"] = (document.getElementById("FTR_Exchange") as HTMLSelectElement).value;
    reportInfo["FTR_Region"] = (document.getElementById("FTR_Region") as HTMLSelectElement).value;
    reportInfo["FTR_TotalnumberofFloors"] = (document.getElementById("FTR_TotalnumberofFloors") as HTMLInputElement).value;

    if (this.TIExcelData) {
      reportInfo["TI_ExcelData"] = JSON.stringify(this.TIExcelData);

      let tiEffective: string = "";
      if (this.TIExcelData.TI_EffectiveDate) {
        tiEffective = this.TIExcelData.TI_EffectiveDate;
      } else if (this.TIExcelData.TI_EffectiveDates) {
        tiEffective = Array.isArray(this.TIExcelData.TI_EffectiveDates)
          ? this.TIExcelData.TI_EffectiveDates.join(", ")
          : this.TIExcelData.TI_EffectiveDates.toString();
      }

      if (tiEffective && tiEffective.trim() !== "") {
        reportInfo["TIEffectiveDate"] = " and " + tiEffective.trim();
      }
    }

    reportInfo["FTR_Excel5YearValueConclusion"] = this.acquisitionExcelConclusions.y5;
    reportInfo["FTR_Excel7YearValueConclusion"] = this.acquisitionExcelConclusions.y7;
    reportInfo["FTR_Excel15YearValueConclusion"] = this.acquisitionExcelConclusions.y15;

    reportInfo["TI_Excel5YearValueConclusion"] = this.tiExcelConclusions.y5;
    reportInfo["TI_Excel7YearValueConclusion"] = this.tiExcelConclusions.y7;
    reportInfo["TI_Excel15YearValueConclusion"] = this.tiExcelConclusions.y15;

    reportInfo["FTR_Combined5YearValueConclusion"] = this.combinedExcelConclusions.y5;
    reportInfo["FTR_Combined7YearValueConclusion"] = this.combinedExcelConclusions.y7;
    reportInfo["FTR_Combined15YearValueConclusion"] = this.combinedExcelConclusions.y15;

    if (!reportInfo["TIEffectiveDate"] || reportInfo["TIEffectiveDate"] == "") {
      const effDates = (this.DetailedReportWriter.get('FTR_EffectiveDate') as FormArray).controls
        .map(element => {
          const id = element.value.effDateId;
          const input = document.getElementById(id) as HTMLInputElement;
          return input ? input.value : null;
        })
        .filter(value => value != null && value.toString().trim() !== "");

      if (effDates.length > 0) {
        reportInfo["TIEffectiveDate"] = " and " + effDates.join(", ");
      }
    }

    // console.log("EffectiveDate : ", reportInfo["TIEffectiveDate"]);

    let ApiClint = new ApiClientService(this.httpClient);

    ApiClint.PostAsJsonAsyn("/ReportWriter/SaveDetailedReportWriter", reportInfo)
      .subscribe(
        Response => {
          let res: any = Response;
          if (res == 1) {
            if (action == "Generate") {
              this.GenerateReport();
            }
            else if (action == "Preview") {
              this.PreviewReport();
            }
            else {
              this.ShowHideLoader(false);
              this.DetailedReportWriter.markAsPristine();
              this.showToast("Data Saved Successfully");
            }
          } else {
            alert("Unable to save changes. Please try again.");
            this.ShowHideLoader(false);
          }
        },
        error => {
          console.log(error);
          alert("Unable to save changes");
          // document.getElementById("modelText").innerText = "Unable to save data";
          // var image = (document.getElementById("modelImage") as HTMLImageElement);
          // image.src = this.redcrossmarkImage;
          // (document.getElementById("successModal") as HTMLDivElement).style.display = "block";
          this.ShowHideLoader(false);
        });
    // console.log('ReportInformation form submitted');
    // } else {
    //   this.validateAllFormFields(this.DetailedReportWriter);
    // }
  }

  selectSignatureType(eve) {
    this.signatureType = eve.value;
  }

  toAcre() {
    var sqft = (document.getElementById("FTR_LandAreaSqft") as HTMLInputElement).value;
    var acre = (parseFloat(sqft) / 43560).toFixed(4);
    this.DetailedReportWriter.get("FTR_LandAreaAcres")!.setValue(acre)
  }

  ChangePointOfContactValidation(flag) {
    var _POC = this.DetailedReportWriter.get("FTR_PointofContact");
    var _POCAcc = this.DetailedReportWriter.get("FTR_PointofContactAccompanied");

    if (flag) {
      _POC.setValidators([
        Validators.required
      ]);
    }
    else {
      _POC.clearValidators();
      _POC.setValidators([
        Validators.nullValidator
      ]);
    }
    _POC.updateValueAndValidity();

    if (flag) {
      _POCAcc.setValidators([
        Validators.required
      ]);
    }
    else {
      _POCAcc.clearValidators();
      _POCAcc.setValidators([
        Validators.nullValidator
      ]);
    }
    _POCAcc.updateValueAndValidity();

    // if (_POCAcc instanceof FormControl) {
    //   _POCAcc.markAsTouched({ onlySelf: true });
    // }
    if (_POC instanceof FormControl) {
      _POC.markAsTouched({ onlySelf: true });
    }

    var selElem = (document.getElementById("FTR_PointofContactAccompanied") as HTMLSelectElement);
    var nextSib = (selElem.nextElementSibling as HTMLSpanElement);
    var errMsg = (document.getElementById("errFTR_PointofContactAccompanied") as HTMLElement);

    var _dOSV = this.DetailedReportWriter.get("FTR_DateofSiteVisit");
    if (_dOSV.value != "" && selElem.value.trim() == "") {
      errMsg.style.display = "block";
      nextSib.classList.add("select2Border");
    } else {
      errMsg.style.display = "none";
      nextSib.classList.remove("select2Border");
    }
  }

  ChangeLandBasicsValidation() {
    var _vall = (document.getElementById("FTR_ReportType") as HTMLInputElement).value;

    const _landB = this.DetailedReportWriter.get("FTR_LandBasics")!;

    if (_vall != '2') {
      _landB.setValidators([
        Validators.required,
        Validators.pattern(/^-{0,1}\d*\.{0,1}\d+$/)
      ]);
    }
    else {
      _landB.clearValidators();
      _landB.setValidators([
        Validators.nullValidator,
        Validators.pattern(/^-{0,1}\d*\.{0,1}\d+$/)
      ]);
    }
    _landB.updateValueAndValidity();
  }

  ReportFormatValidation() {
    var _rFormat = (document.getElementById("FTR_ReportFormat") as HTMLSelectElement).value;
    this.ElementsForReportFormatValidation(_rFormat)
  }

  ElementsForReportFormatValidation(_rFormat) {
    var _elem = this.DetailedReportWriter.get("FTR_Appraiser");
    this.ChangeValidation(_elem, _rFormat);
    _elem = this.DetailedReportWriter.get("FTR_AppraiserState");
    this.ChangeValidation(_elem, _rFormat);
    _elem = this.DetailedReportWriter.get("FTR_AppraiserName");
    this.ChangeValidation(_elem, _rFormat);
    _elem = this.DetailedReportWriter.get("FTR_AppraiserLicenseNumber");
    this.ChangeValidation(_elem, _rFormat);
    _elem = this.DetailedReportWriter.get("FTR_AppraiserTitle");
    this.ChangeValidation(_elem, _rFormat);
    _elem = this.DetailedReportWriter.get("FTR_AppraiserVistedthesite");
    this.ChangeValidation(_elem, _rFormat);
    _elem = this.DetailedReportWriter.get("FTR_AppraiserLicenseCopy");
    this.ChangeValidation(_elem, _rFormat);
    _elem = this.DetailedReportWriter.get("FTR_AppraiserCredentials");
    this.ChangeValidation(_elem, _rFormat);
    _elem = this.DetailedReportWriter.get("FTR_DateofSiteVisit");
    this.ChangeDateOfSiteVisitValidation(_elem, _rFormat);
  }

  ChangeDateOfSiteVisitValidation(elem, _rFormat) {
    if (_rFormat == '1' || _rFormat == '2') {
      elem.setValidators([
        Validators.required
      ]);
    }
    else {
      elem.clearValidators();
      elem.setValidators([
        Validators.nullValidator
      ]);
    }
    elem.updateValueAndValidity();
  }

  ChangeValidation(elem, _rFormat) {
    if (_rFormat == '1') {
      elem.setValidators([
        Validators.required
      ]);
    }
    else {
      elem.clearValidators();
      elem.setValidators([
        Validators.nullValidator
      ]);
    }
    elem.updateValueAndValidity();
  }

  chosenMonthHandler(normlizedMonth, datepicker) {
    var tempDate = JSON.stringify(normlizedMonth).replace("\"", '').split("-")
    var month = parseInt(tempDate[1])
    var year = month == 12 ? parseInt(tempDate[0]) + 1 : parseInt(tempDate[0])
    var year = month == 12 ? parseInt(tempDate[0]) + 1 : parseInt(tempDate[0])
    month = month == 12 ? 1 : month + 1;
    this.selectedMonth = new Date(year + "-" + month)
    // console.log(year + " " + month)
    datepicker.close();
  }

  getUploadId(input) {
    var id = "";
    switch (input) {
      case "FTR_InvoiceEngagementLetter": id = "invoice"; break;
      case "FTR_AppraiserLicenseCopy": id = "AppraiserLicenseCopy"; break;
      case "FTR_AppraiserCredentials": id = "AppraiserCredentials"; break;
      case "FTR_SignatureCopy": id = "SignatureCopy"; break;
      case "FTR_AreaMap": id = "areaMap"; break;
      case "FTR_FloodMap": id = "floodMap"; break;
      case "FTR_GISMap": id = "GISMap"; break;
      case "FTR_TaxRecord": id = "taxRecord"; break;
      case "FTR_IRSDividers": id = "IRSDividers"; break;
      //case "FTR_ParcelDetails": id = "ParcelDetails"; break;
      case "coverPagePhoto": id = "coverPagePhoto"; break;
      case "FTR_CoverPagePhoto": id = "coverPagePhoto"; break;
      case "FTR_ExcelUpload": id = "ExcelUpload"; break;
      case "FTR_TIExcelUpload": id = "TIExcelUpload"; break;
    }
    return id;
  }

  isFieldValid(field: string) {
    return !this.DetailedReportWriter.get(field)!.valid && this.DetailedReportWriter.get(field)!.touched;
  }

  ClearDate(elem) {
    if (elem != "FTR_EffectiveDate") {
      this.DetailedReportWriter.get(elem).setValue("");
      if (elem == "FTR_DateofSiteVisit") {
        this.ChangePointOfContactValidation(false);
      }
    }
  }

  MandatoryCheck(eve, eventName) {
    var element = eventName == "focus" ? eve.currentTarget : eve.targetElement;
    var elemID = element.id;
    var errMsg = (document.getElementById("err" + elemID) as HTMLElement);

    var _rFormat = (document.getElementById("FTR_ReportFormat") as HTMLSelectElement).value;

    if (elemID == "FTR_DateofSiteVisit") {
      var _res = (element.value != "");
      this.ChangePointOfContactValidation(_res);
    }

    if (_rFormat == "3" && elemID == "FTR_DateofSiteVisit") {
      errMsg.style.display = "none";
      element.parentElement.classList.remove("borderColor");
      element.parentElement.classList.add("border");
      element.classList.remove('is-invalid');
    } else {
      if (element.value.trim() == "") {
        errMsg.style.display = "block";
        element.parentElement.classList.remove("border");
        element.parentElement.classList.add("borderColor");
        element.classList.add("is-invalid");
      } else {
        errMsg.style.display = "none";
        element.parentElement.classList.remove("borderColor");
        element.parentElement.classList.add("border");
        element.classList.remove('is-invalid');
      }
    }
  }

  MandatoryCheckTxt(eve) {
    var element = (document.getElementById("FTR_CoverPagePhotoDescription") as HTMLInputElement);
    var errMsg = (document.getElementById("errFTR_CoverPagePhotoDescription") as HTMLElement);
    if (element.value.trim() == "") {
      errMsg.style.display = "block";
    } else {
      errMsg.style.display = "none";
    }
  }

  ShowHideUploadFileError(is) {
    var element = is;
    var elemID = element.getAttribute('formControlName');
    var source = (document.getElementById(elemID) as HTMLInputElement).src;
    var errMsg = (document.getElementById("err" + elemID) as HTMLElement);
    if (source == undefined || source == null || source == "") {
      errMsg.style.display = "block";
    } else {
      errMsg.style.display = "none";
    }
  }

  ShowHideError(element) {
    if (element.value.trim() == "") {
      var errMsg = (document.getElementById("err" + element.id) as HTMLElement);
      errMsg.style.display = "block";
      element.parentElement.classList.remove("border");
      element.parentElement.classList.add("borderColor");
      element.classList.add("is-invalid");
    }
  }

  validateAllFormFields(formGroup: FormGroup) {
    var keys = Object.keys(formGroup.controls);
    var inValid = [];
    var reqFields = "";

    Object.keys(formGroup.controls).forEach(field => {
      try {
        var label = "";
        const control = formGroup.get(field);
        //var _rFormat = this.DetailedReportWriter.get("FTR_ReportFormat").value;
        var _rFormat = (document.getElementById("FTR_ReportFormat") as HTMLSelectElement).value;
        if (control instanceof FormControl) {
          control.markAsTouched({ onlySelf: true });
        }

        if (field == "FTR_DateOfReport" || field == "FTR_FloodMapdate" || field == "FTR_DateofSiteVisit"
          || field == "FTR_PrimaryEffectiveDate"
        ) {
          var element = (document.getElementById(field) as HTMLInputElement);
          var errMsg = (document.getElementById("err" + element.id) as HTMLElement);
          if (_rFormat == '3' && (field == "FTR_DateofSiteVisit")) {
            element.parentElement.classList.add("border");
            errMsg.style.display = "none";
            element.parentElement.classList.remove("borderColor");
            element.classList.remove("is-invalid");
          } else {
            if (element.value.trim() == "") {
              errMsg.style.display = "block";
              element.parentElement.classList.remove("border");
              element.parentElement.classList.add("borderColor");
              element.classList.add("is-invalid");
              var parentElem = (document.getElementById(field) as HTMLElement).parentElement;
              //label = parentElem.previousElementSibling.textContent;
              label = parentElem.previousElementSibling.previousElementSibling.textContent;
              inValid.push(field);
            }
          }
        }

        else if (field == "FTR_UndevelopedLand" || field == "FTR_BuildingFootprint" || field == "FTR_TotalnumberofFloors"
          || field == "FTR_RCNFactor" || field == "FTR_LocalMultiplier" || field == "FTR_Region" || field == "FTR_AssetClassLife") {

          if (field == "FTR_Region") {
            var selElem = (document.getElementById(field) as HTMLSelectElement);
            var nextSib = (selElem.nextElementSibling as HTMLSpanElement);
            var errMsg = (document.getElementById("err" + field) as HTMLElement);

            if (selElem.value.trim() == "") {
              errMsg.style.display = "block";
              nextSib.classList.add("select2Border");
            } else {
              errMsg.style.display = "none";
              nextSib.classList.remove("select2Border");
            }
          }
        }

        else if (field == "FTR_EffectiveDate") {
          if (this.APlusTI)
            (this.DetailedReportWriter.get('FTR_EffectiveDate') as FormArray).controls.forEach(elem => {
              var element = (document.getElementById(elem.value.effDateId) as HTMLInputElement)
              var elemDepBas = (document.getElementById(elem.value.depBasisId) as HTMLInputElement)
              var errMsg = (document.getElementById("err" + elem.value.effDateId) as HTMLElement);
              if (element.value.trim() == "" || (elemDepBas && elemDepBas.value.trim() == "")) {
                errMsg.style.display = "block";
                element.parentElement.classList.remove("border");
                element.parentElement.classList.add("borderColor");
                element.classList.add("is-invalid");
                //var parentElem = (document.getElementById(elem.value.effDateId) as HTMLElement).parentElement;
                //label = parentElem.previousElementSibling.textContent;
                var _rptType = (document.getElementById("FTR_ReportType") as HTMLInputElement).value;
                var _msg = _rptType == "4" ? "Effective Date/Depreciable Basis Required" : "Effective Date";
                label = _msg;
                inValid.push(field);
              } else {
                errMsg.style.display = "none";
                element.parentElement.classList.add("border");
                element.parentElement.classList.remove("borderColor");
                element.classList.remove("is-invalid");
              }
            });
        }

        // || field == "FTR_Exchange"
        else if (field == "FTR_Salution01" || field == "FTR_State" || field == "FTR_City" //|| field == "FTR_PointofContactAccompanied"
          || field == "FTR_AppraiserVistedthesite" || field == "FTR_Appraiser" || field == "FTR_AppraiserState" || field == "FTR_IRSIndustryType"
          || field == "FTR_StatePropInfo" || field == "FTR_CityPropInfo" || field == "FTR_FloodMapZone" || field == "FTR_FloodZoneDescription"
          || field == "FTR_Estate" //|| field == "FTR_Region"
          || field == "FTR_ReportFormat" || field == "FTR_ReportType" || field == "FTR_SalesPerson"
        ) {
          var selElem = (document.getElementById(field) as HTMLSelectElement);
          var nextSib = (selElem.nextElementSibling as HTMLSpanElement);
          var errMsg = (document.getElementById("err" + field) as HTMLElement);

          if (_rFormat != '1' && (field == "FTR_AppraiserVistedthesite" || field == "FTR_Appraiser"
            || field == "FTR_AppraiserState")) {
            errMsg.style.display = "none";
            nextSib.classList.remove("select2Border");
          } else {
            if (selElem.value.trim() == "") {
              errMsg.style.display = "block";
              nextSib.classList.add("select2Border");
              label = (document.getElementById(field) as HTMLElement).previousElementSibling.textContent;
              inValid.push(field);
            } else {
              errMsg.style.display = "none";
              nextSib.classList.remove("select2Border");
            }
          }

          if (field == "FTR_ReportType") {
            if (selElem.value.trim() == "3" || selElem.value.trim() == "4") {
              var field_TIYear = "FTR_TIYear";
              var selElem_TIYear = (document.getElementById(field_TIYear) as HTMLSelectElement);
              var nextSib_TIYear = (selElem_TIYear.nextElementSibling as HTMLSpanElement)
              var errMsg_TIYear = (document.getElementById("err" + field_TIYear) as HTMLElement);
              if (selElem_TIYear.value.trim() == "") {
                errMsg_TIYear.style.display = "block";
                nextSib_TIYear.classList.add("select2Border");
                label = (document.getElementById(field_TIYear) as HTMLElement).previousElementSibling.textContent;
                inValid.push(field_TIYear);
              } else {
                errMsg_TIYear.style.display = "none";
                nextSib_TIYear.classList.remove("select2Border");
              }

              if (selElem.value.trim() == "4") {
                var idd = "TIExcelUpload";
                var source = (document.getElementById(idd) as HTMLInputElement).src;
                var errMsg = (document.getElementById("errFTR_TIExcelUpload") as HTMLElement);

                if (source == undefined || source == null || src == "") {
                  errMsg.style.display = "block";
                  label = (document.getElementById(idd) as HTMLElement).previousElementSibling.textContent;
                  inValid.push(field);
                } else {
                  errMsg.style.display = "none";
                }
              }
            }
          }
        }
        else if (field == "FTR_PointofContactAccompanied") {
          var selElem = (document.getElementById(field) as HTMLSelectElement);
          var nextSib = (selElem.nextElementSibling as HTMLSpanElement);
          var errMsg = (document.getElementById("err" + field) as HTMLElement);

          var _dOSV = formGroup.get("FTR_DateofSiteVisit");
          if (_dOSV.value != "" && selElem.value.trim() == "") {
            errMsg.style.display = "block";
            nextSib.classList.add("select2Border");
            label = (document.getElementById(field) as HTMLElement).previousElementSibling.textContent;
            inValid.push(field);
          } else {
            errMsg.style.display = "none";
            nextSib.classList.remove("select2Border");
          }
        }
        else if (field == "FTR_InvoiceEngagementLetter" || field == "FTR_AppraiserCredentials"
          || field == "FTR_AppraiserLicenseCopy"
          || field == "FTR_AreaMap" || field == "FTR_FloodMap" || field == "FTR_GISMap")
        // || field == "FTR_TaxRecord")
        {
          var idd = this.getUploadId(field);
          var src = (document.getElementById(idd) as HTMLInputElement).src;
          //var files = (document.getElementById(idd) as HTMLInputElement).files;
          var errMsg = (document.getElementById("err" + field) as HTMLElement);

          if (_rFormat != '1' && (field == "FTR_AppraiserCredentials" || field == "FTR_AppraiserLicenseCopy")) {
            errMsg.style.display = "none";
          } else {
            if (src == undefined || src == null || src == "") {
              errMsg.style.display = "block";
              label = (document.getElementById(idd) as HTMLElement).previousElementSibling.textContent;
              inValid.push(field);
            } else {
              errMsg.style.display = "none";
            }
          }
        }
        else if (field == "FTR_MultiTaxRecord") {
          var _txCount = 0;
          (this.DetailedReportWriter.get('FTR_MultiTaxRecord') as FormArray).controls.forEach(element => {
            var _src = (document.getElementById(element.value.TaxRecordId) as HTMLInputElement).src;
            if (_src == "") {
              _txCount = _txCount + 1;
            }
          });
          if (this.taxRecordCount == _txCount)
            inValid.push(field);
        }
        else if ((field == "FTR_PurchasePrice" || field == "FTR_LandBasics") && this.IsAcquisition) {
          if (control.status == "INVALID") {
            var parentElem = (document.getElementById(field) as HTMLElement).parentElement;
            label = parentElem.previousElementSibling.textContent;
            inValid.push(field);
          }
        }
        // else if (field == "FTR_LandBasics") {
        //   var _rType = this.DetailedReportWriter.get("FTR_ReportType").value;
        //   if (_rType != "2") {
        //     var _lBasics = this.DetailedReportWriter.get(field).value;
        //     if (_lBasics == "" || _lBasics == undefined || _lBasics == null) {
        //       var parentElem = (document.getElementById(field) as HTMLElement).parentElement;
        //       label = parentElem.previousElementSibling.textContent;
        //       inValid.push(field);
        //     }
        //   }
        // }
        else if (field == "FTR_YearBuilt") {
          let vall = (document.getElementById(field) as HTMLInputElement).value;
          if (vall == "") {
            label = "Year Built";
            inValid.push(field);
          }
        }
        else if (field == "FTR_PropertyType") {
          var selElem = (document.getElementById(field) as HTMLSelectElement);
          var errMsg = (document.getElementById("err" + field) as HTMLElement);

          if (selElem.value.trim() == "") {
            var otherPropType = (document.getElementById("FTR_OtherPropertyType") as HTMLInputElement).value;
            if (otherPropType == "") {
              errMsg.style.display = "block";
              label = field;
              inValid.push(field);
            } else {
              errMsg.style.display = "none";
            }
          } else {
            errMsg.style.display = "none";
          }
        }
        else if (field == "FTR_CostSegregationSpecialist") {
          var selElem = (document.getElementById(field) as HTMLSelectElement);
          var errMsg = (document.getElementById("err" + field) as HTMLElement);

          if (selElem.value.trim() == "") {
            var otherPropType = (document.getElementById("FTR_OtherCostSegregationSpecialist") as HTMLInputElement).value;
            if (otherPropType == "") {
              errMsg.style.display = "block";
              label = "Cost Segregation Specialist";
              inValid.push(field);
            } else {
              errMsg.style.display = "none";
            }
          } else {
            errMsg.style.display = "none";
          }
        }
        else if (field == "FTR_ProposalID") {
          var selElem = (document.getElementById(field) as HTMLSelectElement);
          var errMsg = (document.getElementById("err" + field) as HTMLElement);

          if (selElem.value.trim() == "") {
            var otherPropType = (document.getElementById("FTR_NewProposalID") as HTMLInputElement).value;
            if (otherPropType == "") {
              errMsg.style.display = "block";
              label = field;
              inValid.push(field);
            } else {
              errMsg.style.display = "none";
            }
          } else {
            errMsg.style.display = "none";
          }
        }
        else if (field == "FTR_CoverPagePhoto" || field == "FTR_DepreciableBasis") {
        }
        else if (control.status == "INVALID") {
          label = (document.getElementById(field) as HTMLElement).previousElementSibling.textContent;
          inValid.push(field);
        }
        if (label != "") {
          reqFields = reqFields + "<li><a>" + label + "</a></li><br>";
        }
      } catch (ex) {
        console.log("Error : " + ex);
      }
    });

    var result = true;

    // if (inValid.length != 0) {
    //   var message = "<b>Below listed inputs are required.</b><br><br>";
    //   reqFields = reqFields.replace(/FTR_/ig, '')
    //   reqFields = "<ul style='margin-left: -10px;'>" + reqFields + "</ul>";
    //   var elem = (document.getElementById("reqEmptyFields") as HTMLDivElement);
    //   elem.style.display = "block";
    //   elem.innerHTML = message + reqFields;
    //   //result = false;
    // } else {
    //   var elem = (document.getElementById("reqEmptyFields") as HTMLDivElement);
    //   elem.innerHTML = "";
    //   elem.style.display = "none";
    // }

    return result;
  }

  public UploadFile(is, name) {

    var _jbNumber = (document.getElementById("FTR_JobNumber") as HTMLInputElement).value;
    var isInvalid = false;

    if (_jbNumber == "") {
      alert("Please enter job number");
    }

    this.selectedFile = is.target.files[0];
    var fileType = is.target.files[0].type;
    var fileName = is.target.files[0].name.toLowerCase();
    if (!fileType || fileType.trim() === "") {
      if (fileName.endsWith('.heic')) {
        fileType = 'image/heic';
      } else if (fileName.endsWith('.heif')) {
        fileType = 'image/heif';
      }
    }
    var fileDetails = this.GetImage(fileType);

    var file = is.target.files[0];
    var fileImage = this.fileImage;

    var label = "", message = "", fileNameLabel = "";

    fileNameLabel = name == "TIExcelUpload" ? _jbNumber + "_TenantImprovement" : is.target.files[0].name;

    if (name == "ExcelUpload" || name == "TIExcelUpload") {

      if (fileType == "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        || fileType == "application/vnd.ms-excel") {
      } else {
        isInvalid = true;
      }

      if (isInvalid) {
        label = "Upload <b>Xlsx</b> File";
        message = "Please upload only Excel file";

        document.getElementById(name + "Delete").style.display = "none";
        document.getElementById(name + "Lbl").innerHTML = label;

        var img = (document.getElementById(name + 'UploadFile') as HTMLImageElement);
        img.src = fileImage;

        var filee = document.getElementById(name + 'UploadFile');
        filee.removeAttribute("data-bs-toggle");
        filee.removeAttribute("data-bs-target");
        filee.removeEventListener('click', () => { });

        var fileFor = document.getElementById(name + 'Photo');
        fileFor.setAttribute("for", name);

        var elementUp = (document.getElementById(name) as HTMLInputElement);
        var elemID = elementUp.getAttribute('formControlName');
        var source = (document.getElementById(name + 'UploadFile') as HTMLImageElement).src;
        var errMsg = (document.getElementById("err" + elemID) as HTMLElement);
        if (errMsg != null) {
          if (source == undefined || source == null) {
            errMsg.style.display = "block";
          } else {
            errMsg.style.display = "none";
          }
        }

        alert(message);
        return;
      }

      if (fileDetails["fileType"] != "img") {
        (document.getElementById(name + 'UploadFile') as HTMLImageElement).src = fileDetails["fileType"];
      }

      var elem = (is.target as HTMLInputElement);
      var elemID = elem.getAttribute('formControlName');
      this.cdRef.detectChanges();

      var modal = document.getElementById(name + 'UploadFile');
      modal.setAttribute("data-bs-target", fileDetails["modalViewer"]);

      modal.setAttribute("data-bs-toggle", "modal");
      modal.addEventListener('click', () => {
        this.ViewPic(name, fileDetails["modalViewer"], fileNameLabel);
      });

      document.getElementById(name + 'Photo').removeAttribute("for");

      document.getElementById(name + "Lbl").textContent = fileNameLabel;

      document.getElementById(name + "Delete").style.display = "block";

      var elementUp = (document.getElementById(name) as HTMLInputElement);
      var elemID = elementUp.getAttribute('formControlName');
      var source = (document.getElementById(name + 'UploadFile') as HTMLImageElement).src;
      var errMsg = (document.getElementById("err" + elemID) as HTMLElement);
      if (errMsg != null) {
        if (source == undefined || source == null) {
          errMsg.style.display = "block";
        } else {
          errMsg.style.display = "none";
        }
      }

      var _isTIExcel = name == "TIExcelUpload" ? true : false;
      var _isMultipleExcel = (name != "ExcelUpload" && name != "TIExcelUpload");
      this.UploadExcelUtility(_isTIExcel, _isMultipleExcel ? name : null);
      this.refreshUploadedExcelFiles();
    } else {

      if (fileDetails["fileType"] == "img") {

        this.ViewImageEditor(is, name)
        return;
      }
      else if (
        fileType === "pdf" ||
        fileType === "application/pdf"
      ) {
        this.ViewPdfEditor(is, name);
        return;
      }
      else if (name.indexOf('Excel') > -1) {
        // FTR_MultipleExcel slot — route Acquisition/NC/TI template types through
        // UploadExcelUtility so files land in excel/ or TIExcel/ where
        // GenerateExcelUtility looks for them during download.
        // "Others" type keeps going through UploadPhotos (MultipleExcel/).
        const fa = this.DetailedReportWriter.get('FTR_MultipleExcel') as FormArray;
        let _tmplType = '';
        if (fa) {
          const ctrl: any = (fa.controls as any[]).find((c: any) => c.get('ExcelId').value === name);
          if (ctrl) _tmplType = (ctrl.get('ExcelTemplateType').value || '').trim();
        }
        const _standardTypes = ['Acquisition', 'New Construction', 'Tenant Improvement'];
        if (_standardTypes.indexOf(_tmplType) > -1) {
          const _isTIForUpload = (_tmplType === 'Tenant Improvement');
          const jobNo = (document.getElementById("FTR_JobNumber") as HTMLInputElement).value;
          const lbl = document.getElementById(name + "Lbl");
          if (lbl) lbl.textContent = _isTIForUpload ? (jobNo + "_TenantImprovement") : fileNameLabel;
          // Set Excel icon and show delete button (same as ExcelUpload/TIExcelUpload block)
          if (fileDetails["fileType"] !== "img") {
            const _iconEl = document.getElementById(name + 'UploadFile') as HTMLImageElement;
            if (_iconEl) _iconEl.src = fileDetails["fileType"];
          }
          const _photoEl = document.getElementById(name + "Photo");
          if (_photoEl) _photoEl.removeAttribute("for");
          const _delEl = document.getElementById(name + "Delete") as HTMLElement;
          if (_delEl) _delEl.style.display = "block";
          this.UploadExcelUtility(_isTIForUpload, name);
          this.refreshUploadedExcelFiles();
        } else {
          this.UploadPhotos(is.target.files[0], name);
        }
        return;
      }
      else {
        this.UploadPhotos(is.target.files[0], name);
        return;
      }

      // this.UploadPhotos(is.target.files[0], name);
    }
  }

  async ViewPdfEditor(is, name) {
    const file = is.target.files[0];
    this.DocuTypeId = "";
    if (file) {
      this.arrayBuffer = await this.rotatePdfService.readFileAsArrayBuffer(file);
      this.rotationAngle = 0;
      this.rotatedBytes = null;
      this.rotatedUrl = URL.createObjectURL(file);
      this.DocuTypeId = name;
      this.DocuFileName = is.target.files[0].name;
      // console.log("this.DocuFileName", this.DocuFileName);

      this.pdfModal.show()
    }
  }

  openPreviewModal() {
    this.pdfModal.hide();
    this.rotatedUrl = null;
  }

  async rotatepdf() {
    if (!this.arrayBuffer) return;

    this.rotationAngle = (this.rotationAngle + 90) % 360;
    this.rotatedBytes = await this.rotatePdfService.rotatePdf(this.arrayBuffer, this.rotationAngle);

    const blob = new Blob([this.rotatedBytes], { type: 'application/pdf' });
    this.rotatedUrl = URL.createObjectURL(blob);
  }

  saveRotatedPdf() {

    if (this.rotatedBytes === null) {

      this.UploadPhotos(this.selectedFile, this.DocuTypeId);
    }
    else {

      this.arrayBuffer = this.rotatedBytes.buffer;
      const file = new File([this.rotatedBytes], this.DocuFileName, { type: "application/pdf", lastModified: Date.now() });
      this.UploadPhotos(file, this.DocuTypeId);
      // console.log("this.DocuFileName", this.DocuFileName);

      $('#pdfPreviewModal').modal('hide');
      $("#pdfPreviewModal").hide();
    }

    this.pdfModal.hide();
    this.rotatedUrl = null;
    this.arrayBuffer = null;
  }

  ViewImageEditor(is, name) {
    this.DocuTypeId = "";
    this.DocuFileName = "";
    this.angle = 0;
    const file = is.target.files[0];
    if (!file) return;

    let fileType = file.type ? file.type.toLowerCase() : "";
    const fileName = file.name.toLowerCase();
    if (!fileType || fileType.trim() === "") {
      if (fileName.endsWith('.heic')) {
        fileType = 'image/heic';
      } else if (fileName.endsWith('.heif')) {
        fileType = 'image/heif';
      }
    }

    this.DocuTypeId = name;
    this.DocuFileName = file.name;

    if (fileName.endsWith('.heic') || fileName.endsWith('.heif')) {
      this.DocuFileName = this.DocuFileName.replace(/\.heic$/i, '.jpg').replace(/\.heif$/i, '.jpg');
    }

    // Handle HEIC/HEIF conversion
    if (fileType.includes('heic') || fileType.includes('heif')) {
      this.convertHeicToDataUrl(file).then(dataUrl => {
        this.img.src = dataUrl;
        this.img.onload = () => {
          this.drawImage();
          // Show modal AFTER image is loaded and drawn
          $("#ImageEditorModal").show();
          $("#ImageEditorModal").addClass('show');
        };
        // Timeout fallback in case onload doesn't fire (for placeholder SVG)
        setTimeout(() => {
          if (!$("#ImageEditorModal").hasClass('show')) {
            $("#ImageEditorModal").show();
            $("#ImageEditorModal").addClass('show');
          }
        }, 500);
      }).catch((error) => {
        console.error("Failed to convert HEIC image", error);
        const placeholder = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300"%3E%3Crect fill="%23f0f0f0" width="400" height="300"/%3E%3Ctext x="50%25" y="45%25" dominant-baseline="middle" text-anchor="middle" font-family="Arial" font-size="16" fill="%23999"%3EHEIC Image Format%3C/text%3E%3Ctext x="50%25" y="55%25" dominant-baseline="middle" text-anchor="middle" font-family="Arial" font-size="12" fill="%23999"%3E(Preview unavailable)%3C/text%3E%3C/svg%3E';
        this.img.src = placeholder;
        this.img.onload = () => {
          this.drawImage();
          $("#ImageEditorModal").show();
          $("#ImageEditorModal").addClass('show');
        };
      });
    } else {
      // Standard image handling for JPEG/PNG
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.img.src = e.target.result;
        this.img.onload = () => {
          this.drawImage();
          // Show modal AFTER image is loaded and drawn
          $("#ImageEditorModal").show();
          $("#ImageEditorModal").addClass('show');
        };
      };
      reader.readAsDataURL(file);
    }
  }

  private convertHeicToDataUrl(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      let fileType = file.type ? file.type.toLowerCase() : "";
      const fileName = file.name.toLowerCase();
      if (!fileType || fileType.trim() === "") {
        if (fileName.endsWith('.heic')) {
          fileType = 'image/heic';
        } else if (fileName.endsWith('.heif')) {
          fileType = 'image/heif';
        }
      }

      // console.log("Converting file type:", fileType);

      // If not HEIC/HEIF, return data URL directly
      if (!fileType.includes('heic') && !fileType.includes('heif')) {
        const reader = new FileReader();
        reader.onload = (e: any) => resolve(e.target.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
        return;
      }

      // Try to convert HEIC/HEIF to JPEG using heic2any library
      if ((window as any).heic2any) {
        // console.log("heic2any library found, converting HEIC to JPEG...");

        (window as any).heic2any({ blob: file, toType: 'image/jpeg' })
          .then((convertedBlob: Blob) => {
            // console.log("HEIC conversion successful, blob size:", convertedBlob.size);
            const reader = new FileReader();
            reader.onload = (e: any) => {
              // console.log("HEIC data URL created");
              resolve(e.target.result);
            };
            reader.onerror = (error) => {
              console.error("FileReader error:", error);
              reject(error);
            };
            reader.readAsDataURL(convertedBlob);
          })
          .catch((error) => {
            console.error("HEIC conversion failed:", error);
            // Fallback: Try to read file as-is and display
            const reader = new FileReader();
            reader.onload = (e: any) => {
              // console.log("Fallback: Reading HEIC file as-is");
              resolve(e.target.result);
            };
            reader.onerror = () => {
              console.error("Fallback read failed, showing placeholder");
              resolve('data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300"%3E%3Crect fill="%23f0f0f0" width="400" height="300"/%3E%3Ctext x="50%25" y="45%25" dominant-baseline="middle" text-anchor="middle" font-family="Arial" font-size="16" fill="%23999"%3EHEIC Image Format%3C/text%3E%3Ctext x="50%25" y="55%25" dominant-baseline="middle" text-anchor="middle" font-family="Arial" font-size="12" fill="%23999"%3E(Rotate/edit available)%3C/text%3E%3C/svg%3E');
            };
            reader.readAsDataURL(file);
          });
      } else {
        console.warn("heic2any library not available, attempting direct read");
        // If library not available, try to read HEIC as-is (some browsers support it)
        const reader = new FileReader();
        reader.onload = (e: any) => {
          resolve(e.target.result);
        };
        reader.onerror = () => {
          console.error("Cannot read HEIC file directly");
          resolve('data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300"%3E%3Crect fill="%23f0f0f0" width="400" height="300"/%3E%3Ctext x="50%25" y="45%25" dominant-baseline="middle" text-anchor="middle" font-family="Arial" font-size="16" fill="%23999"%3EHEIC Image Format%3C/text%3E%3Ctext x="50%25" y="55%25" dominant-baseline="middle" text-anchor="middle" font-family="Arial" font-size="12" fill="%23999"%3E(Rotate/edit available)%3C/text%3E%3C/svg%3E');
        };
        reader.readAsDataURL(file);
      }
    });
  }

  public UploadPhotos(fileInfo: File, name: string) {
    const file = fileInfo;
    var fileType = fileInfo.type;
    if (!fileType || fileType.trim() === "") {
      const lowerName = fileInfo.name.toLowerCase();
      if (lowerName.endsWith('.heic')) {
        fileType = 'image/heic';
      } else if (lowerName.endsWith('.heif')) {
        fileType = 'image/heif';
      }
    }
    const fileDetails = this.GetImage(fileType);

    var label = "", message = "", fileNameLabel = "";
    var fileImage = this.fileImage;

    var _category = "";
    if (name == "coverPagePhoto" || (name.indexOf('otherPhoto') > -1)) {
      _category = "PhotoPages";
    }
    else if (name.indexOf('TaxRecord') > -1) {
      _category = "taxRecord";
    }
    else if (name.indexOf('FloodMap') > -1) {
      _category = "floodMap";
    }
    else if (name.indexOf('GISMap') > -1) {
      _category = "gisMap";
    }
    else if (name.indexOf('Excel') > -1) {
      _category = "excel";
    }
    else {
      _category = name;
    }

    var _cate = _category == "excel" ? "MultipleExcel" : _category;
    var _uploadedDate = this.getTodayFormatted();
    var _params = "AddressID=" + this.AddressID;
    _params = _params + "&FileCategory=" + _cate;
    _params = _params + "&UploadedDate=" + encodeURIComponent(_uploadedDate);
    // console.log("this.objsessionHelper.WebConfig.ApiLink : ", this.objsessionHelper.WebConfig.ApiLink);
    var _url = this.objsessionHelper.WebConfig.ApiLink + "/ReportWriter/UploadPhotos?" + _params;

    var isInvalid = false;

    let formData = new FormData();
    formData.append("Photos", file);

    let headers = new HttpHeaders();
    headers.append("Content-Type", "application/json");
    const httpOptions = {
      headers: headers,
    };

    this.httpClient.post<string>(_url, formData, httpOptions).subscribe(
      (Response) => {

        var fileSource = "";
        if (_category == "excel") {
          var reportInfo = JSON.parse(Response);
          if (reportInfo.Error == "Success") {
            // Populate per-row metadata in the Excel files table
            (document.getElementById(name + "JobNo") as HTMLElement).textContent = reportInfo.JobNumber;
            (document.getElementById(name + "PreparedFor") as HTMLElement).textContent = reportInfo.PreparedFor;
            (document.getElementById(name + "InServiceDate") as HTMLElement).textContent = reportInfo.InServiceDate;
            (document.getElementById(name + "YearBuilt") as HTMLElement).textContent = reportInfo.YearBuilt;
            fileSource = reportInfo.ExcelUrlPath;

            // Populate Internal Information form fields from the uploaded Excel
            if (reportInfo.AssetClassLife)
              this.DetailedReportWriter.controls["FTR_AssetClassLife"].setValue(reportInfo.AssetClassLife);
            if (reportInfo.Region)
              this.setDropDownValues(reportInfo.Region, "FTR_Region");
            if (reportInfo.LocalMultiplier)
              this.DetailedReportWriter.controls["FTR_LocalMultiplier"].setValue(reportInfo.LocalMultiplier);
            if (reportInfo.RCNFactor)
              this.DetailedReportWriter.controls["FTR_RCNFactor"].setValue(reportInfo.RCNFactor);
            if (reportInfo.TotalFloors)
              this.DetailedReportWriter.controls["FTR_TotalnumberofFloors"].setValue(reportInfo.TotalFloors);
            if (reportInfo.BuildingFootprint)
              this.DetailedReportWriter.controls["FTR_BuildingFootprint"].setValue(reportInfo.BuildingFootprint);
          } else {
            // console.log("Please upload valid excel");
            alert("Please upload valid excel template");
            return;
          }
        } else {
          const respObj = (typeof Response === 'string') ? JSON.parse(Response) : Response;
          fileSource = respObj.FilePath || respObj;
          if (respObj.UploadedDate) {
            _uploadedDate = respObj.UploadedDate;
          }
          // persist single-file doc dates in localStorage
          const _singleDocTypes = ['invoice', 'AppraiserLicenseCopy', 'AppraiserCredentials', 'areaMap'];
          if (_singleDocTypes.indexOf(name) > -1) {
            localStorage.setItem('ftr_uploadDate_' + this.AddressID + '_' + name, _uploadedDate);
          }
        }

        if (name == "SignatureCopy") {
          if (fileType != "image/jpeg" && fileType != "image/heic" && fileType != "image/heif") {
            isInvalid = true;
          }
        }
        else {
          if (name == "invoice" || name == "taxRecord" || name == "IRSDividers" || name == "ParcelDetails"
            || name == "AppraiserCredentials" || name == "AppraiserLicenseCopy" || name == "areaMap"
            || name == "floodMap" || name == "GISMap") {
            if (fileType != "image/jpeg" && fileType != "application/pdf" && fileType != "image/heic" && fileType != "image/heif") {
              isInvalid = true;
            }
          }
        }

        if (isInvalid) {
          if (name == "SignatureCopy") {
            label = "Upload <b>Jpeg</b> File";
            message = "Please upload only Jpeg file";
          }
          else if (_category == "excel") {
            label = "Upload <b>Excel</b> File";
            message = "Please upload Excel file";
          }
          else {
            label = "Upload <b>PDF or Jpeg</b> File";
            message = "Please upload only PDF or Jpeg file";
          }

          var _deleElem = document.getElementById(name + "Delete");
          if (_deleElem != null && _deleElem != undefined) {
            _deleElem.style.display = "none";
          }
          document.getElementById(name + "Lbl").innerHTML = label;

          var img = (document.getElementById(name + 'UploadFile') as HTMLImageElement);
          img.src = fileImage;

          const uploadFileElement = document.getElementById(name + 'UploadFile');
          if (uploadFileElement) {
            uploadFileElement.removeAttribute("data-bs-toggle");
            uploadFileElement.removeAttribute("data-bs-target");
            uploadFileElement.removeEventListener('click', () => { });
          }

          var fileFor = document.getElementById(name + 'Photo');
          fileFor.setAttribute("for", name);

          var elementUp = (document.getElementById(name) as HTMLInputElement);
          var elemID = elementUp.getAttribute('formControlName');
          var source = (document.getElementById(name + 'UploadFile') as HTMLImageElement).src;
          var errMsg = (document.getElementById("err" + elemID) as HTMLElement);
          if (errMsg != null) {
            if (source == undefined || source == null) {
              errMsg.style.display = "block";
            } else {
              errMsg.style.display = "none";
            }
          }

          alert(message);
          return;
        }

        if (fileDetails["fileType"] != "img") {
          (document.getElementById(name + 'UploadFile') as HTMLImageElement).src = fileDetails["fileType"];
          if (file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf')) {
            if (this.localPdfBlobUrls[name]) URL.revokeObjectURL(this.localPdfBlobUrls[name]);
            this.localPdfBlobUrls[name] = URL.createObjectURL(file);
          }
        } else {
          // Check if file is HEIC/HEIF and convert for preview
          const fileTypeLC = fileType.toLowerCase();
          if (fileTypeLC.includes('heic') || fileTypeLC.includes('heif')) {
            // console.log("Converting HEIC for thumbnail preview:", name);
            this.convertHeicToDataUrl(file).then(dataUrl => {
              const imgElement = document.getElementById(name + 'UploadFile') as HTMLImageElement;
              if (imgElement) {
                imgElement.src = dataUrl;
                // console.log("HEIC thumbnail set for:", name);
                this.cdRef.detectChanges();
              } else {
                console.error("Image element not found:", name + 'UploadFile');
              }
            }).catch(error => {
              console.error("HEIC conversion failed for thumbnail:", error);
            });
          } else {
            this.convertHeicToDataUrl(file).then(dataUrl => {
              const imgEl = document.getElementById(name + 'UploadFile') as HTMLImageElement;
              if (imgEl) { imgEl.src = dataUrl; this.cdRef.detectChanges(); }
            }).catch(() => {
              (document.getElementById(name + 'UploadFile') as HTMLImageElement).src = fileSource;
            });
          }
        }

        // var elem = (is.target as HTMLInputElement);
        // var elemID = elem.getAttribute('formControlName');
        // (document.getElementById(elem.id) as HTMLInputElement).src = fileSource;
        (document.getElementById(name) as HTMLInputElement).src = fileSource;
        this.cdRef.detectChanges();

        var modal = document.getElementById(name + 'UploadFile');
        modal.setAttribute("data-bs-target", fileDetails["modalViewer"]);
        modal.setAttribute("data-bs-toggle", "modal");
        modal.addEventListener('click', () => {
          this.ViewPic(name, fileDetails["modalViewer"], fileInfo.name);
        });

        document.getElementById(name + 'Photo').removeAttribute("for");

        document.getElementById(name + "Lbl").textContent = fileInfo.name;

        var _delElem = document.getElementById(name + "Delete")
        if (_delElem != null && _delElem != undefined) {
          _delElem.style.display = "block";
        }

        var elementUp = (document.getElementById(name) as HTMLInputElement);
        var elemID = elementUp.getAttribute('formControlName');
        var source = (document.getElementById(name + 'UploadFile') as HTMLImageElement).src;
        var errMsg = (document.getElementById("err" + elemID) as HTMLElement);
        if (errMsg != null) {
          if (source == undefined || source == null) {
            errMsg.style.display = "block";
          } else {
            errMsg.style.display = "none";
          }
        }

        this.uploadDates[name] = _uploadedDate;
        this.refreshUploadedDocuments();
        if (_category == "excel") {
          this.refreshUploadedExcelFiles();
        }
      },
      (error) => {
        console.log(error);
      }
    );
  }

  public DeletePic(name) {

    var label = "";
    var pdf = ["invoice", "taxRecord", "IRSDividers", "ParcelDetails"];
    var jpeg = ["AppraiserLicenseCopy", "AppraiserCredentials", "SignatureCopy", "areaMap", "floodMap", "GISMap", "coverPagePhoto", "otherPhoto"];

    if (pdf.filter(a => name.includes(a)).length > 0) {
      label = "Upload <b>PDF or JPEG</b> File";
    }
    else if (jpeg.filter(a => name.includes(a)).length > 0) {
      label = "Upload <b>Jpeg</b> File";
    }
    else if (name == "ExcelUpload" || name == "TIExcelUpload") {
      label = "Upload <b>Excel</b> File";
    }
    else if (name.indexOf('Excel') > -1) {
      label = "Upload <b>Excel</b> File";
      (document.getElementById(name + "JobNo") as HTMLElement).textContent = "";
      (document.getElementById(name + "PreparedFor") as HTMLElement).textContent = "";
      (document.getElementById(name + "InServiceDate") as HTMLElement).textContent = "";
      (document.getElementById(name + "YearBuilt") as HTMLElement).textContent = "";
    }
    else {
      label = "Upload File";
    }

    document.getElementById(name + "Delete").style.display = "none";
    document.getElementById(name + "Lbl").innerHTML = label;

    var img = (document.getElementById(name + 'UploadFile') as HTMLImageElement);
    img.src = this.fileImage;

    var file = document.getElementById(name + 'UploadFile');
    file.removeAttribute("data-bs-toggle");
    file.removeAttribute("data-bs-target");
    file.removeEventListener('click', () => {
      //this.ViewPic(name, fileDetails["modalViewer"]);
    });

    var fileFor = document.getElementById(name + 'Photo');
    fileFor.setAttribute("for", name);

    var elementUp = (document.getElementById(name) as HTMLInputElement);
    var elemID = elementUp.getAttribute('formControlName');
    var source = (document.getElementById(elementUp.id) as HTMLInputElement);
    var errMsg = (document.getElementById("err" + elemID) as HTMLElement);
    if (errMsg != null) {
      if (source.src == undefined || source.src == null) {
        errMsg.style.display = "block";
      } else {
        errMsg.style.display = "none";
      }
    }
    source.value = "";
    source.src = "";

    if (name == "ExcelUpload" || name == "TIExcelUpload") {
      this.DeleteExcelFile(name);
    }

    this.refreshUploadedDocuments();
    this.refreshUploadedExcelFiles();
  }

  public DeleteExcelFile(name) {
    var _isTI = name == "TIExcelUpload" ? true : false;

    var _JobNumber = this.DetailedReportWriter.get("FTR_JobNumber").value;

    var _ReportType = this.DetailedReportWriter.get("FTR_ReportType").value

    var Input = { FTR_UserID: this.UserID, FTR_AddressID: this.AddressID, FTR_JobNumber: _JobNumber, FTR_ReportType: _ReportType };

    let ApiClint = new ApiClientService(this.httpClient);
    ApiClint.PostAsJsonAsyn("/ReportWriter/DeleteExcelFile?IsTIExcel=" + _isTI, Input)
      .subscribe(
        Response => {
          let res: any = Response;

        },
        error => {
          console.log("Error occured while calling the API DeleteExcelFile : " + error);
        });
  }

  public async ViewPic(name, modalViewer, filename = '') {
    // if (modalViewer == "#pdfViewerModel") {
    //   var elem = (document.getElementById("pdfViewer") as HTMLElement);
    //   elem.style.display = "block";

    //   // var elemR = (document.getElementById("pdfReportViewer") as HTMLElement);
    //   // elemR.style.display = "none";

    //   var _src = (document.getElementById(name) as HTMLInputElement).src;
    //   if (_src != null) {
    //     this.pdfSource = _src;
    //   }

    //   $("#openFile").hide();
    //   $("#print").hide();
    //   $("#viewBookmark").hide();
    //   $("#secondaryToolbarToggle").hide();

    //   this.cdRef.detectChanges();
    // }
    if (modalViewer === "#pdfPreviewModal") {

      const elem = document.getElementById("pdfPreviewModalLabel") as HTMLElement;
      elem.style.display = "block";

      const localBlob = this.localPdfBlobUrls[name];
      const serverUrl = (document.getElementById(name) as HTMLImageElement).src;
      // console.log("fileUrl:", localBlob || serverUrl);

      const fileUrl = localBlob || serverUrl;
      if (fileUrl != null) {
        try {
          let blob: Blob;
          if (localBlob) {
            const r = await fetch(localBlob);
            blob = await r.blob();
          } else {
            const response = await fetch(serverUrl);
            if (!response.ok) {
              alert('File not found on server. Please re-upload the file.');
              return;
            }
            blob = await response.blob();
          }

          this.initialFile = new File([blob], name + ".pdf", { type: "application/pdf" });
          this.arrayBuffer = await this.rotatePdfService.readFileAsArrayBuffer(this.initialFile);
          this.rotatedUrl = URL.createObjectURL(blob);
          this.DocuTypeId = name;
          if (filename === '')
            this.DocuFileName = name + ".pdf";
          else
            this.DocuFileName = filename;
        } catch (err) {
          alert('Could not load the file. Please try again.');
          return;
        }
      }

      this.cdRef.detectChanges();
      this.pdfModal.show();
    }
    else {
      var img = (document.getElementById(name + 'UploadFile') as HTMLImageElement).src;
      (document.getElementById('PhotoViewer') as HTMLImageElement).src = img;
      this.cdRef.detectChanges();
    }
    this.cdRef.detectChanges();
  }

  public GetImage(fileType) {

    var fileDetails = {};

    switch (fileType) {
      case "application/pdf": fileDetails["fileType"] = this.pdfIcon;
        fileDetails["modalViewer"] = "#pdfPreviewModal";//"#pdfViewerModel";
        break;
      case "pdf": fileDetails["fileType"] = this.pdfIcon;
        fileDetails["modalViewer"] = "#pdfPreviewModal";//"#pdfViewerModel";
        break;
      case "PDF": fileDetails["fileType"] = this.pdfIcon;
        fileDetails["modalViewer"] = "#pdfPreviewModal";//"#pdfViewerModel";
        break;

      case "image/png": fileDetails["fileType"] = "img"; fileDetails["modalViewer"] = "#photoModal"; break;
      case "png": fileDetails["fileType"] = "img"; fileDetails["modalViewer"] = "#photoModal"; break;
      case "PNG": fileDetails["fileType"] = "img"; fileDetails["modalViewer"] = "#photoModal"; break;
      //case "image/gif": fileDetails["fileType"] = "img";   fileDetails["modalViewer"] = "#photoModal";break;
      //case "gif": fileDetails["fileType"] = "img";   fileDetails["modalViewer"] = "#photoModal";break;
      //case "image/ief": fileDetails["fileType"] = "img";   fileDetails["modalViewer"] = "#photoModal";break;
      //case "ief": fileDetails["fileType"] = "img";   fileDetails["modalViewer"] = "#photoModal";break;
      case "image/jpeg": fileDetails["fileType"] = "img"; fileDetails["modalViewer"] = "#photoModal"; break;
      case "image/jpg": fileDetails["fileType"] = "img"; fileDetails["modalViewer"] = "#photoModal"; break;
      case "image/heic": fileDetails["fileType"] = "img"; fileDetails["modalViewer"] = "#photoModal"; break;
      case "image/heif": fileDetails["fileType"] = "img"; fileDetails["modalViewer"] = "#photoModal"; break;
      case "jpeg": fileDetails["fileType"] = "img"; fileDetails["modalViewer"] = "#photoModal"; break;
      case "jpg": fileDetails["fileType"] = "img"; fileDetails["modalViewer"] = "#photoModal"; break;
      case "heic": fileDetails["fileType"] = "img"; fileDetails["modalViewer"] = "#photoModal"; break;
      case "heif": fileDetails["fileType"] = "img"; fileDetails["modalViewer"] = "#photoModal"; break;
      case "JPEG": fileDetails["fileType"] = "img"; fileDetails["modalViewer"] = "#photoModal"; break;
      case "JPG": fileDetails["fileType"] = "img"; fileDetails["modalViewer"] = "#photoModal"; break;
      case "HEIC": fileDetails["fileType"] = "img"; fileDetails["modalViewer"] = "#photoModal"; break;
      case "HEIF": fileDetails["fileType"] = "img"; fileDetails["modalViewer"] = "#photoModal"; break;
      //case "image/pipeg": fileType = "img"; break;
      //case "pipeg": fileType = "img"; break;
      //case "image/svg+xml": fileType = "img"; break;
      //case "svg+xml": fileType = "img"; break;
      //case "image/tiff": fileType = "img"; break;
      //case "tiff": fileType = "img"; break;
      //case "image/x-icon": fileType = "img"; break;
      //case "x-icon": fileType = "img"; break;

      //case "application/msword": fileType = this.wordIcon; break;
      //case "docx": fileType = this.wordIcon; break;
      //case "doc": fileType = this.wordIcon; break;
      //case "application/vnd.openxmlformats-officedocument.wordprocessingml.document": fileType = this.wordIcon; break;

      case "application/vnd.ms-excel": fileDetails["fileType"] = this.excelIcon; fileDetails["modalViewer"] = "#photoModal"; break;
      case "xls": fileDetails["fileType"] = this.excelIcon; fileDetails["modalViewer"] = "#photoModal"; break;
      case "xlsx": fileDetails["fileType"] = this.excelIcon; fileDetails["modalViewer"] = "#photoModal"; break;
      case "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": fileDetails["fileType"] = this.excelIcon; fileDetails["modalViewer"] = "#photoModal"; break;

      //case "text/plain": fileType = this.fileImage; break;
      //case "txt": fileType = this.fileImage; break;

      default: break;
    }

    if (fileDetails["fileType"] == "img") {
      fileDetails["modalViewer"] = "#ImageEditorModal";
    }

    return fileDetails;
  }

  createItem(randId, effDate, depBasis): FormGroup {
    return this.formBuilder.group({
      FTR_EffectiveDate: effDate == null ? "" : effDate,
      FTR_DepreciableBasis: depBasis == null ? "" : depBasis,
      effDateId: "EffDat" + randId,
      datePicker: "datePicker" + randId,
      depBasisId: "depBasisId" + randId
    });
  }

  createTaxRecordItem(randId, txRecordSrc, fileName): FormGroup {
    return this.formBuilder.group({
      TaxRecordPhotoId: "TaxRecord" + randId + "Photo",
      TaxRecordId: "TaxRecord" + randId,
      TaxRecordSrc: txRecordSrc == null ? this.fileImage : this.pdfIcon,
      TaxRecordLblId: "TaxRecord" + randId + "Lbl",
      TaxRecordImageId: "TaxRecord" + randId + "UploadFile",
      TaxRecordRemove: "TaxRecord" + randId + "Delete"
    });
  }

  createGISMapItem(randId, txRecordSrc, fileName): FormGroup {
    return this.formBuilder.group({
      GISMapPhotoId: "GISMap" + randId + "Photo",
      GISMapId: "GISMap" + randId,
      GISMapSrc: txRecordSrc == null ? this.fileImage : this.pdfIcon,
      GISMapLblId: "GISMap" + randId + "Lbl",
      GISMapImageId: "GISMap" + randId + "UploadFile",
      GISMapRemove: "GISMap" + randId + "Delete"
    });
  }

  createFloodMapItem(randId, txRecordSrc, fileName): FormGroup {
    return this.formBuilder.group({
      FloodMapPhotoId: "FloodMap" + randId + "Photo",
      FloodMapId: "FloodMap" + randId,
      FloodMapSrc: txRecordSrc == null ? this.fileImage : this.pdfIcon,
      FloodMapLblId: "FloodMap" + randId + "Lbl",
      FloodMapImageId: "FloodMap" + randId + "UploadFile",
      FloodMapRemove: "FloodMap" + randId + "Delete"
    });
  }

  createExcelItem(randId, excelSrc, fileName, templateType = ''): FormGroup {
    return this.formBuilder.group({
      ExcelPhotoId: "Excel" + randId + "Photo",
      ExcelId: "Excel" + randId,
      ExcelSrc: excelSrc == null ? this.fileImage : this.pdfIcon,
      ExcelLblId: "Excel" + randId + "Lbl",
      ExcelImageId: "Excel" + randId + "UploadFile",
      ExcelRemove: "Excel" + randId + "Remove",
      ExcelAdd: "Excel" + randId + "Add",
      ExcelDelete: "Excel" + randId + "Delete",
      ExcelTemplateType: templateType || ''
    });
  }

  createPhoto(randId): FormGroup {
    return this.formBuilder.group({
      'randId': randId,
      'id': "otherPhoto" + randId,
      'photoId': "otherPhoto" + randId + "Photo",
      'imgId': "otherPhoto" + randId + "UploadFile",
      'photoLbl': "otherPhoto" + randId + "Lbl",
      'photoDelete': "otherPhoto" + randId + "Delete",
      'addPhoto': "otherPhoto" + randId + "addPhoto",
      'removePhoto': "otherPhoto" + randId + "removePhoto",
      'mainPhoto': "mainPhoto" + randId,
      //'photoDesc': "photoDesc" + randId,
      'photoDesc': "otherPhoto" + randId + "Description",
      'photoInfo': "llkkjjhhgg"
    });
  }

  getRandId() {
    var date = new Date();
    return date.getHours().toString() + date.getMinutes().toString()
      + date.getSeconds().toString() + date.getUTCMilliseconds();
  }

  addEffectiveDate() {
    var randId = this.getRandId();

    if (this.effeDatesCount < 15) {
      (this.DetailedReportWriter.get('FTR_EffectiveDate') as FormArray).controls.push(this.createItem(randId, null, null));
      this.effeDatesCount = (this.DetailedReportWriter.get('FTR_EffectiveDate') as FormArray).controls.length;
    }
  }

  addGISMap() {
    var randId = this.getRandId();

    if (this.gisMapCount <= 19) {
      (this.DetailedReportWriter.get('FTR_MultiGISMap') as FormArray).controls.push(this.createGISMapItem(randId, null, null));
      this.gisMapCount = (this.DetailedReportWriter.get('FTR_MultiGISMap') as FormArray).controls.length;
    }

    this.gisMapCount = (this.DetailedReportWriter.get('FTR_MultiGISMap') as FormArray).controls.length;
  }

  addFloodMap() {
    var randId = this.getRandId();

    if (this.floodMapCount <= 19) {
      (this.DetailedReportWriter.get('FTR_MultiFloodMap') as FormArray).controls.push(this.createFloodMapItem(randId, null, null));
      this.floodMapCount = (this.DetailedReportWriter.get('FTR_MultiFloodMap') as FormArray).controls.length;
    }

    this.floodMapCount = (this.DetailedReportWriter.get('FTR_MultiFloodMap') as FormArray).controls.length;
  }

  addTaxRecord() {
    var randId = this.getRandId();

    if (this.taxRecordCount <= 19) {
      (this.DetailedReportWriter.get('FTR_MultiTaxRecord') as FormArray).controls.push(this.createTaxRecordItem(randId, null, null));
      this.taxRecordCount = (this.DetailedReportWriter.get('FTR_MultiTaxRecord') as FormArray).controls.length;
    }

    this.taxRecordCount = (this.DetailedReportWriter.get('FTR_MultiTaxRecord') as FormArray).controls.length;
  }

  addNewPhotoFunc() {
    // (document.getElementById(idd + "addPhoto") as HTMLElement).style.display = "none";
    // (document.getElementById(idd + "removePhoto") as HTMLElement).style.display = "block";

    var randId = this.getRandId();

    (this.DetailedReportWriter.get('FTR_OtherPhotos') as FormArray).controls.push(this.createPhoto(randId));
    this.effeDatesCount = (this.DetailedReportWriter.get('FTR_OtherPhotos') as FormArray).controls.length;
  }

  addExcel() {
    var randId = this.getRandId();

    (this.DetailedReportWriter.get('FTR_MultipleExcel') as FormArray).controls.push(this.createExcelItem(randId, null, null));
    this.excelCount = (this.DetailedReportWriter.get('FTR_MultipleExcel') as FormArray).controls.length;
  }

  removeExcelFunc(idd) {
    (this.DetailedReportWriter.get('FTR_MultipleExcel') as FormArray).controls.forEach((elem, idx) => {
      if (elem.value.ExcelId == idd) {
        (this.DetailedReportWriter.get('FTR_MultipleExcel') as FormArray).controls.splice(idx, 1);
      }
    });

    delete this.multipleExcelValues[idd];
    this.computeCombinedExcelConclusions();

    this.excelCount = (this.DetailedReportWriter.get('FTR_MultipleExcel') as FormArray).controls.length;
  }

  delEffDate(val) {
    (this.DetailedReportWriter.get('FTR_EffectiveDate') as FormArray).controls.forEach((elem, idx) => {
      if (elem.value.effDateId == val) {
        (this.DetailedReportWriter.get('FTR_EffectiveDate') as FormArray).controls.splice(idx, 1);
      }
    });

    this.effeDatesCount = (this.DetailedReportWriter.get('FTR_EffectiveDate') as FormArray).controls.length;
  }

  addNewPhoto(idd) {
    // (document.getElementById(idd + "addPhoto") as HTMLElement).style.display = "none";
    // (document.getElementById(idd + "removePhoto") as HTMLElement).style.display = "block";

    var randId = this.getRandId();

    (this.DetailedReportWriter.get('FTR_OtherPhotos') as FormArray).controls.push(this.createPhoto(randId));
    this.effeDatesCount = (this.DetailedReportWriter.get('FTR_OtherPhotos') as FormArray).controls.length;
  }

  removePhotoFunc(id) {
    // (document.getElementById(id + "addPhoto") as HTMLElement).style.display = "block";
    // (document.getElementById(id + "removePhoto") as HTMLElement).style.display = "none";

    (this.DetailedReportWriter.get('FTR_OtherPhotos') as FormArray).controls.forEach((elem, idx) => {
      if (elem.value.id == id) {
        (this.DetailedReportWriter.get('FTR_OtherPhotos') as FormArray).controls.splice(idx, 1);
      }
    });
  }

  delTaxRecord(val) {
    (this.DetailedReportWriter.get('FTR_MultiTaxRecord') as FormArray).controls.forEach((elem, idx) => {
      if (elem.value.effDateId == val) {
        (this.DetailedReportWriter.get('FTR_MultiTaxRecord') as FormArray).controls.splice(idx, 1);
      }
    });

    this.taxRecordCount = (this.DetailedReportWriter.get('FTR_MultiTaxRecord') as FormArray).controls.length;
  }

  removeGISMapFunc(id) {
    (this.DetailedReportWriter.get('FTR_MultiGISMap') as FormArray).controls.forEach((elem, idx) => {
      if (elem.value.GISMapId == id) {
        (this.DetailedReportWriter.get('FTR_MultiGISMap') as FormArray).controls.splice(idx, 1);
      }
    });

    this.gisMapCount = (this.DetailedReportWriter.get('FTR_MultiGISMap') as FormArray).controls.length;
  }

  removeFloodMapFunc(id) {
    (this.DetailedReportWriter.get('FTR_MultiFloodMap') as FormArray).controls.forEach((elem, idx) => {
      if (elem.value.FloodMapId == id) {
        (this.DetailedReportWriter.get('FTR_MultiFloodMap') as FormArray).controls.splice(idx, 1);
      }
    });

    this.floodMapCount = (this.DetailedReportWriter.get('FTR_MultiFloodMap') as FormArray).controls.length;
  }

  removeTaxRecordFunc(id) {
    (this.DetailedReportWriter.get('FTR_MultiTaxRecord') as FormArray).controls.forEach((elem, idx) => {
      if (elem.value.TaxRecordId == id) {
        (this.DetailedReportWriter.get('FTR_MultiTaxRecord') as FormArray).controls.splice(idx, 1);
      }
    });

    this.taxRecordCount = (this.DetailedReportWriter.get('FTR_MultiTaxRecord') as FormArray).controls.length;
  }

  GoToFunc(tab, sec) {
    var scrollLength = 170;

    switch (tab) {
      case 1: (document.getElementById("nav-appraisel-tab") as HTMLElement).click();
        break;

      case 2: (document.getElementById("nav-appraisel-tab") as HTMLElement).click();
        break;

      case 3: (document.getElementById("nav-excel-tab") as HTMLElement).click();
        break;

      case 4: (document.getElementById("nav-site-tab") as HTMLElement).click();
        break;

      case 5: (document.getElementById("nav-report-tab") as HTMLElement).click();
        break;
    }

    const target = document.querySelector('[id="' + sec + '"]') as HTMLElement;
    setTimeout(() => {
      if (tab == 1 || tab == 2) {
        window.scrollTo({
          top: Math.round(target.getBoundingClientRect().top + document.documentElement.scrollTop) - scrollLength,
          behavior: 'auto',
        });
      } else {
        window.scrollTo({
          top: 10,
          behavior: 'auto',
        });
      }
    }, 200);

    if (target != null) {
      setTimeout(function () {
        target.style.backgroundColor = (target.style.backgroundColor == 'rgb(39, 178, 77)' ? '' : 'rgb(39, 178, 77)');
      }, 500);
      setTimeout(function () {
        target.style.backgroundColor = (target.style.backgroundColor == 'rgb(39, 178, 77)' ? '' : 'rgb(39, 178, 77)');
      }, 1000);
    }
  }

  ResetPropType() {
    $('#FTR_PropertyType').val("").trigger('change.select2');
  }

  ResetProposalId() {
    $('#FTR_ProposalID').val("").trigger('change.select2');
  }

  ResetCostSegregationSpecialist() {
    $('#FTR_CostSegregationSpecialist').val("").trigger('change.select2');
  }

  private triggerDownload(base64DataUrl: string, fileName: string) {
    fetch(base64DataUrl)
      .then(res => res.blob())
      .then(blob => {
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
      })
      .catch(err => {
        console.error('Download failed:', err);
        alert('Failed to download the report. Please try again.');
      });
  }
}
