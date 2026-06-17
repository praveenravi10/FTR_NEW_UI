import { HttpClient } from '@angular/common/http';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { SessionHelper } from '../../Helpers/SessionHelper';
import { ApiClientService } from '../../Services/ApiClient.service';
import { DataService } from '../../Services/Data.service';
//import { State } from 'src/app/Models/DetailedReportWriter/DetailedReportWriter';

@Component({
  selector: 'app-create-user',
  templateUrl: './create-user.component.html',
  styleUrls: ['./create-user.component.css']
})
export class CreateUserComponent implements OnInit {

  constructor(private router: Router, private httpClient: HttpClient, private cdRef: ChangeDetectorRef
    , private _formBuilder: FormBuilder, private dataService: DataService) { }

  objsessionHelper: SessionHelper;

  emailExists: boolean = false;

  fileImage: string = "assets/images/file.png";
  resetImage: string = "assets/images/reset.png";
  tickMarkImage: string = "assets/images/tick-mark.png";
  pdfIcon: string = "assets/images/pdf-icon.png";
  wordIcon: string = "assets/images/word-icon.png";
  excelIcon: string = "assets/images/excel-icon.png";

  ngOnInit() {

    this.objsessionHelper = JSON.parse(sessionStorage.getItem("FTR_Session_UAT") || '{}');

    if (this.objsessionHelper != null
      && this.objsessionHelper.UserDetail != null
      && this.objsessionHelper.UserDetail.UserID != null
      && this.objsessionHelper.UserDetail.UserType == "MASTER") {
      this.fileImage = this.objsessionHelper.WebConfig.AssetPath + this.fileImage;
      this.resetImage = this.objsessionHelper.WebConfig.AssetPath + this.resetImage;
      this.tickMarkImage = this.objsessionHelper.WebConfig.AssetPath + this.tickMarkImage;
      this.pdfIcon = this.objsessionHelper.WebConfig.AssetPath + this.pdfIcon;
      this.wordIcon = this.objsessionHelper.WebConfig.AssetPath + this.wordIcon;
      this.excelIcon = this.objsessionHelper.WebConfig.AssetPath + this.excelIcon;
    }
    else {
      var message = "Sorry, you do not have access to Create User page";
      console.log(message);

      var errContent = (document.getElementById("errorContent") as HTMLLIElement);
      errContent.innerHTML = '<div class="tab-content bg-ligh mt-4 pt-3 mx-4 px-3">' +
        '<div class="tab-pane fade show active"><div class="row"><div class="col-12">' +
        '<h6 class="border-bottom pb-2 mb-4"><b>Access Denied</b></h6></div>' +
        '<div class="col-lg-9 col-md-12">' +
        '<div class="row"><div class="col-md-4 col-sm-12"><div class="mb-4">' + message + '</div>' +
        '</div></div></div></div></div>';
      errContent.style.display = "block";

      return;
    }
  }

  accessChkboxes: [{
    Name: "Preliminary Report writer",
    Page: "prilm"
  }, {
    Name: "Detailed Report writer",
    Page: "detail"
  }];

  public Users = new FormGroup({
    FirstName: new FormControl('', Validators.required),
    LastName: new FormControl('', Validators.required),
    EmailId: new FormControl('', [Validators.required, Validators.email]),
    Designation: new FormControl('', Validators.required),
    Password: new FormControl('', [Validators.required, Validators.minLength(6)]),
    ConfirmPassword: new FormControl('', [Validators.required, Validators.minLength(6)])
  },
    this.mustMatch("Password", "ConfirmPassword")
  );

  mustMatch(controlName: string, matchingControlName: string) {
    return (formGroup: FormGroup) => {
      const control = formGroup.controls[controlName];
      const matchingControl = formGroup.controls[matchingControlName];

      if (matchingControl.errors && !matchingControl.errors['mustMatch']) {
        return;
      }

      // set error on matchingControl if validation fails
      if (control.value !== matchingControl.value) {
        matchingControl.setErrors({ mustMatch: true });
      } else {
        matchingControl.setErrors(null);
      }
      return null;
    };
  }

  validateAllFormFields(formGroup: FormGroup) {
    Object.keys(formGroup.controls).forEach(field => {
      const control = formGroup.get(field);
      if (control instanceof FormControl) {
        control.markAsTouched({ onlySelf: true });
      } else if (control instanceof FormGroup) {
        this.validateAllFormFields(control);
      }
    });

    return true;
  }

  ClearError() {
    this.emailExists = false;
  }

