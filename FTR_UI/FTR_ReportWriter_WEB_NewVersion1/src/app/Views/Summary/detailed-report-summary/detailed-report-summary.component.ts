import { ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { DataService } from '../../../Services/Data.service';
import { Router } from '@angular/router';

import { Observable, of } from 'rxjs';
import { CourseItem } from '../../../store/models/courseItem.model';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { ApiClientService } from '../../../Services/ApiClient.service';
import { SessionHelper } from '../../../Helpers/SessionHelper';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { DetailedReport, PropertyType, State, Cities, Users } from '../../../Models/DetailedReportWriter/DetailedReportWriter';
import { MomentDateAdapter } from '@angular/material-moment-adapter';
import { DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE } from '@angular/material/core';
import $ from "jquery";
import 'select2';
import 'jsuites';
import * as bootstrap from 'bootstrap';

import { debounceTime, distinctUntilChanged, switchMap, tap, catchError, startWith } from 'rxjs/operators';
import { CityService } from 'src/app/Services/City.service';
import { AppraiserInformationListComponent } from '../../appraiser-information-list/appraiser-information-list.component';
import { NotificationService } from '../../../Services/Notification.service';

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
  selector: 'app-detailed-report-summary',
  templateUrl: './detailed-report-summary.component.html',
  styleUrls: ['./detailed-report-summary.component.css'],
  providers: [
    { provide: DateAdapter, useClass: MomentDateAdapter, deps: [MAT_DATE_LOCALE] },

    { provide: MAT_DATE_FORMATS, useValue: MY_Date_FORMATS },
  ],
})
export class DetailedReportSummaryComponent implements OnInit {

  courseItems$: Observable<Array<CourseItem>>;
  displayedColumns = ['Address', 'JobNumber', 'CompanyName', 'PropertyType', 'AdvisorName', 'CostSegregationSpecialistName', 'ReviewerName', 'Action'];//, 'DueDate', 'StatusName'];

  dataSource: MatTableDataSource<DetailedReport>;
  @ViewChild(MatPaginator) paginator: MatPaginator;
  @ViewChild(MatSort) sort: MatSort;
  @ViewChild(AppraiserInformationListComponent) appraiserListRef: AppraiserInformationListComponent;

  _detailedReport: DetailedReport[] = [];

  objsessionHelper: SessionHelper;

  UserID: number = 0;
  errorContent: boolean = false;
  isMaster: boolean = false;

  Statuses: any[] = [];
  PropertyTypes: PropertyType[] = [];
  States: State[] = [];
  SharedToUsers: Users[] = [];
  AllUsers: Users[] = [];
  selectedShareUsers: Users[] = [];
  sharingAddressID: number = 0;

  get availableShareUsers(): Users[] {
    const selectedIds = new Set(this.selectedShareUsers.map(u => u.UserID));
    return this.AllUsers.filter(u => !selectedIds.has(u.UserID));
  }

  removeShareUser(user: Users) {
    this.selectedShareUsers = this.selectedShareUsers.filter(u => u.UserID !== user.UserID);
    this.cdRef.detectChanges();
    setTimeout(() => {
      $('#emailAddr').select2({ dropdownParent: $('#shareModal'), placeholder: 'Select a user to add…' });
    }, 50);
  }

  tickMarkImage: string = "assets/images/tick-mark.png";
  Progressbar: string = "assets/images/Progressbar.gif";
  PageLoaderr: boolean = false;

  Cities: Cities[] = [];

  SearchForm!: FormGroup;

  //State: State = new State();
  AddnewCities$: Observable<any[]>;

  ApiClint: any = new ApiClientService(this.httpClient);

  constructor(private router: Router, private httpClient: HttpClient, private cdRef: ChangeDetectorRef
    , private formBuilder: FormBuilder, private dataService: DataService, private cityService: CityService
    , private notif: NotificationService) {
    debugger;
  }

