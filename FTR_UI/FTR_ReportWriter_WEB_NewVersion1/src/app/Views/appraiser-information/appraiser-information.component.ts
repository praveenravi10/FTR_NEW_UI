import { HttpClient } from '@angular/common/http';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { SessionHelper } from '../../Helpers/SessionHelper';
import { ApiClientService } from '../../Services/ApiClient.service';
import { DataService } from '../../Services/Data.service';
import { MomentDateAdapter } from '@angular/material-moment-adapter';
import { DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE } from '@angular/material/core';
import { State } from '../../Models/DetailedReportWriter/DetailedReportWriter';
import $ from "jquery";
import 'select2';
import * as _moment from 'moment';

export const MY_Date_FORMATS = {
  parse: {
    dateInput: 'MM-DD-YYYY',
  },
  display: {
    dateInput: 'MM-DD-YYYY',
    monthYearLabel: 'MMM YYYY',
    dateA11yLabel: 'LL',
    monthYearA11yLabel: 'MMMM YYYY',
  },
};

@Component({
  selector: 'app-appraiser-information',
  templateUrl: './appraiser-information.component.html',
  styleUrls: ['./appraiser-information.component.css'],
  providers: [
    { provide: DateAdapter, useClass: MomentDateAdapter, deps: [MAT_DATE_LOCALE] },

    { provide: MAT_DATE_FORMATS, useValue: MY_Date_FORMATS },
  ],
})
export class AppraiserInformationComponent implements OnInit {

  constructor(private router: Router, private httpClient: HttpClient, private cdRef: ChangeDetectorRef, private dataService: DataService) { }

  objsessionHelper: SessionHelper;

  AddressID: number;

  States: State[] = [];

  pdfOnlyUpload: string = "application/pdf";

  assetsPath: string = "";

  tickMarkImage: string = "assets/images/tick-mark.png";
  redcrossmarkImage: string = "assets/images/red-cross-mark.png";
  fileImage: string = "assets/images/file.png";
  pdfIcon: string = "assets/images/pdf-icon.png";
  wordIcon: string = "assets/images/word-icon.png";
  excelIcon: string = "assets/images/excel-icon.png";
  resetImage: string = "assets/images/reset.png";

