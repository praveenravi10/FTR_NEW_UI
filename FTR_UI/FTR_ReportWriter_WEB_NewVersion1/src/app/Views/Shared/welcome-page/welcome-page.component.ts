import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { FormGroup, FormControl, Validators } from '@angular/forms';

import { MatDialog } from '@angular/material/dialog';
import { SignUpModalDialogComponent } from '../../sign-up/sign-up-modaldialog-component';
import { ForgotPasswordModalDialogComponent } from '../../forgot-password/forgot-password-modaldialog.component';
import { SessionHelper } from 'src/app/Helpers/SessionHelper';
import { ApiClientService } from 'src/app/Services/ApiClient.service';
import { DataService } from 'src/app/Services/Data.service';

@Component({
    selector: 'app-welcome-page',
    templateUrl: './welcome-page.component.html',
    styleUrls: ['./welcome-page.component.css']
})
export class WelcomePageComponent implements OnInit {

    constructor(public dialog: MatDialog, private httpClient: HttpClient, private router: Router, private dataService: DataService) { }

    public ErrorLabel: boolean = false;
    public LoginForm = new FormGroup({
        UserName: new FormControl('', Validators.required),
        Password: new FormControl('', Validators.required),
    });

    ngOnInit() {
        this.dataService.LoadSession();
        document.body.style.backgroundImage = "url('/assets/images/familybg.jpg')";
        document.getElementsByTagName("body")[0].className = "home-bg";
    }
    
    AuthendicateUser() {
        if (this.LoginForm.value.UserName != "" && this.LoginForm.value.Password != "") {
            this.dataService.change_PageLoaderVisibility(true);

            let objsessionHelper: SessionHelper = JSON.parse(sessionStorage.getItem("FTR_Session_UAT"));

            let ApiClint = new ApiClientService(this.httpClient);

            ApiClint.PostAsJsonAsyn("/UserDetails/AuthendicateUser", this.LoginForm.value)
                .subscribe(
                    Response => {
                        let res: any = Response;
                        objsessionHelper.UserDetails = res;
                        this.dataService.change_UserName(objsessionHelper.UserDetails.UserName);
                        sessionStorage.setItem("FTR_Session_UAT", JSON.stringify(objsessionHelper));
                        this.dataService.change_btnLogoutVisibility(true);
                        this.router.navigate(['/ReportInput']);
                        this.dataService.change_PageLoaderVisibility(false);
                    },
                    error => {
                        console.log(error);
                        this.ErrorLabel = true;
                        this.dataService.change_PageLoaderVisibility(false);
                    }
                );
        } else {
            this.ErrorLabel = true;
        }
    }

    openSignUp_ModalDialog(): void {
        this.dialog.open(SignUpModalDialogComponent, { width: '600px' });
    }
    
    openForgotPassword_ModalDialog(): void {
        this.dialog.open(ForgotPasswordModalDialogComponent, { width: '600px' });
    }

    serialize(obj) {
        var str = [];
        for (var p in obj)
            if (obj.hasOwnProperty(p)) {
                str.push(encodeURIComponent(p) + "=" + encodeURIComponent(obj[p]));
            }
        return str.join("&");
    }
}
