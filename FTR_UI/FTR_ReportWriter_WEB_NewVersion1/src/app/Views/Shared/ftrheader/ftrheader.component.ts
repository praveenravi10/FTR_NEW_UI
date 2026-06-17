import { HttpClient } from '@angular/common/http';
import { DataService } from '../../../Services/Data.service';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { NavigationStart, Router } from '@angular/router';
import { SessionHelper } from '../../../Helpers/SessionHelper';

@Component({
  selector: 'app-ftrheader',
  templateUrl: './ftrheader.component.html',
  styleUrls: ['./ftrheader.component.css']
})
export class FTRHeaderComponent implements OnInit {

  showTimer: boolean = false;
  IsMaster: boolean = false;
  AccesstoDtlRR: boolean = false;
  AccesstoPrilmRR: boolean = false;
  ShowSaveBtn: boolean = false;
  UserName: string;
  designation: string;
  userInitials: string = "";
  constructor(private router: Router, private httpClient: HttpClient, private cdRef: ChangeDetectorRef
    , private formBuilder: FormBuilder, private dataService: DataService) { }

  timeLeft: number = 600;
  interval;

  timeMinute: number = 2;
  timeSeconds: number = 0;

  events: any[] = [];

  PageLoaderr: boolean = true;

  profilePic: string = "assets/images/profilePic.png";
  logo1: string = "assets/images/logo1.png";
  Progressbar: string = "assets/images/Progressbar.gif";
  tickMarkImage: string = "assets/images/tick-mark.png";
  logout: string = "assets/images/logout.png";

  ngOnInit() {

    this.dataService.currentMessage_ISShow_PageLoader.subscribe(message => this.PageLoaderr = message);

    var thisUrl = this.router.url;
    if (thisUrl != "/ForgetPassword") {
      let objsessionHelper: SessionHelper = JSON.parse(sessionStorage.getItem("FTR_Session_UAT")!);

      if (objsessionHelper != null
        && objsessionHelper.UserDetail != null
        && objsessionHelper.UserDetail.UserID != null) {
        //this.router.navigate(['/Login']);

        if (objsessionHelper.UserDetail.UserType == "MASTER") {
          this.IsMaster = true;
          this.cdRef.detectChanges();
        }

        this.cdRef.detectChanges();

        // if (objsessionHelper.UserDetail.AccessToDetailedReportWriter) {
        //   this.AccesstoDtlRR = true;
        // }

        // if (objsessionHelper.UserDetail.AccessToPreliminaryReportWriter) {
        //   this.AccesstoPrilmRR = true;
        // }

        this.UserName = objsessionHelper.UserDetail.FirstName + " " + objsessionHelper.UserDetail.LastName;

        const _fn = (objsessionHelper.UserDetail.FirstName || "").trim();
        const _ln = (objsessionHelper.UserDetail.LastName || "").trim();
        this.userInitials = ((_fn.charAt(0) || "") + (_ln.charAt(0) || "")).toUpperCase() || "U";

        this.designation = objsessionHelper.UserDetail.Designation;

        this.profilePic = objsessionHelper.WebConfig.AssetPath + this.profilePic;
        this.logo1 = objsessionHelper.WebConfig.AssetPath + this.logo1;
        this.Progressbar = objsessionHelper.WebConfig.AssetPath + this.Progressbar;
        this.tickMarkImage = objsessionHelper.WebConfig.AssetPath + this.tickMarkImage;
        this.logout = objsessionHelper.WebConfig.AssetPath + this.logout;

        let element = document.getElementById('profilePic') as HTMLImageElement;
        if (element != null && element != undefined) {
          element.src = objsessionHelper.UserDetail.ProfilePic == "" || objsessionHelper.UserDetail.ProfilePic == null
            || objsessionHelper.UserDetail.ProfilePic == "null"
            ? this.profilePic : objsessionHelper.UserDetail.ProfilePic;
        }

        this.dataService.onFrmSubmitted.subscribe((flag: any) => {
          this.showTimer = flag;
          this.ShowSaveBtn = flag;
          //this.cdRef.detectChanges();
          //if (flag) { this.startTimer(); }
        });

        //this.cdRef.detectChanges();
      } else {
        this.router.navigate(['/Login']);
      }
    } else {

    }
  }

  /** True when the user is on the Detailed Report Summary page, where the
   *  Appraiser / OMS Data modals exist in the DOM. Used to surface those
   *  settings inside the profile menu only where they are functional. */
  get isSummaryPage(): boolean {
    return (this.router.url || "").toLowerCase().indexOf("detailedreportsummary") !== -1;
  }

  public SaveDetailedReportWriter() {
    this.dataService.onFormSubmitted.emit();
  }

  startTimer() {
    if (this.interval != undefined) {
      clearInterval(this.interval);
      this.interval = undefined;
    }

    this.interval = setInterval(() => {
      // console.log("inside log");
      if (this.timeSeconds > 0) {
        this.timeSeconds = this.timeSeconds - 1;
      }
      else if (this.timeSeconds == 0 && this.timeMinute == 0) {
        this.SaveDetailedReportWriter();
        this.timeMinute = 2;
        this.timeSeconds = 0;
      }
      else {
        this.timeMinute--;
        this.timeSeconds = 59;
      }
    }, 1000);
  }

  public Logout() {
    sessionStorage.removeItem("FTR_Session_UAT");
    this.router.navigate(['/Login']);
  }

  public Redirect(page) {
    if (page == "APPR") {
      this.router.navigate(['/AppraiserInformation']);
    } else if (page == "APPRList") {
      this.router.navigate(['/AppraiserInformationList']);
    }
  }
}
