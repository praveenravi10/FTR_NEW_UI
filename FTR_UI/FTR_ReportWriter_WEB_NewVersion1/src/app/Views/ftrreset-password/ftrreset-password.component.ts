import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { DataService } from '../../Services/Data.service';
import { ApiClientService } from '../../Services/ApiClient.service';
import { SessionHelper } from '../../Helpers/SessionHelper';
import { ActivatedRoute, Router } from '@angular/router';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { UserDetail } from '../../Models/UserDetails/Userdetail';

@Component({
  selector: 'app-ftrreset-password',
  templateUrl: './ftrreset-password.component.html',
  styleUrls: ['./ftrreset-password.component.css']
})
export class FTRResetPasswordComponent implements OnInit {
  ErrorLabel: boolean;
  ErrPasswordMatch: boolean;
  ShowContent: boolean = false;
  InvalidLink: boolean = false;
  content: string = "Invalid reset password link";
  http: any;
  UserName: string = "";
  PageLoader: boolean = false;
  constructor(private httpClient: HttpClient, private router: Router, private dataService: DataService
    , private activatedRoute: ActivatedRoute) { }

  public PasswordReset = new FormGroup({
    Password: new FormControl('', [Validators.required]),
    ConfirmPassword: new FormControl('', [Validators.required]),
  });

  ngOnInit() {
    //this.LoadSession();

    let QueryString: any = "";
    this.activatedRoute.paramMap.subscribe(params => {
      QueryString = params;
      QueryString = QueryString.params.Input;
    });
    let objsessionHelper = new SessionHelper();
    let obj = new ApiClientService(this.httpClient);
    let _url = "assets/webconfig.json";
    _url = window.location.href.indexOf("ftr.poconnor.com/ftrreportwriter") > -1 ? "./" + _url : _url;

    obj.GetLocalAsyn(_url)
      .subscribe(
        Response => {
          let resu: any = Response;
          objsessionHelper.WebConfig = resu;
          sessionStorage.setItem("FTR_Session_UAT", JSON.stringify(objsessionHelper));

          let obj = new ApiClientService(this.httpClient);
          obj.GetAsyn('/ReportWriter/ValidatePasswordResetLink?Input=' + QueryString)
            .subscribe(
              Response => {
                let obj: any = Response;
                if (obj.Result == "6") {
                  this.UserName = obj.FirstName + " " + obj.LastName
                  sessionStorage.setItem("FTRRW_ForgotPasswordSession", JSON.stringify(obj));
                  this.ShowContent = true;
                } else {
                  this.InvalidLink = true;
                }
              },
              error => {
                console.log(error);
                this.content = "Unable to load password reset page.\n Please try after some time.";
                this.InvalidLink = true;
              }
            );
        },
        error => {
          console.log(error);
          alert('Error in configuration, ' + error);
        }
      );
  }

  passwordsChk() {
    this.ErrPasswordMatch = false;
  }

  ResetPassword() {
    if (!this.validateAllFormFields(this.PasswordReset)) {
      return;
    }

    if (this.PasswordReset.value.Password != ""
      && this.PasswordReset.value.ConfirmPassword != "") {
      this.ShowHideLoader(true);

      if (this.PasswordReset.value.Password === this.PasswordReset.value.ConfirmPassword) {
        this.ErrPasswordMatch = false;
        let objUserDetails: UserDetail = JSON.parse(sessionStorage.getItem("FTRRW_ForgotPasswordSession")!);
        objUserDetails.Password = this.PasswordReset.value.Password;
        let obj = new ApiClientService(this.httpClient);
        obj.PostAsJsonAsyn('/ReportWriter/UpdateUserDetail', objUserDetails)
          .subscribe(
            Response => {
              let obj: any = Response;
              if (obj === true) {
                sessionStorage.removeItem("FTRRW_ForgotPasswordSession");
                this.content = "Password Updated Successfully.";
                this.InvalidLink = true;
                this.ShowContent = false;
              }
              this.ShowHideLoader(false);
            },
            error => {
              console.log(error);
              this.ShowHideLoader(false);
            }
          );
      } else {
        this.ErrPasswordMatch = true;
        this.ErrorLabel = true;
        this.ShowHideLoader(false);
      }
    }
  }


  validateAllFormFields(formGroup: FormGroup) {
    var keys = Object.keys(formGroup.controls);
    var inValid = [];
    Object.keys(formGroup.controls).forEach(field => {
      try {
        const control = formGroup.get(field);
        if (control instanceof FormControl) {
          control.markAsTouched({ onlySelf: true });
        }

        if (control != null) {
          if (control.status == "INVALID") {
            inValid.push(field);
          }
        }
      } catch (ex) {
        console.log("Error : " + ex);
      }
    });

    return inValid.length == 0;
  }

  ShowHideLoader(disp) {
    var display = disp ? "block" : "none";

    (document.getElementById("ResetPreLoaderOverlay") as HTMLElement).style.display = display;

    if (disp) {
      document.body.classList.add("pageOverlay");
    } else {
      document.body.classList.remove("pageOverlay");
    }
  }
}
