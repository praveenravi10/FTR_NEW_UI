import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { DataService } from 'src/app/Services/Data.service';
import { ApiClientService } from 'src/app/Services/ApiClient.service';
import { UserModel } from 'src/app/Models/User/UserModel';

@Component({
  selector: 'app-reset-password',
  templateUrl: './reset-password.component.html',
  styleUrls: ['./reset-password.component.css']
})
export class ResetPasswordComponent implements OnInit {

  constructor(private activatedRoute: ActivatedRoute, private httpClient: HttpClient, private dataService: DataService, private router: Router) { }

  public ResetPasswordForm = new FormGroup({
    Password: new FormControl('', [Validators.required]),
    ConfirmPassword: new FormControl('', [Validators.required]),
  });

  ngOnInit() {
    let QueryString: any = "";
    this.dataService.change_PageLoaderVisibility(true);
    document.getElementsByTagName("body")[0].style.background = "none";
    document.getElementsByTagName("body")[0].className = "";
    this.activatedRoute.paramMap.subscribe(params => {
      QueryString = params;
      QueryString = QueryString.params.val;
    });

    let obj = new ApiClientService(this.httpClient);
    obj.GetAsyn('/UserDetails/CheckResetPasswordFromLink?EncryptedParameter=' + QueryString)
      .subscribe(
        Response => {
          let obj: any = Response;
          sessionStorage.setItem("FTR_ForgotPasswordSession", JSON.stringify(obj));
          this.dataService.change_PageLoaderVisibility(false);
        },
        error => {
          console.log(error);
          this.router.navigate(['/Error']);
          this.dataService.change_PageLoaderVisibility(false);
        }
      );
  }

  ResetPassword() {
    if (this.ResetPasswordForm.value.Password === this.ResetPasswordForm.value.ConfirmPassword) {      
      this.dataService.change_PageLoaderVisibility(true);
      let objUserDetails: UserModel = JSON.parse(sessionStorage.getItem("FTR_ForgotPasswordSession"));
      objUserDetails.Password = this.ResetPasswordForm.value.Password;
      let obj = new ApiClientService(this.httpClient);
      obj.PostAsJsonAsyn('/UserDetails/UserUpdation', objUserDetails)
        .subscribe(
          Response => {
            let obj: any = Response;
            if (obj === true) {
              sessionStorage.removeItem("FTR_ForgotPasswordSession");
              this.dataService.change_PageLoaderVisibility(false);
              alert("Password Updated Successfully.");
              this.router.navigate(['/Welcome']);
            } else {
              this.router.navigate(['/Error']);
              this.dataService.change_PageLoaderVisibility(false);
            }
          },
          error => {
            console.log(error);
            this.router.navigate(['/Error']);
            this.dataService.change_PageLoaderVisibility(false);
          }
        );
    } else {
      alert("Password doesn't match.");
    }
  }
}
