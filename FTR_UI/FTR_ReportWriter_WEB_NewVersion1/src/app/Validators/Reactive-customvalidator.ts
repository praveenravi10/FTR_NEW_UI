import { AbstractControl } from '@angular/forms';

export function AlphaNumeric(control: AbstractControl) {
    if (isNaN(Number(control.value)) == false) {
        return { isalphanumeric: true };
    }
    return null;
}

export function Alphabet(control: AbstractControl) {
    let matches = control.value.match(/\d+/g);
    if (control.value !== "" && matches != null) {
        return { isalphabet: true };
    }
    return null;
}

export function OnlyNumber(control: AbstractControl) {
    if (isNaN(Number(control.value)) == true) {
        return { isOnlyNumber: true };
    }
    return null;
}

export function YearStudyValidation(control: AbstractControl) {
    let MonthYearPurchase = (document.getElementById("MonthYearBuilding_purchase") as HTMLInputElement);
    if (MonthYearPurchase !== null) {
        let YearPurchase = MonthYearPurchase.value.split('/')[1];
        if (control.value == "" || parseInt(control.value) < parseInt(YearPurchase) || parseInt(control.value) < 2004) {
            return { isValidYearStudy: true };
        }
        return null;
    }
}