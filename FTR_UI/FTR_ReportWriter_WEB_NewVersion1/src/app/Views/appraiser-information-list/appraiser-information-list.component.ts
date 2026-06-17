import { Component, OnInit, ViewChild } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ApiClientService } from 'src/app/Services/ApiClient.service';
import { DataService } from 'src/app/Services/Data.service';
import { SessionHelper } from 'src/app/Helpers/SessionHelper';
import { Router } from '@angular/router';
import { BasicInformation, State } from 'src/app/Models/DetailedReportWriter/DetailedReportWriter';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';

@Component({
  selector: 'app-appraiser-information-list',
  templateUrl: './appraiser-information-list.component.html',
  styleUrls: ['./appraiser-information-list.component.css']
})
export class AppraiserInformationListComponent implements OnInit {

  constructor(private httpClient: HttpClient, private dataService: DataService, private router: Router) { }

  displayedColumns = ['ID', 'AppraiserName', 'LicenseNumber', 'DateofExpiry', 'StateName'];
  dataSource: MatTableDataSource<BasicInformation>;
  @ViewChild(MatPaginator) paginator: MatPaginator;
  @ViewChild(MatSort) sort: MatSort;
  AppraiserInformationList: BasicInformation[] = [];
  Count: number = 0;
  ApiClint = new ApiClientService(this.httpClient);
  objsessionHelper: SessionHelper;

  // Modal state
  States: State[] = [];
  isSaving: boolean = false;
  modal = { AppraiserName: '', LicenseNumber: '', ExpiryDate: '', AppraiserTitle: '', State: '' };

  ngOnInit() {
    this.objsessionHelper = JSON.parse(sessionStorage.getItem("FTR_Session_UAT"));

    if (this.objsessionHelper != null
      && this.objsessionHelper.UserDetail != null
      && this.objsessionHelper.UserDetail.UserID != null) {

      if (this.objsessionHelper.UserDetail.UserType == "MASTER") {
        this.GetAllAppraiserInformationList();
        this.GetAllStates();
      } else {
        var message = "Sorry, you do not have access to Appraisal Information List page";
        var errContent = (document.getElementById("errorContent") as HTMLLIElement);
        errContent.innerHTML = '<div class="tab-content bg-ligh mt-4 pt-3 mx-4 px-3"><div class="tab-pane fade show active"><div class="row"><div class="col-12"><h6 class="border-bottom pb-2 mb-4"><b>Access Denied</b></h6></div><div class="col-lg-9 col-md-12"><div class="row"><div class="col-md-4 col-sm-12"><div class="mb-4">' + message + '</div></div></div></div></div></div>';
        errContent.style.display = "block";
        return;
      }
    } else {
      this.router.navigate(['/Login']);
    }
  }

  applyFilter(filterValue: string) {
    filterValue = filterValue.trim().toLowerCase();
    this.dataSource.filter = filterValue;
  }

  GetAllAppraiserInformationList() {
    this.ApiClint.GetAsyn("/ReportWriter/GetAllAppraiserInformation")
      .subscribe(
        Response => {
          let res: any = Response;
          this.AppraiserInformationList = res;
          this.dataSource = new MatTableDataSource(res);
          this.dataSource.paginator = this.paginator;
          this.dataSource.sort = this.sort;
        },
        error => { console.log(error); }
      );
  }

  GetAllStates() {
    this.ApiClint.GetAsyn("/ReportWriter/GetAllStates")
      .subscribe(
        Response => { this.States = Response as State[]; },
        error => { console.log(error); }
      );
  }

  saveNewAppraiser() {
    if (!this.modal.AppraiserName.trim()) return;

    this.isSaving = true;
    const payload = {
      UserID: this.objsessionHelper.UserDetail.UserID,
      AppraiserName: this.modal.AppraiserName,
      LicenseNumber: this.modal.LicenseNumber,
      ExpiryDate: this.modal.ExpiryDate,
      AppraiserTitle: this.modal.AppraiserTitle,
      State: this.modal.State
    };

    this.ApiClint.PostAsJsonAsyn("/ReportWriter/SaveAppraiserInformation", payload)
      .subscribe(
        (res: any) => {
          this.isSaving = false;
          if (res == 1) {
            this.modal = { AppraiserName: '', LicenseNumber: '', ExpiryDate: '', AppraiserTitle: '', State: '' };
            const closeBtn = document.getElementById('addAppraiserModalClose') as HTMLElement;
            if (closeBtn) closeBtn.click();
            this.GetAllAppraiserInformationList();
          }
        },
        error => {
          this.isSaving = false;
          console.log(error);
        }
      );
  }
}
