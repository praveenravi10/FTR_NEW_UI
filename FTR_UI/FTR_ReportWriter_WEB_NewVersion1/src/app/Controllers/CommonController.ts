import { FormFieldsModel } from '../Models/FormFieldsModel';
import { ReportsModel } from '../Models/ReportsModel';
import { LogicalController } from '../Controllers/LogicalController';

import { HttpClient } from '@angular/common/http';
import { SessionHelper } from '../Helpers/SessionHelper';

export class CommonController {
    constructor(private httpClient: HttpClient) { };

    public GenerateReports(FormFields: FormFieldsModel, ReportComponentName: string, ReportTitle: string) {
        let objLogicals = new LogicalController(this.httpClient);
        let objReports = new ReportsModel();

        this.LoadAllReportTypes(FormFields.chkCapitalGains, FormFields.chkYield);


        //#region Initialize Session
        sessionStorage.setItem("FTR_Inputs", JSON.stringify(FormFields));
        sessionStorage.setItem("componentName", ReportComponentName);
        sessionStorage.setItem("componentTitle", ReportTitle);
        sessionStorage.setItem("btnNameForStyling", undefined);
        sessionStorage.setItem("ReportNameIndex", "0");
        //#endregion

        //#region Reports Calculation
        objReports.FormFields = objLogicals.FormFieldsMappingValidation(FormFields);
        if (objReports.FormFields.IsADScalculation) {
            objReports = objLogicals.getADS_CommonCalculationFields(objReports);
            objReports = objLogicals.getADS_Specified_NPV_Inputs(objReports);
            if (objReports.FormFields.PropertyType == "Commercial" || objReports.FormFields.PropertyType == "SelfStorage") {
                objReports = objLogicals.getADS_Commercial_NPVdata(objReports);
                objReports = objLogicals.getADS_Commercial_Depreciationdata(objReports);
            } else if (objReports.FormFields.PropertyType == "Apartments") {
                objReports = objLogicals.getADS_Apartments_NPVdata(objReports);
                objReports = objLogicals.getADS_Apartments_Depreciationdata(objReports);
            } else if (objReports.FormFields.PropertyType == "Commercial31.5") {
                objReports = objLogicals.getCommercial31o5_NPVdata(objReports);
                objReports = objLogicals.getCommercial31o5_DepreciationData(objReports);
            }
            objReports = objLogicals.getADS_Common_Year1SummaryData(objReports);
            if (FormFields.chkCapitalGains) {
                objReports = objLogicals.getADS_Common_CapitalGainsdata(objReports);
            }
            if (FormFields.chkYield) {
                objReports = objLogicals.getADS_Common_YieldData(objReports);
            }
            objReports.PrelimCover = objLogicals.getADS_Common_PrelimCoverdata(objReports);
        } else {
            objReports = objLogicals.getCommonCalculationFields(objReports);
            objReports = objLogicals.getSpecified_NPV_Inputs(objReports);
            if (objReports.FormFields.PropertyType == "Commercial" || objReports.FormFields.PropertyType == "SelfStorage") {
                objReports = objLogicals.getCommercial_NPVdata(objReports);
                objReports = objLogicals.getCommercial_Depreciationdata(objReports);
            } else if (objReports.FormFields.PropertyType == "Apartments") {
                objReports = objLogicals.getApartments_NPVdata(objReports);
                objReports = objLogicals.getApartments_Depreciationdata(objReports);
            } else if (objReports.FormFields.PropertyType == "Commercial31.5") {
                objReports = objLogicals.getCommercial31o5_NPVdata(objReports);
                objReports = objLogicals.getCommercial31o5_DepreciationData(objReports);
            }
            objReports = objLogicals.getCommon_Year1SummaryData(objReports);
            if (FormFields.chkCapitalGains) {
                objReports = objLogicals.getCommon_CapitalGainsdata(objReports);
            }
            if (FormFields.chkYield) {
                objReports = objLogicals.getCommon_YieldData(objReports);
            }
            objReports.PrelimCover = objLogicals.getCommon_PrelimCoverdata(objReports);
        }

        let objsessionHelper: SessionHelper = JSON.parse(sessionStorage.getItem("FTR_Session_UAT"));
        objReports.UserID = objsessionHelper.UserDetails.UserID;
        sessionStorage.setItem("sessionReportsData", JSON.stringify(objReports));
        sessionStorage.setItem("componentData", JSON.stringify(objReports.PrelimCover));
        document.getElementById("btnGetReports").click();
        //#endregion
    }

    public LoadAllReportTypes(chkCapitalGains: boolean, chkYield: boolean) {
        let ReportNamesOrder = [
            "PrelimCoverComponent",
            "Year1SummaryComponent",
            "NpvReportComponent",
            "DepreciationComponent",
        ];

        if (chkCapitalGains) {
            ReportNamesOrder.push("CapitalGainsComponent");
        }

        if (chkYield) {
            ReportNamesOrder.push("YieldComponent");
        }
        // ReportNamesOrder.push("UserNotesComponent");

        sessionStorage.setItem("ReportNames", JSON.stringify(ReportNamesOrder));
    }

    public getDate() {
        var today = new Date();
        var dd = (today.getDate()) + '';
        var mm = (today.getMonth() + 1) + ''; //January is 0!

        var yyyy = today.getFullYear();
        if (today.getDate() < 10) {
            dd = '0' + dd;
        }
        if ((today.getMonth() + 1) < 10) {
            mm = '0' + mm;
        }
        return (mm + '/' + dd + '/' + yyyy);
    }
}