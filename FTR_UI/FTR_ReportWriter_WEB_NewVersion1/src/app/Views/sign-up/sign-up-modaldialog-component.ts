import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

import { ApiClientService } from 'src/app/Services/ApiClient.service';
import { DataService } from 'src/app/Services/Data.service';

@Component({
    selector: 'sign-up-modaldialog',
    templateUrl: 'sign-up-modaldialog.html',
    styleUrls: ['./sign-up-modaldialog.component.css']
})
export class SignUpModalDialogComponent {

    public SignUpForm = new FormGroup({
        Name: new FormControl('', Validators.required),
        Email: new FormControl('', [Validators.required, Validators.email]),
        PhoneNumber: new FormControl('', Validators.required),
        UserName: new FormControl('', Validators.required),
        Password: new FormControl('', Validators.required),
        ConfirmPassword: new FormControl('', Validators.required),
    });

    constructor(
        public dialogRef: MatDialogRef<SignUpModalDialogComponent>,
        @Inject(MAT_DIALOG_DATA) public data: any,
        private httpClient: HttpClient,
        private dataService: DataService
    ) { }


    onNoClick(): void {
        this.dialogRef.close();
    }

    SignUp() {
        if (this.SignUpForm.value.Password === this.SignUpForm.value.ConfirmPassword) {
            this.dataService.change_PageLoaderVisibility(true);
            let ApiClint = new ApiClientService(this.httpClient);

            ApiClint.PostAsJsonAsyn("/UserDetails/UserCreation", this.SignUpForm.value)
                .subscribe(
                    Response => {
                        let res = Response;
                        if (res === "true") {
                            this.SignUpForm.reset();
                            this.onNoClick();
                            alert("User Saved Successfully");
                        } else if(res === "false"){
                            alert("Error in User Creation");
                        } else {
                            alert(res);
                        }
                        this.dataService.change_PageLoaderVisibility(false);
                    },
                    error => {
                        console.log(error);
                        alert(error.message);
                        this.dataService.change_PageLoaderVisibility(false);
                    }
                );
        }
        else {
            alert("Password does't match");
        }
    }

    isNumber(evt, len = undefined) {
        evt = (evt) ? evt : window.event;
        var charCode = (evt.which) ? evt.which : evt.keyCode;
        if (charCode > 31 && (charCode < 48 || charCode > 57)) {
            return;
        } else if (len !== undefined && evt.target.value.length >= len) {
            return;
        }
        return;
    }

    FormateMobileNumber(evt) {
        evt = (evt) ? evt : window.event;
        if (evt.which != 8 && evt.which != 0 && (evt.which < 48 || evt.which > 57)) {
            return;
        }
        var curchr = evt.target.value.length;
        if (curchr < 14) {
            var curval = evt.target.value;
            if (curchr == 3) {
                evt.target.value = '(' + curval + ')' + " ";
            } else if (curchr == 9) {
                evt.target.value = curval + "-";
            }
        } else {
            return;
        }
        return;
    }

}