import { Component, OnInit, ViewChild } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ApiClientService } from '../../Services/ApiClient.service';
import { DataService } from '../../Services/Data.service';
import { SessionHelper } from '../../Helpers/SessionHelper';
import { Router } from '@angular/router';
//import { IgxSpreadsheetComponent } from "igniteui-angular-spreadsheet";
import { ExcelUtilityModule } from "../../../assets/js/ExcelUtility";

@Component({
  selector: 'app-excel-configuration',
  templateUrl: './excel-configuration.component.html',
  styleUrls: ['./excel-configuration.component.css']
})
export class ExcelConfigurationComponent implements OnInit {
  // @ViewChild("spreadsheet", { read: IgxSpreadsheetComponent })
  // public spreadsheet: IgxSpreadsheetComponent;

  constructor(private httpClient: HttpClient, private dataService: DataService, private router: Router) { }
  ApiClint = new ApiClientService(this.httpClient);

  objsessionHelper: SessionHelper;
  ExcelUtility: any;
  tickMarkImage: string = "assets/images/tick-mark.png";

  ngOnInit() {

    this.objsessionHelper = JSON.parse(sessionStorage.getItem("FTR_Session_UAT") || "{}");

    if (this.objsessionHelper != null
      && this.objsessionHelper.UserDetail != null
      && this.objsessionHelper.UserDetail.UserID != null) {

      if (this.objsessionHelper.UserDetail.UserType == "MASTER") {
        // const excelFile = "https://static.infragistics.com/xplatform/excel/SalesData.xlsx"
        // ExcelUtility.loadFromUrl(excelFile).then((w) => {
        //     this.spreadsheet.workbook = w;
        // });
      }
      else {
        var message = "Sorry, you do not have access to Appraisal Information List page";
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
    } else {
      this.router.navigate(['/Login']);
    }
  }

  ngAfterViewInit() {
    $(".btn-close").on("click", function () {
      (<any>$(".modal")).modal('hide');
    });
    this.ExcelUtility = new ExcelUtilityModule.ExcelUtilityClass(this.httpClient, this.dataService);
    this.ExcelUtility.LoadAllExcel();
  }

  //   public openFile(input: HTMLInputElement): void {
  //     if (input.files == null || input.files.length === 0) {
  //     return;
  //     }

  //     // console.log("Files:" + input.files[0].name);

  //     ExcelUtility.load(input.files[0]).then((w) => {
  //     this.spreadsheet.workbook = w;
  //     }, (e) => {
  //         console.error("Workbook Load Error:" + e);
  //     });
  // }

  // public workbookSave(): void {
  //     ExcelUtility.save(
  //         this.spreadsheet.workbook, ".xlsx")
  // }

  SaveExcelData() {
    //this.dataService.ShowHideLoader(true);
    var data = this.ExcelUtility.FetchExcelData();
    data = data.slice(2, data.length);
    data = JSON.stringify(data).replace(/%/g, "");
    // console.log(data);

    var input = {
      CostIndexFactorData: data,
      UserID: this.objsessionHelper.UserDetail.UserID
    }

    this.ApiClint.PostAsJsonAsyn("/ReportWriter/SaveCostIndexFactorData", input)
      .subscribe(
        Response => {
          let res: any = Response;
          if (res > 0) {
            (<any>$("#successModal")).modal('show');
          }
          else {
            // console.log("Unable to Save CostIndexFactor Data");
            alert("Unable to Save CostIndexFactor Data");
          }
          //this.dataService.ShowHideLoader(false);
        },
        error => {
          console.log("Error occured while calling the API SaveCostIndexFactorData : " + error);
          //this.dataService.ShowHideLoader(false);
        });
  }
}
