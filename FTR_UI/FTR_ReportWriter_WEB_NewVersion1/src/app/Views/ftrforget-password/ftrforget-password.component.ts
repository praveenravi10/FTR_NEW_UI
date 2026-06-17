import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ApiClientService } from '../../Services/ApiClient.service'
import { SessionHelper } from '../../Helpers/SessionHelper';
import { Router } from '@angular/router';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { DataService } from '../../Services/Data.service';

@Component({
  selector: 'app-ftrforget-password',
  templateUrl: './ftrforget-password.component.html',
  styleUrls: ['./ftrforget-password.component.css']
})
export class FTRForgetPasswordComponent implements OnInit {

  constructor(private httpClient: HttpClient, private router: Router, private dtService: DataService) { }

  ngOnInit() {
    this.objsessionHelper = JSON.parse(sessionStorage.getItem("FTR_Session_UAT"));
    if (this.objsessionHelper != null
      && this.objsessionHelper.UserDetail != null
      && this.objsessionHelper.UserDetail.UserID != null) {
    } else {
      this.dtService.LoadSession();
    }
    this.forgotImage = this.objsessionHelper.WebConfig.AssetPath + this.forgotImage;
    this.logo1 = this.objsessionHelper.WebConfig.AssetPath + this.logo1;
    this.logo = this.objsessionHelper.WebConfig.AssetPath + this.logo;
    this.mailsent = this.objsessionHelper.WebConfig.AssetPath + this.mailsent;
  }

  public ErrorLabel: boolean = false;
  public formForget: boolean = true;
  public resetSuccessful: boolean = false;
  public ErrorMessage: string = "";
  objsessionHelper: SessionHelper;
  forgotImage: string = "assets/images/forgot.png";
  logo1: string = "assets/images/logo1.png";
  logo: string = "assets/images/logo.png";
  mailsent: string = "assets/images/mail-sent.gif";

  public ForgotPasswordForm = new FormGroup({
    EmailID: new FormControl('', [Validators.required, Validators.email]),
  });

  public ValidateEmailId() {
    this.ErrorLabel = false;
    this.ErrorMessage = "";

    let ApiClint = new ApiClientService(this.httpClient);

    if (this.ForgotPasswordForm.value.EmailID != "") {

      ApiClint.GetAsyn("/ReportWriter/ValidateEmailId?EmailId=" + this.ForgotPasswordForm.value.EmailID)
        .subscribe(
          Response => {
            let res: any = Response;
            sessionStorage.removeItem("FTR_Session_UAT");
            if (res == 1) {
              //this.router.navigate(['ResetEmail']);
              this.formForget = false;
              this.resetSuccessful = true;
            }
            else if (res == 2) {
              this.ErrorMessage = "Mail Sent Failed";
              this.ErrorLabel = true;
              // console.log("MailSentFailed");
            }
            else if (res == 3) {
              this.ErrorMessage = "Invalid Email";
              this.ErrorLabel = true;
              // console.log("InvalidEmail");
            }
            else {
              this.ErrorMessage = "Unable to Reset Password";
              this.ErrorLabel = true;
              // console.log("UnabletoResetPassword");
            }
          },
          error => {
            console.log(error);
            this.ErrorMessage = "Unable to Reset Password";
            this.ErrorLabel = true;
          });
    } else {
      this.ErrorLabel = true;
    }
  }

}
