import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';


@Component({
    selector: 'user-creation-modaldialog',
    templateUrl: 'user-creation-modaldialog.html',
})
export class UserCreationModalDialogComponent {

    constructor(public dialogRef: MatDialogRef<UserCreationModalDialogComponent>,
        @Inject(MAT_DIALOG_DATA) public data: any) { }


    onNoClick(): void {
        this.dialogRef.close();
    }

}