  public AddressForm = new FormGroup({
    PropertyAddress: new FormControl('', [Validators.required, Validators.minLength(5)]),
    City: new FormControl('', Validators.required),
    State: new FormControl('', Validators.required),
    Zip: new FormControl('', [
      Validators.required,
      Validators.pattern("^[0-9]*$")]),
    PropertyType: new FormControl('', Validators.required)
  });

  ngAfterViewInit() {
    setTimeout(() => {
      this.applyChanges();
      this.cdRef.detectChanges();

      $(".btn-close").on("click", function () {
        document.querySelectorAll('.modal.show').forEach(el => {
          bootstrap.Modal.getInstance(el as HTMLElement)?.hide();
        });
      });
    }, 1000);
  }

  ShowHideLoader(disp) {
    var display = disp ? "block" : "none";

    (document.getElementById("DRWPreLoaderOverlay") as HTMLElement).style.display = display;

    if (disp) {
      document.body.classList.add("pageOverlay");
    } else {
      document.body.classList.remove("pageOverlay");
    }
  }

  ngOnInit() {
    setTimeout(() => {
      this.ShowHideLoader(true);

      this.dataSource = new MatTableDataSource(this._detailedReport);
      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;

      this.objsessionHelper = JSON.parse(sessionStorage.getItem("FTR_Session_UAT")!);

      if (this.objsessionHelper != null
        && this.objsessionHelper.UserDetail != null
        && this.objsessionHelper.UserDetail.UserID != null) {
        this.isMaster = this.objsessionHelper.UserDetail.UserType === 'MASTER';
        // if (!this.objsessionHelper.UserDetail.AccessToDetailedReportWriter) {
        //   this.cdRef.detectChanges();
        //   var message = "Sorry, you do not have access to detailed report summary page";
        //   console.log(message);
        //   this.errorContent = true;
        //   this.cdRef.detectChanges();
        //   var errContent = (document.getElementById("errorContent") as HTMLElement);
        //   if (errContent != null) {
        //     errContent.style.display = "block";
        //     errContent.innerHTML = '<div class="tab-content bg-ligh mt-4 pt-3 mx-4 px-3">' +
        //       '<div class="tab-pane fade show active"><div class="row"><div class="col-12">' +
        //       '<h6 class="border-bottom pb-2 mb-4"><b>Access Denied</b></h6></div>' +
        //       '<div class="col-lg-9 col-md-12">' +
        //       '<div class="row"><div class="col-md-4 col-sm-12"><div class="mb-4">' + message + '</div>' +
        //       '</div></div></div></div></div>';
        //   }
        //   this.ShowHideLoader(false);
        //   return false;
        // }
        this.UserID = this.objsessionHelper.UserDetail.UserID;

        this.tickMarkImage = this.objsessionHelper.WebConfig.AssetPath + this.tickMarkImage;
        this.Progressbar = this.objsessionHelper.WebConfig.AssetPath + this.Progressbar;

        this.LoadSummary();
      }
      else {
        this.router.navigate(['/Login']);
      }
    }, 1000);

    var ApiClint = this.ApiClint;

    const cityControlform = this.AddressForm.get('City');
    this.AddnewCities$ = cityControlform.valueChanges.pipe(
      startWith(''),
      debounceTime(300),
      distinctUntilChanged(),
      switchMap(value => {
        const searchTerm = typeof value === 'string' ? value.trim() : '';
        if (searchTerm.length >= 2) {
          return this.cityService.searchCities(searchTerm).pipe(
            catchError(err => {
              console.error('Error fetching cities:', err);
              return of([]);
            })
          );
        }
        return of([]);
      }),
      tap(cities => {
        // console.log('Cities from API:', cities);
        $(".cdk-overlay-container").css("z-index", 99999);
        this.cdRef.detectChanges();
      })
    );

    $(".select2").select2({
      placeholder: "Select",
      closeOnSelect: true
    });

    // $('#City').select2({
    //   placeholder: "Select",
    //   dropdownParent: $("#detailedModal"),
    //   closeOnSelect: true
    // }).on('change', function (event) {

    //   var selElem = (event.currentTarget as HTMLInputElement);
    //   var nextSib = (selElem.nextElementSibling as HTMLSpanElement)
    //   var errMsg = (document.getElementById("err" + selElem.id) as HTMLElement);

    //   if (selElem.value.trim() == "") {
    //     errMsg.style.display = "block";
    //     nextSib.classList.add("select2Border");
    //   } else {
    //     errMsg.style.display = "none";
    //     nextSib.classList.remove("select2Border");
    //   }
    // });

    // $('#State').select2({
    //   placeholder: "Select",
    //   dropdownParent: $("#detailedModal"),
    //   closeOnSelect: true
    // }).on('change', function (event) {
    //   var selElem = (event.currentTarget as HTMLInputElement);
    //   var nextSib = (selElem.nextElementSibling as HTMLSpanElement)
    //   var errMsg = (document.getElementById("err" + selElem.id) as HTMLElement);

    //   if (selElem.value.trim() == "") {
    //     errMsg.style.display = "block";
    //     nextSib.classList.add("select2Border");
    //   } else {
    //     errMsg.style.display = "none";
    //     nextSib.classList.remove("select2Border");
    //   }

    //   let stateID = (event.currentTarget as HTMLInputElement).value;

    //   if (parseInt(stateID) == 0) {
    //     $("#City").empty();
    //     return false;
    //   }

    //   ApiClint.GetAsyn("/ReportWriter/GetCities?stateID=" + stateID)
    //     .subscribe(
    //       Response => {
    //         let res: any = Response;
    //         if (res.length > 0) {
    //           this.Cities = res;
    //           $("#City").empty();
    //           $("#City").append('<option>Select</option>');
    //           this.Cities.forEach(element => {
    //             $("#City").append('<option value="' + element.CityID + '">' + element.CityName + '</option>');
    //           });
    //         }
    //         else {
    //           $("#City").empty();
    //           $("#City").append('<option>Select</option>');
    //           console.log("No records found");
    //         }
    //       },
    //       error => {
    //         console.log("Error occured while calling the API GetCities : " + error);
    //         alert("Error occured while fetching cities.");
    //       });
    // });

    $('#PropertyType').select2({
      placeholder: "Select",
      dropdownParent: $("#detailedModal"),
      closeOnSelect: true
    }).on('change', function (event) {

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
    });

  }

