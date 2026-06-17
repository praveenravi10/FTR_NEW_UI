import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

import { ApiClientService } from 'src/app/Services/ApiClient.service';
import { DataService } from 'src/app/Services/Data.service';

@Component({
    selector: 'forgot-password-modaldialog',
    templateUrl: 'forgot-password-modaldialog.html',
    styleUrls: ['./forgot-password-modaldialog.component.css']
})
export class ForgotPasswordModalDialogComponent {

    public ErrorLabel: boolean = false;
    public ForgotPasswordForm = new FormGroup({
        EmailID: new FormControl('', [Validators.required, Validators.email]),
    });

    constructor(public dialogRef: MatDialogRef<ForgotPasswordModalDialogComponent>,@Inject(MAT_DIALOG_DATA) public data: any, 
            private httpClient: HttpClient, private router: Router,private dataService: DataService) { }


    onNoClick(): void {
        this.dialogRef.close();
    }

    CheckMailDetails() {
        this.dataService.change_PageLoaderVisibility(true);
        let ApiClient = new ApiClientService(this.httpClient);

        ApiClient.GetAsyn("/UserDetails/ValidateForgotPasssword?EMailID="+this.ForgotPasswordForm.value.EmailID)
            .subscribe(
                Response => {
                    if (Response == true) {
                        this.onNoClick();
                        alert("Reset Password link sent to entered EmailID. Please check Email");
                    } else {
                        this.ErrorLabel = true;
                    }
                    this.dataService.change_PageLoaderVisibility(false);
                },
                error => {
                    console.log(error);
                    this.ErrorLabel = true;
                    this.dataService.change_PageLoaderVisibility(false);
                }
            );
    }

}