  CreateNewUser() {
    var userInfo = {};

    userInfo["UserID"] = this.objsessionHelper.UserDetail.UserID;

    Object.keys(this.Users.controls).forEach(key => {
      try {
        var vall = this.Users.controls[key].value;
        userInfo[key] = vall == null || vall == "" ? "" : vall;
      }
      catch (ex) {
        console.log(key);
      }
    });

    var li = document.getElementById("signatureFileSource");
    var photSrc = li != null ? li.innerHTML : "";
    userInfo["SignatureCopy"] = photSrc;
    var label = (document.getElementById("signatureLbl") as HTMLElement).textContent;
    userInfo["SignatureCopyName"] = li != null ? label : "";

    var li = document.getElementById("profilepicFileSource");
    var photSrc = li != null ? li.innerHTML : "";
    userInfo["ProfilePic"] = photSrc;
    var label = (document.getElementById("profilepicLbl") as HTMLElement).textContent;
    userInfo["ProfilePicName"] = li != null ? label : "";

    // var detailRR = <HTMLInputElement>document.getElementById("DetailReportWriter");
    // userInfo["AccessToDetailedReportWriter"] = true;//detailRR.checked;

    // var prelimRR = <HTMLInputElement>document.getElementById("PrilmReportWriter");
    // userInfo["AccessToPreliminaryReportWriter"] = prelimRR.checked;

    var isActive = <HTMLInputElement>document.getElementById("IsActive");
    userInfo["IsActive"] = true;//isActive.checked;

    let ApiClint = new ApiClientService(this.httpClient);

    ApiClint.PostAsJsonAsyn("/ReportWriter/CreateNewUser", userInfo)
      .subscribe(
        Response => {
          let res: any = Response;
          if (res == "INSERTED") {
            $(".form-control").val("");
            (document.getElementById("modelText") as HTMLElement).innerText = "User Created Successfully";
            (<any>$("#successModal")).modal('show');
            //let element: HTMLElement = document.getElementById('save') as HTMLElement;
            //element.click();
            //document.getElementById("successModal").style.display = "block";
            //window.location.reload();
          } else if (res == "EMAILIDALREADYEXISTS") {
            this.emailExists = true;
          } else {
            alert("Error Occured...!!!")
          }
        },
        error => {
          console.log(error);
          (document.getElementById("modelText") as HTMLElement).innerText = "Unable to save data";
          var image = (document.getElementById("modelImage") as HTMLImageElement);
          image.src = this.tickMarkImage;
          (<any>$("#successModal")).modal('show');
          //let element: HTMLElement = document.getElementById('save') as HTMLElement;
          //element.click();
          //document.getElementById("successModal").style.display = "block";
        });
  }

  hideError() {
    this.emailExists = false;
  }

  public UploadFile(is, name) {
    var fileSrc = this.GetImage(is.target.files[0].type);
    var file = is.target.files[0];
    var reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = function () {
      var fileContent = reader.result;
      if (fileContent != null) {
        if (fileSrc != "img") {
          (document.getElementById(name + 'UploadFile') as HTMLImageElement).src = fileSrc;
        } else {
          var img = (document.getElementById(name + 'UploadFile') as HTMLImageElement);
          img.src = fileContent.toString();
        }
        var filSrcUp = document.getElementById('FileSource');
        var li = document.createElement("li");
        li.setAttribute("id", name + "FileSource");
        li.innerHTML = fileContent.toString();
        if (filSrcUp != null) {
          filSrcUp.appendChild(li);
        }
      }
    }
    this.cdRef.detectChanges();
    var modal = document.getElementById(name + 'UploadFile');
    if (modal != null) {
      modal.setAttribute("data-bs-target", "#photoModal");
      modal.setAttribute("data-bs-toggle", "modal");
      modal.addEventListener('click', () => {
        this.ViewPic(name);
      });
      var fileFor = document.getElementById(name + 'Photo') as HTMLLabelElement;
      fileFor.removeAttribute("for");
      (document.getElementById(name + "Lbl") as HTMLElement).textContent = is.target.files[0].name;
      (document.getElementById(name + "Delete") as HTMLLabelElement).style.display = "block";
    }
  }

  public ViewPic(name) {
    var img = (document.getElementById(name + 'UploadFile') as HTMLImageElement).src;
    (document.getElementById('PhotoViewer') as HTMLImageElement).src = img;
  }

  public DeletePic(name) {

    var element = document.getElementById(name + "FileSource");
    if (element != null && element != undefined) {
      if (element.parentNode != null && element.parentNode != undefined) {
        element.parentNode.removeChild(element);
      }
    }

    var label = "Upload File";

    (document.getElementById(name + "Delete") as HTMLElement).style.display = "none";
    (document.getElementById(name + "Lbl") as HTMLLabelElement).innerHTML = label;

    var img = (document.getElementById(name + 'UploadFile') as HTMLImageElement);
    img.src = this.fileImage;

    var file = document.getElementById(name + 'UploadFile') as HTMLImageElement;
    file.removeAttribute("data-bs-toggle");
    file.removeAttribute("data-bs-target");
    file.removeEventListener('click', () => {
      this.ViewPic(name);
    });

    var fileFor = document.getElementById(name + 'Photo') as HTMLLabelElement;
    fileFor.setAttribute("for", name);
  }

  public GetImage(fileType) {

    var imageSrc = "";

    switch (fileType) {
      case "application/pdf": imageSrc = this.pdfIcon; break;

      case "image/png": imageSrc = "img"; break;
      case "image/gif": imageSrc = "img"; break;
      case "image/ief": imageSrc = "img"; break;
      case "image/jpeg": imageSrc = "img"; break;
      case "image/pipeg": imageSrc = "img"; break;
      case "image/svg+xml": imageSrc = "img"; break;
      case "image/tiff": imageSrc = "img"; break;
      case "image/tiff": imageSrc = "img"; break;
      case "image/x-icon": imageSrc = "img"; break;

      case "application/msword": imageSrc = this.wordIcon; break;
      case "application/vnd.openxmlformats-officedocument.wordprocessingml.document": imageSrc = this.wordIcon; break;

      case "application/vnd.ms-excel": imageSrc = this.excelIcon; break;
      case "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": imageSrc = this.excelIcon; break;

      case "text/plain": imageSrc = this.fileImage; break;

      default: break;
    }
    return imageSrc;
  }

}

interface callBackFunction<T1, T2 = void> {
  (param1: T1): T2;
}