  displayNewCity = (city: any): string => {
    if (!city) return '';
    return typeof city === 'string' ? city : city.CityName;
  };


  onNewCitySelect(city: any) {
    this.AddressForm.get('City').setValue(city);
    this.getStateByCity(city.StateID);
  }

  getStateByCity(stateId: number) {
    this.ApiClint.GetAsyn("/ReportWriter/GetStateByCity?stateId=" + stateId)
      .subscribe((res: any) => {
        this.States = res;
      });
  }

  filterAppraisers(value: string) {
    if (this.appraiserListRef) {
      this.appraiserListRef.applyFilter(value);
    }
  }

  applyFilter(filterValue: string) {
    filterValue = filterValue.trim(); // Remove whitespace
    filterValue = filterValue.toLowerCase(); // Datasource defaults to lowercase matches
    this.dataSource.filter = filterValue;
    this.applyChanges();
  }

  applyChanges() {
    setTimeout(() => {
      var UserIdd = this.UserID;
      var _detailedReport = this._detailedReport;
      var statuses = this.Statuses;
      var ApiClint = this.ApiClint;
      var notif = this.notif;

      //if ($('.select2').hasClass("select2-hidden-accessible")) {
      $(".modalSelect2").select2({
        placeholder: "Select",
        closeOnSelect: true
      });
      //}

      this._detailedReport.forEach(element => {
        var eff = (document.getElementById("DueDate-" + element.AddressId) as HTMLInputElement);
        if (eff != null) {
          eff.value = element.DueDate;
        }

        $("#status-" + element.AddressId).on("change", function (e) {
          var addrID = parseInt(e.currentTarget.id.split('-')[1]);

          var value = parseInt((e.currentTarget as HTMLInputElement).value);

          var input = {
            AddressID: addrID,
            UserID: UserIdd,
            StatusID: value
          };

          _detailedReport.find(x => x.AddressId == addrID).StatusId = value;
          _detailedReport.find(x => x.AddressId == addrID).StatusName = statuses.find(x => x.Id == value).Name;

          ApiClint.PostAsJsonAsyn("/ReportWriter/UpdateStatusInAddress", input)
            .subscribe(
              Response => {
                let res: any = Response;

                if (res != 1) {
                  notif.error("Unable to update the status");
                  // console.log("Unable to update the status");
                }
              },
              error => {
                console.log("Error occured while calling the API UpdateAddressStatus : " + error);
                notif.error("Error occurred while updating status.");
              });
        });
      });
    }, 1000);
  }