  ngOnInit() {
    var session = sessionStorage.getItem("FTR_Session_UAT")
    if (session != null) {
      this.objsessionHelper = JSON.parse(session);
    }

    this.resetImage = this.objsessionHelper.WebConfig.AssetPath + this.resetImage;
    this.tickMarkImage = this.objsessionHelper.WebConfig.AssetPath + this.tickMarkImage;
    this.redcrossmarkImage = this.objsessionHelper.WebConfig.AssetPath + this.redcrossmarkImage;
    this.fileImage = this.objsessionHelper.WebConfig.AssetPath + this.fileImage;
    this.pdfIcon = this.objsessionHelper.WebConfig.AssetPath + this.pdfIcon;
    this.wordIcon = this.objsessionHelper.WebConfig.AssetPath + this.wordIcon;
    this.excelIcon = this.objsessionHelper.WebConfig.AssetPath + this.excelIcon;

    if (this.objsessionHelper != null
      && this.objsessionHelper.UserDetail != null
      && this.objsessionHelper.UserDetail.UserID != null) {
      if (this.objsessionHelper.UserDetail.UserType == "MASTER") {
        this.GetAllStates();
      }
      else {
        var message = "Sorry, you do not have access to Appraisal Information page";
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
    else {
      this.router.navigate(['/Login']);
    }
  }

  ngAfterViewInit() {
    $('.select2').select2({
      placeholder: "Select",
      tags: true
    });

    $(".date").each(function (ev) {
      $(this).attr("placeholder", "mm-dd-yyyy");
    });


    $(".btn-close").on("click", function () {
      (<any>$(".modal")).modal('hide');
    });
  }

  public AppraiserInfo = new FormGroup({
    AppraiserName: new FormControl('', Validators.required),
    LicenseNumber: new FormControl('', Validators.nullValidator),
    AppraiserTitle: new FormControl('', Validators.nullValidator),
    ExpiryDate: new FormControl('', Validators.nullValidator),
    State: new FormControl('', Validators.nullValidator),
    // AppraiserLicense: new FormControl('', Validators.nullValidator),
    // AppraiserSignature: new FormControl('', Validators.nullValidator)
  });

  GetAllStates() {

    let ApiClint = new ApiClientService(this.httpClient);

    ApiClint.GetAsyn("/ReportWriter/GetAllStates")
      .subscribe(
        Response => {
          let res: any = Response;
          this.States = res;
        },
        error => {
          console.log(error);
        }
      );
  }

  SaveAppraiserInformation() {

    var apprInfo = {};
    apprInfo["UserID"] = this.objsessionHelper.UserDetail.UserID;

    Object.keys(this.AppraiserInfo.controls).forEach(key => {
      if (key == "ExpiryDate") {
        apprInfo[key] = (document.getElementById(key) as HTMLInputElement).value;
      }
      // else if (key == "AppraiserLicense") {
      //   var li = document.getElementById("licenseFileSource");
      //   apprInfo["AppraiserLicense"] = li != null ? li.innerHTML : "";
      //   apprInfo["AppraiserLicenseName"] = (document.getElementById("licenseLbl") as HTMLElement).textContent;
      // } 
      // else if (key == "AppraiserSignature") {
      //   var li = document.getElementById("signatureFileSource");
      //   apprInfo["AppraiserSignature"] = li != null ? li.innerHTML : "";
      //   apprInfo["AppraiserSignatureName"] = (document.getElementById("signatureLbl") as HTMLElement).textContent;
      // } 
      else if (key == "State") {
        apprInfo["State"] = (document.getElementById("State") as HTMLSelectElement).value
      }
      else {
        var vall = this.AppraiserInfo.get(key)!.value;
        apprInfo[key] = vall == null || vall == "" ? "" : vall;
      }
    });

    let ApiClint = new ApiClientService(this.httpClient);

    ApiClint.PostAsJsonAsyn("/ReportWriter/SaveAppraiserInformation", apprInfo)
      .subscribe(
        Response => {
          let res: any = Response;
          if (res == 1) {
            (document.getElementById("modelText") as HTMLElement).innerText = "Data Saved Successfully";
          } else {
            (document.getElementById("modelText") as HTMLElement).innerText = "Unable to save data";
            var image = (document.getElementById("modelImage") as HTMLImageElement);
            image.src = this.redcrossmarkImage;
          }
          (<any>$("#successModal")).modal('show');
        },
        error => {
          console.log(error);
          (document.getElementById("modelText") as HTMLElement).innerText = "Unable to save data";
          var image = (document.getElementById("modelImage") as HTMLImageElement);
          image.src = this.redcrossmarkImage;
          alert("Unable to save data");
        });
  }

  public UploadFile(is, name) {
    var fileSrc = this.GetImage(is.target.files[0].type);

    var file = is.target.files[0];

    var reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = function () {
      var fileContent = reader.result;
      if (fileSrc != "img") {
        (document.getElementById(name + 'UploadFile') as HTMLImageElement).src = fileSrc;
      } else {
        fileContent = fileContent == null ? "" : fileContent;
        var img = (document.getElementById(name + 'UploadFile') as HTMLImageElement);
        img.src = fileContent.toString();
      }

      var filSrcUp = document.getElementById('FileSource') as HTMLElement;
      var li = document.createElement("li");
      li.setAttribute("id", name + "FileSource");
      fileContent = fileContent == null ? "" : fileContent;
      li.innerHTML = fileContent.toString();
      filSrcUp.appendChild(li);
    }

    this.cdRef.detectChanges();

    var modal = document.getElementById(name + 'UploadFile') as HTMLElement;
    modal.setAttribute("data-bs-target", "#photoModal");
    modal.setAttribute("data-bs-toggle", "modal");

    modal.addEventListener('click', () => {
      this.ViewPic(name);
    });

    var fileFor = document.getElementById(name + 'Photo') as HTMLElement;
    fileFor.removeAttribute("for");

    (document.getElementById(name + "Lbl") as HTMLElement).textContent = is.target.files[0].name;

    (document.getElementById(name + "Delete") as HTMLElement).style.display = "block";
  }

  public DeletePic(name) {

    var element = document.getElementById(name + "FileSource") as HTMLElement;
    if (element != null && element != undefined) {
      if (element.parentNode != null && element.parentNode != undefined) {
        element.parentNode.removeChild(element);
      }
    }

    var label = "";
    var pdf = ["invoice", "taxRecord", "IRSDividers"];
    var jpeg = ["areaMap", "floodMap", "GISMap", "coverPagePhoto", "otherPhoto"];

    if (pdf.filter(a => name.includes(a)).length > 0) {
      label = "Upload <b>PDF</b> File";
    }
    else if (jpeg.filter(a => name.includes(a)).length > 0) {
      label = "Upload <b>Jpeg</b> File";
    }
    else {
      label = "Upload File";
    }

    (document.getElementById(name + "Delete") as HTMLElement).style.display = "none";
    (document.getElementById(name + "Lbl") as HTMLElement).innerHTML = label;

    var img = (document.getElementById(name + 'UploadFile') as HTMLImageElement);
    img.src = this.fileImage;

    var file = document.getElementById(name + 'UploadFile') as HTMLElement;
    file.removeAttribute("data-bs-toggle");
    file.removeAttribute("data-bs-target");
    file.removeEventListener('click', () => {
      this.ViewPic(name);
    });

    var fileFor = document.getElementById(name + 'Photo') as HTMLElement;
    fileFor.setAttribute("for", name);
  }

  public ViewPic(name) {
    var img = (document.getElementById(name + 'UploadFile') as HTMLImageElement).src;
    (document.getElementById('PhotoViewer') as HTMLImageElement).src = img;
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

  validateAllFormFields(formGroup: FormGroup) {         //{1}
    Object.keys(formGroup.controls).forEach(field => {  //{2}
      const control = formGroup.get(field);             //{3}
      if (control instanceof FormControl) {             //{4}
        control.markAsTouched({ onlySelf: true });
      } else if (control instanceof FormGroup) {        //{5}
        this.validateAllFormFields(control);            //{6}
      }
    });
  }
}
