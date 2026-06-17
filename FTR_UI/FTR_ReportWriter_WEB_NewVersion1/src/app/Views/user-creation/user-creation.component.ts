import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';

import { ApiClientService } from 'src/app/Services/ApiClient.service';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

import { MatDialog } from '@angular/material/dialog';
import { UserCreationModalDialogComponent } from '../user-creation/user-creation-modaldialog.component'

@Component({
  selector: 'app-user-creation',
  templateUrl: './user-creation.component.html',
  styleUrls: ['./user-creation.component.css']
})
export class UserCreationComponent implements OnInit {

  public userCreationForm = new FormGroup({
    Name: new FormControl('', [Validators.required]),
    EmailID: new FormControl('', [Validators.required, Validators.email]),
    DOB: new FormControl('', [Validators.required]),
    Address: new FormControl('', [Validators.required]),
    State: new FormControl('', [Validators.required]),
    City: new FormControl('', [Validators.required]),
    Zip: new FormControl('', [Validators.required]),
  });

  constructor(private httpClient: HttpClient, public dialog: MatDialog, private router: Router) { }

  ngOnInit() {
    document.getElementById("navHeader").style.display = "none";
  }

  openDialog(): void {
    const dialogRef = this.dialog.open(UserCreationModalDialogComponent, {
      width: '600px',
      data: { UserName: "", Password: "" }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result !== undefined) {
        this.CreateUser(result);
      }
    });
  }

  CreateUser(data) {
    let formVal: any = this.userCreationForm.value;
    formVal.UserName = data.UserName;
    formVal.Password = data.Password;
    let ApiClint = new ApiClientService(this.httpClient);

    let body = `Name=${formVal.Name}&Email=${formVal.EmailID}`
      + `&DateofBirth=${new Date(formVal.DOB).toLocaleDateString()}&Address=${formVal.Address}`
      + `&State=${formVal.State}&City=${formVal.City}`
      + `&Zip=${formVal.Zip}&UserName=${formVal.UserName}`
      + `&Password=${formVal.Password}`;

    ApiClint.PostAsJsonAsyn("/UserDetails/UserCreation", body)
      .subscribe(
        Response => {
          this.userCreationForm.reset();
          alert("User Saved Successfully");
          this.router.navigate(['/Login']);
        },
        error => {
          console.log(error);
          alert("Something went wrong, " + error);
        }
      );
  }

  isNumber(evt, len = undefined) {
    evt = (evt) ? evt : window.event;
    var charCode = (evt.which) ? evt.which : evt.keyCode;
    if (charCode > 31 && (charCode < 48 || charCode > 57)) {
      return false;
    } else if (len !== undefined && evt.target.value.length >= len) {
      return false;
    }
    return true;
  }
}
