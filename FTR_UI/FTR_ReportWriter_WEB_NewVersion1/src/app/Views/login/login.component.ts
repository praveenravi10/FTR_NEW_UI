import { Component, ChangeDetectorRef, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { ApiClientService } from 'src/app/Services/ApiClient.service';
import { DataService } from 'src/app/Services/Data.service';
import { SessionHelper } from 'src/app/Helpers/SessionHelper';
import { UserDetail } from 'src/app/Models/UserDetails/Userdetail';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  constructor(private httpClient: HttpClient, private router: Router, private dataService: DataService
    , private cdRef: ChangeDetectorRef
  ) { }

  public ErrorLabel: boolean = false;
  public LoginForm = new FormGroup({
    EmailId: new FormControl('', Validators.required),
    Password: new FormControl('', Validators.required),
  });

  public loginIcon: string = "assets/images/login.png";
  // public logo1Icon: string = "assets/images/logo1.png";
  public logo1Icon: string = "assets/images/OCA_logo.png";
  public Progressbar: string = "assets/images/Progressbar.gif";

  ngOnInit() {
    let objsessionHelper: SessionHelper = JSON.parse(sessionStorage.getItem("FTR_Session_UAT")!);

    if (objsessionHelper == null
      || objsessionHelper.UserDetail == null
      || objsessionHelper.UserDetail.UserID == null) {
      //this.dataService.LoadSession();

      let objsessionHelper = new SessionHelper();
      let obj = new ApiClientService(this.httpClient);
      let _url = "assets/webconfig.json";
      _url = window.location.href.indexOf("ftr.poconnor.com/ftrreportwriter") > -1 ? "./" + _url : _url;
      obj.GetLocalAsyn(_url)
        .subscribe(
          Response => {
            let obj: any = Response;
            objsessionHelper.WebConfig = obj;

            sessionStorage.setItem("FTR_Session_UAT", JSON.stringify(objsessionHelper));

            this.loginIcon = objsessionHelper.WebConfig.AssetPath + this.loginIcon;
            this.logo1Icon = objsessionHelper.WebConfig.AssetPath + this.logo1Icon;
            this.Progressbar = objsessionHelper.WebConfig.AssetPath + this.Progressbar;
            this.cdRef.detectChanges();
          },
          error => {
            console.log(error);
            alert('Error in configuration, ' + error);
          }
        );
    } else {
      this.router.navigate(['/Detailedreportsummary']);
    }

  }

  public AuthenticateUser() {

    this.ShowHideLoader(true);

    this.ValidateAllFormFields(this.LoginForm);

    let ApiClint = new ApiClientService(this.httpClient);

    if (this.LoginForm.value.EmailId != "" && this.LoginForm.value.Password != "") {

      this.dataService.change_PageLoaderVisibility(true);
      let objsessionHelper: SessionHelper = JSON.parse(sessionStorage.getItem("FTR_Session_UAT"));

      ApiClint.PostAsJsonAsyn("/ReportWriter/AuthenticateUser", this.LoginForm.value)
        .subscribe(
          Response => {
            let res: any = Response;
            // console.log("Login Response : ", Response)
            objsessionHelper.UserDetail = res;
            if (objsessionHelper.UserDetail.Result == 6) {
              sessionStorage.setItem("FTR_Session_UAT", JSON.stringify(objsessionHelper));
              this.dataService.change_PageLoaderVisibility(false);
              this.router.navigate(['/Detailedreportsummary']);
            } else {
              this.ErrorLabel = true;
            }
            this.ShowHideLoader(false);
          },
          error => {
            console.log(error);
            this.ErrorLabel = true;
            //this.dataService.change_PageLoaderVisibility(false);
            this.ShowHideLoader(false);
          });
    }
    else {
      //this.ErrorLabel = true;
      this.ShowHideLoader(false);
    }
  }

  ValidateAllFormFields(formGroup: FormGroup) {
    var keys = Object.keys(formGroup.controls);
    var inValid = [];
    Object.keys(formGroup.controls).forEach(field => {
      const control = formGroup.get(field);
      if (control instanceof FormControl) {
        control.markAsTouched({ onlySelf: true });
      }
    });
  }

  ShowHideLoader(disp) {
    var display = disp ? "block" : "none";
    (document.getElementById("LoginPreLoaderOverlay") as HTMLElement).style.display = display;
  }
}