  // ResetValues() {
  //   (document.getElementById("PropertyAddress") as HTMLInputElement).value = "";
  //   (document.getElementById("Zip") as HTMLInputElement).value = "";
  //   $("#State").select2("val", "0");
  //   $("#City").empty();
  //   $("#PropertyType").select2("val", "0");
  // }

  ResetValues() {
    this.AddressForm.reset({
      PropertyAddress: '',
      City: '',  // or '' depending on your needs
      State: '',
      Zip: '',
      PropertyType: '0'
    });
    this.States = [];
    $("#PropertyType").select2("val", "0");
  }

  GetCities(stateID) {
    this.ApiClint.GetAsyn("/ReportWriter/GetCities?stateID=" + stateID)
      .subscribe(
        Response => {
          let res: any = Response;

          if (res.length > 0) {
            this.Cities = res;
            this.cdRef.detectChanges();
          }
          else {
            this.notif.warning("Unable to fetch cities");
            // console.log("Unable to fetch cities");
          }
          this.cdRef.detectChanges();
        },
        error => {
          console.log("Error occured while calling the API GetCities : " + error);
          this.notif.error("Error occurred while fetching cities.");
        });
  }

  LoadSummary() {
    this.ShowHideLoader(true);
    this.ApiClint.GetAsyn("/ReportWriter/GetDetailedReportSummary?UserId=" + this.UserID)
      .subscribe(
        Response => {
          let res: any = Response;
          this.Statuses = res.ReportStatus;
          this.PropertyTypes = res.PropertyType;
          //this.States = res.States;
          //this.SharedToUsers = res.Users;

          if (res.DetailedReport != null) {
            this._detailedReport = res.DetailedReport.map(x => {
              return {
                Action: x.Action,
                AddressId: x.AddressId,
                Address: x.Address,
                JobNumber: x.JobNumber,
                CompanyName: x.CompanyName,
                PropertyType: x.PropertyType,
                AdvisorName: x.AdvisorName,
                CostSegregationSpecialistName: x.CostSegregationSpecialistName,
                ReviewerName: x.ReviewerName,
                StatusId: x.StatusId,
                ReportDetails: "Address:" + x.Address + " Job No: " + x.JobNumber,
                ClientDetails: "Company Name: " + x.CompanyName + " Property Type : " + x.PropertyType,
                PreparerDetails: "Advisor name: " + x.AdvisorName + " Cost Segregation Specialist name: " + x.CostSegregationSpecialistName + " Reviewer name: " + x.ReviewerName,
                DueDate: x.DueDate,
                Status: x.StatusId,
                StatusName: x.StatusId == 0 || x.StatusId == null ? "Select" : this.Statuses.find(s => s.Id == x.StatusId).Name,
                ReportOwner: x.ReportOwner
              };
            });
          }

          this.dataSource = new MatTableDataSource(this._detailedReport);
          this.dataSource.paginator = this.paginator;
          this.dataSource.sort = this.sort;
          this.cdRef.detectChanges();

          this.ShowHideLoader(false);
        },
        error => {
          console.log(error);
          this.ShowHideLoader(false);
        });
  }

