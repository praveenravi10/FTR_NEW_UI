import { Component, OnInit, ChangeDetectorRef, ViewChild } from '@angular/core';
import { HttpClient, } from '@angular/common/http';
import { ApiClientService } from 'src/app/Services/ApiClient.service';
import { Router } from '@angular/router';
import { DataService } from 'src/app/Services/Data.service';
import { FormGroup, FormControl, Validators, FormArray, FormBuilder } from '@angular/forms';
import { SessionHelper } from 'src/app/Helpers/SessionHelper';

import { UserDetail } from 'src/app/Models/UserDetails/Userdetail';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';

@Component({
  selector: 'app-user-access',
  templateUrl: './user-access.component.html',
  styleUrls: ['./user-access.component.css']
})
export class UserAccessComponent implements OnInit {

  constructor(private router: Router, private httpClient: HttpClient, private cdRef: ChangeDetectorRef
    , private formBuilder: FormBuilder, private dataService: DataService) { }

  displayedColumns = ['SlNo', 'UserName', 'AccessToPreliminaryReportWriter', 'AccessToDetailedReportWriter'];

  dataSource: MatTableDataSource<UserDetail>;

  @ViewChild(MatPaginator) paginator: MatPaginator;
  @ViewChild(MatSort) sort: MatSort;

  objsessionHelper: SessionHelper;

  UserID: number = 0;
  errorContent: boolean = false;
  UsersList: UserDetail[] = [];

  ngOnInit() {
    this.objsessionHelper = JSON.parse(sessionStorage.getItem("FTR_Session_UAT"));

    if (this.objsessionHelper != null
      && this.objsessionHelper.UserDetail != null
      && this.objsessionHelper.UserDetail.UserID != null) {
      if (this.objsessionHelper.UserDetail.UserType != "MASTER") {
        this.cdRef.detectChanges();
        var message = "Sorry, you do not have access to User Access page";
        // console.log(message);

        this.errorContent = true;
        this.cdRef.detectChanges();
        var errContent = (document.getElementById("errorContent") as HTMLElement);
        errContent.style.display = "block";
        errContent.innerHTML = '<div class="tab-content bg-ligh mt-4 pt-3 mx-4 px-3">' +
          '<div class="tab-pane fade show active"><div class="row"><div class="col-12">' +
          '<h6 class="border-bottom pb-2 mb-4"><b>Access Denied</b></h6></div>' +
          '<div class="col-lg-9 col-md-12">' +
          '<div class="row"><div class="col-md-4 col-sm-12"><div class="mb-4">' + message + '</div>' +
          '</div></div></div></div></div>';

        return;
      }

      this.UserID = this.objsessionHelper.UserDetail.UserID;

      this.GetAllUserDetails();

    }
    else {
      this.router.navigate(['/Login']);
    }
  }

  ngAfterViewInit() {
    // this.dataSource = new MatTableDataSource(this.UsersList); 
    // this.dataSource.paginator = this.paginator;
    // this.dataSource.sort = this.sort;
  }

  applyFilter(filterValue: string) {
    filterValue = filterValue.trim(); // Remove whitespace
    filterValue = filterValue.toLowerCase(); // Datasource defaults to lowercase matches
    this.dataSource.filter = filterValue;
  }

  GetAllUserDetails() {
    let ApiClint = new ApiClientService(this.httpClient);
    ApiClint.GetAsyn("/ReportWriter/GetUserAccessDetails")
      .subscribe(
        Response => {
          let res: any = Response;
          this.dataSource = new MatTableDataSource(res);
          this.dataSource.paginator = this.paginator;
          this.dataSource.sort = this.sort;
          this.UsersList = res;
        },
        error => {
          console.log(error);
          var mainContent = (document.getElementById("mainContentPage") as HTMLLIElement);
          mainContent.style.display = "none";
          this.dataService.onFrmSubmitted.emit();

          this.errorContent = true;
          this.cdRef.detectChanges();

          var errContent = (document.getElementById("errorContent") as HTMLElement);
          errContent.style.display = "block";
          errContent.innerHTML = '<div class="tab-content bg-ligh mt-4 pt-3 mx-4 px-3">' +
            '<div class="tab-pane fade show active"><div class="row"><div class="col-12">' +
            '<h6 class="border-bottom pb-2 mb-4"><b>Error Loading Data</b></h6></div>' +
            '<div class="col-lg-9 col-md-12">' +
            '<div class="row"><div class="col-md-4 col-sm-12"><div class="mb-4">' + error + '</div>' +
            '</div></div></div></div></div>';
        });
  }

  UpdateAccess(page, userID, evt) {
    let chk = (document.getElementById(evt.target.id) as HTMLInputElement);

    let ApiClint = new ApiClientService(this.httpClient);
    var usrDetail = new UserDetail();

    usrDetail.UserID = userID;
    usrDetail.PageType = page;
    if (page == "DETAIL") {
      usrDetail.AccessToDetailedReportWriter = chk.checked;
    } else {
      usrDetail.AccessToPreliminaryReportWriter = chk.checked;
    }

    ApiClint.PostAsJsonAsyn("/ReportWriter/UpdateUserAccess", usrDetail)
      .subscribe(
        Response => {
          let res: any = Response;
          if (res == 1) {
            console.log("Data saved successfully");
          } else {
            console.log("Unable to update user access");
          }
        },
        error => {
          console.log(error);
          document.getElementById("modelText").innerText = "Unable to update user access";
          var image = (document.getElementById("modelImage") as HTMLImageElement);
          image.src = "../../../assets/images/red-cross-mark.png";
          document.getElementById("successModal").style.display = "block";
        }
      );

  }
}