  UpdateDueDate(addrID, eve) {
    var DueDateVal = eve.targetElement.value;

    var input = {
      AddressID: addrID,
      UserID: this.UserID,
      DueDate: DueDateVal
    };

    this._detailedReport.find(x => x.AddressId == addrID).DueDate = DueDateVal;

    this.ApiClint.PostAsJsonAsyn("/ReportWriter/UpdateDueDateInAddress", input)
      .subscribe(
        Response => {
          let res: any = Response;

          if (res != 1) {
            this.notif.error("Unable to update due date");
            // console.log("Unable to update due date");
          }
        },
        error => {
          console.log("Error occured while calling the API UpdateDueDateInAddress : " + error);
          this.notif.error("Error occurred while updating due date.");
        });
  }

  PostData(addrID) {
    localStorage.setItem("AddressID", addrID);
    window.location.href = this.objsessionHelper.WebConfig.URL + "/#/Detailedreportwriter";
  }

  writeData(name, evt) {
    if (!evt) {
      var args = "{}";
    } else {
      var args = JSON.stringify(evt.params, function (key, value) {
        if (value && value.nodeName) return "[DOM node]";
        if (value instanceof $.Event) return "[$.Event]";
        return value;
      });
    }
    var $e = $("<li>" + name + " -> " + args + "</li>");
    // console.log($e);
    $e.animate({ opacity: 1 }, 10000, 'linear', function () {
      $e.animate({ opacity: 0 }, 2000, 'linear', function () {
        $e.remove();
      });
    });
  }

  ValidateAllFormFields(formGroup: FormGroup) {         //{1}
    // Object.keys(formGroup.controls).(fieforEachld => {  //{2}
    //   const control = formGroup.get(field);             //{3}
    //   if (control instanceof FormControl) {             //{4}
    //     control.markAsTouched({ onlySelf: true });
    //   } else if (control instanceof FormGroup) {        //{5}
    //     this.validateAllFormFields(control);            //{6}
    //   }
    // });

    var keys = Object.keys(formGroup.controls);
    var inValid = [];
    Object.keys(formGroup.controls).forEach(field => {
      const control = formGroup.get(field);
      if (control instanceof FormControl) {
        control.markAsTouched({ onlySelf: true });
      }
      if (field == "City" || field == "PropertyType") {
        var selElem = (document.getElementById(field) as HTMLSelectElement);
        var nextSib = (selElem.nextElementSibling as HTMLSpanElement)
        var errMsg = (document.getElementById("err" + field) as HTMLElement);

        if (selElem.value.trim() == "" || selElem.value.trim() == "0") {
          errMsg.style.display = "block";
          nextSib.classList.add("select2Border");
          inValid.push(field);
        } else {
          errMsg.style.display = "none";
          nextSib.classList.remove("select2Border");
        }
      }
    });

    return inValid.length == 0;
  }

  SaveAddressDetails(formGroup: FormGroup) {
    if (!this.ValidateAllFormFields(formGroup)) {
      return;
    }

    var PropertyAddress = (document.getElementById("PropertyAddress") as HTMLInputElement).value;
    // var City = (document.getElementById("City") as HTMLInputElement).value;
    var selectedCity: any = this.AddressForm.get('City').value;
    var City = selectedCity.CityID;
    // var State = (document.getElementById("State") as HTMLInputElement).value;
    var State = String(this.States[0].StateID)
    var Zip = (document.getElementById("Zip") as HTMLInputElement).value;
    var PropertyType = (document.getElementById("PropertyType") as HTMLInputElement).value;

    var input = {
      FTR_UserID: this.UserID,
      FTR_PhysicalAddress: PropertyAddress,
      FTR_CityPropInfo: City,
      FTR_StatePropInfo: State,
      FTR_ZipPropInfo: Zip,
      FTR_PropertyType: PropertyType,
    };

    this.ApiClint.PostAsJsonAsyn("/ReportWriter/CreateDetailedReportAddress", input)
      .subscribe(
        Response => {
          let res: any = Response;
          if (res != 1) {
            this.notif.error("Unable to create address");
            // console.log("Unable to create address");
          } else {
            (document.getElementById("closeAddress") as HTMLDivElement).click();
            this.notif.success("Address created successfully.");

            this.LoadSummary();

            this.applyChanges();
          }
        },
        error => {
          console.log("Error occured while calling the API CreateDetailedReportAddress : " + error);
          this.notif.error("Error occurred while creating address.");
        });
  }

  OpenSharingWindow(addrID) {
    this.ShowHideLoader(true);
    this.sharingAddressID = addrID;

    var input = {
      UserID: this.UserID,
      AddressID: addrID
    };

    this.ApiClint.PostAsJsonAsyn("/ReportWriter/FetchSharedUsers", input)
      .subscribe(
        Response => {
          let res: Users[] = Response;
          if (res != null) {
            this.SharedToUsers = res.filter(s => s.IsShared == "TRUE");
            this.AllUsers = res;
            this.selectedShareUsers = [...this.SharedToUsers];
            this.cdRef.detectChanges();
          } else {
            this.notif.error("Unable to load users");
            // console.log("Unable to load users");
          }
          this.ShowHideLoader(false);
          bootstrap.Modal.getOrCreateInstance(document.getElementById('shareModal')).show();
          setTimeout(() => {
            $('#emailAddr').off('change').select2({
              dropdownParent: $('#shareModal'),
              placeholder: 'Select a user to add…'
            }).on('change', (e: any) => {
              const userId = parseInt($(e.target).val() as string);
              if (!userId) return;
              const user = this.AllUsers.find(u => u.UserID === userId);
              if (user && !this.selectedShareUsers.find(u => u.UserID === userId)) {
                this.selectedShareUsers = [...this.selectedShareUsers, user];
                this.cdRef.detectChanges();
              }
              $('#emailAddr').val('').trigger('change.select2');
            });
          }, 150);
        },
        error => {
          this.ShowHideLoader(false);
          console.log("Error occured while calling the API FetchSharedUsers : " + error);
          this.notif.error("Error occurred while loading users.");
        });
  }

  SaveSharedUsers() {
    var userIds = this.selectedShareUsers.map(u => u.UserID).join(',');

    var input = {
      SharedUserIDs: userIds,
      AddressID: this.sharingAddressID,
      UserID: this.UserID
    };

    this.ApiClint.PostAsJsonAsyn("/ReportWriter/SaveSharedUsers", input)
      .subscribe(
        Response => {
          let res: any = Response;

          if (res != 1) {
            this.notif.error("Unable to save shared users");
            // console.log("Unable to save shared users");
          } else {
            this.notif.success("Property successfully shared to selected users");
            this.OpenSharingWindow(this.sharingAddressID);
          }
        },
        error => {
          console.log("Error occured while calling the API SaveSharedUsers : " + error);
          this.notif.error("Error occurred while saving shared users.");
        });
  }

  confirmDelete(addrID) {
    this.notif.confirm({
      title: 'Delete Property',
      message: 'Are you sure you want to delete this Property? This action cannot be undone.',
      confirmLabel: 'Yes, Delete',
      cancelLabel: 'Cancel',
      type: 'danger',
      onConfirm: () => this.DeleteAddress(addrID)
    });
  }

  DeleteAddress(addrID) {
    var input = {
      UserID: this.UserID,
      AddressID: addrID
    };

    this.ApiClint.PostAsJsonAsyn("/ReportWriter/DeleteDetailedReport", input)
      .subscribe(
        Response => {
          let res: any = Response;

          if (res > 0) {
            this.notif.success("Property deleted successfully");
            this.LoadSummary();
            this.applyChanges();
          }
          else {
            this.notif.error("Unable to delete property");
            // console.log("Unable to delete detailed report");
          }
        },
        error => {
          console.log("Error occured while calling the API DeleteDetailedReport : " + error);
          this.notif.error("Error occurred while deleting property.");
        });
  }
}
