import { FormFieldsModel } from '../Models/FormFieldsModel';
import { ReportsModel } from '../Models/ReportsModel';
import { ApplicationConstantsModel } from '../Models/ApplicationConstantsModel';
import { NPV_ListModel } from '../Models/NPV/NPV_ListModel';
import { NPV_TotalListModel } from '../Models/NPV/NPV_TotalListModel';
import { Depreciation_ListModel } from '../Models/Depreciation/Depreciation_ListModel';
import { AssumptionsCapitalGainsModel } from '../Models/CapitalGains/AssumptionsCapitalGainsModel';
import { TaxConsequenceCapitalGainsModel } from '../Models/CapitalGains/TaxConsequenceCapitalGainsModel';
import { Year1Summary_ListModel } from '../Models/Year1Summary/Year1Summary_ListModel';
import { Yield_ListModel } from '../Models/Yield/Yield_ListModel';
import { PrelimCoverModel } from '../Models/PrelimCover/PrelimCoverModel';

import { ApiClientService } from '../Services/ApiClient.service';
import { HttpClient } from '@angular/common/http';

export class LogicalController {

    constructor(public httpClient: HttpClient) { }

    ApiClicnt = new ApiClientService(this.httpClient);

    public FormFieldsMappingValidation(FormFields: FormFieldsModel) {
        FormFields.Depreciable_DepreciableBasis = Number(FormFields.Depreciable_DepreciableBasis);
        FormFields.MonthBuilding = Number(FormFields.MonthBuilding);
        FormFields.YearBuilding = Number(FormFields.YearBuilding);
        FormFields.YearStudyApplied = Number(FormFields.YearStudyApplied);
        FormFields.TaxRate = Number(FormFields.TaxRate);
        FormFields.DiscountRate = Number(FormFields.DiscountRate);
        FormFields.CostSegregationStudyFee = Number(FormFields.CostSegregationStudyFee);
        FormFields.Building = Number(FormFields.Building);
        FormFields.Flooring = Number(FormFields.Flooring);
        if (FormFields.NumberOf_ACtons !== undefined) {
            FormFields.NumberOf_ACtons = FormFields.NumberOf_ACtons.toString() == "" ? undefined : Number(FormFields.NumberOf_ACtons);
        }
        if (FormFields.LandSquareFootage !== undefined) {
            FormFields.LandSquareFootage = FormFields.LandSquareFootage.toString() == "" ? undefined : Number(FormFields.LandSquareFootage);
        }
        if (FormFields.EstimatedPercentOfLand !== undefined) {
            FormFields.EstimatedPercentOfLand = FormFields.EstimatedPercentOfLand.toString() == "" ? undefined : Number(FormFields.EstimatedPercentOfLand);
        }
        if (FormFields.LandscapingSquareFootage !== undefined) {
            FormFields.LandscapingSquareFootage = FormFields.LandscapingSquareFootage.toString() == "" ? undefined : Number(FormFields.LandscapingSquareFootage);
        }
        if (FormFields.NumberOfStories !== undefined) {
            FormFields.NumberOfStories = FormFields.NumberOfStories.toString() == "" ? undefined : Number(FormFields.NumberOfStories);
        }
        if (FormFields.StorageAccessDoors !== undefined) {
            FormFields.StorageAccessDoors = FormFields.StorageAccessDoors.toString() == "" ? undefined : Number(FormFields.StorageAccessDoors);
        }
        if (FormFields.NumberOfUnitsWithAppliances !== undefined) {
            FormFields.NumberOfUnitsWithAppliances = FormFields.NumberOfUnitsWithAppliances.toString() == "" ? undefined : Number(FormFields.NumberOfUnitsWithAppliances);
        }
        if (FormFields.PurchasePriceOfLand !== undefined) {
            FormFields.PurchasePriceOfLand = FormFields.PurchasePriceOfLand.toString() == "" ? undefined : Number(FormFields.PurchasePriceOfLand);
        }
        if (FormFields.SalesPriceOfLand !== undefined) {
            FormFields.SalesPriceOfLand = FormFields.SalesPriceOfLand.toString() == "" ? undefined : Number(FormFields.SalesPriceOfLand);
        }
        if (FormFields.TotalSalesPrice !== undefined) {
            FormFields.TotalSalesPrice = FormFields.TotalSalesPrice.toString() == "" ? undefined : Number(FormFields.TotalSalesPrice);
        }
        if (FormFields.MonthOfSale !== undefined) {
            FormFields.MonthOfSale = FormFields.MonthOfSale.toString() == "" ? undefined : Number(FormFields.MonthOfSale);
        }
        if (FormFields.YearOfSale !== undefined) {
            FormFields.YearOfSale = FormFields.YearOfSale.toString() == "" ? undefined : Number(FormFields.YearOfSale);
        }
        if (FormFields.CapRate !== undefined) {
            FormFields.CapRate = FormFields.CapRate.toString() == "" ? undefined : Number(FormFields.CapRate);
        }
        if (FormFields.Projected_NOI !== undefined) {
            FormFields.Projected_NOI = FormFields.Projected_NOI.toString() == "" ? undefined : Number(FormFields.Projected_NOI);
        }

        return FormFields;
    }

    //#region MACRS
    public getCommonCalculationFields(objReports: ReportsModel) {

        let AfterInflationFactor: number = 0;
        let YrFactorArray: number = 0;
        let dep5: number = 0;
        let dep7: number = 0;
        let dep15: number = 0;
        let dep27o5: number = 0;
        let dep31o5: number = 0;
        let dep39: number = 0;
        let depMax: number = 0;

        try {
            if (objReports.FormFields.PropertyType.toLowerCase() == "apartments") {
                //#region appartments
                objReports.ApplicationConstants.TenantImpPerSqFt = 0.3;
                objReports.ApplicationConstants.CarpetCost = 2;
                objReports.ApplicationConstants.SitePrepWorkCost = 0.2;
                objReports.ApplicationConstants.PavingCost = 2.5;
                objReports.ApplicationConstants.UtilitiesCost = 0.2;
                objReports.ApplicationConstants.AppliancesCost = 1000;
                objReports.ApplicationConstants.LandscapingCost = 0.15;

                if (objReports.FormFields.YearBuilding == 2007 || objReports.FormFields.YearBuilding >= 2021) {
                    AfterInflationFactor = 1;
                }
                else {
                    for (let i = 1987; i <= 2020; i++) {
                        if (i == objReports.FormFields.YearBuilding) {
                            //#region YearFactor
                            switch (i) {
                                case 2020:
                                    YrFactorArray = 0;
                                    break;
                                case 2019:
                                    YrFactorArray = 0;
                                    break;
                                case 2018:
                                    YrFactorArray = 0;
                                    break;
                                case 2017:
                                    YrFactorArray = 0;
                                    break;
                                case 2016:
                                    YrFactorArray = 0;
                                    break;
                                case 2015:
                                    YrFactorArray = 0;
                                    break;
                                case 2014:
                                    YrFactorArray = 0;
                                    break;
                                case 2013:
                                    YrFactorArray = 0;
                                    break;
                                case 2012:
                                    YrFactorArray = 0;
                                    break;
                                case 2011:
                                    YrFactorArray = 0;
                                    break;
                                case 2010:
                                    YrFactorArray = 0;
                                    break;
                                case 2009:
                                    YrFactorArray = 0;
                                    break;
                                case 2008:
                                    YrFactorArray = 0;
                                    break;
                                case 2007:
                                    YrFactorArray = 0;
                                    break;
                                case 2006:
                                    YrFactorArray = 0;
                                    break;
                                case 2005:
                                    YrFactorArray = 0.0051;
                                    break;
                                case 2004:
                                    YrFactorArray = 0.0168;
                                    break;
                                case 2003:
                                    YrFactorArray = 0.0293;
                                    break;
                                case 2002:
                                    YrFactorArray = 0.0382;
                                    break;
                                case 2001:
                                    YrFactorArray = 0.0498;
                                    break;
                                case 2000:
                                    YrFactorArray = 0.0562;
                                    break;
                                case 1999:
                                    YrFactorArray = 0.0733;
                                    break;
                                case 1998:
                                    YrFactorArray = 0.0869;
                                    break;
                                case 1997:
                                    YrFactorArray = 0.1013;
                                    break;
                                case 1996:
                                    YrFactorArray = 0.1207;
                                    break;
                                case 1995:
                                    YrFactorArray = 0.1301;
                                    break;
                                case 1994:
                                    YrFactorArray = 0.1468;
                                    break;
                                case 1993:
                                    YrFactorArray = 0.1621;
                                    break;
                                case 1992:
                                    YrFactorArray = 0.1894;
                                    break;
                                case 1991:
                                    YrFactorArray = 0.211;
                                    break;
                                case 1990:
                                    YrFactorArray = 0.2226;
                                    break;
                                case 1989:
                                    YrFactorArray = 0.2386;
                                    break;
                                case 1988:
                                    YrFactorArray = 0.2386;
                                    break;
                                case 1987:
                                    YrFactorArray = 0.2386;
                                    break;
                            }
                            //#endregion

                            AfterInflationFactor = 1 - YrFactorArray;
                        }
                    }
                }
                objReports.FormFields.DiscountRate = objReports.FormFields.DiscountRate / 100;
                let AfterTaxStudy: number = objReports.FormFields.CostSegregationStudyFee * (1 - (objReports.FormFields.TaxRate / 100));  //AfterTaxCostofStudy
                objReports.FormFields.EstimatedPercentOfLand = objReports.FormFields.EstimatedPercentOfLand / 100;
                let PavementSqFt: number = objReports.FormFields.EstimatedPercentOfLand * objReports.FormFields.LandSquareFootage;
                dep5 = (objReports.FormFields.Flooring * objReports.ApplicationConstants.CarpetCost) + (objReports.FormFields.Flooring * objReports.ApplicationConstants.TenantImpPerSqFt) + (objReports.FormFields.NumberOfUnitsWithAppliances * objReports.ApplicationConstants.AppliancesCost);
                dep5 = Math.round(dep5 * AfterInflationFactor);   //dep5 calc
                dep7 = 0; //dep7 calc
                dep15 = 0;
                if (objReports.FormFields.NumberOfStories !== undefined && objReports.FormFields.Building !== undefined && objReports.FormFields.NumberOfStories > 0 && objReports.FormFields.Building > 0) {
                    objReports.ApplicationConstants.LandscapingCost = 2;
                    objReports.FormFields.Building = objReports.FormFields.Building / objReports.FormFields.NumberOfStories;
                    objReports.FormFields.LandscapingSquareFootage = objReports.FormFields.LandSquareFootage - PavementSqFt - objReports.FormFields.Building;
                    dep15 = Math.round((objReports.FormFields.LandSquareFootage * objReports.ApplicationConstants.SitePrepWorkCost) + (PavementSqFt * objReports.ApplicationConstants.PavingCost) + (objReports.FormFields.LandscapingSquareFootage * objReports.ApplicationConstants.LandscapingCost) + (objReports.FormFields.LandSquareFootage * objReports.ApplicationConstants.UtilitiesCost));
                } else {
                    objReports.FormFields.Building = 0;
                    objReports.FormFields.NumberOfStories = 0;
                    objReports.FormFields.LandscapingSquareFootage = 0;
                    dep15 = Math.round((objReports.FormFields.LandSquareFootage * objReports.ApplicationConstants.SitePrepWorkCost) + (PavementSqFt * objReports.ApplicationConstants.PavingCost) + (objReports.FormFields.LandSquareFootage * objReports.ApplicationConstants.LandscapingCost) + (objReports.FormFields.LandSquareFootage * objReports.ApplicationConstants.UtilitiesCost));
                }
                dep15 = Math.round(dep15 * AfterInflationFactor);  //dep15 calc

                dep27o5 = objReports.FormFields.Depreciable_DepreciableBasis - dep5 - dep7 - dep15;
                depMax = dep27o5;
                
                objReports.CalculativeFields._4th_depYearMaxValue = 27.5;
                //#endregion
            } else if (objReports.FormFields.PropertyType.toLowerCase() == "commercial31.5") {
                //#region commercial31o5
                let TenantImpPerSqFt: number = 1.5;
                let CarpetCost: number = 2.5;
                let SitePrepWorkCost: number = 0.25;
                let PavingCost: number = 2.5;
                let UtilitiesCost: number = 0.2;
                let LandscapingCost: number = 0.15;
                let PavingPercent: number = objReports.FormFields.EstimatedPercentOfLand / 100;

                //#region YrFactor
                if (objReports.FormFields.YearBuilding == 2007 || objReports.FormFields.YearBuilding >= 2021) {
                    AfterInflationFactor = 1;
                }
                else {
                    for (let i = 1987; i <= 2020; i++) {
                        if (i == objReports.FormFields.YearBuilding) {
                            //#region YearFactor
                            switch (i) {
                                case 2020:
                                    YrFactorArray = 0;
                                    break;
                                case 2019:
                                    YrFactorArray = 0;
                                    break;
                                case 2018:
                                    YrFactorArray = 0;
                                    break;
                                case 2017:
                                    YrFactorArray = 0;
                                    break;
                                case 2016:
                                    YrFactorArray = 0;
                                    break;
                                case 2015:
                                    YrFactorArray = 0;
                                    break;
                                case 2014:
                                    YrFactorArray = 0;
                                    break;
                                case 2013:
                                    YrFactorArray = 0;
                                    break;
                                case 2012:
                                    YrFactorArray = 0;
                                    break;
                                case 2011:
                                    YrFactorArray = 0;
                                    break;
                                case 2010:
                                    YrFactorArray = 0;
                                    break;
                                case 2009:
                                    YrFactorArray = 0;
                                    break;
                                case 2008:
                                    YrFactorArray = 0;
                                    break;
                                case 2007:
                                    YrFactorArray = 0;
                                    break;
                                case 2006:
                                    YrFactorArray = 0;
                                    break;
                                case 2005:
                                    YrFactorArray = 0.0051;
                                    break;
                                case 2004:
                                    YrFactorArray = 0.0168;
                                    break;
                                case 2003:
                                    YrFactorArray = 0.0293;
                                    break;
                                case 2002:
                                    YrFactorArray = 0.0382;
                                    break;
                                case 2001:
                                    YrFactorArray = 0.0498;
                                    break;
                                case 2000:
                                    YrFactorArray = 0.0562;
                                    break;
                                case 1999:
                                    YrFactorArray = 0.0733;
                                    break;
                                case 1998:
                                    YrFactorArray = 0.0869;
                                    break;
                                case 1997:
                                    YrFactorArray = 0.1013;
                                    break;
                                case 1996:
                                    YrFactorArray = 0.1207;
                                    break;
                                case 1995:
                                    YrFactorArray = 0.1301;
                                    break;
                                case 1994:
                                    YrFactorArray = 0.1468;
                                    break;
                                case 1993:
                                    YrFactorArray = 0.1621;
                                    break;
                                case 1992:
                                    YrFactorArray = 0.1894;
                                    break;
                                case 1991:
                                    YrFactorArray = 0.211;
                                    break;
                                case 1990:
                                    YrFactorArray = 0.2226;
                                    break;
                                case 1989:
                                    YrFactorArray = 0.2386;
                                    break;
                                case 1988:
                                    YrFactorArray = 0.2386;
                                    break;
                                case 1987:
                                    YrFactorArray = 0.2386;
                                    break;
                            }
                            //#endregion

                            AfterInflationFactor = 1 - YrFactorArray;
                        }
                    }
                }
                //#endregion

                //#region dep Calc
                objReports.FormFields.DiscountRate = objReports.FormFields.DiscountRate / 100;
                let PavementSqFt: number = Math.round(PavingPercent * objReports.FormFields.LandSquareFootage);
                dep5 = (objReports.FormFields.Flooring * CarpetCost) + (objReports.FormFields.Flooring * TenantImpPerSqFt);
                dep5 = Math.round(Math.round(dep5) * AfterInflationFactor);

                if (objReports.FormFields.NumberOfStories !== undefined && objReports.FormFields.Building !== undefined && objReports.FormFields.NumberOfStories > 0 && objReports.FormFields.Building > 0) {
                    LandscapingCost = 2;
                    objReports.FormFields.Building = objReports.FormFields.Building / objReports.FormFields.NumberOfStories;
                    objReports.FormFields.LandscapingSquareFootage = objReports.FormFields.LandSquareFootage - PavementSqFt - objReports.FormFields.Building;
                    dep15 = (objReports.FormFields.LandSquareFootage * SitePrepWorkCost) + (PavementSqFt * PavingCost) + (objReports.FormFields.LandscapingSquareFootage * LandscapingCost) + (objReports.FormFields.LandSquareFootage * UtilitiesCost);
                }
                else {
                    objReports.FormFields.NumberOfStories = 0;
                    objReports.FormFields.Building = 0;
                    objReports.FormFields.LandscapingSquareFootage = 0;
                    dep15 = (objReports.FormFields.LandSquareFootage * SitePrepWorkCost) + (PavementSqFt * PavingCost) + (objReports.FormFields.LandSquareFootage * LandscapingCost) + (objReports.FormFields.LandSquareFootage * UtilitiesCost);

                }
                dep15 = Math.round(dep15 * AfterInflationFactor);  //dep15 calc


                dep31o5 = objReports.FormFields.Depreciable_DepreciableBasis - dep5 - dep7 - dep15;
                //#endregion

                depMax = dep31o5;
                objReports.CalculativeFields._4th_depYearMaxValue = 31.5;
                //#endregion
            }
            else if (objReports.FormFields.PropertyType.toLowerCase() == "commercial") {
                //#region commercial
                let TenantImpPerSqFt: number = 1.5;
                let CarpetCost: number = 2.5;
                let LandscapingCost: number = 0.15;
                let PavementSqFt: number = 0;
                let PavingPercent: number = objReports.FormFields.EstimatedPercentOfLand / 100;
                let SitePrepWorkCost: number = 0.25;
                let PavingCost: number = 2.5;
                let UtilitiesCost: number = 0.2;

                //#region 
                if (objReports.FormFields.YearBuilding == 2007 || objReports.FormFields.YearBuilding >= 2021) {
                    AfterInflationFactor = 1;
                }
                else {
                    for (let i = 1987; i <= 2020; i++) {
                        if (i == objReports.FormFields.YearBuilding) {
                            //#region YearFactor
                            switch (i) {
                                case 2020:
                                    YrFactorArray = 0;
                                    break;
                                case 2019:
                                    YrFactorArray = 0;
                                    break;
                                case 2018:
                                    YrFactorArray = 0;
                                    break;
                                case 2017:
                                    YrFactorArray = 0;
                                    break;
                                case 2016:
                                    YrFactorArray = 0;
                                    break;
                                case 2015:
                                    YrFactorArray = 0;
                                    break;
                                case 2014:
                                    YrFactorArray = 0;
                                    break;
                                case 2013:
                                    YrFactorArray = 0;
                                    break;
                                case 2012:
                                    YrFactorArray = 0;
                                    break;
                                case 2011:
                                    YrFactorArray = 0;
                                    break;
                                case 2010:
                                    YrFactorArray = 0;
                                    break;
                                case 2009:
                                    YrFactorArray = 0;
                                    break;
                                case 2008:
                                    YrFactorArray = 0;
                                    break;
                                case 2007:
                                    YrFactorArray = 0;
                                    break;
                                case 2006:
                                    YrFactorArray = 0;
                                    break;
                                case 2005:
                                    YrFactorArray = 0.0051;
                                    break;
                                case 2004:
                                    YrFactorArray = 0.0168;
                                    break;
                                case 2003:
                                    YrFactorArray = 0.0293;
                                    break;
                                case 2002:
                                    YrFactorArray = 0.0382;
                                    break;
                                case 2001:
                                    YrFactorArray = 0.0498;
                                    break;
                                case 2000:
                                    YrFactorArray = 0.0562;
                                    break;
                                case 1999:
                                    YrFactorArray = 0.0733;
                                    break;
                                case 1998:
                                    YrFactorArray = 0.0869;
                                    break;
                                case 1997:
                                    YrFactorArray = 0.1013;
                                    break;
                                case 1996:
                                    YrFactorArray = 0.1207;
                                    break;
                                case 1995:
                                    YrFactorArray = 0.1301;
                                    break;
                                case 1994:
                                    YrFactorArray = 0.1468;
                                    break;
                                case 1993:
                                    YrFactorArray = 0.1621;
                                    break;
                                case 1992:
                                    YrFactorArray = 0.1894;
                                    break;
                                case 1991:
                                    YrFactorArray = 0.211;
                                    break;
                                case 1990:
                                    YrFactorArray = 0.2226;
                                    break;
                                case 1989:
                                    YrFactorArray = 0.2386;
                                    break;
                                case 1988:
                                    YrFactorArray = 0.2386;
                                    break;
                                case 1987:
                                    YrFactorArray = 0.2386;
                                    break;
                            }
                            //#endregion

                            AfterInflationFactor = 1 - YrFactorArray;
                        }
                    }
                }
                //#endregion
                objReports.FormFields.DiscountRate = objReports.FormFields.DiscountRate / 100;
                PavementSqFt = PavingPercent * objReports.FormFields.LandSquareFootage;
                dep5 = (objReports.FormFields.Flooring * CarpetCost) + (objReports.FormFields.Flooring * TenantImpPerSqFt);
                dep5 = Math.round(dep5 * AfterInflationFactor);
                objReports.CalculativeFields.yr5dep = Math.round(dep5);


                if (objReports.FormFields.NumberOfStories !== undefined && objReports.FormFields.Building !== undefined && objReports.FormFields.NumberOfStories > 0 && objReports.FormFields.Building > 0) {
                    LandscapingCost = 2;
                    objReports.FormFields.Building = objReports.FormFields.Building / objReports.FormFields.NumberOfStories;
                    objReports.FormFields.LandscapingSquareFootage = objReports.FormFields.LandSquareFootage - PavementSqFt - objReports.FormFields.Building;
                    dep15 = (objReports.FormFields.LandSquareFootage * SitePrepWorkCost) + (PavementSqFt * PavingCost) + (objReports.FormFields.LandscapingSquareFootage * LandscapingCost) + (objReports.FormFields.LandSquareFootage * UtilitiesCost);
                }
                else {
                    dep15 = (objReports.FormFields.LandSquareFootage * SitePrepWorkCost) + (PavementSqFt * PavingCost) + (objReports.FormFields.LandSquareFootage * LandscapingCost) + (objReports.FormFields.LandSquareFootage * UtilitiesCost);
                }
                dep15 = Math.round(dep15 * AfterInflationFactor);  //dep15 calc

                dep39 = objReports.FormFields.Depreciable_DepreciableBasis - dep5 - dep7 - dep15;
                depMax = dep39;
                objReports.CalculativeFields._4th_depYearMaxValue = 39;
                //#endregion
            }
            else if (objReports.FormFields.PropertyType.toLowerCase() == "selfstorage") {
                //#region selfstorage
                let DoorsCost: number = 325;
                let ACCost: number = 500;
                let YrFactorArray: number = 0;
                let LandscapingCost: number = 0.05;
                let SitePrepWorkCost: number = 0.2;
                let PavementSqFt: number = 0;
                let Pavementpercent: number = 0;
                let PavingCost: number = 2.5;
                let UtilitiesCost: number = 0.2;

                Pavementpercent = objReports.FormFields.EstimatedPercentOfLand / 100;
                PavementSqFt = Pavementpercent * objReports.FormFields.LandSquareFootage;

                //#region AfterInflationFactor
                if (objReports.FormFields.YearBuilding == 2007 || objReports.FormFields.YearBuilding >= 2021) {
                    AfterInflationFactor = 1;
                }
                else {
                    for (let i = 1987; i <= 2020; i++) {
                        if (i == objReports.FormFields.YearBuilding) {
                            //#region YearFactor
                            switch (i) {
                                case 2020:
                                    YrFactorArray = 0;
                                    break;
                                case 2019:
                                    YrFactorArray = 0;
                                    break;
                                case 2018:
                                    YrFactorArray = 0;
                                    break;
                                case 2017:
                                    YrFactorArray = 0;
                                    break;
                                case 2016:
                                    YrFactorArray = 0;
                                    break;
                                case 2015:
                                    YrFactorArray = 0;
                                    break;
                                case 2014:
                                    YrFactorArray = 0;
                                    break;
                                case 2013:
                                    YrFactorArray = 0;
                                    break;
                                case 2012:
                                    YrFactorArray = 0;
                                    break;
                                case 2011:
                                    YrFactorArray = 0;
                                    break;
                                case 2010:
                                    YrFactorArray = 0;
                                    break;
                                case 2009:
                                    YrFactorArray = 0;
                                    break;
                                case 2008:
                                    YrFactorArray = 0;
                                    break;
                                case 2007:
                                    YrFactorArray = 0;
                                    break;
                                case 2006:
                                    YrFactorArray = 0;
                                    break;
                                case 2005:
                                    YrFactorArray = 0.0051;
                                    break;
                                case 2004:
                                    YrFactorArray = 0.0168;
                                    break;
                                case 2003:
                                    YrFactorArray = 0.0293;
                                    break;
                                case 2002:
                                    YrFactorArray = 0.0382;
                                    break;
                                case 2001:
                                    YrFactorArray = 0.0498;
                                    break;
                                case 2000:
                                    YrFactorArray = 0.0562;
                                    break;
                                case 1999:
                                    YrFactorArray = 0.0733;
                                    break;
                                case 1998:
                                    YrFactorArray = 0.0869;
                                    break;
                                case 1997:
                                    YrFactorArray = 0.1013;
                                    break;
                                case 1996:
                                    YrFactorArray = 0.1207;
                                    break;
                                case 1995:
                                    YrFactorArray = 0.1301;
                                    break;
                                case 1994:
                                    YrFactorArray = 0.1468;
                                    break;
                                case 1993:
                                    YrFactorArray = 0.1621;
                                    break;
                                case 1992:
                                    YrFactorArray = 0.1894;
                                    break;
                                case 1991:
                                    YrFactorArray = 0.211;
                                    break;
                                case 1990:
                                    YrFactorArray = 0.2226;
                                    break;
                                case 1989:
                                    YrFactorArray = 0.2386;
                                    break;
                                case 1988:
                                    YrFactorArray = 0.2386;
                                    break;
                                case 1987:
                                    YrFactorArray = 0.2386;
                                    break;
                            }
                            //#endregion

                            AfterInflationFactor = 1 - YrFactorArray;
                        }
                    }
                }
                //#endregion
                objReports.FormFields.DiscountRate = objReports.FormFields.DiscountRate / 100;
                dep5 = Math.round((objReports.FormFields.StorageAccessDoors * DoorsCost) + (objReports.FormFields.NumberOf_ACtons * ACCost));
                dep5 = Math.round(dep5 * AfterInflationFactor);
                objReports.CalculativeFields.yr5dep = Math.round(dep5);

                if (objReports.FormFields.NumberOfStories !== undefined && objReports.FormFields.Building !== undefined && objReports.FormFields.NumberOfStories > 0 && objReports.FormFields.Building > 0) {
                    LandscapingCost = 2;
                    objReports.FormFields.Building = objReports.FormFields.Building / objReports.FormFields.NumberOfStories;
                    objReports.FormFields.LandscapingSquareFootage = objReports.FormFields.LandSquareFootage - PavementSqFt - objReports.FormFields.Building;
                    dep15 = Math.round((objReports.FormFields.LandSquareFootage * SitePrepWorkCost) + (PavementSqFt * PavingCost) + (objReports.FormFields.LandscapingSquareFootage * LandscapingCost) + (objReports.FormFields.LandSquareFootage * UtilitiesCost));
                }
                else {
                    objReports.FormFields.Building = 0;
                    objReports.FormFields.NumberOfStories = 0;
                    objReports.FormFields.LandscapingSquareFootage = 0;
                    dep15 = Math.round((objReports.FormFields.LandSquareFootage * SitePrepWorkCost) + (PavementSqFt * PavingCost) + (objReports.FormFields.LandSquareFootage * LandscapingCost) + (objReports.FormFields.LandSquareFootage * UtilitiesCost));
                }
                dep15 = Math.round(dep15) * AfterInflationFactor;  //dep15 calc
                objReports.CalculativeFields.yr15dep = Math.round(dep15);

                dep39 = Math.round(objReports.FormFields.Depreciable_DepreciableBasis - objReports.CalculativeFields.yr5dep - dep7 - objReports.CalculativeFields.yr15dep);
                objReports.CalculativeFields.yr39dep = Math.round(dep39);
                depMax = dep39;
                objReports.CalculativeFields._4th_depYearMaxValue = 39;
                //#endregion
            }

            objReports.CalculativeFields.dep5 = dep5;
            objReports.CalculativeFields.dep7 = dep7;
            objReports.CalculativeFields.dep15 = dep15;
            objReports.CalculativeFields.dep27o5 = dep27o5;
            objReports.CalculativeFields.dep31o5 = dep31o5;
            objReports.CalculativeFields.dep39 = dep39;
            objReports.CalculativeFields.depMax = depMax;
            
            objReports.CalculativeFields._1st_depYearMaxValue = 5;
            objReports.CalculativeFields._2nd_depYearMaxValue = 7;
            objReports.CalculativeFields._3rd_depYearMaxValue = 15;
            objReports.CalculativeFields.IsADScalcualtion = objReports.FormFields.IsADScalculation;

            return objReports;

        } catch (error) {
            this.ApiClicnt.EventLog("getCommonCalculationFields", "Error", error);
            alert(error.message);
            return undefined;
        }
    }

    public getSpecified_NPV_Inputs(objReports: ReportsModel) {

        let inputerrorflag: boolean = false;

        try {
            if ((objReports.FormFields.Specified_NPV5years === 0 && objReports.FormFields.Specified_NPV7years === 0 && objReports.FormFields.Specified_NPV15years === 0) && (objReports.FormFields.Specified_NPV5years_Percent === 0 && objReports.FormFields.Specified_NPV7years_Percent === 0 && objReports.FormFields.Specified_NPV15years_Percent === 0)) {
                // take current dep value
            } else {
                if ((objReports.FormFields.Specified_NPV5years_Percent * objReports.FormFields.Depreciable_DepreciableBasis) == objReports.FormFields.Specified_NPV5years && (objReports.FormFields.Specified_NPV7years * objReports.FormFields.Depreciable_DepreciableBasis) == objReports.FormFields.Specified_NPV7years_Percent && (objReports.FormFields.Specified_NPV15years * objReports.FormFields.Depreciable_DepreciableBasis) == objReports.FormFields.Specified_NPV15years_Percent) {
                    objReports.CalculativeFields.dep39 = objReports.FormFields.Depreciable_DepreciableBasis - objReports.FormFields.Specified_NPV5years - objReports.FormFields.Specified_NPV7years - objReports.FormFields.Specified_NPV15years;
                }
                if (objReports.FormFields.Specified_NPV5years_Percent == 0 && objReports.FormFields.Specified_NPV5years != 0) {
                    objReports.FormFields.Specified_NPV5years_Percent = objReports.FormFields.Specified_NPV5years / objReports.FormFields.Depreciable_DepreciableBasis;
                }
                else {
                    if (objReports.FormFields.Specified_NPV5years_Percent != 0 && objReports.FormFields.Specified_NPV5years == 0) {
                        objReports.FormFields.Specified_NPV5years = objReports.FormFields.Specified_NPV5years_Percent * objReports.FormFields.Depreciable_DepreciableBasis;
                    }
                }
                if (objReports.FormFields.Specified_NPV7years_Percent == 0 && objReports.FormFields.Specified_NPV7years != 0) {
                    objReports.FormFields.Specified_NPV7years_Percent = objReports.FormFields.Specified_NPV7years / objReports.FormFields.Depreciable_DepreciableBasis;
                }
                else {
                    if (objReports.FormFields.Specified_NPV7years_Percent != 0 && objReports.FormFields.Specified_NPV7years == 0) {
                        objReports.FormFields.Specified_NPV7years = objReports.FormFields.Specified_NPV7years_Percent * objReports.FormFields.Depreciable_DepreciableBasis;
                    }
                }
                if (objReports.FormFields.Specified_NPV15years_Percent == 0 && objReports.FormFields.Specified_NPV15years != 0) {
                    objReports.FormFields.Specified_NPV15years_Percent = objReports.FormFields.Specified_NPV15years / objReports.FormFields.Depreciable_DepreciableBasis;
                }
                else {
                    if (objReports.FormFields.Specified_NPV15years_Percent != 0 && objReports.FormFields.Specified_NPV15years == 0) {
                        objReports.FormFields.Specified_NPV15years = objReports.FormFields.Specified_NPV15years_Percent * objReports.FormFields.Depreciable_DepreciableBasis;
                    }
                }

                if ((Math.abs((objReports.FormFields.Specified_NPV15years_Percent * objReports.FormFields.Depreciable_DepreciableBasis) - objReports.FormFields.Specified_NPV15years) < 10) && (Math.abs((objReports.FormFields.Specified_NPV7years_Percent * objReports.FormFields.Depreciable_DepreciableBasis) - objReports.FormFields.Specified_NPV7years) < 10) && (Math.abs((objReports.FormFields.Specified_NPV5years_Percent * objReports.FormFields.Depreciable_DepreciableBasis) - objReports.FormFields.Specified_NPV5years) < 10)) {
                    objReports.FormFields.Specified_NPVMaxyears = objReports.FormFields.Depreciable_DepreciableBasis - objReports.FormFields.Specified_NPV5years - objReports.FormFields.Specified_NPV7years - objReports.FormFields.Specified_NPV15years
                    objReports.FormFields.Specified_NPVMaxyears_Percent = 1 - objReports.FormFields.Specified_NPV5years_Percent - objReports.FormFields.Specified_NPV7years_Percent - objReports.FormFields.Specified_NPV15years_Percent

                    if (objReports.FormFields.PropertyType.toLowerCase() == "apartments") {
                        objReports.CalculativeFields.dep27o5 = objReports.FormFields.Specified_NPVMaxyears;
                        objReports.CalculativeFields.depMax = objReports.CalculativeFields.dep27o5;
                    }
                    else if (objReports.FormFields.PropertyType.toLowerCase() == "commercial31.5") {
                        objReports.CalculativeFields.dep31o5 = objReports.FormFields.Specified_NPVMaxyears;
                        objReports.CalculativeFields.depMax = objReports.CalculativeFields.dep31o5;
                    }
                    else if (objReports.FormFields.PropertyType.toLowerCase() == "commercial" || objReports.FormFields.PropertyType.toLowerCase() == "selfstorage") {
                        objReports.CalculativeFields.dep39 = objReports.FormFields.Specified_NPVMaxyears;
                        objReports.CalculativeFields.depMax = objReports.CalculativeFields.dep39;
                    }

                    inputerrorflag = false;
                }
                else {
                    inputerrorflag = true;
                }
                if (inputerrorflag == true) {
                    alert("Error: Discrepancy in Optional NPV Inputs fields between the value and percentage. Please correct");
                }
                objReports.CalculativeFields.dep5 = objReports.FormFields.Specified_NPV5years;
                objReports.CalculativeFields.dep7 = objReports.FormFields.Specified_NPV7years;
                objReports.CalculativeFields.dep15 = objReports.FormFields.Specified_NPV15years;
            }
            return objReports;
        } catch (error) {
            this.ApiClicnt.EventLog("getSpecified_NPV_Inputs", "Error", error);
            alert(error.message);
            return undefined;
        }
    }



    //#region Commercial Methods
    public getCommercial_NPVdata(objReports: ReportsModel) {

        objReports.ApplicationConstants = this.getCommercial_ApplicationConstants_Data();

        //#region Input Fields
        let WhichQuarter = 0;

        let Accum39Remainder = 0;
        let Accum15Remainder = 0;
        let Accum7Remainder = 0;
        let Accum5Remainder = 0;

        let total15 = 0;
        let total7 = 0;
        let total5 = 0;
        let total39 = 0;

        let tmpFloat = 0;
        let year39_value;
        let IP_cellvalue49_6 = 0;
        let IP_cellvalue50_6 = 0;
        let IP_cellvalue51_6 = 0;
        let IP_cellvalue52_6 = 0;
        let CostSegStartYear = objReports.FormFields.YearStudyApplied - objReports.FormFields.YearBuilding + 1;
        let AfterTaxStudy = objReports.FormFields.CostSegregationStudyFee * (1 - (objReports.FormFields.TaxRate / 100));
        let YearBuild: number = objReports.FormFields.YearBuilding;
        //#endregion


        objReports.CalculativeFields.yr39dep = objReports.CalculativeFields.dep39;
        objReports.CalculativeFields.yr7dep = objReports.CalculativeFields.dep7;
        objReports.CalculativeFields.yr15dep = objReports.CalculativeFields.dep15;
        objReports.CalculativeFields.yr5dep = objReports.CalculativeFields.dep5;

        let Calc5Remainder = Math.round(objReports.CalculativeFields.yr5dep);
        let Calc7Remainder = Math.round(objReports.CalculativeFields.yr7dep);
        let Calc15Remainder = Math.round(objReports.CalculativeFields.yr15dep);
        let Calc39Remainder = 0;

        let AdvisorFlag: boolean = true;

        try {
            //#region UseMidQuarter
            if (objReports.FormFields.chkMidQuarter == true) {
                if ((objReports.FormFields.MonthBuilding > 0) && (objReports.FormFields.MonthBuilding < 4)) {
                    WhichQuarter = 1;
                }
                else if ((objReports.FormFields.MonthBuilding > 3) && (objReports.FormFields.MonthBuilding < 7)) {
                    WhichQuarter = 2;
                }
                else if ((objReports.FormFields.MonthBuilding > 6) && (objReports.FormFields.MonthBuilding < 10)) {
                    WhichQuarter = 3;
                }
                else if ((objReports.FormFields.MonthBuilding > 9) && (objReports.FormFields.MonthBuilding < 13)) {
                    WhichQuarter = 4;
                }

                objReports.ApplicationConstants = this.UseMidQuarterValues(WhichQuarter);
            }
            //#endregion

            //#region NPV-Commercial UseBonusDepr
            if (objReports.FormFields.chkBonusDepr == true) {
                objReports = this.UseBonusDeprValues(objReports.FormFields.BonusDeprepreciationValue, objReports);
            }
            //#endregion


            //#region NPV_Commercial
            for (let i = 1; i <= 40; i++) {
                let objNPVList = new NPV_ListModel();

                //#region Year #
                objNPVList.YearNo = i;
                //#endregion

                //#region Year
                objNPVList.StraightLine_Year = YearBuild;
                YearBuild = YearBuild + 1;
                //#endregion

                //#region Annual

                if (i == 1) {
                    objNPVList.StraightLine_Annual = parseFloat((objReports.FormFields.Depreciable_DepreciableBasis / 39 * ((12 - objReports.FormFields.MonthBuilding + 0.5) / 12)).toFixed(2));
                }
                else if (i <= 39) {
                    objNPVList.StraightLine_Annual = parseFloat((objReports.FormFields.Depreciable_DepreciableBasis * 1 / 39).toFixed(2));
                }
                else if (i == 40) {
                    objNPVList.StraightLine_Annual = parseFloat((objReports.FormFields.Depreciable_DepreciableBasis / 39 * (objReports.FormFields.MonthBuilding - 0.5) / 12).toFixed(2));
                }

                //#endregion

                //#region Cumulative
                if (CostSegStartYear == i) {
                    let Annual: number = 0;
                    objReports.NPV.NPV_List.forEach(x => (Annual = Annual + Math.round(x.StraightLine_Annual)));

                    Annual += objNPVList.StraightLine_Annual;

                    objNPVList.StraightLine_Cumulative = Math.round(Annual);
                }
                //#endregion

                //#region 39 year
                if (CostSegStartYear == i) {
                    tmpFloat = objReports.CalculativeFields.yr39dep / 39 * ((12 - objReports.FormFields.MonthBuilding + 0.5) / 12);

                    if (i == 1) {
                        objNPVList.CostSeg_39Years = tmpFloat;
                    }
                    else if (i == 40) {
                        objNPVList.CostSeg_39Years = objReports.CalculativeFields.yr39dep;
                    }
                    else if (IP_cellvalue49_6 > 0) {
                        objNPVList.CostSeg_39Years = IP_cellvalue49_6;
                        Accum39Remainder = objReports.CalculativeFields.yr39dep - IP_cellvalue49_6;
                    }
                    else {
                        year39_value = tmpFloat + (objReports.CalculativeFields.yr39dep * 0.025641026 * (CostSegStartYear - 1));
                        objNPVList.CostSeg_39Years = year39_value;
                        Calc39Remainder = objReports.CalculativeFields.yr39dep - year39_value;
                    }
                }

                if (CostSegStartYear < i) {
                    if (i == 40) {
                        objNPVList.CostSeg_39Years = objReports.CalculativeFields.yr39dep / 39 * (objReports.FormFields.MonthBuilding - 0.5) / 12;
                    }

                    else {
                        objNPVList.CostSeg_39Years = (objReports.CalculativeFields.yr39dep * 0.025641026);
                    }

                    if ((IP_cellvalue49_6 > 0) && (Calc39Remainder > 0) && (tmpFloat > 0)) {
                        objNPVList.CostSeg_39Years = objNPVList.CostSeg_39Years * (Accum39Remainder / Calc39Remainder);
                    }
                }
                //#endregion

                //#region 15 YEAR
                if (CostSegStartYear == i) {
                    if (CostSegStartYear <= 15) {
                        switch (CostSegStartYear) {
                            case 1:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y1) * (objReports.CalculativeFields.yr15dep);
                                break;
                            case 2:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y1 + objReports.ApplicationConstants.f15y2) * (objReports.CalculativeFields.yr15dep);
                                break;
                            case 3:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y1 + objReports.ApplicationConstants.f15y2 + objReports.ApplicationConstants.f15y3) * (objReports.CalculativeFields.yr15dep);
                                break;
                            case 4:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y1 + objReports.ApplicationConstants.f15y2 + objReports.ApplicationConstants.f15y3 + objReports.ApplicationConstants.f15y4) * (objReports.CalculativeFields.yr15dep);
                                break;
                            case 5:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y1 + objReports.ApplicationConstants.f15y2 + objReports.ApplicationConstants.f15y3 + objReports.ApplicationConstants.f15y4 + objReports.ApplicationConstants.f15y5) * (objReports.CalculativeFields.yr15dep);
                                break;
                            case 6:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y1 + objReports.ApplicationConstants.f15y2 + objReports.ApplicationConstants.f15y3 + objReports.ApplicationConstants.f15y4 + objReports.ApplicationConstants.f15y5 + objReports.ApplicationConstants.f15y6) * (objReports.CalculativeFields.yr15dep);
                                break;
                            case 7:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y1 + objReports.ApplicationConstants.f15y2 + objReports.ApplicationConstants.f15y3 + objReports.ApplicationConstants.f15y4 + objReports.ApplicationConstants.f15y5 + objReports.ApplicationConstants.f15y6 + objReports.ApplicationConstants.f15y7) * (objReports.CalculativeFields.yr15dep);
                                break;
                            case 8:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y1 + objReports.ApplicationConstants.f15y2 + objReports.ApplicationConstants.f15y3 + objReports.ApplicationConstants.f15y4 + objReports.ApplicationConstants.f15y5 + objReports.ApplicationConstants.f15y6 + objReports.ApplicationConstants.f15y7 + objReports.ApplicationConstants.f15y8) * (objReports.CalculativeFields.yr15dep);
                                break;
                            case 9:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y1 + objReports.ApplicationConstants.f15y2 + objReports.ApplicationConstants.f15y3 + objReports.ApplicationConstants.f15y4 + objReports.ApplicationConstants.f15y5 + objReports.ApplicationConstants.f15y6 + objReports.ApplicationConstants.f15y7 + objReports.ApplicationConstants.f15y8 + objReports.ApplicationConstants.f15y9) * (objReports.CalculativeFields.yr15dep);
                                break;
                            case 10:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y1 + objReports.ApplicationConstants.f15y2 + objReports.ApplicationConstants.f15y3 + objReports.ApplicationConstants.f15y4 + objReports.ApplicationConstants.f15y5 + objReports.ApplicationConstants.f15y6 + objReports.ApplicationConstants.f15y7 + objReports.ApplicationConstants.f15y8 + objReports.ApplicationConstants.f15y9 + objReports.ApplicationConstants.f15y10) * (objReports.CalculativeFields.yr15dep);
                                break;
                            case 11:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y1 + objReports.ApplicationConstants.f15y2 + objReports.ApplicationConstants.f15y3 + objReports.ApplicationConstants.f15y4 + objReports.ApplicationConstants.f15y5 + objReports.ApplicationConstants.f15y6 + objReports.ApplicationConstants.f15y7 + objReports.ApplicationConstants.f15y8 + objReports.ApplicationConstants.f15y9 + objReports.ApplicationConstants.f15y10 + objReports.ApplicationConstants.f15y11) * (objReports.CalculativeFields.yr15dep);
                                break;
                            case 12:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y1 + objReports.ApplicationConstants.f15y2 + objReports.ApplicationConstants.f15y3 + objReports.ApplicationConstants.f15y4 + objReports.ApplicationConstants.f15y5 + objReports.ApplicationConstants.f15y6 + objReports.ApplicationConstants.f15y7 + objReports.ApplicationConstants.f15y8 + objReports.ApplicationConstants.f15y9 + objReports.ApplicationConstants.f15y10 + objReports.ApplicationConstants.f15y11 + objReports.ApplicationConstants.f15y12) * (objReports.CalculativeFields.yr15dep);
                                break;
                            case 13:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y1 + objReports.ApplicationConstants.f15y2 + objReports.ApplicationConstants.f15y3 + objReports.ApplicationConstants.f15y4 + objReports.ApplicationConstants.f15y5 + objReports.ApplicationConstants.f15y6 + objReports.ApplicationConstants.f15y7 + objReports.ApplicationConstants.f15y8 + objReports.ApplicationConstants.f15y9 + objReports.ApplicationConstants.f15y10 + objReports.ApplicationConstants.f15y11 + objReports.ApplicationConstants.f15y12 + objReports.ApplicationConstants.f15y13) * (objReports.CalculativeFields.yr15dep);
                                break;
                            case 14:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y1 + objReports.ApplicationConstants.f15y2 + objReports.ApplicationConstants.f15y3 + objReports.ApplicationConstants.f15y4 + objReports.ApplicationConstants.f15y5 + objReports.ApplicationConstants.f15y6 + objReports.ApplicationConstants.f15y7 + objReports.ApplicationConstants.f15y8 + objReports.ApplicationConstants.f15y9 + objReports.ApplicationConstants.f15y10 + objReports.ApplicationConstants.f15y11 + objReports.ApplicationConstants.f15y12 + objReports.ApplicationConstants.f15y13 + objReports.ApplicationConstants.f15y14) * (objReports.CalculativeFields.yr15dep);
                                break;
                            case 15:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y1 + objReports.ApplicationConstants.f15y2 + objReports.ApplicationConstants.f15y3 + objReports.ApplicationConstants.f15y4 + objReports.ApplicationConstants.f15y5 + objReports.ApplicationConstants.f15y6 + objReports.ApplicationConstants.f15y7 + objReports.ApplicationConstants.f15y8 + objReports.ApplicationConstants.f15y9 + objReports.ApplicationConstants.f15y10 + objReports.ApplicationConstants.f15y11 + objReports.ApplicationConstants.f15y12 + objReports.ApplicationConstants.f15y13 + objReports.ApplicationConstants.f15y14 + objReports.ApplicationConstants.f15y15) * (objReports.CalculativeFields.yr15dep);
                                break;
                        }
                    }
                    else if (CostSegStartYear >= 16) {
                        // if (objReports.FormFields.chkBonusDepr == true) {
                        //     objReports.CalculativeFields.yr15dep = (objReports.CalculativeFields.yr15dep) * 2;
                        // }
                        objNPVList.CostSeg_15Years = 1 * (objReports.CalculativeFields.yr15dep);
                    }

                    if (objNPVList.CostSeg_15Years !== undefined) {
                        Calc15Remainder = Calc15Remainder - objNPVList.CostSeg_15Years;
                    }

                    if (IP_cellvalue50_6 > 0) {
                        objNPVList.CostSeg_15Years = IP_cellvalue50_6;
                        Accum15Remainder = objReports.CalculativeFields.yr15dep - objNPVList.CostSeg_15Years;
                    }
                }

                if (Calc15Remainder > 0) {
                    if (CostSegStartYear < i) {
                        switch (i) {
                            case 2:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y2) * (objReports.CalculativeFields.yr15dep);
                                break;
                            case 3:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y3) * (objReports.CalculativeFields.yr15dep);
                                break;
                            case 4:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y4) * (objReports.CalculativeFields.yr15dep);
                                break;
                            case 5:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y5) * (objReports.CalculativeFields.yr15dep);
                                break;
                            case 6:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y6) * (objReports.CalculativeFields.yr15dep);
                                break;
                            case 7:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y7) * (objReports.CalculativeFields.yr15dep);
                                break;
                            case 8:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y8) * (objReports.CalculativeFields.yr15dep);
                                break;
                            case 9:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y9) * (objReports.CalculativeFields.yr15dep);
                                break;
                            case 10:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y10) * (objReports.CalculativeFields.yr15dep);
                                break;
                            case 11:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y11) * (objReports.CalculativeFields.yr15dep);
                                break;
                            case 12:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y12) * (objReports.CalculativeFields.yr15dep);
                                break;
                            case 13:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y13) * (objReports.CalculativeFields.yr15dep);
                                break;
                            case 14:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y14) * (objReports.CalculativeFields.yr15dep);
                                break;
                            case 15:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y15) * (objReports.CalculativeFields.yr15dep);
                                break;
                            case 16:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y16) * (objReports.CalculativeFields.yr15dep);
                                break;

                        }

                        if ((IP_cellvalue50_6 > 0) && (Calc15Remainder > 0) && (objNPVList.CostSeg_15Years > 0)) {
                            objNPVList.CostSeg_15Years = (objNPVList.CostSeg_15Years * (Accum15Remainder / Calc15Remainder));
                        }
                    }
                }

                //#endregion

                //#region 7 Year
                if (CostSegStartYear == i) {
                    if (CostSegStartYear <= 8) {
                        switch (CostSegStartYear) {
                            case 1:
                                objNPVList.CostSeg_7Years = (objReports.ApplicationConstants.f7y1) * (objReports.CalculativeFields.yr7dep);
                                break;
                            case 2:
                                objNPVList.CostSeg_7Years = (objReports.ApplicationConstants.f7y1 + objReports.ApplicationConstants.f7y2) * (objReports.CalculativeFields.yr7dep);
                                break;
                            case 3:
                                objNPVList.CostSeg_7Years = (objReports.ApplicationConstants.f7y1 + objReports.ApplicationConstants.f7y2 + objReports.ApplicationConstants.f7y3) * (objReports.CalculativeFields.yr7dep);
                                break;
                            case 4:
                                objNPVList.CostSeg_7Years = (objReports.ApplicationConstants.f7y1 + objReports.ApplicationConstants.f7y2 + objReports.ApplicationConstants.f7y3 + objReports.ApplicationConstants.f7y4) * (objReports.CalculativeFields.yr7dep);
                                break;
                            case 5:
                                objNPVList.CostSeg_7Years = (objReports.ApplicationConstants.f7y1 + objReports.ApplicationConstants.f7y2 + objReports.ApplicationConstants.f7y3 + objReports.ApplicationConstants.f7y4 + (1 * objReports.ApplicationConstants.f7y5)) * (objReports.CalculativeFields.yr7dep);
                                break;
                            case 6:
                                objNPVList.CostSeg_7Years = (objReports.ApplicationConstants.f7y1 + objReports.ApplicationConstants.f7y2 + objReports.ApplicationConstants.f7y3 + objReports.ApplicationConstants.f7y4 + objReports.ApplicationConstants.f7y5 + objReports.ApplicationConstants.f7y6) * (objReports.CalculativeFields.yr7dep);
                                break;
                            case 7:
                                objNPVList.CostSeg_7Years = (objReports.ApplicationConstants.f7y1 + objReports.ApplicationConstants.f7y2 + objReports.ApplicationConstants.f7y3 + objReports.ApplicationConstants.f7y4 + objReports.ApplicationConstants.f7y5 + objReports.ApplicationConstants.f7y6 + objReports.ApplicationConstants.f7y7) * (objReports.CalculativeFields.yr7dep);
                                break;
                            case 8:
                                objNPVList.CostSeg_7Years = (objReports.ApplicationConstants.f7y1 + objReports.ApplicationConstants.f7y2 + objReports.ApplicationConstants.f7y3 + objReports.ApplicationConstants.f7y4 + objReports.ApplicationConstants.f7y5 + objReports.ApplicationConstants.f7y6 + objReports.ApplicationConstants.f7y7 + objReports.ApplicationConstants.f7y8) * (objReports.CalculativeFields.yr7dep);
                                break;
                        }
                    }
                    else if (CostSegStartYear > 8) {
                        // if (objReports.FormFields.chkBonusDepr == true) {
                        //     objReports.CalculativeFields.yr7dep = (objReports.CalculativeFields.yr7dep) * 2;
                        // }
                        objNPVList.CostSeg_7Years = 1 * objReports.CalculativeFields.yr7dep;
                    }

                    if (objNPVList.CostSeg_7Years != undefined) {
                        Calc7Remainder = Calc7Remainder - objNPVList.CostSeg_7Years;
                    }

                    if (IP_cellvalue51_6 > 0) {
                        objNPVList.CostSeg_7Years = IP_cellvalue51_6;
                    }
                }

                if (Calc7Remainder > 0) {
                    if (CostSegStartYear < i) {
                        switch (i) {
                            case 1:
                                objNPVList.CostSeg_7Years = (objReports.ApplicationConstants.f7y1) * (objReports.CalculativeFields.yr7dep);
                                break;
                            case 2:
                                objNPVList.CostSeg_7Years = (objReports.ApplicationConstants.f7y2) * (objReports.CalculativeFields.yr7dep);
                                break;
                            case 3:
                                objNPVList.CostSeg_7Years = (objReports.ApplicationConstants.f7y3) * (objReports.CalculativeFields.yr7dep);
                                break;
                            case 4:
                                objNPVList.CostSeg_7Years = (objReports.ApplicationConstants.f7y4) * (objReports.CalculativeFields.yr7dep);
                                break;
                            case 5:
                                objNPVList.CostSeg_7Years = (objReports.ApplicationConstants.f7y5) * (objReports.CalculativeFields.yr7dep);
                                break;
                            case 6:
                                objNPVList.CostSeg_7Years = (objReports.ApplicationConstants.f7y6) * (objReports.CalculativeFields.yr7dep);
                                break;
                            case 7:
                                objNPVList.CostSeg_7Years = (objReports.ApplicationConstants.f7y7) * (objReports.CalculativeFields.yr7dep);
                                break;
                            case 8:
                                objNPVList.CostSeg_7Years = (objReports.ApplicationConstants.f7y8) * (objReports.CalculativeFields.yr7dep);
                                break;
                        }
                        if ((IP_cellvalue51_6 > 0) && (Calc15Remainder > 0) && (objNPVList.CostSeg_7Years > 0)) {
                            objNPVList.CostSeg_7Years = objNPVList.CostSeg_7Years * (Accum7Remainder / Calc7Remainder);
                        }
                    }
                }
                //#endregion

                //#region 5 Year
                if (CostSegStartYear == i) {
                    if (CostSegStartYear <= 5) {
                        switch (CostSegStartYear) {
                            case 1:
                                objNPVList.CostSeg_5Years = (objReports.ApplicationConstants.f5y1) * (objReports.CalculativeFields.yr5dep);
                                break;
                            case 2:
                                objNPVList.CostSeg_5Years = (objReports.ApplicationConstants.f5y1 + objReports.ApplicationConstants.f5y2) * (objReports.CalculativeFields.yr5dep);
                                break;
                            case 3:
                                objNPVList.CostSeg_5Years = (objReports.ApplicationConstants.f5y1 + objReports.ApplicationConstants.f5y2 + objReports.ApplicationConstants.f5y3) * (objReports.CalculativeFields.yr5dep);
                                break;
                            case 4:
                                objNPVList.CostSeg_5Years = (objReports.ApplicationConstants.f5y1 + objReports.ApplicationConstants.f5y2 + objReports.ApplicationConstants.f5y3 + objReports.ApplicationConstants.f5y4) * (objReports.CalculativeFields.yr5dep);
                                break;
                            case 5:
                                objNPVList.CostSeg_5Years = (objReports.ApplicationConstants.f5y1 + objReports.ApplicationConstants.f5y2 + objReports.ApplicationConstants.f5y3 + objReports.ApplicationConstants.f5y4 + objReports.ApplicationConstants.f5y5) * (objReports.CalculativeFields.yr5dep);
                                break;
                        }
                    }
                    else if (CostSegStartYear >= 6) {
                        // if (objReports.FormFields.chkBonusDepr == true) {
                        //     objReports.CalculativeFields.yr5dep = (objReports.CalculativeFields.yr5dep) * 2;
                        // }
                        objNPVList.CostSeg_5Years = 1 * objReports.CalculativeFields.yr5dep;
                    }

                    if (objNPVList.CostSeg_5Years !== undefined) {
                        Calc5Remainder = Calc5Remainder - objNPVList.CostSeg_5Years;
                    }

                    if (IP_cellvalue52_6 > 0) {
                        objNPVList.CostSeg_5Years = IP_cellvalue52_6;
                        Accum5Remainder = objReports.CalculativeFields.yr5dep - objNPVList.CostSeg_5Years;
                    }
                }

                if (Calc5Remainder > 0) {
                    if (CostSegStartYear < i) {
                        switch (i) {
                            case 1:
                                objNPVList.CostSeg_5Years = (objReports.ApplicationConstants.f5y1) * (objReports.CalculativeFields.yr5dep);
                                break;
                            case 2:
                                objNPVList.CostSeg_5Years = (objReports.ApplicationConstants.f5y2) * (objReports.CalculativeFields.yr5dep);
                                break;
                            case 3:
                                objNPVList.CostSeg_5Years = (objReports.ApplicationConstants.f5y3) * (objReports.CalculativeFields.yr5dep);
                                break;
                            case 4:
                                objNPVList.CostSeg_5Years = (objReports.ApplicationConstants.f5y4) * (objReports.CalculativeFields.yr5dep);
                                break;
                            case 5:
                                objNPVList.CostSeg_5Years = (objReports.ApplicationConstants.f5y5) * (objReports.CalculativeFields.yr5dep);
                                break;
                            case 6:
                                objNPVList.CostSeg_5Years = (objReports.ApplicationConstants.f5y6) * (objReports.CalculativeFields.yr5dep);
                                break;
                        }

                        if ((IP_cellvalue52_6 > 0) && (Calc15Remainder > 0) && (objNPVList.CostSeg_5Years > 0)) {
                            objNPVList.CostSeg_5Years = objNPVList.CostSeg_5Years * (Accum5Remainder / Calc5Remainder);
                        }
                    }
                }
                //#endregion

                //#region Total
                if (CostSegStartYear <= i) {
                    if (objNPVList.CostSeg_15Years !== undefined) {
                        total15 = objNPVList.CostSeg_15Years;
                    }
                    else {
                        total15 = 0;
                    }

                    if (objNPVList.CostSeg_7Years !== undefined) {
                        total7 = objNPVList.CostSeg_7Years;
                    }
                    else {
                        total7 = 0;
                    }
                    if (objNPVList.CostSeg_5Years !== undefined) {
                        total5 = objNPVList.CostSeg_5Years;
                    }
                    else {
                        total5 = 0;
                    }

                    if (objNPVList.CostSeg_39Years !== undefined) {
                        total39 = objNPVList.CostSeg_39Years;
                    }
                    else {
                        total39 = 0;
                    }

                    objNPVList.CostSeg_Total = parseFloat((total15 + total7 + total5 + total39).toFixed(2));
                }
                //#endregion

                //#region Difference in Depreciation
                if (CostSegStartYear <= i) {
                    if (objNPVList.StraightLine_Cumulative !== undefined) {
                        let a: number = objNPVList.StraightLine_Cumulative;
                        if (a > 0) {
                            objNPVList.Difference_In_Depreciation = objNPVList.CostSeg_Total - objNPVList.StraightLine_Cumulative;
                        }
                        else {
                            objNPVList.Difference_In_Depreciation = objNPVList.CostSeg_Total - objNPVList.StraightLine_Annual;
                        }
                    }
                    else {
                        objNPVList.Difference_In_Depreciation = objNPVList.CostSeg_Total - objNPVList.StraightLine_Annual;
                    }
                }
                //#endregion

                //#region Tax savings at specified rate
                if (CostSegStartYear <= i) {
                    if (objNPVList.Difference_In_Depreciation !== undefined) {
                        let b: number = objNPVList.Difference_In_Depreciation;
                        if (b != 0) {
                            objNPVList.TaxSavingsAtSpecifiedRate = objNPVList.Difference_In_Depreciation * objReports.FormFields.TaxRate / 100;
                        }
                    }
                }
                //#endregion

                //#region Present value of tax savings
                if (CostSegStartYear <= i) {
                    let years: number = Math.round(i - CostSegStartYear);
                    if (i == 40) {
                        years = years - 0.5;
                    }
                    if (CostSegStartYear < i) {
                        if (objNPVList.TaxSavingsAtSpecifiedRate !== undefined) {
                            let TSAS: number = objNPVList.TaxSavingsAtSpecifiedRate;
                            if (TSAS != 0) {
                                objNPVList.PresentValueOfTaxSavings = this.PV(objReports.FormFields.DiscountRate, years, 0, TSAS, true);
                                objNPVList.PresentValueOfTaxSavings = parseFloat(objNPVList.PresentValueOfTaxSavings.toFixed(2));
                            }
                        }
                    } else {
                        objNPVList.PresentValueOfTaxSavings = parseFloat(((objNPVList.TaxSavingsAtSpecifiedRate === undefined ? 0 : objNPVList.TaxSavingsAtSpecifiedRate) - AfterTaxStudy).toFixed(2));
                    }
                }
                //#endregion

                //#region Cumulative present value of tax savings
                if (CostSegStartYear <= i) {
                    if (i == 1) {
                        if (objNPVList.PresentValueOfTaxSavings !== undefined) {
                            objNPVList.CumulativePresentValueOfTaxSavings = objNPVList.PresentValueOfTaxSavings;
                        }
                    }
                    else {
                        let pre_cumulative: number = objReports.NPV.NPV_List[i - 2].CumulativePresentValueOfTaxSavings;
                        if (objNPVList.PresentValueOfTaxSavings !== undefined) {
                            if (objReports.NPV.NPV_List[i - 2].CumulativePresentValueOfTaxSavings !== undefined) {
                                objNPVList.CumulativePresentValueOfTaxSavings = objNPVList.PresentValueOfTaxSavings + pre_cumulative;
                            }
                            else if (objNPVList.PresentValueOfTaxSavings !== undefined) {
                                objNPVList.CumulativePresentValueOfTaxSavings = objNPVList.PresentValueOfTaxSavings;
                            }
                        } else {
                            objNPVList.CumulativePresentValueOfTaxSavings = (objNPVList.PresentValueOfTaxSavings === undefined ? 0 : objNPVList.PresentValueOfTaxSavings) + (pre_cumulative === undefined ? 0 : pre_cumulative);
                        }
                    }
                }
                //#endregion

                if (objNPVList.CostSeg_39Years !== undefined) {
                    objNPVList.CostSeg_MaxYears = objNPVList.CostSeg_39Years;
                } else if (objNPVList.CostSeg_31o5Years !== undefined) {
                    objNPVList.CostSeg_MaxYears = objNPVList.CostSeg_31o5Years;
                } else if (objNPVList.CostSeg_27o5Years !== undefined) {
                    objNPVList.CostSeg_MaxYears = objNPVList.CostSeg_27o5Years;
                }

                objReports.NPV.NPV_List.push(objNPVList);
            }
            //#endregion

            //#region  NPV TotalList
            let NPV_TotalLst: NPV_TotalListModel = new NPV_TotalListModel();
            NPV_TotalLst.Index = "Total $";
            objReports.NPV.NPV_List.forEach(x => (NPV_TotalLst.StraightLine_Annual = NPV_TotalLst.StraightLine_Annual + (x.StraightLine_Annual === undefined ? 0 : x.StraightLine_Annual)));
            objReports.NPV.NPV_List.forEach(x => (NPV_TotalLst.CostSeg_MaxYears = NPV_TotalLst.CostSeg_MaxYears + (x.CostSeg_MaxYears === undefined ? 0 : x.CostSeg_MaxYears)));
            objReports.NPV.NPV_List.forEach(x => (NPV_TotalLst.CostSeg_15Years = NPV_TotalLst.CostSeg_15Years + (x.CostSeg_15Years === undefined ? 0 : x.CostSeg_15Years)));
            objReports.NPV.NPV_List.forEach(x => (NPV_TotalLst.CostSeg_7Years = NPV_TotalLst.CostSeg_7Years + (x.CostSeg_7Years === undefined ? 0 : x.CostSeg_7Years)));
            objReports.NPV.NPV_List.forEach(x => (NPV_TotalLst.CostSeg_5Years = NPV_TotalLst.CostSeg_5Years + (x.CostSeg_5Years === undefined ? 0 : x.CostSeg_5Years)));
            objReports.NPV.NPV_List.forEach(x => (NPV_TotalLst.CostSeg_Total = NPV_TotalLst.CostSeg_Total + (x.CostSeg_Total === undefined ? 0 : x.CostSeg_Total)));
            objReports.NPV.NPV_TotalList.push(NPV_TotalLst);

            NPV_TotalLst = new NPV_TotalListModel();
            NPV_TotalLst.Index = "Total %";
            NPV_TotalLst.StraightLine_Annual = objReports.NPV.NPV_TotalList[0].StraightLine_Annual * 100 / objReports.FormFields.Depreciable_DepreciableBasis;
            NPV_TotalLst.CostSeg_MaxYears = objReports.NPV.NPV_TotalList[0].CostSeg_MaxYears * 100 / objReports.FormFields.Depreciable_DepreciableBasis;
            NPV_TotalLst.CostSeg_15Years = objReports.NPV.NPV_TotalList[0].CostSeg_15Years * 100 / objReports.FormFields.Depreciable_DepreciableBasis;
            NPV_TotalLst.CostSeg_7Years = objReports.NPV.NPV_TotalList[0].CostSeg_7Years * 100 / objReports.FormFields.Depreciable_DepreciableBasis;
            NPV_TotalLst.CostSeg_5Years = objReports.NPV.NPV_TotalList[0].CostSeg_5Years * 100 / objReports.FormFields.Depreciable_DepreciableBasis;
            NPV_TotalLst.CostSeg_Total = objReports.NPV.NPV_TotalList[0].CostSeg_Total * 100 / objReports.FormFields.Depreciable_DepreciableBasis;
            if ((NPV_TotalLst.CostSeg_Total / 100) > 1.002 || (Math.round(NPV_TotalLst.CostSeg_Total) / 100) < 0.999) {
                alert("Warning:  Depreciation does not total 100%");
            }
            objReports.NPV.NPV_TotalList.push(NPV_TotalLst);
            //#endregion

            //#region  Assign Values
            objReports.NPV.NPV_Property.Lt_CompanyName = "";
            objReports.NPV.NPV_Property.Lt_Address = objReports.FormFields.OConnorInfo_Address;
            objReports.NPV.NPV_Property.Lt_City = objReports.FormFields.OConnorInfo_City;
            objReports.NPV.NPV_Property.Lt_State = objReports.FormFields.OConnorInfo_State;
            objReports.NPV.NPV_Property.Lt_Zip = objReports.FormFields.OConnorInfo_Zip;
            objReports.NPV.NPV_Property.Lt_PhoneNo = objReports.FormFields.OConnorInfo_Phone;
            objReports.NPV.NPV_Property.Date = objReports.FormFields.OConnorInfo_ReportDate;
            objReports.NPV.NPV_Property.Rt_PreparedFor_Name = objReports.FormFields.ClientInfo_ContactName;
            objReports.NPV.NPV_Property.Rt_PreparedFor_Company = objReports.FormFields.ClientInfo_Company;
            objReports.NPV.NPV_Property.Rt_Property_Address = objReports.FormFields.PropertyInfo_PropertyAddress;
            objReports.NPV.NPV_Property.Rt_Property_State = objReports.FormFields.PropertyInfo_City + ", " + objReports.FormFields.PropertyInfo_State + " - " + objReports.FormFields.PropertyInfo_Zip;
            objReports.NPV.NPV_Property.Rt_Property_Extra = objReports.FormFields.PropertyInfo_AditionalDescription;
            objReports.NPV.NPV_Property.Rt_PreparedBy_Name = objReports.FormFields.OConnorInfo_PreparedBy;

            objReports.NPV.NPV_Property.Month_Of_Purchase = objReports.FormFields.MonthBuilding;
            objReports.NPV.NPV_Property.Year_Of_Purchase = objReports.FormFields.YearBuilding;
            objReports.NPV.NPV_Property.DiscountRate = objReports.FormFields.DiscountRate * 100;
            objReports.NPV.NPV_Property.Year_Study_Applied = objReports.FormFields.YearStudyApplied;
            objReports.NPV.NPV_Property.TaxRate = objReports.FormFields.TaxRate;
            objReports.NPV.NPV_Property.Depreciable_Basis = objReports.FormFields.Depreciable_DepreciableBasis;
            objReports.NPV.NPV_Property.Cost_Segregation_Study_Fee = objReports.FormFields.CostSegregationStudyFee;
            objReports.NPV.NPV_Property.After_Tax_Cost_Of_Study = AfterTaxStudy;
            objReports.NPV.NPV_Property._5yrs_200Percent_DB_Depreciation = objReports.CalculativeFields.dep5;
            objReports.NPV.NPV_Property._7yrs_200Percent_DB_Depreciation = objReports.CalculativeFields.dep7;
            objReports.NPV.NPV_Property._15yrs_200Percent_DB_Depreciation = objReports.CalculativeFields.dep15;
            objReports.NPV.NPV_Property._Max_yrs_200Percent_DB_Depreciation = objReports.CalculativeFields.dep39;

            objReports.NPV.NPV_Property.AdvisorFlag = AdvisorFlag;
            objReports.NPV.NPV_Property.BonusDepFlag = objReports.FormFields.chkBonusDepr;
            objReports.NPV.NPV_Property.MidQuatFlag = objReports.FormFields.chkMidQuarter;

            objReports.NPV.NPV_Property.Depreciation_Max_Year = 39;

            objReports.NPV.NPV_Property.PropertyType = this.getPropertyTypeTitle(objReports.FormFields.PropertyType);

            //#region Impact of costSegregation
            if (objReports.FormFields.CostSegregationStudyFee > 0 && AfterTaxStudy > 0) {
                let Tempflat: number = 0;
                let NumDec: number = 0;
                Tempflat = objReports.NPV.NPV_List[Math.round(CostSegStartYear) - 1].TaxSavingsAtSpecifiedRate / AfterTaxStudy;
                if (Tempflat > 100) {
                    NumDec = 0;
                }
                else {
                    NumDec = 1;
                }
                if (Tempflat > 0 && Tempflat < 100000) {
                    objReports.NPV.NPV_Property.Benefit_CostRatio_1stTaxYear = parseFloat((Tempflat).toFixed(NumDec)) + ":1";
                }
                Tempflat = ((objReports.NPV.NPV_List[Math.round(CostSegStartYear - 1) + 4].CumulativePresentValueOfTaxSavings) + AfterTaxStudy) / AfterTaxStudy;
                if (Tempflat > 100) {
                    NumDec = 0;
                }
                else {
                    NumDec = 1;
                }
                if (Tempflat > 0 && Tempflat < 100000) {
                    objReports.NPV.NPV_Property.Benefit_CostRatio_5TaxYears = parseFloat((Tempflat).toFixed(NumDec)) + ":1";
                }
                else {
                    objReports.NPV.NPV_Property.Benefit_CostRatio_1stTaxYear = undefined;
                    objReports.NPV.NPV_Property.Benefit_CostRatio_5TaxYears = undefined;
                }
                objReports.NPV.NPV_Property.Cumulative_TaxSavings_1stTaxYear = parseFloat((objReports.NPV.NPV_List[Math.round(CostSegStartYear - 1)].CumulativePresentValueOfTaxSavings).toFixed(2));
                if (CostSegStartYear < 35) {
                    objReports.NPV.NPV_Property.Cumulative_TaxSavings_5TaxYears = parseFloat((objReports.NPV.NPV_List[Math.round(CostSegStartYear - 1) + 4].CumulativePresentValueOfTaxSavings).toFixed(2));
                }
            } else {
                objReports.NPV.NPV_Property.Cumulative_TaxSavings_1stTaxYear = parseFloat((objReports.NPV.NPV_List[Math.round(CostSegStartYear - 1)].CumulativePresentValueOfTaxSavings).toFixed(2));
                objReports.NPV.NPV_Property.Cumulative_TaxSavings_5TaxYears = parseFloat((objReports.NPV.NPV_List[Math.round(CostSegStartYear - 1) + 4].CumulativePresentValueOfTaxSavings).toFixed(2));
            }
            //#endregion

            //#endregion

            return objReports;

        } catch (error) {
            this.ApiClicnt.EventLog("getCommercial_NPVdata", "Error", error);
            alert(error.message);
            return undefined;
        }
    }

    public getCommercial_Depreciationdata(objReports: ReportsModel) {

        let WhichQuarter: number = 0;
        let y1dep39: number = 0;

        try {
            objReports.CalculativeFields.yr5dep = objReports.CalculativeFields.dep5;
            objReports.CalculativeFields.yr7dep = objReports.CalculativeFields.dep7;
            objReports.CalculativeFields.yr15dep = objReports.CalculativeFields.dep15;
            objReports.CalculativeFields.yr27o5dep = objReports.CalculativeFields.dep27o5;

            objReports.ApplicationConstants = this.getCommercial_ApplicationConstants_Data();

            //#region UseMidQuarter
            if (objReports.FormFields.chkMidQuarter == true) {
                if ((objReports.FormFields.MonthBuilding > 0) && (objReports.FormFields.MonthBuilding < 4)) {
                    WhichQuarter = 1;
                }
                else if ((objReports.FormFields.MonthBuilding > 3) && (objReports.FormFields.MonthBuilding < 7)) {
                    WhichQuarter = 2;
                }
                else if ((objReports.FormFields.MonthBuilding > 6) && (objReports.FormFields.MonthBuilding < 10)) {
                    WhichQuarter = 3;
                }
                else if ((objReports.FormFields.MonthBuilding > 9) && (objReports.FormFields.MonthBuilding < 13)) {
                    WhichQuarter = 4;
                }

                objReports.ApplicationConstants = this.UseMidQuarterValues(WhichQuarter);
            }
            //#endregion

            y1dep39 = objReports.CalculativeFields.yr39dep / 39 * ((12 - objReports.FormFields.MonthBuilding + 0.5) / 12);
            for (let i = 1; i <= 40; i++) {
                let objDepreciationList = new Depreciation_ListModel();

                //#region 39 year
                objDepreciationList.Year = i;

                if (i == 1) {
                    objDepreciationList.YearDepreciation = y1dep39;
                }
                if (i == 40) {
                    objDepreciationList.YearDepreciation = (objReports.CalculativeFields.yr39dep * 0.025641026) - y1dep39;
                }
                if (i > 1 && i < 40) {
                    objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr39dep * 0.025641026;
                }

                objReports.Depreciation._39YearsDepreciation.push(objDepreciationList);
                //#endregion

                //#region 15 year
                if (i >= 1 && i <= 16) {
                    objDepreciationList = new Depreciation_ListModel();
                    objDepreciationList.Year = i;
                    switch (i) {
                        case 1:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f15y1) * (objReports.CalculativeFields.yr15dep);
                            break;
                        case 2:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f15y2) * (objReports.CalculativeFields.yr15dep);
                            break;
                        case 3:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f15y3) * (objReports.CalculativeFields.yr15dep);
                            break;
                        case 4:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f15y4) * (objReports.CalculativeFields.yr15dep);
                            break;
                        case 5:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f15y5) * (objReports.CalculativeFields.yr15dep);
                            break;
                        case 6:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f15y6) * (objReports.CalculativeFields.yr15dep);
                            break;
                        case 7:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f15y7) * (objReports.CalculativeFields.yr15dep);
                            break;
                        case 8:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f15y8) * (objReports.CalculativeFields.yr15dep);
                            break;
                        case 9:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f15y9) * (objReports.CalculativeFields.yr15dep);
                            break;
                        case 10:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f15y10) * (objReports.CalculativeFields.yr15dep);
                            break;
                        case 11:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f15y11) * (objReports.CalculativeFields.yr15dep);
                            break;
                        case 12:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f15y12) * (objReports.CalculativeFields.yr15dep);
                            break;
                        case 13:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f15y13) * (objReports.CalculativeFields.yr15dep);
                            break;
                        case 14:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f15y14) * (objReports.CalculativeFields.yr15dep);
                            break;
                        case 15:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f15y15) * (objReports.CalculativeFields.yr15dep);
                            break;
                        case 16:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f15y16) * (objReports.CalculativeFields.yr15dep);
                            break;
                    }
                    objReports.Depreciation._15YearsDepreciation.push(objDepreciationList);
                }
                //#endregion

                //#region 7 year
                if (i >= 1 && i <= 8) {
                    objDepreciationList = new Depreciation_ListModel();
                    objDepreciationList.Year = i;
                    switch (i) {
                        case 1:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f7y1) * (objReports.CalculativeFields.yr7dep);
                            break;
                        case 2:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f7y2) * (objReports.CalculativeFields.yr7dep);
                            break;
                        case 3:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f7y3) * (objReports.CalculativeFields.yr7dep);
                            break;
                        case 4:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f7y4) * (objReports.CalculativeFields.yr7dep);
                            break;
                        case 5:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f7y5) * (objReports.CalculativeFields.yr7dep);
                            break;
                        case 6:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f7y6) * (objReports.CalculativeFields.yr7dep);
                            break;
                        case 7:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f7y7) * (objReports.CalculativeFields.yr7dep);
                            break;
                        case 8:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f7y8) * (objReports.CalculativeFields.yr7dep);
                            break;
                    }
                    objReports.Depreciation._7YearsDepreciation.push(objDepreciationList);
                }
                //#endregion

                //#region 5 year
                if (i >= 1 && i <= 6) {
                    objDepreciationList = new Depreciation_ListModel();
                    objDepreciationList.Year = i;
                    switch (i) {
                        case 1:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f5y1) * (objReports.CalculativeFields.yr5dep);
                            break;
                        case 2:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f5y2) * (objReports.CalculativeFields.yr5dep);
                            break;
                        case 3:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f5y3) * (objReports.CalculativeFields.yr5dep);
                            break;
                        case 4:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f5y4) * (objReports.CalculativeFields.yr5dep);
                            break;
                        case 5:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f5y5) * (objReports.CalculativeFields.yr5dep);
                            break;
                        case 6:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f5y6) * (objReports.CalculativeFields.yr5dep);
                            break;
                    }
                    objReports.Depreciation._5YearsDepreciation.push(objDepreciationList);
                }
                //#endregion
            }

            objReports.Depreciation.Depreciation_Max_Year = 39;
            objReports.Depreciation._MaxYearsBasis = objReports.CalculativeFields.dep39;
            objReports.Depreciation._39YearsBasis = objReports.CalculativeFields.dep39;
            objReports.Depreciation._15YearsBasis = objReports.CalculativeFields.dep15;
            objReports.Depreciation._7YearsBasis = objReports.CalculativeFields.dep7;
            objReports.Depreciation._5YearsBasis = objReports.CalculativeFields.dep5;

            objReports.Depreciation._MaxYearsDepreciation = objReports.Depreciation._39YearsDepreciation;

            return objReports;
        } catch (error) {
            this.ApiClicnt.EventLog("getCommercial_Depreciationdata", "Error", error);
            alert(error.message);
            return undefined;
        }
    }

    public getCommercial_ApplicationConstants_Data() {

        let ApplicationConstants = new ApplicationConstantsModel();

        ApplicationConstants.f5y1 = 0.2;
        ApplicationConstants.f5y2 = 0.32;
        ApplicationConstants.f5y3 = 0.192;
        ApplicationConstants.f5y5 = 0.1152;
        ApplicationConstants.f5y6 = 0.0576;
        ApplicationConstants.f5y4 = 0.1152;
        ApplicationConstants.f7y1 = 0.142857142857143;
        ApplicationConstants.f7y2 = 0.244885714285714;
        ApplicationConstants.f7y3 = 0.174914285714286;
        ApplicationConstants.f7y4 = 0.124942857142857;
        ApplicationConstants.f7y5 = 0.089257142857143;
        ApplicationConstants.f7y6 = 0.089257142857143;
        ApplicationConstants.f7y7 = 0.089257142857143;
        ApplicationConstants.f7y8 = 0.044628571428572;
        ApplicationConstants.f15y1 = 0.05;
        ApplicationConstants.f15y2 = 0.095;
        ApplicationConstants.f15y3 = 0.0855;
        ApplicationConstants.f15y4 = 0.077;
        ApplicationConstants.f15y5 = 0.0693;
        ApplicationConstants.f15y6 = 0.0623;
        ApplicationConstants.f15y7 = 0.059;
        ApplicationConstants.f15y8 = 0.059;
        ApplicationConstants.f15y9 = 0.0591;
        ApplicationConstants.f15y10 = 0.059;
        ApplicationConstants.f15y11 = 0.0591;
        ApplicationConstants.f15y12 = 0.059;
        ApplicationConstants.f15y13 = 0.0591;
        ApplicationConstants.f15y14 = 0.059;
        ApplicationConstants.f15y15 = 0.0591;
        ApplicationConstants.f15y16 = 0.0295;

        return ApplicationConstants;
    }
    //#endregion



    //#region Apartments Methods
    public getApartments_NPVdata(objReports: ReportsModel) {

        let WhichQuarter: number = 0;
        let BonusDeprPct: number = 0;
        let tmpFloat = 0;
        let Accum27Remainder = 0;
        let Accum15Remainder = 0;
        let Accum7Remainder = 0;
        let Accum5Remainder = 0;

        let total15 = 0;
        let total7 = 0;
        let total5 = 0;
        let total39 = 0;

        let dep5 = 0;
        let dep15 = 0;

        let Cellvalue48_6 = 0;
        let Cellvalue49_6 = 0;
        let Cellvalue50_6 = 0;
        let Cellvalue51_6 = 0;
        let Cellvalue52_6 = 0;
        let cellvalueG59 = 0;
        let CellvalueG58 = 0;
        let CellvalueL59 = 0;

        let AdvisorFlag: boolean = true;

        let IP_YearBuild: number = objReports.FormFields.YearBuilding;

        try {

            objReports.CalculativeFields.yr5dep = objReports.CalculativeFields.dep5;
            objReports.CalculativeFields.yr7dep = objReports.CalculativeFields.dep7;
            objReports.CalculativeFields.yr15dep = objReports.CalculativeFields.dep15;
            objReports.CalculativeFields.yr27o5dep = objReports.CalculativeFields.dep27o5;

            let Calc5Remainder = Math.round(objReports.CalculativeFields.yr5dep);
            let Calc7Remainder = Math.round(objReports.CalculativeFields.yr7dep);
            let Calc15Remainder = Math.round(objReports.CalculativeFields.yr15dep);
            let Calc27Remainder = Math.round(objReports.CalculativeFields.yr27o5dep);

            objReports.ApplicationConstants = this.getApartments_ApplicationConstants_Data();

            let AfterTaxStudy = objReports.FormFields.CostSegregationStudyFee * (1 - (objReports.FormFields.TaxRate / 100));

            let CostSegStartYear = objReports.FormFields.YearStudyApplied - objReports.FormFields.YearBuilding + 1;

            //#region UseMidQuarter
            if (objReports.FormFields.chkMidQuarter == true) {
                if ((objReports.FormFields.MonthBuilding > 0) && (objReports.FormFields.MonthBuilding < 4)) {
                    WhichQuarter = 1;
                }
                else if ((objReports.FormFields.MonthBuilding > 3) && (objReports.FormFields.MonthBuilding < 7)) {
                    WhichQuarter = 2;
                }
                else if ((objReports.FormFields.MonthBuilding > 6) && (objReports.FormFields.MonthBuilding < 10)) {
                    WhichQuarter = 3;
                }
                else if ((objReports.FormFields.MonthBuilding > 9) && (objReports.FormFields.MonthBuilding < 13)) {
                    WhichQuarter = 4;
                }

                objReports.ApplicationConstants = this.UseMidQuarterValues(WhichQuarter, objReports.ApplicationConstants);
            }
            //#endregion

            //#region UseBonusDepr
            if (objReports.FormFields.chkBonusDepr == true) {
                objReports = this.UseBonusDeprValues(objReports.FormFields.BonusDeprepreciationValue, objReports);
            }
            //#endregion

            //#region NPV Table Calc
            for (let i = 1; i <= 29; i++) {
                let objNPVList = new NPV_ListModel();

                objNPVList.YearNo = i;

                objNPVList.StraightLine_Year = IP_YearBuild;
                IP_YearBuild = IP_YearBuild + 1;

                //#region Annual
                if (i == 1) {
                    if ((objReports.FormFields.MonthBuilding <= 12) && (objReports.FormFields.MonthBuilding != 6.5)) {
                        switch (objReports.FormFields.MonthBuilding) {
                            case 1:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r1m1;
                                break;
                            case 2:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r1m2;
                                break;
                            case 3:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r1m3;
                                break;
                            case 4:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r1m4;
                                break;
                            case 5:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r1m5;
                                break;
                            case 6:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r1m6;
                                break;
                            case 7:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r1m7;
                                break;
                            case 8:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r1m8;
                                break;
                            case 9:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r1m9;
                                break;
                            case 10:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r1m10;
                                break;
                            case 11:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r1m11;
                                break;
                            case 12:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r1m12;
                                break;
                        }
                    }
                    else if (objReports.FormFields.MonthBuilding == 6.5) {
                        objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * (objReports.ApplicationConstants.r1m6 + objReports.ApplicationConstants.r1m7) / 2;
                    }
                }
                else if ((i > 1) && (i <= 27)) {
                    switch (i) {
                        case 2:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f27y2;
                            break;
                        case 3:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f27y3;
                            break;
                        case 4:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f27y4;
                            break;
                        case 5:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f27y5;
                            break;
                        case 6:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f27y6;
                            break;
                        case 7:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f27y7;
                            break;
                        case 8:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f27y8;
                            break;
                        case 9:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f27y9;
                            break;
                        case 10:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f27y10;
                            break;
                        case 11:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f27y11;
                            break;
                        case 12:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f27y12;
                            break;
                        case 13:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f27y13;
                            break;
                        case 14:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f27y14;
                            break;
                        case 15:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f27y15;
                            break;
                        case 16:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f27y16;
                            break;
                        case 17:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f27y17;
                            break;
                        case 18:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f27y18;
                            break;
                        case 19:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f27y19;
                            break;
                        case 20:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f27y20;
                            break;
                        case 21:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f27y21;
                            break;
                        case 22:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f27y22;
                            break;
                        case 23:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f27y23;
                            break;
                        case 24:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f27y24;
                            break;
                        case 25:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f27y25;
                            break;
                        case 26:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f27y26;
                            break;
                        case 27:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f27y27;
                            break;
                    }
                }
                else if (i == 28) {
                    if ((objReports.FormFields.MonthBuilding <= 12) && (objReports.FormFields.MonthBuilding != 6.5)) {
                        switch (objReports.FormFields.MonthBuilding) {
                            case 1:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r28m1;
                                break;
                            case 2:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r28m2;
                                break;
                            case 3:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r28m3;
                                break;
                            case 4:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r28m4;
                                break;
                            case 5:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r28m5;
                                break;
                            case 6:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r28m6;
                                break;
                            case 7:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r28m7;
                                break;
                            case 8:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r28m8;
                                break;
                            case 9:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r28m9;
                                break;
                            case 10:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r28m10;
                                break;
                            case 11:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r28m11;
                                break;
                            case 12:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r28m12;
                                break;
                        }
                    }
                    else if (objReports.FormFields.MonthBuilding == 6.5) {
                        objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * (objReports.ApplicationConstants.r28m6 + objReports.ApplicationConstants.r28m7) / 2;
                    }
                }
                else if (i == 29) {
                    if ((objReports.FormFields.MonthBuilding <= 12) && (objReports.FormFields.MonthBuilding != 6.5)) {
                        switch (objReports.FormFields.MonthBuilding) {
                            case 1:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r29m1;
                                break;
                            case 2:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r29m2;
                                break;
                            case 3:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r29m3;
                                break;
                            case 4:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r29m4;
                                break;
                            case 5:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r29m5;
                                break;
                            case 6:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r29m6;
                                break;
                            case 7:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r29m7;
                                break;
                            case 8:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r29m8;
                                break;
                            case 9:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r29m9;
                                break;
                            case 10:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r29m10;
                                break;
                            case 11:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r29m11;
                                break;
                            case 12:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r29m12;
                                break;
                        }
                    }
                    else if (objReports.FormFields.MonthBuilding == 6.5) {
                        objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * (objReports.ApplicationConstants.r29m6 + objReports.ApplicationConstants.r29m7) / 2;
                    }
                }
                //#endregion
                if (objNPVList.StraightLine_Annual !== 0) {
                    //#region Cumulative 
                    let Annual: number = 0;
                    if (CostSegStartYear == i) {
                        objReports.NPV.NPV_List.forEach(x => Annual = (Annual + Math.round(x.StraightLine_Annual)));

                        Annual += objNPVList.StraightLine_Annual;
                        objNPVList.StraightLine_Cumulative = Math.round(Annual);

                        if (Cellvalue48_6 > 0) {
                            objNPVList.StraightLine_Cumulative = Cellvalue48_6;
                        }
                    }

                    //#endregion

                    //#region 27yrs
                    if (CostSegStartYear == i) {
                        if ((objReports.FormFields.MonthBuilding <= 12) && (objReports.FormFields.MonthBuilding != 6.5)) {
                            switch (objReports.FormFields.MonthBuilding) {
                                case 1:
                                    tmpFloat = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r1m1;
                                    break;
                                case 2:
                                    tmpFloat = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r1m2;
                                    break;
                                case 3:
                                    tmpFloat = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r1m3;
                                    break;
                                case 4:
                                    tmpFloat = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r1m4;
                                    break;
                                case 5:
                                    tmpFloat = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r1m5;
                                    break;
                                case 6:
                                    tmpFloat = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r1m6;
                                    break;
                                case 7:
                                    tmpFloat = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r1m7;
                                    break;
                                case 8:
                                    tmpFloat = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r1m8;
                                    break;
                                case 9:
                                    tmpFloat = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r1m9;
                                    break;
                                case 10:
                                    tmpFloat = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r1m10;
                                    break;
                                case 11:
                                    tmpFloat = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r1m11;
                                    break;
                                case 12:
                                    tmpFloat = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r1m12;
                                    break;
                            }
                        }
                        else if (objReports.FormFields.MonthBuilding == 6.5) {
                            tmpFloat = objReports.CalculativeFields.yr27o5dep * (objReports.ApplicationConstants.r1m6 + objReports.ApplicationConstants.r1m7) / 2;
                        }

                        if (i == 1) {
                            objNPVList.CostSeg_27o5Years = tmpFloat;
                        }

                        if ((i == 29) && (objReports.FormFields.MonthBuilding < 6)) {
                            objNPVList.CostSeg_27o5Years = objReports.CalculativeFields.yr27o5dep;
                        }


                        if ((i > 1) && (i < 29)) {
                            switch (i) {
                                case 2:
                                    objNPVList.CostSeg_27o5Years = tmpFloat + (objReports.ApplicationConstants.f27y2 * objReports.CalculativeFields.yr27o5dep);
                                    break;
                                case 3:
                                    objNPVList.CostSeg_27o5Years = tmpFloat + (objReports.ApplicationConstants.acc27_3 * objReports.CalculativeFields.yr27o5dep);
                                    break;
                                case 4:
                                    objNPVList.CostSeg_27o5Years = tmpFloat + (objReports.ApplicationConstants.acc27_4 * objReports.CalculativeFields.yr27o5dep);
                                    break;
                                case 5:
                                    objNPVList.CostSeg_27o5Years = tmpFloat + (objReports.ApplicationConstants.acc27_5 * objReports.CalculativeFields.yr27o5dep);
                                    break;
                                case 6:
                                    objNPVList.CostSeg_27o5Years = tmpFloat + (objReports.ApplicationConstants.acc27_6 * objReports.CalculativeFields.yr27o5dep);
                                    break;
                                case 7:
                                    objNPVList.CostSeg_27o5Years = tmpFloat + (objReports.ApplicationConstants.acc27_7 * objReports.CalculativeFields.yr27o5dep);
                                    break;
                                case 8:
                                    objNPVList.CostSeg_27o5Years = tmpFloat + (objReports.ApplicationConstants.acc27_8 * objReports.CalculativeFields.yr27o5dep);
                                    break;
                                case 9:
                                    objNPVList.CostSeg_27o5Years = tmpFloat + (objReports.ApplicationConstants.acc27_9 * objReports.CalculativeFields.yr27o5dep);
                                    break;
                                case 10:
                                    objNPVList.CostSeg_27o5Years = tmpFloat + (objReports.ApplicationConstants.acc27_10 * objReports.CalculativeFields.yr27o5dep);
                                    break;
                                case 11:
                                    objNPVList.CostSeg_27o5Years = tmpFloat + (objReports.ApplicationConstants.acc27_11 * objReports.CalculativeFields.yr27o5dep);
                                    break;
                                case 12:
                                    objNPVList.CostSeg_27o5Years = tmpFloat + (objReports.ApplicationConstants.acc27_12 * objReports.CalculativeFields.yr27o5dep);
                                    break;
                                case 13:
                                    objNPVList.CostSeg_27o5Years = tmpFloat + (objReports.ApplicationConstants.acc27_13 * objReports.CalculativeFields.yr27o5dep);
                                    break;
                                case 14:
                                    objNPVList.CostSeg_27o5Years = tmpFloat + (objReports.ApplicationConstants.acc27_14 * objReports.CalculativeFields.yr27o5dep);
                                    break;
                                case 15:
                                    objNPVList.CostSeg_27o5Years = tmpFloat + (objReports.ApplicationConstants.acc27_15 * objReports.CalculativeFields.yr27o5dep);
                                    break;
                                case 16:
                                    objNPVList.CostSeg_27o5Years = tmpFloat + (objReports.ApplicationConstants.acc27_16 * objReports.CalculativeFields.yr27o5dep);
                                    break;
                                case 17:
                                    objNPVList.CostSeg_27o5Years = tmpFloat + (objReports.ApplicationConstants.acc27_17 * objReports.CalculativeFields.yr27o5dep);
                                    break;
                                case 18:
                                    objNPVList.CostSeg_27o5Years = tmpFloat + (objReports.ApplicationConstants.acc27_18 * objReports.CalculativeFields.yr27o5dep);
                                    break;
                                case 19:
                                    objNPVList.CostSeg_27o5Years = tmpFloat + (objReports.ApplicationConstants.acc27_19 * objReports.CalculativeFields.yr27o5dep);
                                    break;
                                case 20:
                                    objNPVList.CostSeg_27o5Years = tmpFloat + (objReports.ApplicationConstants.acc27_20 * objReports.CalculativeFields.yr27o5dep);
                                    break;
                                case 21:
                                    objNPVList.CostSeg_27o5Years = tmpFloat + (objReports.ApplicationConstants.acc27_21 * objReports.CalculativeFields.yr27o5dep);
                                    break;
                                case 22:
                                    objNPVList.CostSeg_27o5Years = tmpFloat + (objReports.ApplicationConstants.acc27_22 * objReports.CalculativeFields.yr27o5dep);
                                    break;
                                case 23:
                                    objNPVList.CostSeg_27o5Years = tmpFloat + (objReports.ApplicationConstants.acc27_23 * objReports.CalculativeFields.yr27o5dep);
                                    break;
                                case 24:
                                    objNPVList.CostSeg_27o5Years = tmpFloat + (objReports.ApplicationConstants.acc27_24 * objReports.CalculativeFields.yr27o5dep);
                                    break;
                                case 25:
                                    objNPVList.CostSeg_27o5Years = tmpFloat + (objReports.ApplicationConstants.acc27_25 * objReports.CalculativeFields.yr27o5dep);
                                    break;
                                case 26:
                                    objNPVList.CostSeg_27o5Years = tmpFloat + (objReports.ApplicationConstants.acc27_26 * objReports.CalculativeFields.yr27o5dep);
                                    break;
                                case 27:
                                    objNPVList.CostSeg_27o5Years = tmpFloat + (objReports.ApplicationConstants.acc27_27 * objReports.CalculativeFields.yr27o5dep);
                                    break;
                                case 28:
                                    objNPVList.CostSeg_27o5Years = undefined;
                                    break;
                                default:
                                    objNPVList.CostSeg_27o5Years = undefined;
                                    break;
                            }
                        }

                        if (objNPVList.CostSeg_27o5Years !== undefined) {
                            Calc27Remainder = objReports.CalculativeFields.yr27o5dep - objNPVList.CostSeg_27o5Years;
                        }

                        if (Cellvalue49_6 > 0) {
                            objNPVList.CostSeg_27o5Years = Cellvalue49_6;
                            Accum27Remainder = objReports.CalculativeFields.yr27o5dep - objNPVList.CostSeg_27o5Years;
                        }
                    }

                    if (CostSegStartYear < i) {
                        if (i == 28) {
                            if ((objReports.FormFields.MonthBuilding <= 12) && (objReports.FormFields.MonthBuilding != 6.5)) {
                                switch (objReports.FormFields.MonthBuilding) {
                                    case 1:
                                        objNPVList.CostSeg_27o5Years = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r28m1;
                                        break;
                                    case 2:
                                        objNPVList.CostSeg_27o5Years = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r28m2;
                                        break;
                                    case 3:
                                        objNPVList.CostSeg_27o5Years = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r28m3;
                                        break;
                                    case 4:
                                        objNPVList.CostSeg_27o5Years = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r28m4;
                                        break;
                                    case 5:
                                        objNPVList.CostSeg_27o5Years = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r28m5;
                                        break;
                                    case 6:
                                        objNPVList.CostSeg_27o5Years = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r28m6;
                                        break;
                                    case 7:
                                        objNPVList.CostSeg_27o5Years = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r28m7;
                                        break;
                                    case 8:
                                        objNPVList.CostSeg_27o5Years = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r28m8;
                                        break;
                                    case 9:
                                        objNPVList.CostSeg_27o5Years = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r28m9;
                                        break;
                                    case 10:
                                        objNPVList.CostSeg_27o5Years = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r28m10;
                                        break;
                                    case 11:
                                        objNPVList.CostSeg_27o5Years = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r28m11;
                                        break;
                                    case 12:
                                        objNPVList.CostSeg_27o5Years = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r28m12;
                                        break;
                                    default:
                                        objNPVList.CostSeg_27o5Years = undefined;
                                        break;
                                }
                            }
                            else if (objReports.FormFields.MonthBuilding == 6.5) {
                                objNPVList.CostSeg_27o5Years = objReports.CalculativeFields.yr27o5dep * (objReports.ApplicationConstants.r28m7 + objReports.ApplicationConstants.r28m6) / 2;
                            }
                        }

                        if (i == 29) {

                            if ((objReports.FormFields.MonthBuilding <= 12) && (objReports.FormFields.MonthBuilding != 6.5)) {
                                switch (objReports.FormFields.MonthBuilding) {
                                    case 1:
                                        objNPVList.CostSeg_27o5Years = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r29m1;
                                        break;
                                    case 2:
                                        objNPVList.CostSeg_27o5Years = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r29m2;
                                        break;
                                    case 3:
                                        objNPVList.CostSeg_27o5Years = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r29m3;
                                        break;
                                    case 4:
                                        objNPVList.CostSeg_27o5Years = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r29m4;
                                        break;
                                    case 5:
                                        objNPVList.CostSeg_27o5Years = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r29m5;
                                        break;
                                    case 6:
                                        objNPVList.CostSeg_27o5Years = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r29m6;
                                        break;
                                    case 7:
                                        objNPVList.CostSeg_27o5Years = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r29m7;
                                        break;
                                    case 8:
                                        objNPVList.CostSeg_27o5Years = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r29m8;
                                        break;
                                    case 9:
                                        objNPVList.CostSeg_27o5Years = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r29m9;
                                        break;
                                    case 10:
                                        objNPVList.CostSeg_27o5Years = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r29m10;
                                        break;
                                    case 11:
                                        objNPVList.CostSeg_27o5Years = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r29m11;
                                        break;
                                    case 12:
                                        objNPVList.CostSeg_27o5Years = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r29m12;
                                        break;
                                    default:
                                        objNPVList.CostSeg_27o5Years = undefined;
                                        break;
                                }
                            }
                            else if (objReports.FormFields.MonthBuilding == 6.5) {
                                objNPVList.CostSeg_27o5Years = objReports.CalculativeFields.yr27o5dep * (objReports.ApplicationConstants.r29m7 + objReports.ApplicationConstants.r29m6) / 2;
                            }
                        }


                        if ((i > 1) && (i < 28)) {
                            switch (i) {
                                case 2:
                                    objNPVList.CostSeg_27o5Years = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.f27y2;
                                    break;
                                case 3:
                                    objNPVList.CostSeg_27o5Years = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.f27y3;
                                    break;
                                case 4:
                                    objNPVList.CostSeg_27o5Years = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.f27y4;
                                    break;
                                case 5:
                                    objNPVList.CostSeg_27o5Years = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.f27y5;
                                    break;
                                case 6:
                                    objNPVList.CostSeg_27o5Years = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.f27y6;
                                    break;
                                case 7:
                                    objNPVList.CostSeg_27o5Years = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.f27y7;
                                    break;
                                case 8:
                                    objNPVList.CostSeg_27o5Years = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.f27y8;
                                    break;
                                case 9:
                                    objNPVList.CostSeg_27o5Years = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.f27y9;
                                    break;
                                case 10:
                                    objNPVList.CostSeg_27o5Years = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.f27y10;
                                    break;
                                case 11:
                                    objNPVList.CostSeg_27o5Years = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.f27y11;
                                    break;
                                case 12:
                                    objNPVList.CostSeg_27o5Years = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.f27y12;
                                    break;
                                case 13:
                                    objNPVList.CostSeg_27o5Years = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.f27y13;
                                    break;
                                case 14:
                                    objNPVList.CostSeg_27o5Years = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.f27y14;
                                    break;
                                case 15:
                                    objNPVList.CostSeg_27o5Years = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.f27y15;
                                    break;
                                case 16:
                                    objNPVList.CostSeg_27o5Years = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.f27y16;
                                    break;
                                case 17:
                                    objNPVList.CostSeg_27o5Years = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.f27y17;
                                    break;
                                case 18:
                                    objNPVList.CostSeg_27o5Years = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.f27y18;
                                    break;
                                case 19:
                                    objNPVList.CostSeg_27o5Years = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.f27y19;
                                    break;
                                case 20:
                                    objNPVList.CostSeg_27o5Years = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.f27y20;
                                    break;
                                case 21:
                                    objNPVList.CostSeg_27o5Years = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.f27y21;
                                    break;
                                case 22:
                                    objNPVList.CostSeg_27o5Years = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.f27y22;
                                    break;
                                case 23:
                                    objNPVList.CostSeg_27o5Years = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.f27y23;
                                    break;
                                case 24:
                                    objNPVList.CostSeg_27o5Years = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.f27y24;
                                    break;
                                case 25:
                                    objNPVList.CostSeg_27o5Years = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.f27y25;
                                    break;
                                case 26:
                                    objNPVList.CostSeg_27o5Years = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.f27y26;
                                    break;
                                case 27:
                                    objNPVList.CostSeg_27o5Years = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.f27y27;
                                    break;
                                default:
                                    objNPVList.CostSeg_27o5Years = undefined;
                                    break;
                            }
                        }

                        if ((Cellvalue49_6 > 0) && (Calc27Remainder > 0) && (objNPVList.CostSeg_27o5Years > 0)) {
                            objNPVList.CostSeg_27o5Years = objNPVList.CostSeg_27o5Years * (Accum27Remainder / Calc27Remainder);
                        }
                    }

                    //#endregion

                    //#region 15years

                    if (CostSegStartYear == i) {
                        switch (Math.round(CostSegStartYear)) {
                            case 1:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y1) * (objReports.CalculativeFields.yr15dep);
                                break;
                            case 2:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y1 + objReports.ApplicationConstants.f15y2) * (objReports.CalculativeFields.yr15dep);
                                break;
                            case 3:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y1 + objReports.ApplicationConstants.f15y2 + objReports.ApplicationConstants.f15y3) * (objReports.CalculativeFields.yr15dep);
                                break;
                            case 4:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y1 + objReports.ApplicationConstants.f15y2 + objReports.ApplicationConstants.f15y3 + objReports.ApplicationConstants.f15y4) * (objReports.CalculativeFields.yr15dep);
                                break;
                            case 5:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y1 + objReports.ApplicationConstants.f15y2 + objReports.ApplicationConstants.f15y3 + objReports.ApplicationConstants.f15y4 + objReports.ApplicationConstants.f15y5) * (objReports.CalculativeFields.yr15dep);
                                break;
                            case 6:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y1 + objReports.ApplicationConstants.f15y2 + objReports.ApplicationConstants.f15y3 + objReports.ApplicationConstants.f15y4 + objReports.ApplicationConstants.f15y5 + objReports.ApplicationConstants.f15y6) * (objReports.CalculativeFields.yr15dep);
                                break;
                            case 7:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y1 + objReports.ApplicationConstants.f15y2 + objReports.ApplicationConstants.f15y3 + objReports.ApplicationConstants.f15y4 + objReports.ApplicationConstants.f15y5 + objReports.ApplicationConstants.f15y6 + objReports.ApplicationConstants.f15y7) * (objReports.CalculativeFields.yr15dep);
                                break;
                            case 8:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y1 + objReports.ApplicationConstants.f15y2 + objReports.ApplicationConstants.f15y3 + objReports.ApplicationConstants.f15y4 + objReports.ApplicationConstants.f15y5 + objReports.ApplicationConstants.f15y6 + objReports.ApplicationConstants.f15y7 + objReports.ApplicationConstants.f15y8) * (objReports.CalculativeFields.yr15dep);
                                break;
                            case 9:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y1 + objReports.ApplicationConstants.f15y2 + objReports.ApplicationConstants.f15y3 + objReports.ApplicationConstants.f15y4 + objReports.ApplicationConstants.f15y5 + objReports.ApplicationConstants.f15y6 + objReports.ApplicationConstants.f15y7 + objReports.ApplicationConstants.f15y8 + objReports.ApplicationConstants.f15y9) * (objReports.CalculativeFields.yr15dep);
                                break;
                            case 10:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y1 + objReports.ApplicationConstants.f15y2 + objReports.ApplicationConstants.f15y3 + objReports.ApplicationConstants.f15y4 + objReports.ApplicationConstants.f15y5 + objReports.ApplicationConstants.f15y6 + objReports.ApplicationConstants.f15y7 + objReports.ApplicationConstants.f15y8 + objReports.ApplicationConstants.f15y9 + objReports.ApplicationConstants.f15y10) * (objReports.CalculativeFields.yr15dep);
                                break;
                            case 11:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y1 + objReports.ApplicationConstants.f15y2 + objReports.ApplicationConstants.f15y3 + objReports.ApplicationConstants.f15y4 + objReports.ApplicationConstants.f15y5 + objReports.ApplicationConstants.f15y6 + objReports.ApplicationConstants.f15y7 + objReports.ApplicationConstants.f15y8 + objReports.ApplicationConstants.f15y9 + objReports.ApplicationConstants.f15y11 + objReports.ApplicationConstants.f15y11) * (objReports.CalculativeFields.yr15dep);
                                break;
                            case 12:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y1 + objReports.ApplicationConstants.f15y2 + objReports.ApplicationConstants.f15y3 + objReports.ApplicationConstants.f15y4 + objReports.ApplicationConstants.f15y5 + objReports.ApplicationConstants.f15y6 + objReports.ApplicationConstants.f15y7 + objReports.ApplicationConstants.f15y8 + objReports.ApplicationConstants.f15y9 + objReports.ApplicationConstants.f15y11 + objReports.ApplicationConstants.f15y11 + objReports.ApplicationConstants.f15y12) * (objReports.CalculativeFields.yr15dep);
                                break;
                            case 13:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y1 + objReports.ApplicationConstants.f15y2 + objReports.ApplicationConstants.f15y3 + objReports.ApplicationConstants.f15y4 + objReports.ApplicationConstants.f15y5 + objReports.ApplicationConstants.f15y6 + objReports.ApplicationConstants.f15y7 + objReports.ApplicationConstants.f15y8 + objReports.ApplicationConstants.f15y9 + objReports.ApplicationConstants.f15y11 + objReports.ApplicationConstants.f15y11 + objReports.ApplicationConstants.f15y12 + objReports.ApplicationConstants.f15y13) * (objReports.CalculativeFields.yr15dep);
                                break;
                            case 14:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y1 + objReports.ApplicationConstants.f15y2 + objReports.ApplicationConstants.f15y3 + objReports.ApplicationConstants.f15y4 + objReports.ApplicationConstants.f15y5 + objReports.ApplicationConstants.f15y6 + objReports.ApplicationConstants.f15y7 + objReports.ApplicationConstants.f15y8 + objReports.ApplicationConstants.f15y9 + objReports.ApplicationConstants.f15y11 + objReports.ApplicationConstants.f15y11 + objReports.ApplicationConstants.f15y12 + objReports.ApplicationConstants.f15y13 + objReports.ApplicationConstants.f15y14) * (objReports.CalculativeFields.yr15dep);
                                break;
                            case 15:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y1 + objReports.ApplicationConstants.f15y2 + objReports.ApplicationConstants.f15y3 + objReports.ApplicationConstants.f15y4 + objReports.ApplicationConstants.f15y5 + objReports.ApplicationConstants.f15y6 + objReports.ApplicationConstants.f15y7 + objReports.ApplicationConstants.f15y8 + objReports.ApplicationConstants.f15y9 + objReports.ApplicationConstants.f15y10 + objReports.ApplicationConstants.f15y11 + objReports.ApplicationConstants.f15y12 + objReports.ApplicationConstants.f15y13 + objReports.ApplicationConstants.f15y14 + objReports.ApplicationConstants.f15y15) * (objReports.CalculativeFields.yr15dep);
                                break;
                            default:
                                objNPVList.CostSeg_15Years = undefined;
                                break;
                        }
                        if (CostSegStartYear >= 16) {
                            if (objReports.FormFields.chkBonusDepr == true) {
                                objReports.CalculativeFields.yr15dep = (objReports.CalculativeFields.yr15dep) - objReports.CalculativeFields.yr15dep;
                            }
                            objNPVList.CostSeg_15Years = 1 * objReports.CalculativeFields.yr15dep;
                        }
                        if (objNPVList.CostSeg_15Years !== undefined) {
                            Calc15Remainder = Calc15Remainder - objNPVList.CostSeg_15Years;
                        }

                        if (Cellvalue50_6 > 0) {
                            objNPVList.CostSeg_15Years = Cellvalue50_6;
                            Accum15Remainder = objReports.CalculativeFields.yr15dep - objNPVList.CostSeg_15Years;
                        }
                    }

                    if (Calc15Remainder > 0) {
                        if (CostSegStartYear < i) {
                            switch (i) {
                                case 2:
                                    objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y2) * (objReports.CalculativeFields.yr15dep);
                                    break;
                                case 3:
                                    objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y3) * (objReports.CalculativeFields.yr15dep);
                                    break;
                                case 4:
                                    objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y4) * (objReports.CalculativeFields.yr15dep);
                                    break;
                                case 5:
                                    objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y5) * (objReports.CalculativeFields.yr15dep);
                                    break;
                                case 6:
                                    objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y6) * (objReports.CalculativeFields.yr15dep);
                                    break;
                                case 7:
                                    objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y7) * (objReports.CalculativeFields.yr15dep);
                                    break;
                                case 8:
                                    objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y8) * (objReports.CalculativeFields.yr15dep);
                                    break;
                                case 9:
                                    objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y9) * (objReports.CalculativeFields.yr15dep);
                                    break;
                                case 10:
                                    objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y10) * (objReports.CalculativeFields.yr15dep);
                                    break;
                                case 11:
                                    objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y11) * (objReports.CalculativeFields.yr15dep);
                                    break;
                                case 12:
                                    objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y12) * (objReports.CalculativeFields.yr15dep);
                                    break;
                                case 13:
                                    objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y13) * (objReports.CalculativeFields.yr15dep);
                                    break;
                                case 14:
                                    objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y14) * (objReports.CalculativeFields.yr15dep);
                                    break;
                                case 15:
                                    objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y15) * (objReports.CalculativeFields.yr15dep);
                                    break;
                                case 16:
                                    objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y16) * (objReports.CalculativeFields.yr15dep);
                                    break;
                                default:
                                    objNPVList.CostSeg_15Years = undefined;
                                    break;
                            }

                            if ((Cellvalue50_6 > 0) && (Calc15Remainder > 0) && (objNPVList.CostSeg_15Years !== undefined)) {
                                objNPVList.CostSeg_15Years = objNPVList.CostSeg_15Years * (Accum15Remainder / Calc15Remainder);
                            }
                        }
                    }
                    //#endregion

                    //#region 7years
                    if (CostSegStartYear == i) {
                        switch (Math.round(CostSegStartYear)) {
                            case 1:
                                objNPVList.CostSeg_7Years = (objReports.ApplicationConstants.f7y1) * (objReports.CalculativeFields.yr7dep);
                                break;
                            case 2:
                                objNPVList.CostSeg_7Years = (objReports.ApplicationConstants.f7y1 + objReports.ApplicationConstants.f7y2) * (objReports.CalculativeFields.yr7dep);
                                break;
                            case 3:
                                objNPVList.CostSeg_7Years = (objReports.ApplicationConstants.f7y1 + objReports.ApplicationConstants.f7y2 + objReports.ApplicationConstants.f7y3) * (objReports.CalculativeFields.yr7dep);
                                break;
                            case 4:
                                objNPVList.CostSeg_7Years = (objReports.ApplicationConstants.f7y1 + objReports.ApplicationConstants.f7y2 + objReports.ApplicationConstants.f7y3 + objReports.ApplicationConstants.f7y4) * (objReports.CalculativeFields.yr7dep);
                                break;
                            case 5:
                                objNPVList.CostSeg_7Years = (objReports.ApplicationConstants.f7y1 + objReports.ApplicationConstants.f7y2 + objReports.ApplicationConstants.f7y3 + objReports.ApplicationConstants.f7y4 + (1 * objReports.ApplicationConstants.f7y5)) * (objReports.CalculativeFields.yr7dep);
                                break;
                            case 6:
                                objNPVList.CostSeg_7Years = (objReports.ApplicationConstants.f7y1 + objReports.ApplicationConstants.f7y2 + objReports.ApplicationConstants.f7y3 + objReports.ApplicationConstants.f7y4 + objReports.ApplicationConstants.f7y5 + objReports.ApplicationConstants.f7y6) * (objReports.CalculativeFields.yr7dep);
                                break;
                            case 7:
                                objNPVList.CostSeg_7Years = (objReports.ApplicationConstants.f7y1 + objReports.ApplicationConstants.f7y2 + objReports.ApplicationConstants.f7y3 + objReports.ApplicationConstants.f7y4 + objReports.ApplicationConstants.f7y5 + objReports.ApplicationConstants.f7y6 + objReports.ApplicationConstants.f7y7) * (objReports.CalculativeFields.yr7dep);
                                break;
                            case 8:
                                objNPVList.CostSeg_7Years = (objReports.ApplicationConstants.f7y1 + objReports.ApplicationConstants.f7y2 + objReports.ApplicationConstants.f7y3 + objReports.ApplicationConstants.f7y4 + objReports.ApplicationConstants.f7y5 + objReports.ApplicationConstants.f7y6 + objReports.ApplicationConstants.f7y7 + objReports.ApplicationConstants.f7y8) * (objReports.CalculativeFields.yr7dep);
                                break;
                            default:
                                objNPVList.CostSeg_7Years = undefined;
                                break;
                        }

                        if (CostSegStartYear >= 8) {
                            if (objReports.FormFields.chkBonusDepr == true) {
                                objReports.CalculativeFields.yr7dep = (objReports.CalculativeFields.yr7dep) - objReports.CalculativeFields.yr7dep;
                            }
                            objNPVList.CostSeg_7Years = 1 * objReports.CalculativeFields.yr7dep;
                        }

                        if (objNPVList.CostSeg_7Years !== undefined) {
                            Calc7Remainder = Calc7Remainder - objNPVList.CostSeg_7Years;
                        }

                        if (Cellvalue51_6 > 0) {
                            objNPVList.CostSeg_7Years = Cellvalue51_6;
                            Accum7Remainder = objReports.CalculativeFields.yr7dep - objNPVList.CostSeg_7Years;
                        }
                    }

                    if (Calc7Remainder > 0) {
                        if (CostSegStartYear < i) {
                            switch (Math.round(i)) {
                                case 1:
                                    objNPVList.CostSeg_7Years = (objReports.ApplicationConstants.f7y1) * (objReports.CalculativeFields.yr7dep);
                                    break;
                                case 2:
                                    objNPVList.CostSeg_7Years = (objReports.ApplicationConstants.f7y2) * (objReports.CalculativeFields.yr7dep);
                                    break;
                                case 3:
                                    objNPVList.CostSeg_7Years = (objReports.ApplicationConstants.f7y3) * (objReports.CalculativeFields.yr7dep);
                                    break;
                                case 4:
                                    objNPVList.CostSeg_7Years = (objReports.ApplicationConstants.f7y4) * (objReports.CalculativeFields.yr7dep);
                                    break;
                                case 5:
                                    objNPVList.CostSeg_7Years = (objReports.ApplicationConstants.f7y5) * (objReports.CalculativeFields.yr7dep);
                                    break;
                                case 6:
                                    objNPVList.CostSeg_7Years = (objReports.ApplicationConstants.f7y6) * (objReports.CalculativeFields.yr7dep);
                                    break;
                                case 7:
                                    objNPVList.CostSeg_7Years = (objReports.ApplicationConstants.f7y7) * (objReports.CalculativeFields.yr7dep);
                                    break;
                                case 8:
                                    objNPVList.CostSeg_7Years = (objReports.ApplicationConstants.f7y8) * (objReports.CalculativeFields.yr7dep);
                                    break;
                                default:
                                    objNPVList.CostSeg_7Years = undefined;
                                    break;
                            }

                            if ((Cellvalue51_6 > 0) && (Calc7Remainder > 0) && (objNPVList.CostSeg_7Years !== undefined)) {
                                objNPVList.CostSeg_7Years = objNPVList.CostSeg_7Years * (Accum7Remainder / Calc7Remainder);
                            }
                        }
                    }
                    //#endregion

                    //#region 5 years
                    if (CostSegStartYear == i) {
                        switch (Math.round(CostSegStartYear)) {
                            case 1:
                                objNPVList.CostSeg_5Years = (objReports.ApplicationConstants.f5y1) * (objReports.CalculativeFields.yr5dep);
                                break;
                            case 2:
                                objNPVList.CostSeg_5Years = (objReports.ApplicationConstants.f5y1 + objReports.ApplicationConstants.f5y2) * (objReports.CalculativeFields.yr5dep);
                                break;
                            case 3:
                                objNPVList.CostSeg_5Years = (objReports.ApplicationConstants.f5y1 + objReports.ApplicationConstants.f5y2 + objReports.ApplicationConstants.f5y3) * (objReports.CalculativeFields.yr5dep);
                                break;
                            case 4:
                                objNPVList.CostSeg_5Years = (objReports.ApplicationConstants.f5y1 + objReports.ApplicationConstants.f5y2 + objReports.ApplicationConstants.f5y3 + objReports.ApplicationConstants.f5y4) * (objReports.CalculativeFields.yr5dep);
                                break;
                            case 5:
                                objNPVList.CostSeg_5Years = (objReports.ApplicationConstants.f5y1 + objReports.ApplicationConstants.f5y2 + objReports.ApplicationConstants.f5y3 + objReports.ApplicationConstants.f5y4 + objReports.ApplicationConstants.f5y5) * (objReports.CalculativeFields.yr5dep);
                                break;
                            default:
                                objNPVList.CostSeg_5Years = undefined;
                                break;
                        }

                        if (CostSegStartYear >= 6) {
                            if (objReports.FormFields.chkBonusDepr == true) {
                                objReports.CalculativeFields.yr5dep = (objReports.CalculativeFields.yr5dep) - objReports.CalculativeFields.yr5dep;
                            }
                            objNPVList.CostSeg_5Years = 1 * objReports.CalculativeFields.yr5dep;
                        }

                        if (objNPVList.CostSeg_5Years !== undefined) {
                            Calc5Remainder = Calc5Remainder - objNPVList.CostSeg_5Years;
                        }

                        if (Cellvalue52_6 > 0) {
                            objNPVList.CostSeg_5Years = Cellvalue52_6;
                            Accum5Remainder = objReports.CalculativeFields.yr5dep - objNPVList.CostSeg_5Years;
                        }
                    }

                    if (Calc5Remainder > 0) {
                        if (CostSegStartYear < i) {
                            switch (i) {
                                case 1:
                                    objNPVList.CostSeg_5Years = (objReports.ApplicationConstants.f5y1) * (objReports.CalculativeFields.yr5dep);
                                    break;
                                case 2:
                                    objNPVList.CostSeg_5Years = (objReports.ApplicationConstants.f5y2) * (objReports.CalculativeFields.yr5dep);
                                    break;
                                case 3:
                                    objNPVList.CostSeg_5Years = (objReports.ApplicationConstants.f5y3) * (objReports.CalculativeFields.yr5dep);
                                    break;
                                case 4:
                                    objNPVList.CostSeg_5Years = (objReports.ApplicationConstants.f5y4) * (objReports.CalculativeFields.yr5dep);
                                    break;
                                case 5:
                                    objNPVList.CostSeg_5Years = (objReports.ApplicationConstants.f5y5) * (objReports.CalculativeFields.yr5dep);
                                    break;
                                case 6:
                                    objNPVList.CostSeg_5Years = (objReports.ApplicationConstants.f5y6) * (objReports.CalculativeFields.yr5dep);
                                    break;
                                default:
                                    objNPVList.CostSeg_5Years = undefined;
                                    break;
                            }

                            if ((Cellvalue52_6 > 0) && (Calc5Remainder > 0) && (objNPVList.CostSeg_5Years !== undefined)) {
                                objNPVList.CostSeg_5Years = objNPVList.CostSeg_5Years * (Accum5Remainder / Calc5Remainder);
                            }
                        }
                    }
                    //#endregion

                    //#region Total
                    if (CostSegStartYear <= i) {
                        if (objNPVList.CostSeg_15Years !== undefined) {
                            total15 = objNPVList.CostSeg_15Years;
                        }
                        else {
                            total15 = 0;
                        }

                        if (objNPVList.CostSeg_7Years != undefined) {
                            total7 = objNPVList.CostSeg_7Years;
                        }
                        else {
                            total7 = 0;
                        }

                        if (objNPVList.CostSeg_5Years !== undefined) {
                            total5 = objNPVList.CostSeg_5Years;
                        }
                        else {
                            total5 = 0;
                        }

                        if (objNPVList.CostSeg_27o5Years !== undefined) {
                            total39 = objNPVList.CostSeg_27o5Years;
                        }
                        else {
                            total39 = 0;
                        }

                        objNPVList.CostSeg_Total = total15 + total7 + total5 + total39;
                    }

                    //#endregion

                    //#region Difference in Depreciation
                    if (CostSegStartYear <= i) {
                        if (objNPVList.StraightLine_Cumulative !== undefined) {
                            let a: number = objNPVList.StraightLine_Cumulative;
                            if (a > 0) {
                                objNPVList.Difference_In_Depreciation = objNPVList.CostSeg_Total - objNPVList.StraightLine_Cumulative;
                            }
                            else {
                                objNPVList.Difference_In_Depreciation = objNPVList.CostSeg_Total - objNPVList.StraightLine_Annual;
                            }
                        }
                        else {
                            objNPVList.Difference_In_Depreciation = objNPVList.CostSeg_Total - objNPVList.StraightLine_Annual;
                        }
                    }
                    //#endregion

                    //#region Tax savings at specified rate
                    if (objNPVList.Difference_In_Depreciation !== undefined) {
                        let b: number = objNPVList.Difference_In_Depreciation;
                        if (b != 0) {
                            objNPVList.TaxSavingsAtSpecifiedRate = objNPVList.Difference_In_Depreciation * objReports.FormFields.TaxRate / 100;
                        }
                    }

                    if (CostSegStartYear == i) {
                        if ((cellvalueG59 > 0) && (CellvalueG58 > 0)) {
                            CellvalueL59 = objNPVList.TaxSavingsAtSpecifiedRate / CellvalueG58;
                        }
                    }
                    //#endregion

                    //#region Present value of tax savings
                    if (CostSegStartYear <= i) {
                        let years: number = Math.round(i - CostSegStartYear);
                        if (i == 40) {
                            years = years - 0.5;
                        }
                        if (CostSegStartYear < i) {
                            if (objNPVList.TaxSavingsAtSpecifiedRate !== undefined) {
                                let TSAS: number = objNPVList.TaxSavingsAtSpecifiedRate;
                                if (TSAS != 0) {
                                    objNPVList.PresentValueOfTaxSavings = this.PV(objReports.FormFields.DiscountRate, years, 0, TSAS, true);;
                                    objNPVList.PresentValueOfTaxSavings = parseFloat(objNPVList.PresentValueOfTaxSavings.toFixed(2));
                                }
                            }
                        } else {
                            objNPVList.PresentValueOfTaxSavings = parseFloat(((objNPVList.TaxSavingsAtSpecifiedRate === undefined ? 0 : objNPVList.TaxSavingsAtSpecifiedRate) - AfterTaxStudy).toFixed(2));
                        }
                    }
                    //#endregion

                    //#region Cumulative present value of tax savings
                    if (CostSegStartYear <= i) {
                        if (i == 1) {
                            if (objNPVList.PresentValueOfTaxSavings !== undefined) {
                                objNPVList.CumulativePresentValueOfTaxSavings = objNPVList.PresentValueOfTaxSavings;
                            }
                        }
                        else {
                            let pre_cumulative: number = objReports.NPV.NPV_List[i - 2].CumulativePresentValueOfTaxSavings;
                            if (objNPVList.PresentValueOfTaxSavings !== undefined) {
                                if (objReports.NPV.NPV_List[i - 2].CumulativePresentValueOfTaxSavings !== undefined) {
                                    objNPVList.CumulativePresentValueOfTaxSavings = objNPVList.PresentValueOfTaxSavings + pre_cumulative;
                                }
                                else if (objNPVList.PresentValueOfTaxSavings !== undefined) {
                                    objNPVList.CumulativePresentValueOfTaxSavings = objNPVList.PresentValueOfTaxSavings;
                                }
                            } else {
                                objNPVList.CumulativePresentValueOfTaxSavings = (objNPVList.PresentValueOfTaxSavings === undefined ? 0 : objNPVList.PresentValueOfTaxSavings) + (pre_cumulative === undefined ? 0 : pre_cumulative);
                            }
                        }
                    }
                    //#endregion
                } else {
                    objNPVList.YearNo = undefined;
                    objNPVList.StraightLine_Year = undefined;
                    objNPVList.StraightLine_Annual = undefined;
                    objNPVList.CumulativePresentValueOfTaxSavings = undefined;
                    objNPVList.CostSeg_27o5Years = undefined;
                    objNPVList.CostSeg_15Years = undefined;
                    objNPVList.CostSeg_7Years = undefined;
                    objNPVList.CostSeg_5Years = undefined;
                    objNPVList.CostSeg_Total = undefined;
                    objNPVList.Difference_In_Depreciation = undefined;
                    objNPVList.TaxSavingsAtSpecifiedRate = undefined;
                    objNPVList.PresentValueOfTaxSavings = undefined;
                    objNPVList.CumulativePresentValueOfTaxSavings = undefined;
                }

                if (objNPVList.CostSeg_39Years !== undefined) {
                    objNPVList.CostSeg_MaxYears = objNPVList.CostSeg_39Years;
                } else if (objNPVList.CostSeg_31o5Years !== undefined) {
                    objNPVList.CostSeg_MaxYears = objNPVList.CostSeg_31o5Years;
                } else if (objNPVList.CostSeg_27o5Years !== undefined) {
                    objNPVList.CostSeg_MaxYears = objNPVList.CostSeg_27o5Years;
                }

                objReports.NPV.NPV_List.push(objNPVList);
            }
            //#endregion

            //#region  NPV TotalList
            let NPV_TotalLst: NPV_TotalListModel = new NPV_TotalListModel();
            NPV_TotalLst.Index = "Total $";
            objReports.NPV.NPV_List.forEach(x => (NPV_TotalLst.StraightLine_Annual = NPV_TotalLst.StraightLine_Annual + (x.StraightLine_Annual === undefined ? 0 : x.StraightLine_Annual)));
            objReports.NPV.NPV_List.forEach(x => (NPV_TotalLst.CostSeg_MaxYears = NPV_TotalLst.CostSeg_MaxYears + (x.CostSeg_MaxYears === undefined ? 0 : x.CostSeg_MaxYears)));
            objReports.NPV.NPV_List.forEach(x => (NPV_TotalLst.CostSeg_15Years = NPV_TotalLst.CostSeg_15Years + (x.CostSeg_15Years === undefined ? 0 : x.CostSeg_15Years)));
            objReports.NPV.NPV_List.forEach(x => (NPV_TotalLst.CostSeg_7Years = NPV_TotalLst.CostSeg_7Years + (x.CostSeg_7Years === undefined ? 0 : x.CostSeg_7Years)));
            objReports.NPV.NPV_List.forEach(x => (NPV_TotalLst.CostSeg_5Years = NPV_TotalLst.CostSeg_5Years + (x.CostSeg_5Years === undefined ? 0 : x.CostSeg_5Years)));
            objReports.NPV.NPV_List.forEach(x => (NPV_TotalLst.CostSeg_Total = NPV_TotalLst.CostSeg_Total + (x.CostSeg_Total === undefined ? 0 : x.CostSeg_Total)));            
            objReports.NPV.NPV_TotalList.push(NPV_TotalLst);

            NPV_TotalLst = new NPV_TotalListModel();
            NPV_TotalLst.Index = "Total %";
            NPV_TotalLst.StraightLine_Annual = objReports.NPV.NPV_TotalList[0].StraightLine_Annual * 100 / objReports.FormFields.Depreciable_DepreciableBasis;
            NPV_TotalLst.CostSeg_MaxYears = objReports.NPV.NPV_TotalList[0].CostSeg_MaxYears * 100 / objReports.FormFields.Depreciable_DepreciableBasis;
            NPV_TotalLst.CostSeg_15Years = objReports.NPV.NPV_TotalList[0].CostSeg_15Years * 100 / objReports.FormFields.Depreciable_DepreciableBasis;
            NPV_TotalLst.CostSeg_7Years = objReports.NPV.NPV_TotalList[0].CostSeg_7Years * 100 / objReports.FormFields.Depreciable_DepreciableBasis;
            NPV_TotalLst.CostSeg_5Years = objReports.NPV.NPV_TotalList[0].CostSeg_5Years * 100 / objReports.FormFields.Depreciable_DepreciableBasis;
            NPV_TotalLst.CostSeg_Total = objReports.NPV.NPV_TotalList[0].CostSeg_Total * 100 / objReports.FormFields.Depreciable_DepreciableBasis;
            if ((NPV_TotalLst.CostSeg_Total / 100) > 1.002 || (Math.round(NPV_TotalLst.CostSeg_Total) / 100) < 0.999) {
                alert("Warning:  Depreciation does not total 100%");
            }
            objReports.NPV.NPV_TotalList.push(NPV_TotalLst);
            //#endregion

            //#region  Assign Values
            objReports.NPV.NPV_Property.Lt_CompanyName = "";
            objReports.NPV.NPV_Property.Lt_Address = objReports.FormFields.OConnorInfo_Address;
            objReports.NPV.NPV_Property.Lt_City = objReports.FormFields.OConnorInfo_City;
            objReports.NPV.NPV_Property.Lt_State = objReports.FormFields.OConnorInfo_State;
            objReports.NPV.NPV_Property.Lt_Zip = objReports.FormFields.OConnorInfo_Zip;
            objReports.NPV.NPV_Property.Lt_PhoneNo = objReports.FormFields.OConnorInfo_Phone;
            objReports.NPV.NPV_Property.Date = objReports.FormFields.OConnorInfo_ReportDate;
            objReports.NPV.NPV_Property.Rt_PreparedFor_Name = objReports.FormFields.ClientInfo_ContactName;
            objReports.NPV.NPV_Property.Rt_PreparedFor_Company = objReports.FormFields.ClientInfo_Company;
            objReports.NPV.NPV_Property.Rt_Property_Address = objReports.FormFields.PropertyInfo_PropertyAddress;
            objReports.NPV.NPV_Property.Rt_Property_State = objReports.FormFields.PropertyInfo_City + ", " + objReports.FormFields.PropertyInfo_State + " - " + objReports.FormFields.PropertyInfo_Zip;
            objReports.NPV.NPV_Property.Rt_Property_Extra = objReports.FormFields.PropertyInfo_AditionalDescription;
            objReports.NPV.NPV_Property.Rt_PreparedBy_Name = objReports.FormFields.OConnorInfo_PreparedBy;

            objReports.NPV.NPV_Property.Month_Of_Purchase = objReports.FormFields.MonthBuilding;
            objReports.NPV.NPV_Property.Year_Of_Purchase = objReports.FormFields.YearBuilding;
            objReports.NPV.NPV_Property.DiscountRate = objReports.FormFields.DiscountRate * 100;
            objReports.NPV.NPV_Property.Year_Study_Applied = objReports.FormFields.YearStudyApplied;
            objReports.NPV.NPV_Property.TaxRate = objReports.FormFields.TaxRate;
            objReports.NPV.NPV_Property.Depreciable_Basis = objReports.FormFields.Depreciable_DepreciableBasis;
            objReports.NPV.NPV_Property.Cost_Segregation_Study_Fee = objReports.FormFields.CostSegregationStudyFee;
            objReports.NPV.NPV_Property.After_Tax_Cost_Of_Study = AfterTaxStudy;
            objReports.NPV.NPV_Property._5yrs_200Percent_DB_Depreciation = objReports.CalculativeFields.dep5;
            objReports.NPV.NPV_Property._7yrs_200Percent_DB_Depreciation = objReports.CalculativeFields.dep7;
            objReports.NPV.NPV_Property._15yrs_200Percent_DB_Depreciation = objReports.CalculativeFields.dep15;
            objReports.NPV.NPV_Property._Max_yrs_200Percent_DB_Depreciation = objReports.CalculativeFields.dep27o5;

            objReports.NPV.NPV_Property.AdvisorFlag = AdvisorFlag;
            objReports.NPV.NPV_Property.BonusDepFlag = objReports.FormFields.chkBonusDepr;
            objReports.NPV.NPV_Property.MidQuatFlag = objReports.FormFields.chkMidQuarter;

            objReports.NPV.NPV_Property.Depreciation_Max_Year = 27.5;

            objReports.NPV.NPV_Property.PropertyType = this.getPropertyTypeTitle(objReports.FormFields.PropertyType);

            //#region Impact of costSegregation
            if (objReports.FormFields.CostSegregationStudyFee > 1000 && AfterTaxStudy > 1000) {
                let Tempflat: number = 0;
                let NumDec: number = 0;
                Tempflat = objReports.NPV.NPV_List[Math.round(CostSegStartYear) - 1].TaxSavingsAtSpecifiedRate / AfterTaxStudy;
                if (Tempflat > 100) {
                    NumDec = 0;
                }
                else {
                    NumDec = 1;
                }
                if (Tempflat > 0 && Tempflat < 100000) {
                    objReports.NPV.NPV_Property.Benefit_CostRatio_1stTaxYear = parseFloat((Tempflat).toFixed(NumDec)) + ":1";
                }
                Tempflat = ((objReports.NPV.NPV_List[Math.round(CostSegStartYear - 1) + 4].CumulativePresentValueOfTaxSavings) + AfterTaxStudy) / AfterTaxStudy;
                if (Tempflat > 100) {
                    NumDec = 0;
                }
                else {
                    NumDec = 1;
                }
                if (Tempflat > 0 && Tempflat < 100000) {
                    objReports.NPV.NPV_Property.Benefit_CostRatio_5TaxYears = parseFloat((Tempflat).toFixed(NumDec)) + ":1";
                }
                else {
                    objReports.NPV.NPV_Property.Benefit_CostRatio_1stTaxYear = undefined;
                    objReports.NPV.NPV_Property.Benefit_CostRatio_5TaxYears = undefined;
                }
                objReports.NPV.NPV_Property.Cumulative_TaxSavings_1stTaxYear = parseFloat((objReports.NPV.NPV_List[Math.round(CostSegStartYear - 1)].CumulativePresentValueOfTaxSavings).toFixed(2));
                if (CostSegStartYear < 23) {
                    objReports.NPV.NPV_Property.Cumulative_TaxSavings_5TaxYears = parseFloat((objReports.NPV.NPV_List[Math.round(CostSegStartYear - 1) + 4].CumulativePresentValueOfTaxSavings).toFixed(2));
                }
            } else {
                objReports.NPV.NPV_Property.Cumulative_TaxSavings_1stTaxYear = parseFloat((objReports.NPV.NPV_List[Math.round(CostSegStartYear - 1)].CumulativePresentValueOfTaxSavings).toFixed(2));
                objReports.NPV.NPV_Property.Cumulative_TaxSavings_5TaxYears = parseFloat((objReports.NPV.NPV_List[Math.round(CostSegStartYear - 1) + 4].CumulativePresentValueOfTaxSavings).toFixed(2));
            }
            //#endregion

            //#endregion

            return objReports;

        } catch (error) {
            this.ApiClicnt.EventLog("getApartments_NPVdata", "Error", error);
            alert(error.message);
            return undefined;
        }
    }

    public getApartments_Depreciationdata(objReports: ReportsModel) {

        let tmpFloat: number = 0;
        let Month: number = 0;
        let WhichQuarter: number = 0;

        try {
            objReports.CalculativeFields.yr5dep = objReports.CalculativeFields.dep5;
            objReports.CalculativeFields.yr7dep = objReports.CalculativeFields.dep7;
            objReports.CalculativeFields.yr15dep = objReports.CalculativeFields.dep15;
            objReports.CalculativeFields.yr27o5dep = objReports.CalculativeFields.dep27o5;

            objReports.ApplicationConstants = this.getApartments_ApplicationConstants_Data();

            //#region UseMidQuarter
            if (objReports.FormFields.chkMidQuarter == true) {
                if ((objReports.FormFields.MonthBuilding > 0) && (objReports.FormFields.MonthBuilding < 4)) {
                    WhichQuarter = 1;
                }
                else if ((objReports.FormFields.MonthBuilding > 3) && (objReports.FormFields.MonthBuilding < 7)) {
                    WhichQuarter = 2;
                }
                else if ((objReports.FormFields.MonthBuilding > 6) && (objReports.FormFields.MonthBuilding < 10)) {
                    WhichQuarter = 3;
                }
                else if ((objReports.FormFields.MonthBuilding > 9) && (objReports.FormFields.MonthBuilding < 13)) {
                    WhichQuarter = 4;
                }

                objReports.ApplicationConstants = this.UseMidQuarterValues(WhichQuarter, objReports.ApplicationConstants);
            }
            //#endregion

            //#region depreciatio Values
            for (let i = 1; i <= 29; i++) {

                let objDepreciationList = new Depreciation_ListModel();

                objDepreciationList.Year = i;

                //#region Calculate 27.5Years
                if ((Month <= 12) && (Month != 6.5)) {
                    switch (Math.round(Month)) {
                        case 1:
                            tmpFloat = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r1m1;
                            break;
                        case 2:
                            tmpFloat = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r1m2;
                            break;
                        case 3:
                            tmpFloat = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r1m3;
                            break;
                        case 4:
                            tmpFloat = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r1m4;
                            break;
                        case 5:
                            tmpFloat = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r1m5;
                            break;
                        case 6:
                            tmpFloat = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r1m6;
                            break;
                        case 7:
                            tmpFloat = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r1m7;
                            break;
                        case 8:
                            tmpFloat = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r1m8;
                            break;
                        case 9:
                            tmpFloat = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r1m9;
                            break;
                        case 10:
                            tmpFloat = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r1m10;
                            break;
                        case 11:
                            tmpFloat = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r1m11;
                            break;
                        case 12:
                            tmpFloat = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r1m12;
                            break;
                    }
                }
                else if (Month == 6.5) {
                    tmpFloat = objReports.CalculativeFields.yr27o5dep * (objReports.ApplicationConstants.r1m6 + objReports.ApplicationConstants.r1m7) / 2;
                }

                if (i == 1) {
                    objDepreciationList.YearDepreciation = tmpFloat;
                }

                if ((i > 1) && (i < 28)) {
                    switch (i) {
                        case 2:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.f27y2;
                            break;
                        case 3:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.f27y3;
                            break;
                        case 4:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.f27y4;
                            break;
                        case 5:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.f27y5;
                            break;
                        case 6:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.f27y6;
                            break;
                        case 7:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.f27y7;
                            break;
                        case 8:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.f27y8;
                            break;
                        case 9:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.f27y9;
                            break;
                        case 10:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.f27y10;
                            break;
                        case 11:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.f27y11;
                            break;
                        case 12:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.f27y12;
                            break;
                        case 13:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.f27y13;
                            break;
                        case 14:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.f27y14;
                            break;
                        case 15:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.f27y15;
                            break;
                        case 16:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.f27y16;
                            break;
                        case 17:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.f27y17;
                            break;
                        case 18:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.f27y18;
                            break;
                        case 19:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.f27y19;
                            break;
                        case 20:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.f27y20;
                            break;
                        case 21:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.f27y21;
                            break;
                        case 22:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.f27y22;
                            break;
                        case 23:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.f27y23;
                            break;
                        case 24:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.f27y24;
                            break;
                        case 25:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.f27y25;
                            break;
                        case 26:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.f27y26;
                            break;
                        case 27:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.f27y27;
                            break;
                        default:
                            objDepreciationList.YearDepreciation = undefined;
                            break;
                    }
                }

                if (i == 28) {
                    if ((Month <= 12) && (Month != 6.5)) {
                        switch (Math.round(Month)) {
                            case 1:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r28m1;
                                break;
                            case 2:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r28m2;
                                break;
                            case 3:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r28m3;
                                break;
                            case 4:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r28m4;
                                break;
                            case 5:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r28m5;
                                break;
                            case 6:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r28m6;
                                break;
                            case 7:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r28m7;
                                break;
                            case 8:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r28m8;
                                break;
                            case 9:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r28m9;
                                break;
                            case 10:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r28m10;
                                break;
                            case 11:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r28m11;
                                break;
                            case 12:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r28m12;
                                break;
                            default:
                                objDepreciationList.YearDepreciation = undefined;
                                break;
                        }
                    }
                    else if (Month == 6.5) {
                        objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr27o5dep * (objReports.ApplicationConstants.r28m7 + objReports.ApplicationConstants.r28m6) / 2;
                    }
                }


                if (i == 29) {
                    if ((Month <= 12) && (Month != 6.5)) {
                        switch (Math.round(Month)) {
                            case 1:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r29m1;
                                break;
                            case 2:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r29m2;
                                break;
                            case 3:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r29m3;
                                break;
                            case 4:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r29m4;
                                break;
                            case 5:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r29m5;
                                break;
                            case 6:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r29m6;
                                break;
                            case 7:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r29m7;
                                break;
                            case 8:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r29m8;
                                break;
                            case 9:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r29m9;
                                break;
                            case 10:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r29m10;
                                break;
                            case 11:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r29m11;
                                break;
                            case 12:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr27o5dep * objReports.ApplicationConstants.r29m12;
                                break;
                            default:
                                objDepreciationList.YearDepreciation = undefined;
                                break;
                        }
                    }
                    else if (Month == 6.5) {
                        objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr27o5dep * (objReports.ApplicationConstants.r29m7 + objReports.ApplicationConstants.r29m6) / 2;
                    }
                }
                objReports.Depreciation._27o5YearsDepreciation.push(objDepreciationList);
                //#endregion

                //#region Calculate 15Years
                if (i <= 16) {
                    objDepreciationList = new Depreciation_ListModel();
                    objDepreciationList.Year = i;
                    switch (i) {
                        case 1:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f15y1 * objReports.CalculativeFields.yr15dep;
                            break;
                        case 2:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f15y2 * objReports.CalculativeFields.yr15dep;
                            break;
                        case 3:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f15y3 * objReports.CalculativeFields.yr15dep;
                            break;
                        case 4:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f15y4 * objReports.CalculativeFields.yr15dep;
                            break;
                        case 5:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f15y5 * objReports.CalculativeFields.yr15dep;
                            break;
                        case 6:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f15y6 * objReports.CalculativeFields.yr15dep;
                            break;
                        case 7:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f15y7 * objReports.CalculativeFields.yr15dep;
                            break;
                        case 8:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f15y8 * objReports.CalculativeFields.yr15dep;
                            break;
                        case 9:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f15y9 * objReports.CalculativeFields.yr15dep;
                            break;
                        case 10:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f15y10 * objReports.CalculativeFields.yr15dep;
                            break;
                        case 11:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f15y11 * objReports.CalculativeFields.yr15dep;
                            break;
                        case 12:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f15y12 * objReports.CalculativeFields.yr15dep;
                            break;
                        case 13:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f15y13 * objReports.CalculativeFields.yr15dep;
                            break;
                        case 14:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f15y14 * objReports.CalculativeFields.yr15dep;
                            break;
                        case 15:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f15y15 * objReports.CalculativeFields.yr15dep;
                            break;
                        case 16:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f15y16 * objReports.CalculativeFields.yr15dep;
                            break;
                        default:
                            objDepreciationList.YearDepreciation = undefined;
                            break;
                    }
                    objReports.Depreciation._15YearsDepreciation.push(objDepreciationList);
                }
                //#endregion

                //#region Calculate 7 Years
                if (i <= 8) {
                    objDepreciationList = new Depreciation_ListModel();
                    objDepreciationList.Year = i;
                    switch (i) {
                        case 1:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f7y1 * objReports.CalculativeFields.yr7dep;
                            break;
                        case 2:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f7y2 * objReports.CalculativeFields.yr7dep;
                            break;
                        case 3:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f7y3 * objReports.CalculativeFields.yr7dep;
                            break;
                        case 4:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f7y4 * objReports.CalculativeFields.yr7dep;
                            break;
                        case 5:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f7y5 * objReports.CalculativeFields.yr7dep;
                            break;
                        case 6:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f7y6 * objReports.CalculativeFields.yr7dep;
                            break;
                        case 7:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f7y7 * objReports.CalculativeFields.yr7dep;
                            break;
                        case 8:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f7y8 * objReports.CalculativeFields.yr7dep;
                            break;
                        default:
                            objDepreciationList.YearDepreciation = undefined;
                            break;
                    }
                    objReports.Depreciation._7YearsDepreciation.push(objDepreciationList);
                }
                //#endregion

                //#region Calculate 5Years
                if (i <= 6) {
                    objDepreciationList = new Depreciation_ListModel();
                    objDepreciationList.Year = i;
                    switch (i) {
                        case 1:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f5y1 * objReports.CalculativeFields.yr5dep;
                            break;
                        case 2:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f5y2 * objReports.CalculativeFields.yr5dep;
                            break;
                        case 3:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f5y3 * objReports.CalculativeFields.yr5dep;
                            break;
                        case 4:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f5y4 * objReports.CalculativeFields.yr5dep;
                            break;
                        case 5:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f5y5 * objReports.CalculativeFields.yr5dep;
                            break;
                        case 6:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f5y6 * objReports.CalculativeFields.yr5dep;
                            break;
                        default:
                            objDepreciationList.YearDepreciation = undefined;
                            break;
                    }
                    objReports.Depreciation._5YearsDepreciation.push(objDepreciationList);
                }
                //#endregion
            }
            //#endregion

            objReports.Depreciation.Depreciation_Max_Year = 27.5;

            objReports.Depreciation._MaxYearsBasis = objReports.CalculativeFields.dep27o5;
            objReports.Depreciation._27o5YearsBasis = objReports.CalculativeFields.dep27o5;
            objReports.Depreciation._15YearsBasis = objReports.CalculativeFields.dep15;
            objReports.Depreciation._7YearsBasis = objReports.CalculativeFields.dep7;
            objReports.Depreciation._5YearsBasis = objReports.CalculativeFields.dep5;

            objReports.Depreciation._MaxYearsDepreciation = objReports.Depreciation._27o5YearsDepreciation;

            return objReports;

        } catch (error) {
            this.ApiClicnt.EventLog("getApartments_Depreciationdata", "Error", error);
            alert(error.message);
            return undefined;
        }
    }

    public getApartments_ApplicationConstants_Data() {

        let ApplicationConstants = new ApplicationConstantsModel();

        ApplicationConstants.r1m1 = 0.03485;
        ApplicationConstants.r1m2 = 0.03182;
        ApplicationConstants.r1m3 = 0.02879;
        ApplicationConstants.r1m4 = 0.02576;
        ApplicationConstants.r1m5 = 0.02273;
        ApplicationConstants.r1m6 = 0.0197;
        ApplicationConstants.r1m7 = 0.01667;
        ApplicationConstants.r1m8 = 0.01364;
        ApplicationConstants.r1m9 = 0.01061;
        ApplicationConstants.r1m10 = 0.00758;
        ApplicationConstants.r1m11 = 0.00455;
        ApplicationConstants.r1m12 = 0.00152;

        ApplicationConstants.f27y2 = 0.03636;
        ApplicationConstants.f27y3 = 0.03636;
        ApplicationConstants.f27y4 = 0.03636;
        ApplicationConstants.f27y5 = 0.03636;
        ApplicationConstants.f27y6 = 0.03636;
        ApplicationConstants.f27y7 = 0.03636;
        ApplicationConstants.f27y8 = 0.03636;
        ApplicationConstants.f27y9 = 0.03636;
        ApplicationConstants.f27y10 = 0.03637;
        ApplicationConstants.f27y11 = 0.03636;
        ApplicationConstants.f27y12 = 0.03637;
        ApplicationConstants.f27y13 = 0.03636;
        ApplicationConstants.f27y14 = 0.03637;
        ApplicationConstants.f27y15 = 0.03636;
        ApplicationConstants.f27y16 = 0.03637;
        ApplicationConstants.f27y17 = 0.03636;
        ApplicationConstants.f27y18 = 0.03637;
        ApplicationConstants.f27y19 = 0.03636;
        ApplicationConstants.f27y20 = 0.03637;
        ApplicationConstants.f27y21 = 0.03636;
        ApplicationConstants.f27y22 = 0.03637;
        ApplicationConstants.f27y23 = 0.03636;
        ApplicationConstants.f27y24 = 0.03637;
        ApplicationConstants.f27y25 = 0.03636;
        ApplicationConstants.f27y26 = 0.03637;
        ApplicationConstants.f27y27 = 0.03636;

        ApplicationConstants.r28m1 = 0.0197;
        ApplicationConstants.r28m2 = 0.02273;
        ApplicationConstants.r28m3 = 0.02576;
        ApplicationConstants.r28m4 = 0.02879;
        ApplicationConstants.r28m5 = 0.03182;
        ApplicationConstants.r28m6 = 0.03485;
        ApplicationConstants.r28m7 = 0.03636;
        ApplicationConstants.r28m8 = 0.03636;
        ApplicationConstants.r28m9 = 0.03636;
        ApplicationConstants.r28m10 = 0.03636;
        ApplicationConstants.r28m11 = 0.03636;
        ApplicationConstants.r28m12 = 0.03636;

        ApplicationConstants.r29m1 = 0;
        ApplicationConstants.r29m2 = 0;
        ApplicationConstants.r29m3 = 0;
        ApplicationConstants.r29m4 = 0;
        ApplicationConstants.r29m5 = 0;
        ApplicationConstants.r29m6 = 0;
        ApplicationConstants.r29m12 = 0.01667;
        ApplicationConstants.r29m11 = 0.01364;
        ApplicationConstants.r29m10 = 0.01061;
        ApplicationConstants.r29m9 = 0.00758;
        ApplicationConstants.r29m8 = 0.00455;
        ApplicationConstants.r29m7 = 0.00152;

        ApplicationConstants.f5y1 = 0.2;
        ApplicationConstants.f5y2 = 0.32;
        ApplicationConstants.f5y3 = 0.192;
        ApplicationConstants.f5y4 = 0.1152;
        ApplicationConstants.f5y5 = 0.1152;
        ApplicationConstants.f5y6 = 0.0576;

        ApplicationConstants.f7y1 = 0.1429;
        ApplicationConstants.f7y2 = 0.2449;
        ApplicationConstants.f7y3 = 0.1749;
        ApplicationConstants.f7y4 = 0.1249;
        ApplicationConstants.f7y5 = 0.0893;
        ApplicationConstants.f7y6 = 0.0892;
        ApplicationConstants.f7y7 = 0.0893;
        ApplicationConstants.f7y8 = 0.0446;

        ApplicationConstants.f15y1 = 0.05;
        ApplicationConstants.f15y2 = 0.095;
        ApplicationConstants.f15y3 = 0.0855;
        ApplicationConstants.f15y4 = 0.077;
        ApplicationConstants.f15y5 = 0.0693;
        ApplicationConstants.f15y6 = 0.0623;
        ApplicationConstants.f15y7 = 0.059;
        ApplicationConstants.f15y8 = 0.059;
        ApplicationConstants.f15y9 = 0.0591;
        ApplicationConstants.f15y10 = 0.059;
        ApplicationConstants.f15y11 = 0.0591;
        ApplicationConstants.f15y12 = 0.059;
        ApplicationConstants.f15y13 = 0.0591;
        ApplicationConstants.f15y14 = 0.059;
        ApplicationConstants.f15y15 = 0.0591;
        ApplicationConstants.f15y16 = 0.0295;

        ApplicationConstants.acc27_3 = 0.07272;
        ApplicationConstants.acc27_4 = 0.10908;
        ApplicationConstants.acc27_5 = 0.14544;
        ApplicationConstants.acc27_6 = 0.1818;
        ApplicationConstants.acc27_7 = 0.21816;
        ApplicationConstants.acc27_8 = 0.25452;
        ApplicationConstants.acc27_9 = 0.29088;
        ApplicationConstants.acc27_10 = 0.32725;
        ApplicationConstants.acc27_11 = 0.36361;
        ApplicationConstants.acc27_12 = 0.39998;
        ApplicationConstants.acc27_13 = 0.43634;
        ApplicationConstants.acc27_14 = 0.47271;
        ApplicationConstants.acc27_15 = 0.50907;
        ApplicationConstants.acc27_16 = 0.54544;
        ApplicationConstants.acc27_17 = 0.5818;
        ApplicationConstants.acc27_18 = 0.61817;
        ApplicationConstants.acc27_19 = 0.65453;
        ApplicationConstants.acc27_20 = 0.6909;
        ApplicationConstants.acc27_21 = 0.72726;
        ApplicationConstants.acc27_22 = 0.76363;
        ApplicationConstants.acc27_23 = 0.79999;
        ApplicationConstants.acc27_24 = 0.83636;
        ApplicationConstants.acc27_25 = 0.87272;
        ApplicationConstants.acc27_26 = 0.90909;
        ApplicationConstants.acc27_27 = 0.94545;

        return ApplicationConstants;
    }
    //#endregion



    //#region SelfStorage Methods
    public DepreciationCalculation_SelfStorage(objReports: ReportsModel) {
        let dep5: number = 0;
        let NumberofDoors: number = 5;
        let DoorsCost: number = 325;
        let ACCost: number = 500;
        let YrFactorArray: number = 0;
        let AfterInflationFactor: number = 0;
        let LandscapingCost: number = 0.05;
        let SitePrepWorkCost: number = 0.2;
        let dep7: number = 0;
        let dep39: number = 0;
        let dep15: number = 0;
        let PavementSqFt: number = 0;
        let Pavementpercent: number = 0;
        let PavingCost: number = 2.5;
        let UtilitiesCost: number = 0.2;

        try {
            Pavementpercent = objReports.FormFields.EstimatedPercentOfLand / 100;
            PavementSqFt = Pavementpercent * objReports.FormFields.LandSquareFootage;

            //#region AfterInflationFactor
            if (objReports.FormFields.YearBuilding == 2007) {
                AfterInflationFactor = 1;
            }
            else {
                for (let i = 1987; i < 2020; i++) {
                    if (i == objReports.FormFields.YearBuilding) {
                        //#region YearFactor
                        switch (i) {
                            case 2020:
                                YrFactorArray = 0;
                                break;
                            case 2019:
                                YrFactorArray = 0;
                                break;
                            case 2018:
                                YrFactorArray = 0;
                                break;
                            case 2017:
                                YrFactorArray = 0;
                                break;
                            case 2016:
                                YrFactorArray = 0;
                                break;
                            case 2015:
                                YrFactorArray = 0;
                                break;
                            case 2014:
                                YrFactorArray = 0;
                                break;
                            case 2013:
                                YrFactorArray = 0;
                                break;
                            case 2012:
                                YrFactorArray = 0;
                                break;
                            case 2011:
                                YrFactorArray = 0;
                                break;
                            case 2010:
                                YrFactorArray = 0;
                                break;
                            case 2009:
                                YrFactorArray = 0;
                                break;
                            case 2008:
                                YrFactorArray = 0;
                                break;
                            case 2007:
                                YrFactorArray = 0;
                                break;
                            case 2006:
                                YrFactorArray = 0;
                                break;
                            case 2005:
                                YrFactorArray = 0.0051;
                                break;
                            case 2004:
                                YrFactorArray = 0.0168;
                                break;
                            case 2003:
                                YrFactorArray = 0.0293;
                                break;
                            case 2002:
                                YrFactorArray = 0.0382;
                                break;
                            case 2001:
                                YrFactorArray = 0.0498;
                                break;
                            case 2000:
                                YrFactorArray = 0.0562;
                                break;
                            case 1999:
                                YrFactorArray = 0.0733;
                                break;
                            case 1998:
                                YrFactorArray = 0.0869;
                                break;
                            case 1997:
                                YrFactorArray = 0.1013;
                                break;
                            case 1996:
                                YrFactorArray = 0.1207;
                                break;
                            case 1995:
                                YrFactorArray = 0.1301;
                                break;
                            case 1994:
                                YrFactorArray = 0.1468;
                                break;
                            case 1993:
                                YrFactorArray = 0.1621;
                                break;
                            case 1992:
                                YrFactorArray = 0.1894;
                                break;
                            case 1991:
                                YrFactorArray = 0.211;
                                break;
                            case 1990:
                                YrFactorArray = 0.2226;
                                break;
                            case 1889:
                                YrFactorArray = 0.2386;
                                break;
                            case 1888:
                                YrFactorArray = 0.2386;
                                break;
                            case 1887:
                                YrFactorArray = 0.2386;
                                break;
                        }
                        //#endregion

                        AfterInflationFactor = 1 - YrFactorArray;
                    }
                }
            }
            //#endregion

            dep5 = Math.round((NumberofDoors * DoorsCost) + (objReports.FormFields.Flooring * ACCost));
            dep5 = Math.round(dep5 * AfterInflationFactor);
            objReports.CalculativeFields.yr5dep = Math.round(dep5);

            if ((objReports.FormFields.NumberOfStories != 0) && (objReports.FormFields.Building != 0)) {
                LandscapingCost = 2;
                objReports.FormFields.Building = objReports.FormFields.Building / objReports.FormFields.NumberOfStories;
                objReports.FormFields.LandscapingSquareFootage = objReports.FormFields.LandSquareFootage - Math.round(PavementSqFt) - objReports.FormFields.Building;
                dep15 = Math.round((objReports.FormFields.LandSquareFootage * SitePrepWorkCost) + (PavementSqFt * PavingCost) + (objReports.FormFields.LandscapingSquareFootage * LandscapingCost) + (objReports.FormFields.LandSquareFootage * UtilitiesCost));
            }
            else {
                objReports.FormFields.Building = 0;
                objReports.FormFields.NumberOfStories = 0;
                objReports.FormFields.LandscapingSquareFootage = 0;
                dep15 = Math.round((objReports.FormFields.LandSquareFootage * SitePrepWorkCost) + (PavementSqFt * PavingCost) + (objReports.FormFields.LandSquareFootage * LandscapingCost) + (objReports.FormFields.LandSquareFootage * UtilitiesCost));

            }
            dep15 = dep15 * AfterInflationFactor;  //dep15 calc
            objReports.CalculativeFields.yr15dep = Math.round(dep15);

            dep39 = Math.round(objReports.FormFields.Depreciable_DepreciableBasis - objReports.CalculativeFields.yr5dep - dep7 - objReports.CalculativeFields.yr15dep);
            objReports.CalculativeFields.yr39dep = Math.round(dep39);

            return objReports;

        } catch (error) {
            this.ApiClicnt.EventLog("DepreciationCalculation_SelfStorage", "Error", error);
            alert(error.message);
            return undefined;
        }
    }
    //#endregion



    //#region Commercial31o5 Methods
    public getCommercial31o5_NPVdata(objReports: ReportsModel) {
        let WhichQuarter: number = 0;

        let Calc31Remainder: number = 0;

        let tmpFloat: number = 0;
        let total15: number = 0;
        let total7: number = 0;
        let total5: number = 0;
        let total31: number = 0;

        let Cellvalue48_6: number = 0;
        let Cellvalue49_6: number = 0;
        let Cellvalue50_6: number = 0;
        let Cellvalue51_6: number = 0;
        let Cellvalue52_6: number = 0;
        let cellvalueG60: number = 0;
        let CellvalueG58: number = 0;
        let CellvalueG59: number = 0;
        let CellvalueL60: number = 0;
        let Accum31Remainder: number = 0;
        let Calc15Remainder: number = 0;
        let Accum15Remainder: number = 0;
        let Calc7Remainder: number = 0;
        let Accum7Remainder: number = 0;
        let Calc5Remainder: number = 0;
        let Accum5Remainder: number = 0;

        let AdvisorFlag: boolean = true;

        let IP_YearBuild: number = objReports.FormFields.YearBuilding;
        try {

            let yr15dep: number =Math.round(objReports.CalculativeFields.dep15);
            let yr7dep: number =Math.round(objReports.CalculativeFields.dep7);
            let yr5dep: number =Math.round(objReports.CalculativeFields.dep5);
            let yr31dep: number =Math.round(objReports.CalculativeFields.dep31o5);
            let Month: number =Math.round(objReports.FormFields.MonthBuilding);

            objReports.ApplicationConstants = this.getCommercial31o5_ApplicationConstants_Data();

            let CostSegStartYear: number = objReports.FormFields.YearStudyApplied - objReports.FormFields.YearBuilding + 1;
            let AfterTaxStudy: number = objReports.FormFields.CostSegregationStudyFee * (1 - (objReports.FormFields.TaxRate / 100));

            //#region UseMidQuarter
            if (objReports.FormFields.chkMidQuarter == true) {
                if ((Month > 0) && (Month < 4)) {
                    WhichQuarter = 1;
                }
                else if ((Month > 3) && (Month < 7)) {
                    WhichQuarter = 2;
                }
                else if ((Month > 6) && (Month < 10)) {
                    WhichQuarter = 3;
                }
                else if ((Month > 9) && (Month < 13)) {
                    WhichQuarter = 4;
                }
                objReports.ApplicationConstants = this.UseMidQuarterValues(WhichQuarter, objReports.ApplicationConstants, objReports.FormFields.PropertyType);
            }
            //#endregion

            //#region UseBonusDepr
            if (objReports.FormFields.chkBonusDepr == true) {
                yr15dep = yr15dep * 1;
                objReports.ApplicationConstants.f15y1 = objReports.ApplicationConstants.f15y1 + 1;
                yr7dep = yr7dep * 1;
                objReports.ApplicationConstants.f7y1 = objReports.ApplicationConstants.f7y1 + 1;
                yr5dep = yr5dep * 1;
                objReports.ApplicationConstants.f5y1 = objReports.ApplicationConstants.f5y1 + 1;
            }
            //#endregion

            for (let i = 1; i <= 33; i++) {
                let objNPVList = new NPV_ListModel();

                objNPVList.YearNo = i;

                objNPVList.StraightLine_Year = IP_YearBuild;
                IP_YearBuild = IP_YearBuild + 1;

                //#region Annual
                if ((Month <= 12) && (Month != 6.5)) {
                    switch (Math.round(Month)) {
                        case 1:
                            tmpFloat = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r1m1;
                            break;
                        case 2:
                            tmpFloat = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r1m2;
                            break;
                        case 3:
                            tmpFloat = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r1m3;
                            break;
                        case 4:
                            tmpFloat = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r1m4;
                            break;
                        case 5:
                            tmpFloat = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r1m5;
                            break;
                        case 6:
                            tmpFloat = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r1m6;
                            break;
                        case 7:
                            tmpFloat = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r1m7;
                            break;
                        case 8:
                            tmpFloat = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r1m8;
                            break;
                        case 9:
                            tmpFloat = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r1m9;
                            break;
                        case 10:
                            tmpFloat = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r1m10;
                            break;
                        case 11:
                            tmpFloat = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r1m11;
                            break;
                        case 12:
                            tmpFloat = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r1m12;
                            break;
                    }
                }
                else if (Month == 6.5) {
                    tmpFloat = objReports.FormFields.Depreciable_DepreciableBasis * (objReports.ApplicationConstants.r1m6 + objReports.ApplicationConstants.r1m7) / 2;
                }

                if (i == 1) {
                    objNPVList.StraightLine_Annual = tmpFloat;
                }

                if ((i > 1) && (i <= 31)) {
                    switch (i) {
                        case 2:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f31y2;
                            break;
                        case 3:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f31y3;
                            break;
                        case 4:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f31y4;
                            break;
                        case 5:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f31y5;
                            break;
                        case 6:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f31y6;
                            break;
                        case 7:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f31y7;
                            break;
                        case 8:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f31y8;
                            break;
                        case 9:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f31y9;
                            break;
                        case 10:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f31y10;
                            break;
                        case 11:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f31y11;
                            break;
                        case 12:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f31y12;
                            break;
                        case 13:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f31y13;
                            break;
                        case 14:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f31y14;
                            break;
                        case 15:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f31y15;
                            break;
                        case 16:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f31y16;
                            break;
                        case 17:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f31y17;
                            break;
                        case 18:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f31y18;
                            break;
                        case 19:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f31y19;
                            break;
                        case 20:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f31y20;
                            break;
                        case 21:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f31y21;
                            break;
                        case 22:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f31y22;
                            break;
                        case 23:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f31y23;
                            break;
                        case 24:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f31y24;
                            break;
                        case 25:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f31y25;
                            break;
                        case 26:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f31y26;
                            break;
                        case 27:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f31y27;
                            break;
                        case 28:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f31y28;
                            break;
                        case 29:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f31y29;
                            break;
                        case 30:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f31y30;
                            break;
                        case 31:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f31y31;
                            break;

                    }
                }
                if (i == 32) {
                    if ((Month <= 12) && (Month != 6.5)) {
                        switch (Math.round(Month)) {
                            case 1:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r32m1;
                                break;
                            case 2:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r32m2;
                                break;
                            case 3:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r32m3;
                                break;
                            case 4:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r32m4;
                                break;
                            case 5:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r32m5;
                                break;
                            case 6:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r32m6;
                                break;
                            case 7:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r32m7;
                                break;
                            case 8:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r32m8;
                                break;
                            case 9:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r32m9;
                                break;
                            case 10:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r32m10;
                                break;
                            case 11:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r32m11;
                                break;
                            case 12:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r32m12;
                                break;
                        }
                    }
                    else if (Month == 6.5) {
                        objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * (objReports.ApplicationConstants.r32m6 + objReports.ApplicationConstants.r32m7) / 2;
                    }
                }
                if (i == 33) {
                    if ((Month <= 12) && (Month != 6.5)) {
                        switch (Math.round(Month)) {
                            case 1:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r33m1;
                                break;
                            case 2:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r33m2;
                                break;
                            case 3:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r33m3;
                                break;
                            case 4:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r33m4;
                                break;
                            case 5:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r33m5;
                                break;
                            case 6:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r33m6;
                                break;
                            case 7:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r33m7;
                                break;
                            case 8:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r33m8;
                                break;
                            case 9:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r33m9;
                                break;
                            case 10:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r33m10;
                                break;
                            case 11:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r33m11;
                                break;
                            case 12:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r33m12;
                                break;
                        }
                    }
                    else if (Month == 6.5) {
                        objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * (objReports.ApplicationConstants.r33m6 + objReports.ApplicationConstants.r33m7) / 2;
                    }
                }
                //#endregion
                if (objNPVList.StraightLine_Annual !== 0) {
                    //#region Cumulative 
                    if (CostSegStartYear == i) {
                        let Annual: number = 0;

                        objReports.NPV.NPV_List.forEach(x => (Annual = Annual + Math.round(x.StraightLine_Annual)));
                        Annual += objNPVList.StraightLine_Annual;

                        objNPVList.StraightLine_Cumulative = Math.round(Annual);

                        if (Cellvalue48_6 > 0) {
                            objNPVList.StraightLine_Cumulative = Cellvalue48_6;
                        }
                    }
                    //#endregion

                    //#region 31 yrs
                    if (CostSegStartYear == i) {
                        if ((Month <= 12) && (Month != 6.5)) {
                            switch (Math.round(Month)) {
                                case 1:
                                    tmpFloat = yr31dep * objReports.ApplicationConstants.r1m1;
                                    break;
                                case 2:
                                    tmpFloat = yr31dep * objReports.ApplicationConstants.r1m2;
                                    break;
                                case 3:
                                    tmpFloat = yr31dep * objReports.ApplicationConstants.r1m3;
                                    break;
                                case 4:
                                    tmpFloat = yr31dep * objReports.ApplicationConstants.r1m4;
                                    break;
                                case 5:
                                    tmpFloat = yr31dep * objReports.ApplicationConstants.r1m5;
                                    break;
                                case 6:
                                    tmpFloat = yr31dep * objReports.ApplicationConstants.r1m6;
                                    break;
                                case 7:
                                    tmpFloat = yr31dep * objReports.ApplicationConstants.r1m7;
                                    break;
                                case 8:
                                    tmpFloat = yr31dep * objReports.ApplicationConstants.r1m8;
                                    break;
                                case 9:
                                    tmpFloat = yr31dep * objReports.ApplicationConstants.r1m9;
                                    break;
                                case 10:
                                    tmpFloat = yr31dep * objReports.ApplicationConstants.r1m10;
                                    break;
                                case 11:
                                    tmpFloat = yr31dep * objReports.ApplicationConstants.r1m11;
                                    break;
                                case 12:
                                    tmpFloat = yr31dep * objReports.ApplicationConstants.r1m12;
                                    break;
                            }
                        }
                        else if (Month == 6.5) {
                            tmpFloat = yr31dep * (objReports.ApplicationConstants.r1m6 + objReports.ApplicationConstants.r1m7) / 2;
                        }

                        if (i == 1) {
                            objNPVList.CostSeg_31o5Years = tmpFloat;
                        }

                        if ((i == 33) && (Month < 6)) {
                            objNPVList.CostSeg_31o5Years = yr31dep;
                        }


                        if ((i > 1) && (i < 33)) {
                            switch (i) {
                                case 2:
                                    objNPVList.CostSeg_31o5Years = tmpFloat + (objReports.ApplicationConstants.f31y2 * yr31dep);
                                    break;
                                case 3:
                                    objNPVList.CostSeg_31o5Years = tmpFloat + (objReports.ApplicationConstants.acc31_3 * yr31dep);
                                    break;
                                case 4:
                                    objNPVList.CostSeg_31o5Years = tmpFloat + (objReports.ApplicationConstants.acc31_4 * yr31dep);
                                    break;
                                case 5:
                                    objNPVList.CostSeg_31o5Years = tmpFloat + (objReports.ApplicationConstants.acc31_5 * yr31dep);
                                    break;
                                case 6:
                                    objNPVList.CostSeg_31o5Years = tmpFloat + (objReports.ApplicationConstants.acc31_6 * yr31dep);
                                    break;
                                case 7:
                                    objNPVList.CostSeg_31o5Years = tmpFloat + (objReports.ApplicationConstants.acc31_7 * yr31dep);
                                    break;
                                case 8:
                                    objNPVList.CostSeg_31o5Years = tmpFloat + (objReports.ApplicationConstants.acc31_8 * yr31dep);
                                    break;
                                case 9:
                                    objNPVList.CostSeg_31o5Years = tmpFloat + (objReports.ApplicationConstants.acc31_9 * yr31dep);
                                    break;
                                case 10:
                                    objNPVList.CostSeg_31o5Years = tmpFloat + (objReports.ApplicationConstants.acc31_10 * yr31dep);
                                    break;
                                case 11:
                                    objNPVList.CostSeg_31o5Years = tmpFloat + (objReports.ApplicationConstants.acc31_11 * yr31dep);
                                    break;
                                case 12:
                                    objNPVList.CostSeg_31o5Years = tmpFloat + (objReports.ApplicationConstants.acc31_12 * yr31dep);
                                    break;
                                case 13:
                                    objNPVList.CostSeg_31o5Years = tmpFloat + (objReports.ApplicationConstants.acc31_13 * yr31dep);
                                    break;
                                case 14:
                                    objNPVList.CostSeg_31o5Years = tmpFloat + (objReports.ApplicationConstants.acc31_14 * yr31dep);
                                    break;
                                case 15:
                                    objNPVList.CostSeg_31o5Years = tmpFloat + (objReports.ApplicationConstants.acc31_15 * yr31dep);
                                    break;
                                case 16:
                                    objNPVList.CostSeg_31o5Years = tmpFloat + (objReports.ApplicationConstants.acc31_16 * yr31dep);
                                    break;
                                case 17:
                                    objNPVList.CostSeg_31o5Years = tmpFloat + (objReports.ApplicationConstants.acc31_17 * yr31dep);
                                    break;
                                case 18:
                                    objNPVList.CostSeg_31o5Years = tmpFloat + (objReports.ApplicationConstants.acc31_18 * yr31dep);
                                    break;
                                case 19:
                                    objNPVList.CostSeg_31o5Years = tmpFloat + (objReports.ApplicationConstants.acc31_19 * yr31dep);
                                    break;
                                case 20:
                                    objNPVList.CostSeg_31o5Years = tmpFloat + (objReports.ApplicationConstants.acc31_20 * yr31dep);
                                    break;
                                case 21:
                                    objNPVList.CostSeg_31o5Years = tmpFloat + (objReports.ApplicationConstants.acc31_21 * yr31dep);
                                    break;
                                case 22:
                                    objNPVList.CostSeg_31o5Years = tmpFloat + (objReports.ApplicationConstants.acc31_22 * yr31dep);
                                    break;
                                case 23:
                                    objNPVList.CostSeg_31o5Years = tmpFloat + (objReports.ApplicationConstants.acc31_23 * yr31dep);
                                    break;
                                case 24:
                                    objNPVList.CostSeg_31o5Years = tmpFloat + (objReports.ApplicationConstants.acc31_24 * yr31dep);
                                    break;
                                case 25:
                                    objNPVList.CostSeg_31o5Years = tmpFloat + (objReports.ApplicationConstants.acc31_25 * yr31dep);
                                    break;
                                case 26:
                                    objNPVList.CostSeg_31o5Years = tmpFloat + (objReports.ApplicationConstants.acc31_26 * yr31dep);
                                    break;
                                case 27:
                                    objNPVList.CostSeg_31o5Years = tmpFloat + (objReports.ApplicationConstants.acc31_27 * yr31dep);
                                    break;
                                case 28:
                                    objNPVList.CostSeg_31o5Years = tmpFloat + (objReports.ApplicationConstants.acc31_28 * yr31dep);
                                    break;
                                case 29:
                                    objNPVList.CostSeg_31o5Years = tmpFloat + (objReports.ApplicationConstants.acc31_29 * yr31dep);
                                    break;
                                case 30:
                                    objNPVList.CostSeg_31o5Years = tmpFloat + (objReports.ApplicationConstants.acc31_30 * yr31dep);
                                    break;
                                case 31:
                                    objNPVList.CostSeg_31o5Years = tmpFloat + (objReports.ApplicationConstants.acc31_31 * yr31dep);
                                    break;
                                default:
                                    objNPVList.CostSeg_31o5Years = undefined;
                                    break;
                            }
                        }

                        if (objNPVList.CostSeg_31o5Years !== undefined) {
                            Calc31Remainder = yr31dep - objNPVList.CostSeg_31o5Years;
                        }

                        if (Cellvalue49_6 > 0) {
                            objNPVList.CostSeg_31o5Years = Cellvalue49_6;
                            Accum31Remainder = yr31dep - objNPVList.CostSeg_31o5Years;
                        }
                    }

                    if (CostSegStartYear < i) {
                        if (i == 32) {
                            if ((Month <= 12) && (Month != 6.5)) {
                                switch (Math.round(Month)) {
                                    case 1:
                                        objNPVList.CostSeg_31o5Years = yr31dep * objReports.ApplicationConstants.r32m1;
                                        break;
                                    case 2:
                                        objNPVList.CostSeg_31o5Years = yr31dep * objReports.ApplicationConstants.r32m2;
                                        break;
                                    case 3:
                                        objNPVList.CostSeg_31o5Years = yr31dep * objReports.ApplicationConstants.r32m3;
                                        break;
                                    case 4:
                                        objNPVList.CostSeg_31o5Years = yr31dep * objReports.ApplicationConstants.r32m4;
                                        break;
                                    case 5:
                                        objNPVList.CostSeg_31o5Years = yr31dep * objReports.ApplicationConstants.r32m5;
                                        break;
                                    case 6:
                                        objNPVList.CostSeg_31o5Years = yr31dep * objReports.ApplicationConstants.r32m6;
                                        break;
                                    case 7:
                                        objNPVList.CostSeg_31o5Years = yr31dep * objReports.ApplicationConstants.r32m7;
                                        break;
                                    case 8:
                                        objNPVList.CostSeg_31o5Years = yr31dep * objReports.ApplicationConstants.r32m8;
                                        break;
                                    case 9:
                                        objNPVList.CostSeg_31o5Years = yr31dep * objReports.ApplicationConstants.r32m9;
                                        break;
                                    case 10:
                                        objNPVList.CostSeg_31o5Years = yr31dep * objReports.ApplicationConstants.r32m10;
                                        break;
                                    case 11:
                                        objNPVList.CostSeg_31o5Years = yr31dep * objReports.ApplicationConstants.r32m11;
                                        break;
                                    case 12:
                                        objNPVList.CostSeg_31o5Years = yr31dep * objReports.ApplicationConstants.r32m12;
                                        break;
                                    default:
                                        objNPVList.CostSeg_31o5Years = undefined;
                                        break;
                                }
                            }
                            else if (Month == 6.5) {
                                objNPVList.CostSeg_31o5Years = yr31dep * (objReports.ApplicationConstants.r32m7 + objReports.ApplicationConstants.r32m6) / 2;
                            }
                        }

                        if (i == 33) {

                            if ((Month <= 12) && (Month != 6.5)) {
                                switch (Math.round(Month)) {
                                    case 1:
                                        objNPVList.CostSeg_31o5Years = yr31dep * objReports.ApplicationConstants.r33m1;
                                        break;
                                    case 2:
                                        objNPVList.CostSeg_31o5Years = yr31dep * objReports.ApplicationConstants.r33m2;
                                        break;
                                    case 3:
                                        objNPVList.CostSeg_31o5Years = yr31dep * objReports.ApplicationConstants.r33m3;
                                        break;
                                    case 4:
                                        objNPVList.CostSeg_31o5Years = yr31dep * objReports.ApplicationConstants.r33m4;
                                        break;
                                    case 5:
                                        objNPVList.CostSeg_31o5Years = yr31dep * objReports.ApplicationConstants.r33m5;
                                        break;
                                    case 6:
                                        objNPVList.CostSeg_31o5Years = yr31dep * objReports.ApplicationConstants.r33m6;
                                        break;
                                    case 7:
                                        objNPVList.CostSeg_31o5Years = yr31dep * objReports.ApplicationConstants.r33m7;
                                        break;
                                    case 8:
                                        objNPVList.CostSeg_31o5Years = yr31dep * objReports.ApplicationConstants.r33m8;
                                        break;
                                    case 9:
                                        objNPVList.CostSeg_31o5Years = yr31dep * objReports.ApplicationConstants.r33m9;
                                        break;
                                    case 10:
                                        objNPVList.CostSeg_31o5Years = yr31dep * objReports.ApplicationConstants.r33m10;
                                        break;
                                    case 11:
                                        objNPVList.CostSeg_31o5Years = yr31dep * objReports.ApplicationConstants.r33m11;
                                        break;
                                    case 12:
                                        objNPVList.CostSeg_31o5Years = yr31dep * objReports.ApplicationConstants.r33m12;
                                        break;
                                    default:
                                        objNPVList.CostSeg_31o5Years = undefined;
                                        break;
                                }
                            }
                            else if (Month == 6.5) {
                                objNPVList.CostSeg_31o5Years = yr31dep * (objReports.ApplicationConstants.r33m7 + objReports.ApplicationConstants.r33m6) / 2;
                            }
                        }

                        if ((i > 1) && (i < 32)) {
                            switch (i) {
                                case 2:
                                    objNPVList.CostSeg_31o5Years = yr31dep * objReports.ApplicationConstants.f31y2;
                                    break;
                                case 3:
                                    objNPVList.CostSeg_31o5Years = yr31dep * objReports.ApplicationConstants.f31y3;
                                    break;
                                case 4:
                                    objNPVList.CostSeg_31o5Years = yr31dep * objReports.ApplicationConstants.f31y4;
                                    break;
                                case 5:
                                    objNPVList.CostSeg_31o5Years = yr31dep * objReports.ApplicationConstants.f31y5;
                                    break;
                                case 6:
                                    objNPVList.CostSeg_31o5Years = yr31dep * objReports.ApplicationConstants.f31y6;
                                    break;
                                case 7:
                                    objNPVList.CostSeg_31o5Years = yr31dep * objReports.ApplicationConstants.f31y7;
                                    break;
                                case 8:
                                    objNPVList.CostSeg_31o5Years = yr31dep * objReports.ApplicationConstants.f31y8;
                                    break;
                                case 9:
                                    objNPVList.CostSeg_31o5Years = yr31dep * objReports.ApplicationConstants.f31y9;
                                    break;
                                case 10:
                                    objNPVList.CostSeg_31o5Years = yr31dep * objReports.ApplicationConstants.f31y10;
                                    break;
                                case 11:
                                    objNPVList.CostSeg_31o5Years = yr31dep * objReports.ApplicationConstants.f31y11;
                                    break;
                                case 12:
                                    objNPVList.CostSeg_31o5Years = yr31dep * objReports.ApplicationConstants.f31y12;
                                    break;
                                case 13:
                                    objNPVList.CostSeg_31o5Years = yr31dep * objReports.ApplicationConstants.f31y13;
                                    break;
                                case 14:
                                    objNPVList.CostSeg_31o5Years = yr31dep * objReports.ApplicationConstants.f31y14;
                                    break;
                                case 15:
                                    objNPVList.CostSeg_31o5Years = yr31dep * objReports.ApplicationConstants.f31y15;
                                    break;
                                case 16:
                                    objNPVList.CostSeg_31o5Years = yr31dep * objReports.ApplicationConstants.f31y16;
                                    break;
                                case 17:
                                    objNPVList.CostSeg_31o5Years = yr31dep * objReports.ApplicationConstants.f31y17;
                                    break;
                                case 18:
                                    objNPVList.CostSeg_31o5Years = yr31dep * objReports.ApplicationConstants.f31y18;
                                    break;
                                case 19:
                                    objNPVList.CostSeg_31o5Years = yr31dep * objReports.ApplicationConstants.f31y19;
                                    break;
                                case 20:
                                    objNPVList.CostSeg_31o5Years = yr31dep * objReports.ApplicationConstants.f31y20;
                                    break;
                                case 21:
                                    objNPVList.CostSeg_31o5Years = yr31dep * objReports.ApplicationConstants.f31y21;
                                    break;
                                case 22:
                                    objNPVList.CostSeg_31o5Years = yr31dep * objReports.ApplicationConstants.f31y22;
                                    break;
                                case 23:
                                    objNPVList.CostSeg_31o5Years = yr31dep * objReports.ApplicationConstants.f31y23;
                                    break;
                                case 24:
                                    objNPVList.CostSeg_31o5Years = yr31dep * objReports.ApplicationConstants.f31y24;
                                    break;
                                case 25:
                                    objNPVList.CostSeg_31o5Years = yr31dep * objReports.ApplicationConstants.f31y25;
                                    break;
                                case 26:
                                    objNPVList.CostSeg_31o5Years = yr31dep * objReports.ApplicationConstants.f31y26;
                                    break;
                                case 27:
                                    objNPVList.CostSeg_31o5Years = yr31dep * objReports.ApplicationConstants.f31y27;
                                    break;
                                case 28:
                                    objNPVList.CostSeg_31o5Years = yr31dep * objReports.ApplicationConstants.f31y28;
                                    break;
                                case 29:
                                    objNPVList.CostSeg_31o5Years = yr31dep * objReports.ApplicationConstants.f31y29;
                                    break;
                                case 30:
                                    objNPVList.CostSeg_31o5Years = yr31dep * objReports.ApplicationConstants.f31y30;
                                    break;
                                case 31:
                                    objNPVList.CostSeg_31o5Years = yr31dep * objReports.ApplicationConstants.f31y31;
                                    break;
                                default:
                                    objNPVList.CostSeg_31o5Years = undefined;
                                    break;

                            }
                        }

                        if ((Cellvalue49_6 > 0) && (Calc31Remainder > 0) && objNPVList.CostSeg_31o5Years > 0) {
                            objNPVList.CostSeg_31o5Years = objNPVList.CostSeg_31o5Years * (Accum31Remainder / Calc31Remainder);
                        }
                    }
                    //#endregion

                    //#region 15years
                    if (CostSegStartYear == i) {
                        switch (Math.round(CostSegStartYear)) {
                            case 1:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y1) * (yr15dep);
                                break;
                            case 2:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y1 + objReports.ApplicationConstants.f15y2) * (yr15dep);
                                break;
                            case 3:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y1 + objReports.ApplicationConstants.f15y2 + objReports.ApplicationConstants.f15y3) * (yr15dep);
                                break;
                            case 4:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y1 + objReports.ApplicationConstants.f15y2 + objReports.ApplicationConstants.f15y3 + objReports.ApplicationConstants.f15y4) * (yr15dep);
                                break;
                            case 5:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y1 + objReports.ApplicationConstants.f15y2 + objReports.ApplicationConstants.f15y3 + objReports.ApplicationConstants.f15y4 + objReports.ApplicationConstants.f15y5) * (yr15dep);
                                break;
                            case 6:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y1 + objReports.ApplicationConstants.f15y2 + objReports.ApplicationConstants.f15y3 + objReports.ApplicationConstants.f15y4 + objReports.ApplicationConstants.f15y5 + objReports.ApplicationConstants.f15y6) * (yr15dep);
                                break;
                            case 7:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y1 + objReports.ApplicationConstants.f15y2 + objReports.ApplicationConstants.f15y3 + objReports.ApplicationConstants.f15y4 + objReports.ApplicationConstants.f15y5 + objReports.ApplicationConstants.f15y6 + objReports.ApplicationConstants.f15y7) * (yr15dep);
                                break;
                            case 8:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y1 + objReports.ApplicationConstants.f15y2 + objReports.ApplicationConstants.f15y3 + objReports.ApplicationConstants.f15y4 + objReports.ApplicationConstants.f15y5 + objReports.ApplicationConstants.f15y6 + objReports.ApplicationConstants.f15y7 + objReports.ApplicationConstants.f15y8) * (yr15dep);
                                break;
                            case 9:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y1 + objReports.ApplicationConstants.f15y2 + objReports.ApplicationConstants.f15y3 + objReports.ApplicationConstants.f15y4 + objReports.ApplicationConstants.f15y5 + objReports.ApplicationConstants.f15y6 + objReports.ApplicationConstants.f15y7 + objReports.ApplicationConstants.f15y8 + objReports.ApplicationConstants.f15y9) * (yr15dep);
                                break;
                            case 10:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y1 + objReports.ApplicationConstants.f15y2 + objReports.ApplicationConstants.f15y3 + objReports.ApplicationConstants.f15y4 + objReports.ApplicationConstants.f15y5 + objReports.ApplicationConstants.f15y6 + objReports.ApplicationConstants.f15y7 + objReports.ApplicationConstants.f15y8 + objReports.ApplicationConstants.f15y9 + objReports.ApplicationConstants.f15y10) * (yr15dep);
                                break;
                            case 11:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y1 + objReports.ApplicationConstants.f15y2 + objReports.ApplicationConstants.f15y3 + objReports.ApplicationConstants.f15y4 + objReports.ApplicationConstants.f15y5 + objReports.ApplicationConstants.f15y6 + objReports.ApplicationConstants.f15y7 + objReports.ApplicationConstants.f15y8 + objReports.ApplicationConstants.f15y9 + objReports.ApplicationConstants.f15y11 + objReports.ApplicationConstants.f15y11) * (yr15dep);
                                break;
                            case 12:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y1 + objReports.ApplicationConstants.f15y2 + objReports.ApplicationConstants.f15y3 + objReports.ApplicationConstants.f15y4 + objReports.ApplicationConstants.f15y5 + objReports.ApplicationConstants.f15y6 + objReports.ApplicationConstants.f15y7 + objReports.ApplicationConstants.f15y8 + objReports.ApplicationConstants.f15y9 + objReports.ApplicationConstants.f15y11 + objReports.ApplicationConstants.f15y11 + objReports.ApplicationConstants.f15y12) * (yr15dep);
                                break;
                            case 13:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y1 + objReports.ApplicationConstants.f15y2 + objReports.ApplicationConstants.f15y3 + objReports.ApplicationConstants.f15y4 + objReports.ApplicationConstants.f15y5 + objReports.ApplicationConstants.f15y6 + objReports.ApplicationConstants.f15y7 + objReports.ApplicationConstants.f15y8 + objReports.ApplicationConstants.f15y9 + objReports.ApplicationConstants.f15y11 + objReports.ApplicationConstants.f15y11 + objReports.ApplicationConstants.f15y12 + objReports.ApplicationConstants.f15y13) * (yr15dep);
                                break;
                            case 14:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y1 + objReports.ApplicationConstants.f15y2 + objReports.ApplicationConstants.f15y3 + objReports.ApplicationConstants.f15y4 + objReports.ApplicationConstants.f15y5 + objReports.ApplicationConstants.f15y6 + objReports.ApplicationConstants.f15y7 + objReports.ApplicationConstants.f15y8 + objReports.ApplicationConstants.f15y9 + objReports.ApplicationConstants.f15y11 + objReports.ApplicationConstants.f15y11 + objReports.ApplicationConstants.f15y12 + objReports.ApplicationConstants.f15y13 + objReports.ApplicationConstants.f15y14) * (yr15dep);
                                break;
                            case 15:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y1 + objReports.ApplicationConstants.f15y2 + objReports.ApplicationConstants.f15y3 + objReports.ApplicationConstants.f15y4 + objReports.ApplicationConstants.f15y5 + objReports.ApplicationConstants.f15y6 + objReports.ApplicationConstants.f15y7 + objReports.ApplicationConstants.f15y8 + objReports.ApplicationConstants.f15y9 + objReports.ApplicationConstants.f15y10 + objReports.ApplicationConstants.f15y11 + objReports.ApplicationConstants.f15y12 + objReports.ApplicationConstants.f15y13 + objReports.ApplicationConstants.f15y14 + objReports.ApplicationConstants.f15y15) * (yr15dep);
                                break;
                            default:
                                objNPVList.CostSeg_15Years = undefined;
                                break;
                        }
                        if (CostSegStartYear >= 16) {
                            if (objReports.FormFields.chkBonusDepr == true) {
                                yr15dep = yr15dep - yr15dep;
                            }
                            objNPVList.CostSeg_15Years = 1 * yr15dep;
                        }
                        if (objNPVList.CostSeg_15Years !== undefined) {
                            Calc15Remainder = yr15dep - objNPVList.CostSeg_15Years;
                        }

                        if (Cellvalue50_6 > 0) {
                            objNPVList.CostSeg_15Years = Cellvalue50_6;
                            Accum15Remainder = yr15dep - objNPVList.CostSeg_15Years;
                        }
                    }

                    if (CostSegStartYear < i) {
                        switch (i) {
                            case 2:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y2) * (yr15dep);
                                break;
                            case 3:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y3) * (yr15dep);
                                break;
                            case 4:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y4) * (yr15dep);
                                break;
                            case 5:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y5) * (yr15dep);
                                break;
                            case 6:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y6) * (yr15dep);
                                break;
                            case 7:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y7) * (yr15dep);
                                break;
                            case 8:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y8) * (yr15dep);
                                break;
                            case 9:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y9) * (yr15dep);
                                break;
                            case 10:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y10) * (yr15dep);
                                break;
                            case 11:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y11) * (yr15dep);
                                break;
                            case 12:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y12) * (yr15dep);
                                break;
                            case 13:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y13) * (yr15dep);
                                break;
                            case 14:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y14) * (yr15dep);
                                break;
                            case 15:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y15) * (yr15dep);
                                break;
                            case 16:
                                objNPVList.CostSeg_15Years = (objReports.ApplicationConstants.f15y16) * (yr15dep);
                                break;
                            default:
                                objNPVList.CostSeg_15Years = undefined;
                                break;
                        }

                        if ((Cellvalue50_6 > 0) && (Calc15Remainder > 0) && (objNPVList.CostSeg_15Years !== undefined)) {
                            objNPVList.CostSeg_15Years = objNPVList.CostSeg_15Years * (Accum15Remainder / Calc15Remainder);
                        }
                    }
                    //#endregion

                    //#region 7years
                    if (CostSegStartYear == i) {
                        switch (Math.round(CostSegStartYear)) {
                            case 1:
                                objNPVList.CostSeg_7Years = (objReports.ApplicationConstants.f7y1) * (yr7dep);
                                break;
                            case 2:
                                objNPVList.CostSeg_7Years = (objReports.ApplicationConstants.f7y1 + objReports.ApplicationConstants.f7y2) * (yr7dep);
                                break;
                            case 3:
                                objNPVList.CostSeg_7Years = (objReports.ApplicationConstants.f7y1 + objReports.ApplicationConstants.f7y2 + objReports.ApplicationConstants.f7y3) * (yr7dep);
                                break;
                            case 4:
                                objNPVList.CostSeg_7Years = (objReports.ApplicationConstants.f7y1 + objReports.ApplicationConstants.f7y2 + objReports.ApplicationConstants.f7y3 + objReports.ApplicationConstants.f7y4) * (yr7dep);
                                break;
                            case 5:
                                objNPVList.CostSeg_7Years = (objReports.ApplicationConstants.f7y1 + objReports.ApplicationConstants.f7y2 + objReports.ApplicationConstants.f7y3 + objReports.ApplicationConstants.f7y4 + (1 * objReports.ApplicationConstants.f7y5)) * (yr7dep);
                                break;
                            case 6:
                                objNPVList.CostSeg_7Years = (objReports.ApplicationConstants.f7y1 + objReports.ApplicationConstants.f7y2 + objReports.ApplicationConstants.f7y3 + objReports.ApplicationConstants.f7y4 + objReports.ApplicationConstants.f7y5 + objReports.ApplicationConstants.f7y6) * (yr7dep);
                                break;
                            case 7:
                                objNPVList.CostSeg_7Years = (objReports.ApplicationConstants.f7y1 + objReports.ApplicationConstants.f7y2 + objReports.ApplicationConstants.f7y3 + objReports.ApplicationConstants.f7y4 + objReports.ApplicationConstants.f7y5 + objReports.ApplicationConstants.f7y6 + objReports.ApplicationConstants.f7y7) * (yr7dep);
                                break;
                            case 8:
                                objNPVList.CostSeg_7Years = (objReports.ApplicationConstants.f7y1 + objReports.ApplicationConstants.f7y2 + objReports.ApplicationConstants.f7y3 + objReports.ApplicationConstants.f7y4 + objReports.ApplicationConstants.f7y5 + objReports.ApplicationConstants.f7y6 + objReports.ApplicationConstants.f7y7 + objReports.ApplicationConstants.f7y8) * (yr7dep);
                                break;
                            default:
                                objNPVList.CostSeg_7Years = undefined;
                                break;
                        }

                        if (CostSegStartYear >= 8) {
                            if (objReports.FormFields.chkBonusDepr == true) {
                                yr7dep = (yr7dep) - yr7dep;
                            }
                            objNPVList.CostSeg_7Years = 1 * yr7dep;
                        }
                        if (objNPVList.CostSeg_7Years !== undefined) {
                            Calc7Remainder = yr7dep - objNPVList.CostSeg_7Years;
                        }

                        if (Cellvalue51_6 > 0) {
                            objNPVList.CostSeg_7Years = Cellvalue51_6;
                            Accum7Remainder = yr7dep - objNPVList.CostSeg_7Years;
                        }
                    }

                    if (CostSegStartYear < i) {
                        switch (i) {
                            case 1:
                                objNPVList.CostSeg_7Years = (objReports.ApplicationConstants.f7y1) * (yr7dep);
                                break;
                            case 2:
                                objNPVList.CostSeg_7Years = (objReports.ApplicationConstants.f7y2) * (yr7dep);
                                break;
                            case 3:
                                objNPVList.CostSeg_7Years = (objReports.ApplicationConstants.f7y3) * (yr7dep);
                                break;
                            case 4:
                                objNPVList.CostSeg_7Years = (objReports.ApplicationConstants.f7y4) * (yr7dep);
                                break;
                            case 5:
                                objNPVList.CostSeg_7Years = (objReports.ApplicationConstants.f7y5) * (yr7dep);
                                break;
                            case 6:
                                objNPVList.CostSeg_7Years = (objReports.ApplicationConstants.f7y6) * (yr7dep);
                                break;
                            case 7:
                                objNPVList.CostSeg_7Years = (objReports.ApplicationConstants.f7y7) * (yr7dep);
                                break;
                            case 8:
                                objNPVList.CostSeg_7Years = (objReports.ApplicationConstants.f7y8) * (yr7dep);
                                break;
                            default:
                                objNPVList.CostSeg_7Years = undefined;
                                break;
                        }

                        if ((Cellvalue51_6 > 0) && (Calc7Remainder > 0) && (objNPVList.CostSeg_7Years !== undefined)) {
                            objNPVList.CostSeg_7Years = objNPVList.CostSeg_7Years * (Accum7Remainder / Calc7Remainder);
                        }
                    }
                    //#endregion

                    //#region 5 years
                    if (CostSegStartYear == i) {
                        switch (Math.round(CostSegStartYear)) {
                            case 1:
                                objNPVList.CostSeg_5Years = (objReports.ApplicationConstants.f5y1) * (yr5dep);
                                break;
                            case 2:
                                objNPVList.CostSeg_5Years = (objReports.ApplicationConstants.f5y1 + objReports.ApplicationConstants.f5y2) * (yr5dep);
                                break;
                            case 3:
                                objNPVList.CostSeg_5Years = (objReports.ApplicationConstants.f5y1 + objReports.ApplicationConstants.f5y2 + objReports.ApplicationConstants.f5y3) * (yr5dep);
                                break;
                            case 4:
                                objNPVList.CostSeg_5Years = (objReports.ApplicationConstants.f5y1 + objReports.ApplicationConstants.f5y2 + objReports.ApplicationConstants.f5y3 + objReports.ApplicationConstants.f5y4) * (yr5dep);
                                break;
                            case 5:
                                objNPVList.CostSeg_5Years = (objReports.ApplicationConstants.f5y1 + objReports.ApplicationConstants.f5y2 + objReports.ApplicationConstants.f5y3 + objReports.ApplicationConstants.f5y4 + objReports.ApplicationConstants.f5y5) * (yr5dep);
                                break;
                            default:
                                objNPVList.CostSeg_5Years = undefined;
                                break;
                        }

                        if (CostSegStartYear >= 6) {
                            if (objReports.FormFields.chkBonusDepr == true) {
                                yr5dep = (yr5dep) - yr5dep;
                            }
                            objNPVList.CostSeg_5Years = 1 * yr5dep;
                        }

                        if (objNPVList.CostSeg_5Years !== undefined) {
                            Calc5Remainder = yr5dep - objNPVList.CostSeg_5Years;
                        }

                        if (Cellvalue52_6 > 0) {
                            objNPVList.CostSeg_5Years = Cellvalue52_6;
                            Accum5Remainder = yr5dep - objNPVList.CostSeg_5Years;
                        }
                    }

                    if (CostSegStartYear < i) {
                        switch (i) {
                            case 1:
                                objNPVList.CostSeg_5Years = (objReports.ApplicationConstants.f5y1) * (yr5dep);
                                break;
                            case 2:
                                objNPVList.CostSeg_5Years = (objReports.ApplicationConstants.f5y2) * (yr5dep);
                                break;
                            case 3:
                                objNPVList.CostSeg_5Years = (objReports.ApplicationConstants.f5y3) * (yr5dep);
                                break;
                            case 4:
                                objNPVList.CostSeg_5Years = (objReports.ApplicationConstants.f5y4) * (yr5dep);
                                break;
                            case 5:
                                objNPVList.CostSeg_5Years = (objReports.ApplicationConstants.f5y5) * (yr5dep);
                                break;
                            case 6:
                                objNPVList.CostSeg_5Years = (objReports.ApplicationConstants.f5y6) * (yr5dep);
                                break;
                            default:
                                objNPVList.CostSeg_5Years = undefined;
                                break;
                        }

                        if ((Cellvalue52_6 > 0) && (Calc5Remainder > 0) && (objNPVList.CostSeg_5Years !== undefined)) {
                            objNPVList.CostSeg_5Years = objNPVList.CostSeg_5Years * (Accum5Remainder / Calc5Remainder);
                        }
                    }
                    //#endregion

                    //#region Total
                    if (CostSegStartYear <= i) {
                        if (objNPVList.CostSeg_15Years !== undefined) {
                            total15 = objNPVList.CostSeg_15Years;

                        }
                        else {
                            objNPVList.CostSeg_15Years = undefined;
                            total15 = 0;
                        }

                        if (objNPVList.CostSeg_7Years !== undefined) {
                            total7 = objNPVList.CostSeg_7Years;
                        }
                        else {
                            objNPVList.CostSeg_7Years = undefined;
                            total7 = 0;
                        }

                        if (objNPVList.CostSeg_5Years !== undefined) {
                            total5 = objNPVList.CostSeg_5Years;
                        }
                        else {
                            objNPVList.CostSeg_5Years = undefined;
                            total5 = 0;
                        }

                        if (objNPVList.CostSeg_31o5Years !== undefined) {
                            total31 = objNPVList.CostSeg_31o5Years;
                        }
                        else {
                            objNPVList.CostSeg_31o5Years = undefined;
                            total31 = 0;
                        }
                        objNPVList.CostSeg_Total = total15 + total7 + total5 + total31;
                    }
                    //#endregion

                    //#region Difference in Depreciation
                    if (CostSegStartYear <= i) {
                        if (objNPVList.StraightLine_Cumulative !== undefined) {
                            let a: number = objNPVList.StraightLine_Cumulative;
                            if (a > 0) {
                                objNPVList.Difference_In_Depreciation = objNPVList.CostSeg_Total - objNPVList.StraightLine_Cumulative;
                            }
                            else {
                                objNPVList.Difference_In_Depreciation = objNPVList.CostSeg_Total - objNPVList.StraightLine_Annual;
                            }
                        }
                        else {
                            objNPVList.Difference_In_Depreciation = objNPVList.CostSeg_Total - objNPVList.StraightLine_Annual;
                        }
                    }
                    //#endregion

                    //#region Tax savings at specified rate
                    if (objNPVList.Difference_In_Depreciation !== undefined) {
                        let b: number = objNPVList.Difference_In_Depreciation;
                        if (b != 0) {
                            objNPVList.TaxSavingsAtSpecifiedRate = objNPVList.Difference_In_Depreciation * objReports.FormFields.TaxRate / 100;
                        }
                    }

                    if (CostSegStartYear == i) {
                        if ((cellvalueG60 > 0) && (CellvalueG59 > 0)) {
                            CellvalueL60 = objNPVList.TaxSavingsAtSpecifiedRate / CellvalueG58;
                        }
                    }

                    //#endregion

                    //#region Present value of tax savings
                    if (CostSegStartYear <= i) {
                        let years: number = i - Math.round(CostSegStartYear);
                        if (i == 40) {
                            years = Math.round(years - 0.5);
                        }
                        if (CostSegStartYear < i) {
                            if (objNPVList.TaxSavingsAtSpecifiedRate !== undefined) {
                                let TSAS: number = objNPVList.TaxSavingsAtSpecifiedRate;
                                if (TSAS != 0) {
                                    objNPVList.PresentValueOfTaxSavings = this.PV(objReports.FormFields.DiscountRate, years, 0, TSAS, true);
                                    objNPVList.PresentValueOfTaxSavings = parseFloat(objNPVList.PresentValueOfTaxSavings.toFixed(2));
                                }
                            }
                        } else {
                            objNPVList.PresentValueOfTaxSavings = parseFloat(((objNPVList.TaxSavingsAtSpecifiedRate === undefined ? 0 : objNPVList.TaxSavingsAtSpecifiedRate) - AfterTaxStudy).toFixed(2));
                        }
                    }
                    //#endregion

                    //#region Cumulative present value of tax savings
                    if (CostSegStartYear <= i) {
                        if (i == 1) {
                            if (objNPVList.PresentValueOfTaxSavings !== undefined) {
                                objNPVList.CumulativePresentValueOfTaxSavings = objNPVList.PresentValueOfTaxSavings;
                            }
                        }
                        else {
                            let pre_cumulative: number = objReports.NPV.NPV_List[i - 2].CumulativePresentValueOfTaxSavings;
                            if (objNPVList.PresentValueOfTaxSavings !== undefined) {
                                if (objReports.NPV.NPV_List[i - 2].CumulativePresentValueOfTaxSavings !== undefined) {
                                    objNPVList.CumulativePresentValueOfTaxSavings = objNPVList.PresentValueOfTaxSavings + pre_cumulative;
                                }
                                else if (objNPVList.PresentValueOfTaxSavings !== undefined) {
                                    objNPVList.CumulativePresentValueOfTaxSavings = objNPVList.PresentValueOfTaxSavings;
                                }
                            } else {
                                objNPVList.CumulativePresentValueOfTaxSavings = (objNPVList.PresentValueOfTaxSavings === undefined ? 0 : objNPVList.PresentValueOfTaxSavings) + (pre_cumulative === undefined ? 0 : pre_cumulative);
                            }
                        }
                    }
                    //#endregion
                } else {
                    objNPVList.YearNo = undefined;
                    objNPVList.StraightLine_Year = undefined;
                    objNPVList.StraightLine_Annual = undefined;
                    objNPVList.CumulativePresentValueOfTaxSavings = undefined;
                    objNPVList.CostSeg_31o5Years = undefined;
                    objNPVList.CostSeg_15Years = undefined;
                    objNPVList.CostSeg_7Years = undefined;
                    objNPVList.CostSeg_5Years = undefined;
                    objNPVList.CostSeg_Total = undefined;
                    objNPVList.Difference_In_Depreciation = undefined;
                    objNPVList.TaxSavingsAtSpecifiedRate = undefined;
                    objNPVList.PresentValueOfTaxSavings = undefined;
                    objNPVList.CumulativePresentValueOfTaxSavings = undefined;
                }
                if (objNPVList.CostSeg_39Years !== undefined) {
                    objNPVList.CostSeg_MaxYears = objNPVList.CostSeg_39Years;
                } else if (objNPVList.CostSeg_31o5Years !== undefined) {
                    objNPVList.CostSeg_MaxYears = objNPVList.CostSeg_31o5Years;
                } else if (objNPVList.CostSeg_27o5Years !== undefined) {
                    objNPVList.CostSeg_MaxYears = objNPVList.CostSeg_27o5Years;
                }

                objReports.NPV.NPV_List.push(objNPVList);
            }

            //#region  NPV TotalList
            let NPV_TotalLst: NPV_TotalListModel = new NPV_TotalListModel();
            NPV_TotalLst.Index = "Total $";
            objReports.NPV.NPV_List.forEach(x => (NPV_TotalLst.StraightLine_Annual = NPV_TotalLst.StraightLine_Annual + (x.StraightLine_Annual === undefined ? 0 : x.StraightLine_Annual)));
            objReports.NPV.NPV_List.forEach(x => (NPV_TotalLst.CostSeg_MaxYears = NPV_TotalLst.CostSeg_MaxYears + (x.CostSeg_MaxYears === undefined ? 0 : x.CostSeg_MaxYears)));
            objReports.NPV.NPV_List.forEach(x => (NPV_TotalLst.CostSeg_15Years = NPV_TotalLst.CostSeg_15Years + (x.CostSeg_15Years === undefined ? 0 : x.CostSeg_15Years)));
            objReports.NPV.NPV_List.forEach(x => (NPV_TotalLst.CostSeg_7Years = NPV_TotalLst.CostSeg_7Years + (x.CostSeg_7Years === undefined ? 0 : x.CostSeg_7Years)));
            objReports.NPV.NPV_List.forEach(x => (NPV_TotalLst.CostSeg_5Years = NPV_TotalLst.CostSeg_5Years + (x.CostSeg_5Years === undefined ? 0 : x.CostSeg_5Years)));
            objReports.NPV.NPV_List.forEach(x => (NPV_TotalLst.CostSeg_Total = NPV_TotalLst.CostSeg_Total + (x.CostSeg_Total === undefined ? 0 : x.CostSeg_Total)));
            objReports.NPV.NPV_TotalList.push(NPV_TotalLst);

            NPV_TotalLst = new NPV_TotalListModel();
            NPV_TotalLst.Index = "Total %";
            NPV_TotalLst.StraightLine_Annual = objReports.NPV.NPV_TotalList[0].StraightLine_Annual * 100 / objReports.FormFields.Depreciable_DepreciableBasis;
            NPV_TotalLst.CostSeg_MaxYears = objReports.NPV.NPV_TotalList[0].CostSeg_MaxYears * 100 / objReports.FormFields.Depreciable_DepreciableBasis;
            NPV_TotalLst.CostSeg_15Years = objReports.NPV.NPV_TotalList[0].CostSeg_15Years * 100 / objReports.FormFields.Depreciable_DepreciableBasis;
            NPV_TotalLst.CostSeg_7Years = objReports.NPV.NPV_TotalList[0].CostSeg_7Years * 100 / objReports.FormFields.Depreciable_DepreciableBasis;
            NPV_TotalLst.CostSeg_5Years = objReports.NPV.NPV_TotalList[0].CostSeg_5Years * 100 / objReports.FormFields.Depreciable_DepreciableBasis;
            NPV_TotalLst.CostSeg_Total = objReports.NPV.NPV_TotalList[0].CostSeg_Total * 100 / objReports.FormFields.Depreciable_DepreciableBasis;
            if ((NPV_TotalLst.CostSeg_Total / 100) > 1.002 || (Math.round(NPV_TotalLst.CostSeg_Total) / 100) < 0.999) {
                alert("Warning:  Depreciation does not total 100%");
            }
            objReports.NPV.NPV_TotalList.push(NPV_TotalLst);
            //#endregion

            //#region  Assign Values
            objReports.NPV.NPV_Property.Lt_CompanyName = "";
            objReports.NPV.NPV_Property.Lt_Address = objReports.FormFields.OConnorInfo_Address;
            objReports.NPV.NPV_Property.Lt_City = objReports.FormFields.OConnorInfo_City;
            objReports.NPV.NPV_Property.Lt_State = objReports.FormFields.OConnorInfo_State;
            objReports.NPV.NPV_Property.Lt_Zip = objReports.FormFields.OConnorInfo_Zip;
            objReports.NPV.NPV_Property.Lt_PhoneNo = objReports.FormFields.OConnorInfo_Phone;
            objReports.NPV.NPV_Property.Date = objReports.FormFields.OConnorInfo_ReportDate;
            objReports.NPV.NPV_Property.Rt_PreparedFor_Name = objReports.FormFields.ClientInfo_ContactName;
            objReports.NPV.NPV_Property.Rt_PreparedFor_Company = objReports.FormFields.ClientInfo_Company;
            objReports.NPV.NPV_Property.Rt_Property_Address = objReports.FormFields.PropertyInfo_PropertyAddress;
            objReports.NPV.NPV_Property.Rt_Property_State = objReports.FormFields.PropertyInfo_City + ", " + objReports.FormFields.PropertyInfo_State + " - " + objReports.FormFields.PropertyInfo_Zip;
            objReports.NPV.NPV_Property.Rt_Property_Extra = objReports.FormFields.PropertyInfo_AditionalDescription;
            objReports.NPV.NPV_Property.Rt_PreparedBy_Name = objReports.FormFields.OConnorInfo_PreparedBy;

            objReports.NPV.NPV_Property.Month_Of_Purchase = objReports.FormFields.MonthBuilding;
            objReports.NPV.NPV_Property.Year_Of_Purchase = objReports.FormFields.YearBuilding;
            objReports.NPV.NPV_Property.DiscountRate = objReports.FormFields.DiscountRate * 100;
            objReports.NPV.NPV_Property.Year_Study_Applied = objReports.FormFields.YearStudyApplied;
            objReports.NPV.NPV_Property.TaxRate = objReports.FormFields.TaxRate;
            objReports.NPV.NPV_Property.Depreciable_Basis = objReports.FormFields.Depreciable_DepreciableBasis;
            objReports.NPV.NPV_Property.Cost_Segregation_Study_Fee = objReports.FormFields.CostSegregationStudyFee;
            objReports.NPV.NPV_Property.After_Tax_Cost_Of_Study = AfterTaxStudy;
            objReports.NPV.NPV_Property._5yrs_200Percent_DB_Depreciation = objReports.CalculativeFields.dep5;
            objReports.NPV.NPV_Property._7yrs_200Percent_DB_Depreciation = objReports.CalculativeFields.dep7;
            objReports.NPV.NPV_Property._15yrs_200Percent_DB_Depreciation = objReports.CalculativeFields.dep15;
            objReports.NPV.NPV_Property._Max_yrs_200Percent_DB_Depreciation = objReports.CalculativeFields.dep31o5;

            objReports.NPV.NPV_Property.AdvisorFlag = AdvisorFlag;
            objReports.NPV.NPV_Property.BonusDepFlag = objReports.FormFields.chkBonusDepr;
            objReports.NPV.NPV_Property.MidQuatFlag = objReports.FormFields.chkMidQuarter;

            objReports.NPV.NPV_Property.Depreciation_Max_Year = 31.5;

            objReports.NPV.NPV_Property.PropertyType = this.getPropertyTypeTitle(objReports.FormFields.PropertyType);

            //#region Impact of costSegregation
            if (objReports.FormFields.CostSegregationStudyFee > 1000 && AfterTaxStudy > 1000) {
                let Tempflat: number = 0;
                let NumDec: number = 0;
                Tempflat = objReports.NPV.NPV_List[Math.round(CostSegStartYear) - 1].TaxSavingsAtSpecifiedRate / AfterTaxStudy;
                if (Tempflat > 100) {
                    NumDec = 0;
                }
                else {
                    NumDec = 1;
                }
                if (Tempflat > 0 && Tempflat < 100000) {
                    objReports.NPV.NPV_Property.Benefit_CostRatio_1stTaxYear = parseFloat((Tempflat).toFixed(NumDec)) + ":1";
                }
                Tempflat = ((objReports.NPV.NPV_List[Math.round(CostSegStartYear - 1) + 4].CumulativePresentValueOfTaxSavings) + AfterTaxStudy) / AfterTaxStudy;
                if (Tempflat > 100) {
                    NumDec = 0;
                }
                else {
                    NumDec = 1;
                }
                if (Tempflat > 0 && Tempflat < 100000) {
                    objReports.NPV.NPV_Property.Benefit_CostRatio_5TaxYears = parseFloat((Tempflat).toFixed(NumDec)) + ":1";
                }
                else {
                    objReports.NPV.NPV_Property.Benefit_CostRatio_1stTaxYear = undefined;
                    objReports.NPV.NPV_Property.Benefit_CostRatio_5TaxYears = undefined;
                }
                objReports.NPV.NPV_Property.Cumulative_TaxSavings_1stTaxYear = parseFloat((objReports.NPV.NPV_List[Math.round(CostSegStartYear - 1)].CumulativePresentValueOfTaxSavings).toFixed(2));
                if (CostSegStartYear < 35) {
                    objReports.NPV.NPV_Property.Cumulative_TaxSavings_5TaxYears = parseFloat((objReports.NPV.NPV_List[Math.round(CostSegStartYear - 1) + 4].CumulativePresentValueOfTaxSavings).toFixed(2));
                }
            } else {
                objReports.NPV.NPV_Property.Cumulative_TaxSavings_1stTaxYear = parseFloat((objReports.NPV.NPV_List[Math.round(CostSegStartYear - 1)].CumulativePresentValueOfTaxSavings).toFixed(2));
                objReports.NPV.NPV_Property.Cumulative_TaxSavings_5TaxYears = parseFloat((objReports.NPV.NPV_List[Math.round(CostSegStartYear - 1) + 4].CumulativePresentValueOfTaxSavings).toFixed(2));
            }
            //#endregion
            //#endregion

            return objReports;
        } catch (error) {
            this.ApiClicnt.EventLog("getCommercial31o5_NPVdata", "Error", error);
            alert(error.message);
            return undefined;
        }
    }

    public getCommercial31o5_ApplicationConstants_Data() {

        let objApplicationConstants = new ApplicationConstantsModel();

        objApplicationConstants.r1m1 = 0.030423;
        objApplicationConstants.r1m2 = 0.027778;
        objApplicationConstants.r1m3 = 0.025132;
        objApplicationConstants.r1m4 = 0.022487;
        objApplicationConstants.r1m5 = 0.019841;
        objApplicationConstants.r1m6 = 0.017196;
        objApplicationConstants.r1m7 = 0.01455;
        objApplicationConstants.r1m8 = 0.011905;
        objApplicationConstants.r1m9 = 0.009259;
        objApplicationConstants.r1m10 = 0.006614;
        objApplicationConstants.r1m11 = 0.003968;
        objApplicationConstants.r1m12 = 0.001323;


        //' factors for 5 year 200% DB
        objApplicationConstants.f5y1 = 0.2;
        objApplicationConstants.f5y2 = 0.32;
        objApplicationConstants.f5y3 = 0.192;
        objApplicationConstants.f5y4 = 0.1152;
        objApplicationConstants.f5y5 = 0.1152;
        objApplicationConstants.f5y6 = 0.0576;

        //calculated factors for 7 year 200% DB
        objApplicationConstants.f7y1 = 0.142857142857143;
        objApplicationConstants.f7y2 = 0.244885714285714;
        objApplicationConstants.f7y3 = 0.174914285714286;
        objApplicationConstants.f7y4 = 0.124942857142857;
        objApplicationConstants.f7y5 = 0.089257142857143;
        objApplicationConstants.f7y6 = 0.089257142857143;
        objApplicationConstants.f7y7 = 0.089257142857143;
        objApplicationConstants.f7y8 = 0.044628571428572;


        //calculated factors for 15 year 150% db
        objApplicationConstants.f15y1 = 0.05;
        objApplicationConstants.f15y2 = 0.095;
        objApplicationConstants.f15y3 = 0.0855;
        objApplicationConstants.f15y4 = 0.07695;
        objApplicationConstants.f15y5 = 0.069255;
        objApplicationConstants.f15y6 = 0.0623295;
        objApplicationConstants.f15y7 = 5.90517222222222E-02;
        objApplicationConstants.f15y8 = 5.90517222222222E-02;
        objApplicationConstants.f15y9 = 5.90517222222222E-02;
        objApplicationConstants.f15y10 = 5.90517222222222E-02;
        objApplicationConstants.f15y11 = 5.90517222222222E-02;
        objApplicationConstants.f15y12 = 5.90517222222222E-02;
        objApplicationConstants.f15y13 = 5.90517222222222E-02;
        objApplicationConstants.f15y14 = 5.90517222222222E-02;
        objApplicationConstants.f15y15 = 5.90517222222222E-02;
        objApplicationConstants.f15y16 = 0.0295;


        objApplicationConstants.f31y2 = 0.031746037;
        objApplicationConstants.f31y3 = 0.031746037;
        objApplicationConstants.f31y4 = 0.031746037;
        objApplicationConstants.f31y5 = 0.031746037;
        objApplicationConstants.f31y6 = 0.031746037;
        objApplicationConstants.f31y7 = 0.031746037;
        objApplicationConstants.f31y8 = 0.031746037;
        objApplicationConstants.f31y9 = 0.031746037;
        objApplicationConstants.f31y10 = 0.031746037;
        objApplicationConstants.f31y11 = 0.031746037;
        objApplicationConstants.f31y12 = 0.031746037;
        objApplicationConstants.f31y13 = 0.031746037;
        objApplicationConstants.f31y14 = 0.031746037;
        objApplicationConstants.f31y15 = 0.031746037;
        objApplicationConstants.f31y16 = 0.031746037;
        objApplicationConstants.f31y17 = 0.031746037;
        objApplicationConstants.f31y18 = 0.031746037;
        objApplicationConstants.f31y19 = 0.031746037;
        objApplicationConstants.f31y20 = 0.031746037;
        objApplicationConstants.f31y21 = 0.031746037;
        objApplicationConstants.f31y22 = 0.031746037;
        objApplicationConstants.f31y23 = 0.031746037;
        objApplicationConstants.f31y24 = 0.031746037;
        objApplicationConstants.f31y25 = 0.031746037;
        objApplicationConstants.f31y26 = 0.031746037;
        objApplicationConstants.f31y27 = 0.031746037;
        objApplicationConstants.f31y28 = 0.031746037;
        objApplicationConstants.f31y29 = 0.031746037;
        objApplicationConstants.f31y30 = 0.031746;
        objApplicationConstants.f31y31 = 0.031746;


        objApplicationConstants.r32m1 = 0.017196;
        objApplicationConstants.r32m2 = 0.019841;
        objApplicationConstants.r32m3 = 0.022487;
        objApplicationConstants.r32m4 = 0.025132;
        objApplicationConstants.r32m5 = 0.027778;
        objApplicationConstants.r32m6 = 0.030423;
        objApplicationConstants.r32m7 = 0.031746032;
        objApplicationConstants.r32m8 = 0.031746032;
        objApplicationConstants.r32m9 = 0.031746032;
        objApplicationConstants.r32m10 = 0.031746032;
        objApplicationConstants.r32m11 = 0.031746032;
        objApplicationConstants.r32m12 = 0.031746032;


        objApplicationConstants.r33m1 = 0;
        objApplicationConstants.r33m2 = 0;
        objApplicationConstants.r33m3 = 0;
        objApplicationConstants.r33m4 = 0;
        objApplicationConstants.r33m5 = 0;
        objApplicationConstants.r33m6 = 0;
        objApplicationConstants.r33m12 = 0.01455;
        objApplicationConstants.r33m11 = 0.011905;
        objApplicationConstants.r33m10 = 0.009259;
        objApplicationConstants.r33m9 = 0.006614;
        objApplicationConstants.r33m8 = 0.003968;
        objApplicationConstants.r33m7 = 0.001323;


        objApplicationConstants.acc31_3 = objApplicationConstants.f31y2 + objApplicationConstants.f31y3;
        objApplicationConstants.acc31_4 = objApplicationConstants.acc31_3 + objApplicationConstants.f31y4;
        objApplicationConstants.acc31_5 = objApplicationConstants.acc31_4 + objApplicationConstants.f31y5;
        objApplicationConstants.acc31_6 = objApplicationConstants.acc31_5 + objApplicationConstants.f31y6;
        objApplicationConstants.acc31_7 = objApplicationConstants.acc31_6 + objApplicationConstants.f31y7;
        objApplicationConstants.acc31_8 = objApplicationConstants.acc31_7 + objApplicationConstants.f31y8;
        objApplicationConstants.acc31_9 = objApplicationConstants.acc31_8 + objApplicationConstants.f31y9;
        objApplicationConstants.acc31_10 = objApplicationConstants.acc31_9 + objApplicationConstants.f31y10;
        objApplicationConstants.acc31_11 = objApplicationConstants.acc31_10 + objApplicationConstants.f31y11;
        objApplicationConstants.acc31_12 = objApplicationConstants.acc31_11 + objApplicationConstants.f31y12;
        objApplicationConstants.acc31_13 = objApplicationConstants.acc31_12 + objApplicationConstants.f31y13;
        objApplicationConstants.acc31_14 = objApplicationConstants.acc31_13 + objApplicationConstants.f31y14;
        objApplicationConstants.acc31_15 = objApplicationConstants.acc31_14 + objApplicationConstants.f31y15;
        objApplicationConstants.acc31_16 = objApplicationConstants.acc31_15 + objApplicationConstants.f31y16;
        objApplicationConstants.acc31_17 = objApplicationConstants.acc31_16 + objApplicationConstants.f31y17;
        objApplicationConstants.acc31_18 = objApplicationConstants.acc31_17 + objApplicationConstants.f31y18;
        objApplicationConstants.acc31_19 = objApplicationConstants.acc31_18 + objApplicationConstants.f31y19;
        objApplicationConstants.acc31_20 = objApplicationConstants.acc31_19 + objApplicationConstants.f31y20;
        objApplicationConstants.acc31_21 = objApplicationConstants.acc31_20 + objApplicationConstants.f31y21;
        objApplicationConstants.acc31_22 = objApplicationConstants.acc31_21 + objApplicationConstants.f31y22;
        objApplicationConstants.acc31_23 = objApplicationConstants.acc31_22 + objApplicationConstants.f31y23;
        objApplicationConstants.acc31_24 = objApplicationConstants.acc31_23 + objApplicationConstants.f31y24;
        objApplicationConstants.acc31_25 = objApplicationConstants.acc31_24 + objApplicationConstants.f31y25;
        objApplicationConstants.acc31_26 = objApplicationConstants.acc31_25 + objApplicationConstants.f31y26;
        objApplicationConstants.acc31_27 = objApplicationConstants.acc31_26 + objApplicationConstants.f31y27;
        objApplicationConstants.acc31_28 = objApplicationConstants.acc31_27 + objApplicationConstants.f31y28;
        objApplicationConstants.acc31_29 = objApplicationConstants.acc31_28 + objApplicationConstants.f31y29;
        objApplicationConstants.acc31_30 = objApplicationConstants.acc31_29 + objApplicationConstants.f31y30;
        objApplicationConstants.acc31_31 = objApplicationConstants.acc31_30 + objApplicationConstants.f31y31;

        return objApplicationConstants;
    }

    public getCommercial31o5_DepreciationData(objReports: ReportsModel) {
        let tmpFloat: number = 0;
        let Month: number = 0;
        let WhichQuarter: number = 0;
        try {
            objReports.CalculativeFields.yr5dep = objReports.CalculativeFields.dep5;
            objReports.CalculativeFields.yr7dep = objReports.CalculativeFields.dep7;
            objReports.CalculativeFields.yr15dep = objReports.CalculativeFields.dep15;
            objReports.CalculativeFields.yr31o5dep = objReports.CalculativeFields.dep31o5;

            objReports.ApplicationConstants = this.getCommercial31o5_ApplicationConstants_Data();

            //#region UseMidQuarter
            if (objReports.FormFields.chkMidQuarter == true) {
                if ((objReports.FormFields.MonthBuilding > 0) && (objReports.FormFields.MonthBuilding < 4)) {
                    WhichQuarter = 1;
                }
                else if ((objReports.FormFields.MonthBuilding > 3) && (objReports.FormFields.MonthBuilding < 7)) {
                    WhichQuarter = 2;
                }
                else if ((objReports.FormFields.MonthBuilding > 6) && (objReports.FormFields.MonthBuilding < 10)) {
                    WhichQuarter = 3;
                }
                else if ((objReports.FormFields.MonthBuilding > 9) && (objReports.FormFields.MonthBuilding < 13)) {
                    WhichQuarter = 4;
                }
                objReports.ApplicationConstants = this.UseMidQuarterValues(WhichQuarter, objReports.ApplicationConstants, objReports.FormFields.PropertyType);
            }
            //#endregion

            let CostSegStartYear: number = objReports.FormFields.YearStudyApplied - objReports.FormFields.YearBuilding + 1;

            for (let i = 1; i <= 33; i++) {
                let objDepreciationList = new Depreciation_ListModel();

                objDepreciationList.Year = i;

                //#region 31 years
                if (CostSegStartYear == i) {
                    if ((Month <= 12) && (Month != 6.5)) {
                        switch (Math.round(Month)) {
                            case 1:
                                tmpFloat = objReports.CalculativeFields.yr31o5dep * objReports.ApplicationConstants.r1m1;
                                break;
                            case 2:
                                tmpFloat = objReports.CalculativeFields.yr31o5dep * objReports.ApplicationConstants.r1m2;
                                break;
                            case 3:
                                tmpFloat = objReports.CalculativeFields.yr31o5dep * objReports.ApplicationConstants.r1m3;
                                break;
                            case 4:
                                tmpFloat = objReports.CalculativeFields.yr31o5dep * objReports.ApplicationConstants.r1m4;
                                break;
                            case 5:
                                tmpFloat = objReports.CalculativeFields.yr31o5dep * objReports.ApplicationConstants.r1m5;
                                break;
                            case 6:
                                tmpFloat = objReports.CalculativeFields.yr31o5dep * objReports.ApplicationConstants.r1m6;
                                break;
                            case 7:
                                tmpFloat = objReports.CalculativeFields.yr31o5dep * objReports.ApplicationConstants.r1m7;
                                break;
                            case 8:
                                tmpFloat = objReports.CalculativeFields.yr31o5dep * objReports.ApplicationConstants.r1m8;
                                break;
                            case 9:
                                tmpFloat = objReports.CalculativeFields.yr31o5dep * objReports.ApplicationConstants.r1m9;
                                break;
                            case 10:
                                tmpFloat = objReports.CalculativeFields.yr31o5dep * objReports.ApplicationConstants.r1m10;
                                break;
                            case 11:
                                tmpFloat = objReports.CalculativeFields.yr31o5dep * objReports.ApplicationConstants.r1m11;
                                break;
                            case 12:
                                tmpFloat = objReports.CalculativeFields.yr31o5dep * objReports.ApplicationConstants.r1m12;
                                break;
                        }
                    }
                    else if (Month == 6.5) {
                        tmpFloat = objReports.CalculativeFields.yr31o5dep * (objReports.ApplicationConstants.r1m6 + objReports.ApplicationConstants.r1m7) / 2;
                    }
                }

                if (i == 1) {
                    objDepreciationList.YearDepreciation = tmpFloat;
                }

                if ((i > 1) && (i < 32)) {
                    switch (i) {
                        case 2:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr31o5dep * objReports.ApplicationConstants.f31y2;
                            break;
                        case 3:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr31o5dep * objReports.ApplicationConstants.f31y3;
                            break;
                        case 4:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr31o5dep * objReports.ApplicationConstants.f31y4;
                            break;
                        case 5:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr31o5dep * objReports.ApplicationConstants.f31y5;
                            break;
                        case 6:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr31o5dep * objReports.ApplicationConstants.f31y6;
                            break;
                        case 7:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr31o5dep * objReports.ApplicationConstants.f31y7;
                            break;
                        case 8:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr31o5dep * objReports.ApplicationConstants.f31y8;
                            break;
                        case 9:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr31o5dep * objReports.ApplicationConstants.f31y9;
                            break;
                        case 10:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr31o5dep * objReports.ApplicationConstants.f31y10;
                            break;
                        case 11:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr31o5dep * objReports.ApplicationConstants.f31y11;
                            break;
                        case 12:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr31o5dep * objReports.ApplicationConstants.f31y12;
                            break;
                        case 13:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr31o5dep * objReports.ApplicationConstants.f31y13;
                            break;
                        case 14:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr31o5dep * objReports.ApplicationConstants.f31y14;
                            break;
                        case 15:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr31o5dep * objReports.ApplicationConstants.f31y15;
                            break;
                        case 16:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr31o5dep * objReports.ApplicationConstants.f31y16;
                            break;
                        case 17:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr31o5dep * objReports.ApplicationConstants.f31y17;
                            break;
                        case 18:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr31o5dep * objReports.ApplicationConstants.f31y18;
                            break;
                        case 19:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr31o5dep * objReports.ApplicationConstants.f31y19;
                            break;
                        case 20:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr31o5dep * objReports.ApplicationConstants.f31y20;
                            break;
                        case 21:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr31o5dep * objReports.ApplicationConstants.f31y21;
                            break;
                        case 22:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr31o5dep * objReports.ApplicationConstants.f31y22;
                            break;
                        case 23:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr31o5dep * objReports.ApplicationConstants.f31y23;
                            break;
                        case 24:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr31o5dep * objReports.ApplicationConstants.f31y24;
                            break;
                        case 25:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr31o5dep * objReports.ApplicationConstants.f31y25;
                            break;
                        case 26:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr31o5dep * objReports.ApplicationConstants.f31y26;
                            break;
                        case 27:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr31o5dep * objReports.ApplicationConstants.f31y27;
                            break;
                        case 28:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr31o5dep * objReports.ApplicationConstants.f31y28;
                            break;
                        case 29:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr31o5dep * objReports.ApplicationConstants.f31y29;
                            break;
                        case 30:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr31o5dep * objReports.ApplicationConstants.f31y30;
                            break;
                        case 31:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr31o5dep * objReports.ApplicationConstants.f31y31;
                            break;
                        default:
                            objDepreciationList.YearDepreciation = undefined;
                            break;
                    }
                }

                if (i == 32) {
                    if ((Month <= 12) && (Month != 6.5)) {
                        switch (Math.round(Month)) {
                            case 1:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr31o5dep * objReports.ApplicationConstants.r32m1;
                                break;
                            case 2:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr31o5dep * objReports.ApplicationConstants.r32m2;
                                break;
                            case 3:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr31o5dep * objReports.ApplicationConstants.r32m3;
                                break;
                            case 4:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr31o5dep * objReports.ApplicationConstants.r32m4;
                                break;
                            case 5:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr31o5dep * objReports.ApplicationConstants.r32m5;
                                break;
                            case 6:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr31o5dep * objReports.ApplicationConstants.r32m6;
                                break;
                            case 7:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr31o5dep * objReports.ApplicationConstants.r32m7;
                                break;
                            case 8:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr31o5dep * objReports.ApplicationConstants.r32m8;
                                break;
                            case 9:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr31o5dep * objReports.ApplicationConstants.r32m9;
                                break;
                            case 10:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr31o5dep * objReports.ApplicationConstants.r32m10;
                                break;
                            case 11:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr31o5dep * objReports.ApplicationConstants.r32m11;
                                break;
                            case 12:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr31o5dep * objReports.ApplicationConstants.r32m12;
                                break;
                            default:
                                objDepreciationList.YearDepreciation = undefined;
                                break;
                        }
                    }
                    else if (Month == 6.5) {
                        objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr31o5dep * (objReports.ApplicationConstants.r32m7 + objReports.ApplicationConstants.r32m6) / 2;
                    }
                }

                if (i == 33) {
                    if ((Month <= 12) && (Month != 6.5)) {
                        switch (Math.round(Month)) {
                            case 1:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr31o5dep * objReports.ApplicationConstants.r33m1;
                                break;
                            case 2:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr31o5dep * objReports.ApplicationConstants.r33m2;
                                break;
                            case 3:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr31o5dep * objReports.ApplicationConstants.r33m3;
                                break;
                            case 4:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr31o5dep * objReports.ApplicationConstants.r33m4;
                                break;
                            case 5:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr31o5dep * objReports.ApplicationConstants.r33m5;
                                break;
                            case 6:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr31o5dep * objReports.ApplicationConstants.r33m6;
                                break;
                            case 7:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr31o5dep * objReports.ApplicationConstants.r33m7;
                                break;
                            case 8:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr31o5dep * objReports.ApplicationConstants.r33m8;
                                break;
                            case 9:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr31o5dep * objReports.ApplicationConstants.r33m9;
                                break;
                            case 10:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr31o5dep * objReports.ApplicationConstants.r33m10;
                                break;
                            case 11:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr31o5dep * objReports.ApplicationConstants.r33m11;
                                break;
                            case 12:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr31o5dep * objReports.ApplicationConstants.r33m12;
                                break;
                            default:
                                objDepreciationList.YearDepreciation = undefined;
                                break;
                        }
                    }
                    else if (Month == 6.5) {
                        objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr31o5dep * (objReports.ApplicationConstants.r33m7 + objReports.ApplicationConstants.r33m6) / 2;
                    }
                }
                objReports.Depreciation._31o5YearsDepreciation.push(objDepreciationList);
                //#endregion

                //#region 15 years
                if (i <= 16) {
                    objDepreciationList = new Depreciation_ListModel();
                    objDepreciationList.Year = i;
                    switch (i) {
                        case 1:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f15y1) * (objReports.CalculativeFields.yr15dep);
                            break;
                        case 2:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f15y2) * (objReports.CalculativeFields.yr15dep);
                            break;
                        case 3:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f15y3) * (objReports.CalculativeFields.yr15dep);
                            break;
                        case 4:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f15y4) * (objReports.CalculativeFields.yr15dep);
                            break;
                        case 5:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f15y5) * (objReports.CalculativeFields.yr15dep);
                            break;
                        case 6:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f15y6) * (objReports.CalculativeFields.yr15dep);
                            break;
                        case 7:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f15y7) * (objReports.CalculativeFields.yr15dep);
                            break;
                        case 8:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f15y8) * (objReports.CalculativeFields.yr15dep);
                            break;
                        case 9:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f15y9) * (objReports.CalculativeFields.yr15dep);
                            break;
                        case 10:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f15y10) * (objReports.CalculativeFields.yr15dep);
                            break;
                        case 11:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f15y11) * (objReports.CalculativeFields.yr15dep);
                            break;
                        case 12:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f15y12) * (objReports.CalculativeFields.yr15dep);
                            break;
                        case 13:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f15y13) * (objReports.CalculativeFields.yr15dep);
                            break;
                        case 14:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f15y14) * (objReports.CalculativeFields.yr15dep);
                            break;
                        case 15:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f15y15) * (objReports.CalculativeFields.yr15dep);
                            break;
                        case 16:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f15y16) * (objReports.CalculativeFields.yr15dep);
                            break;
                        default:
                            objDepreciationList.YearDepreciation = undefined;
                            break;
                    }
                    objReports.Depreciation._15YearsDepreciation.push(objDepreciationList);
                }
                //#endregion

                //#region 7 years
                if (i <= 8) {
                    objDepreciationList = new Depreciation_ListModel();
                    objDepreciationList.Year = i;
                    switch (i) {
                        case 1:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f7y1) * (objReports.CalculativeFields.yr7dep);
                            break;
                        case 2:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f7y2) * (objReports.CalculativeFields.yr7dep);
                            break;
                        case 3:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f7y3) * (objReports.CalculativeFields.yr7dep);
                            break;
                        case 4:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f7y4) * (objReports.CalculativeFields.yr7dep);
                            break;
                        case 5:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f7y5) * (objReports.CalculativeFields.yr7dep);
                            break;
                        case 6:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f7y6) * (objReports.CalculativeFields.yr7dep);
                            break;
                        case 7:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f7y7) * (objReports.CalculativeFields.yr7dep);
                            break;
                        case 8:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f7y8) * (objReports.CalculativeFields.yr7dep);
                            break;
                        default:
                            objDepreciationList.YearDepreciation = undefined;
                            break;
                    }
                    objReports.Depreciation._7YearsDepreciation.push(objDepreciationList);
                }
                //#endregion

                //#region 5 Years
                if (i <= 6) {
                    objDepreciationList = new Depreciation_ListModel();
                    objDepreciationList.Year = i;
                    switch (i) {
                        case 1:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f5y1) * (objReports.CalculativeFields.yr5dep);
                            break;
                        case 2:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f5y2) * (objReports.CalculativeFields.yr5dep);
                            break;
                        case 3:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f5y3) * (objReports.CalculativeFields.yr5dep);
                            break;
                        case 4:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f5y4) * (objReports.CalculativeFields.yr5dep);
                            break;
                        case 5:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f5y5) * (objReports.CalculativeFields.yr5dep);
                            break;
                        case 6:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f5y6) * (objReports.CalculativeFields.yr5dep);
                            break;
                        default:
                            objDepreciationList.YearDepreciation = undefined;
                            break;
                    }
                    objReports.Depreciation._5YearsDepreciation.push(objDepreciationList);
                }
                //#endregion
            }

            objReports.Depreciation.Depreciation_Max_Year = 31.5;

            objReports.Depreciation._MaxYearsBasis = objReports.CalculativeFields.dep31o5;
            objReports.Depreciation._31o5YearsBasis = objReports.CalculativeFields.dep31o5;
            objReports.Depreciation._15YearsBasis = objReports.CalculativeFields.dep15;
            objReports.Depreciation._7YearsBasis = objReports.CalculativeFields.dep7;
            objReports.Depreciation._5YearsBasis = objReports.CalculativeFields.dep5;

            objReports.Depreciation._MaxYearsDepreciation = objReports.Depreciation._31o5YearsDepreciation;

            return objReports;

        } catch (error) {
            this.ApiClicnt.EventLog("getCommercial31o5_DepreciationData", "Error", error);
            alert(error.message);
            return undefined;
        }
    }
    //#endregion



    //#region Common Reports
    public getCommon_Year1SummaryData(objReports: ReportsModel) {

        let NumberofYears: number = 0;
        let Year31o5: number = 0;
        try {
            NumberofYears = (objReports.FormFields.YearStudyApplied - objReports.FormFields.YearBuilding) + 1;

            let cumulativeValue: number = objReports.NPV.NPV_List[NumberofYears - 1].StraightLine_Cumulative;
            let year5costSegregation: number = objReports.NPV.NPV_List[NumberofYears - 1].CostSeg_5Years;
            let year7costSegregation: number = objReports.NPV.NPV_List[NumberofYears - 1].CostSeg_7Years;
            let year15costSegregation: number = objReports.NPV.NPV_List[NumberofYears - 1].CostSeg_15Years;
            let CostSeg_MaxYears: number = objReports.NPV.NPV_List[NumberofYears - 1].CostSeg_MaxYears;
            let NPV_TSR: number = 0;
            let NPV_27Yearvalue: number = 0;

            NPV_TSR = objReports.NPV.NPV_List[NumberofYears - 1].TaxSavingsAtSpecifiedRate;
            NPV_27Yearvalue = objReports.NPV.NPV_List[NumberofYears - 1].CostSeg_MaxYears;

            let YearCalculation: number = 0;
            YearCalculation = (objReports.CalculativeFields.dep5 + objReports.CalculativeFields.dep7 + objReports.CalculativeFields.dep15);

            let Yearcalc27: number = 0;
            Yearcalc27 = objReports.FormFields.Depreciable_DepreciableBasis - YearCalculation;

            let CostSegStartYear5: number = 0;
            let CostSegStartYear7: number = 0;
            let CostSegStartYear15: number = 0;
            if (objReports.FormFields.PropertyType.toLowerCase() == "commercial31.5") {
                for (let i = objReports.NPV.NPV_List.length - 1; i >= 0; i--) {
                    if (objReports.NPV.NPV_List[i].StraightLine_Year !== undefined && objReports.NPV.NPV_List[i].StraightLine_Year.toString() != "") {
                        Year31o5 = objReports.NPV.NPV_List[i].StraightLine_Year;
                        break;
                    }
                }

                if (Year31o5 > 5.9) {
                    CostSegStartYear5 = 6;
                }
                else {
                    CostSegStartYear5 = Year31o5;
                }
                if (Year31o5 > 7.9) {
                    CostSegStartYear7 = 8;
                }
                else {
                    CostSegStartYear7 = Year31o5;
                }
                if (Year31o5 > 15.9) {
                    CostSegStartYear15 = 16;
                }
                else {
                    CostSegStartYear15 = Year31o5;
                }
            } else {
                if (NumberofYears > 5.9) {
                    CostSegStartYear5 = 6;
                }
                else {
                    CostSegStartYear5 = NumberofYears;
                }
                if (NumberofYears > 7.9) {
                    CostSegStartYear7 = 8;
                }
                else {
                    CostSegStartYear7 = NumberofYears;
                }
                if (NumberofYears > 15.9) {
                    CostSegStartYear15 = 16;
                }
                else {
                    CostSegStartYear15 = NumberofYears;
                }
            }

            let TotalCostSegStartYear: number = year5costSegregation + year7costSegregation + year15costSegregation;

            let FirstYearDepreciation: number = year5costSegregation + year7costSegregation + year15costSegregation + CostSeg_MaxYears;

            objReports.CalculativeFields.cumulativeValue = cumulativeValue;
            objReports.CalculativeFields.FirstYearDepreciation = FirstYearDepreciation;

            //#region Year1Summary

            for (let i = 1; i < 10; i++) {

                let Year1SummaryList = new Year1Summary_ListModel();
                Year1SummaryList.SNO = i;
                switch (i) {
                    case 1:
                        Year1SummaryList.Name = "5 Year";
                        Year1SummaryList.TotalBasis = Math.round(objReports.CalculativeFields.dep5);
                        Year1SummaryList.Age = Math.round(CostSegStartYear5);
                        Year1SummaryList.Life = 5;
                        Year1SummaryList.Acc_Depreciation = Math.round(year5costSegregation);
                        break;
                    case 2:
                        Year1SummaryList.Name = "7 Year";
                        Year1SummaryList.TotalBasis = Math.round(objReports.CalculativeFields.dep7);
                        Year1SummaryList.Age = Math.round(CostSegStartYear7);
                        Year1SummaryList.Life = 7;
                        Year1SummaryList.Acc_Depreciation = Math.round(year7costSegregation);
                        break;
                    case 3:
                        Year1SummaryList.Name = "15 Year";
                        Year1SummaryList.TotalBasis = Math.round(objReports.CalculativeFields.dep15);
                        Year1SummaryList.Age = Math.round(CostSegStartYear15);
                        Year1SummaryList.Life = 15;
                        Year1SummaryList.Acc_Depreciation = Math.round(year15costSegregation);
                        break;
                    case 4:
                        Year1SummaryList.Name = "Total 5,7,15";
                        Year1SummaryList.TotalBasis = Math.round(YearCalculation);
                        Year1SummaryList.Age = undefined;
                        Year1SummaryList.Life = "Total Accumulated";
                        Year1SummaryList.Acc_Depreciation = Math.round(TotalCostSegStartYear);
                        break;
                    case 5:
                        Year1SummaryList.Name = objReports.NPV.NPV_Property.Depreciation_Max_Year + " Year Bal (Total Imp - Total 5,7,15)";
                        Year1SummaryList.TotalBasis = Math.round(Yearcalc27);
                        Year1SummaryList.Age = Math.round(NumberofYears);
                        Year1SummaryList.Life = objReports.NPV.NPV_Property.Depreciation_Max_Year;
                        Year1SummaryList.Acc_Depreciation = Math.round(NPV_27Yearvalue);
                        break;
                    case 6:
                        Year1SummaryList.Name = "Total Estimated First Year Depreciation";
                        Year1SummaryList.TotalBasis = undefined;
                        Year1SummaryList.Age = undefined;
                        Year1SummaryList.Life = undefined;
                        Year1SummaryList.Acc_Depreciation = Math.round(FirstYearDepreciation);
                        break;
                    case 7:
                        Year1SummaryList.Name = "";
                        Year1SummaryList.TotalBasis = Math.round(objReports.FormFields.Depreciable_DepreciableBasis);
                        Year1SummaryList.Age = Math.round(NumberofYears);
                        Year1SummaryList.Life = objReports.NPV.NPV_Property.Depreciation_Max_Year;
                        Year1SummaryList.Acc_Depreciation = Math.round(cumulativeValue);
                        break;
                    case 8:
                        Year1SummaryList.Name = "Additional Year 1 Depreciation";
                        Year1SummaryList.TotalBasis = undefined;
                        Year1SummaryList.Age = undefined;
                        Year1SummaryList.Acc_Depreciation = Math.round(FirstYearDepreciation - cumulativeValue);
                        break;
                    case 9:
                        Year1SummaryList.Name = "Year-One (1) Tax Savings @ " + objReports.FormFields.TaxRate + "% Tax Rate";
                        Year1SummaryList.TotalBasis = Math.round(objReports.FormFields.TaxRate * 100);
                        Year1SummaryList.Age = undefined;
                        Year1SummaryList.Acc_Depreciation = NPV_TSR === undefined ? undefined : Math.round(NPV_TSR);
                        break;
                    default:
                        Year1SummaryList.Name = undefined;
                        Year1SummaryList.TotalBasis = undefined;
                        Year1SummaryList.Age = undefined;
                        Year1SummaryList.Acc_Depreciation = undefined;
                        break;
                }
                objReports.Year1Summary.Year1SummaryList.push(Year1SummaryList);
            }

            //#endregion


            //#region  Assign Input Values
            objReports.Year1Summary.Lt_CompanyName = "";
            objReports.Year1Summary.Lt_Address = objReports.FormFields.OConnorInfo_Address;
            objReports.Year1Summary.Lt_City = objReports.FormFields.OConnorInfo_City;
            objReports.Year1Summary.Lt_State = objReports.FormFields.OConnorInfo_State;
            objReports.Year1Summary.Lt_Zip = objReports.FormFields.OConnorInfo_Zip;
            objReports.Year1Summary.Lt_PhoneNo = objReports.FormFields.OConnorInfo_Phone;
            objReports.Year1Summary.Date = objReports.FormFields.OConnorInfo_ReportDate;
            objReports.Year1Summary.Rt_PreparedFor_Name = objReports.FormFields.ClientInfo_ContactName;
            objReports.Year1Summary.Rt_PreparedFor_Company = objReports.FormFields.ClientInfo_Company;
            objReports.Year1Summary.Rt_Property_Address = objReports.FormFields.PropertyInfo_PropertyAddress;
            objReports.Year1Summary.Rt_Property_State = objReports.FormFields.PropertyInfo_City + ", " + objReports.FormFields.PropertyInfo_State + " - " + objReports.FormFields.PropertyInfo_Zip;
            objReports.Year1Summary.Rt_Property_Extra = objReports.FormFields.PropertyInfo_AditionalDescription;
            objReports.Year1Summary.Rt_PreparedBy_Name = objReports.FormFields.OConnorInfo_PreparedBy;

            objReports.Year1Summary.PropertyType = objReports.NPV.NPV_Property.PropertyType;
            objReports.Year1Summary.Total_Improvements = objReports.FormFields.Depreciable_DepreciableBasis;
            objReports.Year1Summary._5YearAssets = objReports.CalculativeFields.dep5;
            objReports.Year1Summary._7YearAssets = objReports.CalculativeFields.dep7;
            objReports.Year1Summary._15YearAssets = objReports.CalculativeFields.dep15;
            objReports.Year1Summary.StartingMonth = objReports.FormFields.MonthBuilding;
            objReports.Year1Summary.StartingYear = objReports.FormFields.YearBuilding;
            objReports.Year1Summary.EndingYear = objReports.FormFields.YearStudyApplied;
            objReports.Year1Summary.NumberOfYears = NumberofYears;

            objReports.Year1Summary.AdvisorFlag = true;
            objReports.Year1Summary.BonusDepFlag = objReports.FormFields.chkBonusDepr;
            objReports.Year1Summary.MidQuatFlag = objReports.FormFields.chkMidQuarter;
            //#endregion

            return objReports;

        } catch (error) {
            this.ApiClicnt.EventLog("getCommon_Year1SummaryData", "Error", error);
            alert(error.message);
            return undefined;
        }
    }

    public getCommon_PrelimCoverdata(objReports: ReportsModel) {
        let objPrelimCover = new PrelimCoverModel();
        let NumberofYears: number = 0;
        try {
            NumberofYears = (objReports.FormFields.YearStudyApplied - objReports.FormFields.YearBuilding) + 1;

            let Increased_Depreciation: number = objReports.NPV.NPV_List[NumberofYears - 1].Difference_In_Depreciation;
            let ImpactOfCostSegregation: number = objReports.NPV.NPV_List[NumberofYears - 1].CumulativePresentValueOfTaxSavings;

            objPrelimCover.Date = objReports.FormFields.OConnorInfo_ReportDate;
            objPrelimCover.Lt_ContactName = objReports.FormFields.ClientInfo_ContactName;
            objPrelimCover.Lt_CompanyName = objReports.FormFields.ClientInfo_Company;
            objPrelimCover.Lt_Address = objReports.FormFields.ClientInfo_MailingAddress;
            objPrelimCover.Lt_City = objReports.FormFields.ClientInfo_City;
            objPrelimCover.Lt_State = objReports.FormFields.ClientInfo_State;
            objPrelimCover.Lt_Zip = objReports.FormFields.ClientInfo_Zip;
            objPrelimCover.Lt_PhoneNo = objReports.FormFields.OConnorInfo_Phone;
            objPrelimCover.TaxYear = objReports.FormFields.YearStudyApplied;
            objPrelimCover.PreparedBy = objReports.FormFields.OConnorInfo_PreparedBy;
            objPrelimCover.PreparedByTitle = objReports.FormFields.OConnorInfo_PreparedByTitle;

            objPrelimCover.PropertyAddress = objReports.FormFields.PropertyInfo_PropertyAddress;
            objPrelimCover.Original_Deprecialble_Cost = objReports.FormFields.Depreciable_DepreciableBasis;
            objPrelimCover.Reallocation_Deprecialble_Cost_5Year = objReports.CalculativeFields.dep5;
            objPrelimCover.Reallocation_Deprecialble_Cost_7Year = objReports.CalculativeFields.dep7;
            objPrelimCover.Reallocation_Deprecialble_Cost_15Year = objReports.CalculativeFields.dep15;
            objPrelimCover.Reallocation_Deprecialble_Cost_MaxYear = objReports.CalculativeFields.depMax;

            objPrelimCover.Increased_Depreciation = this.IncreasedDepreciation(objReports.NPV.NPV_Property.Cumulative_TaxSavings_1stTaxYear, objReports.NPV.NPV_Property.After_Tax_Cost_Of_Study, objReports.FormFields.TaxRate, 1, objReports.FormFields.PropertyType);
            objPrelimCover.ImpactOfCostSegregation = ImpactOfCostSegregation;

            return objPrelimCover;

        } catch (error) {
            this.ApiClicnt.EventLog("getCommon_PrelimCoverdata", "Error", error);
            alert(error.message);
            return undefined;
        }
    }

    public getCommon_CapitalGainsdata(objReports: ReportsModel) {
        let sp5withCS: number = 0;
        let sp7withCS: number = 0;
        let sp15withCS: number = 0;
        let value1: number = 0;
        let value2: number = 0;
        let value3: number = 0;
        let BeforeCS: number = 0;
        let netBeforeCS: number = 0;
        let SellingLand: number = 0;
        let SellingBuild: number = 0;
        let SellingProp: number = 0;
        let SectionLand: number = 0;
        let SectionBuilding: number = 0;
        let LandAccumSL: number = 0;
        let WSUnrecapLand: number = 0;
        let WSOdinaryrecap: number = 0;
        let WSOdinarygain: number = 0;

        let year5Sale: any = objReports.FormFields.SalespriceOf_5YearProperty;
        let year7Sale: any = objReports.FormFields.SalespriceOf_7YearProperty;
        let year15Sale: any = objReports.FormFields.SalespriceOf_15YearProperty;
        try {

            //#region CapitalGains
            //let dep39: number = objReports.FormFields.Depreciable_DepreciableBasis - objReports.CalculativeFields.dep5 - objReports.CalculativeFields.dep7 - objReports.CalculativeFields.dep15;
            let NPV39Val: number = objReports.FormFields.Depreciable_DepreciableBasis - objReports.CalculativeFields.dep15 - objReports.CalculativeFields.dep7 - objReports.CalculativeFields.dep5;

            let BuildingYrs: number = 0;
            switch (objReports.FormFields.PropertyType) {
                case "Apartments":
                    BuildingYrs = 27.5;
                    objReports.CalculativeFields.dep39 = objReports.CalculativeFields.dep27o5;
                    break;
                case "Commercial31.5":
                    BuildingYrs = 31.5;
                    objReports.CalculativeFields.dep39 = objReports.CalculativeFields.dep31o5;
                    break;
                default:
                    BuildingYrs = 39;
                    break;
            }

            //BuildingAccumDepPercent = DprFctrAccum(27.5, "MM", 5, 2004, 6, 2010, (2010 - 2004 + 1));  // Calculate BuildingAccumDepPercent
            let BuildingAccumDepPercent: number = this.DprFctrAccum(BuildingYrs, "MM", Math.round(objReports.FormFields.MonthBuilding), objReports.FormFields.YearBuilding, objReports.FormFields.MonthOfSale, Math.round(objReports.FormFields.YearOfSale), (Math.round(objReports.FormFields.YearOfSale) - objReports.FormFields.YearBuilding + 1), objReports.FormFields.chkBonusDepr);
            let Total15yrs: number = objReports.CalculativeFields.dep15;
            let Total7yrs: number = objReports.CalculativeFields.dep7;
            let Total5yrs: number = objReports.CalculativeFields.dep5;

            let Build: number = objReports.FormFields.Depreciable_DepreciableBasis - Total15yrs - Total7yrs - Total5yrs;

            let COSTWithoutTotal: number = objReports.FormFields.PurchasePriceOfLand + Total15yrs + Total7yrs + Total5yrs + Build;

            //let yr27dep: number = objReports.FormFields.Depreciable_DepreciableBasis - objReports.CalculativeFields.dep5 - objReports.CalculativeFields.dep7 - objReports.CalculativeFields.dep15;

            BeforeCS = objReports.FormFields.Depreciable_DepreciableBasis * BuildingAccumDepPercent;
            BeforeCS = parseFloat((BeforeCS).toFixed(11));

            netBeforeCS = objReports.FormFields.Depreciable_DepreciableBasis - BeforeCS;
            // netBeforeCS = Math.Round(netBeforeCS, 11);

            let afterCS: number = objReports.CalculativeFields.dep39 * BuildingAccumDepPercent;
            let DepPct15: number = this.DprFctrAccum(15, "HY", Math.round(objReports.FormFields.MonthBuilding), objReports.FormFields.YearBuilding, objReports.FormFields.MonthOfSale, Math.round(objReports.FormFields.YearOfSale), (Math.round(objReports.FormFields.YearOfSale) - objReports.FormFields.YearBuilding + 1), objReports.FormFields.chkBonusDepr);
            let Aftercs15: number = Total15yrs * DepPct15;

            let DepPct7: number = this.DprFctrAccum(7, "HY", Math.round(objReports.FormFields.MonthBuilding), objReports.FormFields.YearBuilding, objReports.FormFields.MonthOfSale, Math.round(objReports.FormFields.YearOfSale), (Math.round(objReports.FormFields.YearOfSale) - objReports.FormFields.YearBuilding + 1), objReports.FormFields.chkBonusDepr);
            let Aftercs7: number = Total7yrs * DepPct7;

            let DepPct5: number = this.DprFctrAccum(5, "HY", Math.round(objReports.FormFields.MonthBuilding), objReports.FormFields.YearBuilding, objReports.FormFields.MonthOfSale, Math.round(objReports.FormFields.YearOfSale), (Math.round(objReports.FormFields.YearOfSale) - objReports.FormFields.YearBuilding + 1), objReports.FormFields.chkBonusDepr);
            let Aftercs5: number = Total5yrs * DepPct5;

            let NetafterCs: number = NPV39Val - afterCS;

            if (!this.IsNumber(year15Sale)) {
                year15Sale = year15Sale.toUpperCase();
            }

            if (!this.IsNumber(year5Sale)) {
                year5Sale = year5Sale.toUpperCase();
            }

            if (!this.IsNumber(year7Sale)) {
                year7Sale = year7Sale.toUpperCase();
            }

            if (!this.IsNumber(year15Sale) && year15Sale == "B") {
                sp15withCS = Total15yrs - Aftercs15;
                value3 = sp15withCS;
            }
            else if (!this.IsNumber(year15Sale) && year15Sale == "C") {
                if (!objReports.FormFields.chkMidQuarter) {
                    sp15withCS = Total15yrs - ((Total15yrs * this.DprFctrAccum(15, "HYSL", Math.round(objReports.FormFields.MonthBuilding), objReports.FormFields.YearBuilding, objReports.FormFields.MonthOfSale, Math.round(objReports.FormFields.YearOfSale), (Math.round(objReports.FormFields.YearOfSale) - objReports.FormFields.YearBuilding + 1), objReports.FormFields.chkBonusDepr)));
                }
                else {
                    sp15withCS = Total15yrs - ((Total15yrs * this.DprFctrAccum(15, "MQSL", Math.round(objReports.FormFields.MonthBuilding), objReports.FormFields.YearBuilding, objReports.FormFields.MonthOfSale, Math.round(objReports.FormFields.YearOfSale), (Math.round(objReports.FormFields.YearOfSale) - objReports.FormFields.YearBuilding + 1), objReports.FormFields.chkBonusDepr)));
                }
                value3 = sp15withCS;
            }
            else {
                sp15withCS = parseFloat(year15Sale);
            }

            if (!this.IsNumber(year7Sale) && year7Sale == "B") {
                sp7withCS = Total7yrs - Aftercs7;
                value2 = sp7withCS;
            }
            else if (!this.IsNumber(year7Sale) && year7Sale == "C") {
                if (!objReports.FormFields.chkMidQuarter) {
                    sp7withCS = Total7yrs - ((Total7yrs * this.DprFctrAccum(7, "HYSL", Math.round(objReports.FormFields.MonthBuilding), objReports.FormFields.YearBuilding, objReports.FormFields.MonthOfSale, Math.round(objReports.FormFields.YearOfSale), (Math.round(objReports.FormFields.YearOfSale) - objReports.FormFields.YearBuilding + 1), objReports.FormFields.chkBonusDepr)));
                }
                else {
                    sp7withCS = Total7yrs - ((Total7yrs * this.DprFctrAccum(7, "MQSL", Math.round(objReports.FormFields.MonthBuilding), objReports.FormFields.YearBuilding, objReports.FormFields.MonthOfSale, Math.round(objReports.FormFields.YearOfSale), (Math.round(objReports.FormFields.YearOfSale) - objReports.FormFields.YearBuilding + 1), objReports.FormFields.chkBonusDepr)));
                }
                value2 = sp7withCS;
            }
            else {
                sp7withCS = parseFloat(year7Sale);
            }

            if (!this.IsNumber(year5Sale) && year5Sale == "B") {
                sp5withCS = Total5yrs - Aftercs5;
                value1 = sp5withCS;
            }
            else if (!this.IsNumber(year5Sale) && year5Sale == "C") {
                if (!objReports.FormFields.chkMidQuarter) {
                    sp5withCS = Total5yrs - ((Total5yrs * this.DprFctrAccum(5, "HYSL", Math.round(objReports.FormFields.MonthBuilding), objReports.FormFields.YearBuilding, objReports.FormFields.MonthOfSale, Math.round(objReports.FormFields.YearOfSale), (Math.round(objReports.FormFields.YearOfSale) - objReports.FormFields.YearBuilding + 1), objReports.FormFields.chkBonusDepr)));
                }
                else {
                    sp5withCS = Total5yrs - ((Total5yrs * this.DprFctrAccum(5, "MQSL", Math.round(objReports.FormFields.MonthBuilding), objReports.FormFields.YearBuilding, objReports.FormFields.MonthOfSale, Math.round(objReports.FormFields.YearOfSale), (Math.round(objReports.FormFields.YearOfSale) - objReports.FormFields.YearBuilding + 1), objReports.FormFields.chkBonusDepr)));
                }
                value1 = sp5withCS;
            }
            else {
                sp5withCS = parseFloat(year5Sale);
            }

            let DEPClac: number = objReports.FormFields.Depreciable_DepreciableBasis * BuildingAccumDepPercent;
            let BuildDep: number = NPV39Val * BuildingAccumDepPercent;
            //BuildDep = Math.Round( BuildDep, 11);
            let LandDep: number = Total15yrs * DepPct15;

            let propDep: number = (Total7yrs * DepPct7) + (Total5yrs * DepPct5);
            let ChangeDep: number = (BuildDep + LandDep + propDep) - DEPClac;
            let Netland: number = objReports.FormFields.Depreciable_DepreciableBasis - (objReports.FormFields.Depreciable_DepreciableBasis * BuildingAccumDepPercent);
            let TotalNet: number = objReports.FormFields.PurchasePriceOfLand + (NPV39Val - BuildDep) + (Total15yrs - LandDep) + ((Total7yrs + Total5yrs) - propDep);

            let ChangeNet: number = TotalNet - (objReports.FormFields.PurchasePriceOfLand + Netland);

            if (year7Sale == "B" || year7Sale == "C") {
                SellingBuild = objReports.FormFields.TotalSalesPrice - objReports.FormFields.SalesPriceOfLand - value1 - value2 - value3;
            }
            else {
                SellingBuild = objReports.FormFields.TotalSalesPrice - objReports.FormFields.SalesPriceOfLand - parseFloat(year5Sale) - parseFloat(year7Sale) - parseFloat(year15Sale);
            }

            if (year7Sale == "B" || year7Sale == "C") {
                SellingLand = value3;
            }
            else {
                SellingLand = parseFloat(year15Sale);
            }

            if (year7Sale == "B" || year7Sale == "C") {
                SellingProp = Math.round(value1 + value2);
            }
            else {
                SellingProp = parseFloat(year5Sale) + parseFloat(year7Sale);
            }

            let GainBuilding: number = (SellingBuild - (NPV39Val - BuildDep));

            let Gainland: number = SellingLand - (Total15yrs - LandDep);

            let GainProp: number = SellingProp - ((Total7yrs + Total5yrs) - propDep);

            let Gainwithstudy: number = (objReports.FormFields.SalesPriceOfLand - objReports.FormFields.PurchasePriceOfLand) + GainBuilding + Gainland + GainProp;

            let TotalGainBuilding: number = (objReports.FormFields.TotalSalesPrice - objReports.FormFields.SalesPriceOfLand) - Netland;

            let Gaintotal: number = (objReports.FormFields.SalesPriceOfLand - objReports.FormFields.PurchasePriceOfLand) + TotalGainBuilding;

            let GainChange: number = Gainwithstudy - Gaintotal;

            if (Gaintotal > 0) {
                SectionLand = 0.15 * (objReports.FormFields.SalesPriceOfLand - objReports.FormFields.PurchasePriceOfLand);
            }
            else {
                SectionLand = 0 * (objReports.FormFields.SalesPriceOfLand - objReports.FormFields.PurchasePriceOfLand);
            }

            if (Gaintotal > 0) {
                if (TotalGainBuilding < 0) {
                    SectionBuilding = TotalGainBuilding * 0.15;
                }
                else {
                    if (TotalGainBuilding > (objReports.FormFields.Depreciable_DepreciableBasis * BuildingAccumDepPercent)) {
                        SectionBuilding = 0.15 * (TotalGainBuilding - (objReports.FormFields.Depreciable_DepreciableBasis * BuildingAccumDepPercent));
                    }
                    else {
                        SectionBuilding = 0;
                    }
                }
            }
            else {
                if (TotalGainBuilding < 0) {
                    SectionBuilding = 0.35 * TotalGainBuilding;
                }
                else {
                    SectionBuilding = 0;
                }
            }

            let WSSectionLand: number = 0;
            if (Gainwithstudy > 0) {
                WSSectionLand = 0.15 * (objReports.FormFields.SalesPriceOfLand - objReports.FormFields.PurchasePriceOfLand);
            }
            else {
                WSSectionLand = 0.35 * (objReports.FormFields.SalesPriceOfLand - objReports.FormFields.PurchasePriceOfLand);
            }

            let WSSectionBuilding: number = 0;
            if (Gainwithstudy > 0) {
                if (GainBuilding < 0) {
                    WSSectionBuilding = 0.15 * GainBuilding;
                }
                else {
                    if ((GainBuilding) > (NPV39Val * BuildingAccumDepPercent)) {
                        WSSectionBuilding = 0.15 * (GainBuilding - (NPV39Val * BuildingAccumDepPercent));
                    }
                    else {
                        WSSectionBuilding = 0;
                    }
                }
            }
            else {
                if (GainBuilding < 0) {
                    WSSectionBuilding = 0.35 * GainBuilding;
                }
                else {
                    if ((GainBuilding) > (NPV39Val * BuildingAccumDepPercent)) {
                        WSSectionBuilding = 0.35 * (GainBuilding - (NPV39Val * BuildingAccumDepPercent));
                    }
                    else {
                        WSSectionBuilding = 0;
                    }
                }
            }

            let WSSectionland: number = 0;
            if (Gainwithstudy > 0) {
                if (Gainland < 0) {
                    WSSectionland = 0.15 * Gainland;
                }
                else {
                    if (Gainland > (Total15yrs * DepPct15)) {
                        WSSectionland = 0.15 * (Gainland - (Total15yrs * DepPct15));
                    }
                    else {
                        WSSectionland = 0;
                    }
                }
            }
            else {
                if (Gainland < 0) {
                    WSSectionland = 0.35 * Gainland;
                }
                else {
                    if (Gainland > (Total15yrs * DepPct15)) {
                        WSSectionland = 0.15 * (Gainland - (Total15yrs * DepPct15));
                    }
                    else {
                        WSSectionland = 0;
                    }
                }
            }

            let WSSectionProp: number = 0;
            if (Gainwithstudy > 0) {
                if (GainProp < 0) {
                    WSSectionProp = 0.15 * GainProp;
                }
                else {
                    if ((GainProp > (Total7yrs * DepPct7) + (Total5yrs * DepPct5))) {
                        WSSectionProp = 0.15 * (GainProp - ((Total7yrs * DepPct7) + (Total5yrs * DepPct5)));
                    }
                    else {
                        WSSectionProp = 0;
                    }
                }
            }
            else {
                if (GainProp < 0) {
                    WSSectionProp = 0.35 * GainProp;
                }
                else {
                    if ((GainProp > (Total7yrs * DepPct7) + (Total5yrs * DepPct5))) {
                        WSSectionProp = 0.15 * (GainProp - ((Total7yrs * DepPct7) + (Total5yrs * DepPct5)));
                    }
                    else {
                        WSSectionProp = 0;
                    }
                }
            }

            let SectionChange: number = ((WSSectionLand + WSSectionBuilding + WSSectionland + WSSectionProp) - (SectionLand + SectionBuilding));

            let UnrecapLand: number = 0;
            if (TotalGainBuilding > 0) {
                if (SectionBuilding > 0) {
                    UnrecapLand = 0.25 * (objReports.FormFields.Depreciable_DepreciableBasis * BuildingAccumDepPercent);
                }
                else {
                    UnrecapLand = 0.25 * TotalGainBuilding;
                }
            }
            else {
                UnrecapLand = 0;
            }

            let WSUnrecapBuild: number = 0;

            if (GainBuilding > 0) {
                if (WSSectionBuilding > 0) {
                    WSUnrecapBuild = 0.25 * (NPV39Val * BuildingAccumDepPercent);
                }
                else {
                    WSUnrecapBuild = 0.25 * GainBuilding;
                }
            }
            else {
                WSUnrecapBuild = 0;
            }

            if (Gainland > 0) {
                if (!objReports.FormFields.chkMidQuarter) {
                    LandAccumSL = Total15yrs * this.DprFctrAccum(15, "HYSL", Math.round(objReports.FormFields.MonthBuilding), objReports.FormFields.YearBuilding, objReports.FormFields.MonthOfSale, Math.round(objReports.FormFields.YearOfSale), (Math.round(objReports.FormFields.YearOfSale) - objReports.FormFields.YearBuilding + 1), objReports.FormFields.chkBonusDepr);
                }
                else {
                    LandAccumSL = Total15yrs * this.DprFctrAccum(15, "MQSL", Math.round(objReports.FormFields.MonthBuilding), objReports.FormFields.YearBuilding, objReports.FormFields.MonthOfSale, Math.round(objReports.FormFields.YearOfSale), (Math.round(objReports.FormFields.YearOfSale) - objReports.FormFields.YearBuilding + 1), objReports.FormFields.chkBonusDepr);
                }
                if (Gainland > LandDep) {
                    WSUnrecapLand = 0.25 * LandAccumSL;
                }
                else {
                    if ((Gainland > (LandDep - LandAccumSL))) {
                        WSUnrecapLand = 0.25 * (Gainland - LandDep - LandAccumSL);
                    }
                    else {
                        WSUnrecapLand = 0;
                    }
                }
            }
            else {
                WSUnrecapLand = 0;
            }

            if (Gainland > 0) {
                if (Gainland > LandDep - LandAccumSL) {
                    WSOdinaryrecap = 0.35 * (LandDep - LandAccumSL);
                }
                else {
                    WSOdinaryrecap = 0.35 * Gainland;
                }
            }
            else {
                WSOdinaryrecap = 0;
            }

            if (GainProp > 0) {
                if (WSSectionProp > 0) {
                    WSOdinarygain = 0.35 * propDep;
                }
                else {
                    WSOdinarygain = 0.35 * GainProp;
                }
            }
            else {
                WSOdinarygain = 0;
            }

            let WSTotaltax: number = 0;
            WSTotaltax = WSSectionLand + WSSectionBuilding + WSSectionland + WSSectionProp + WSUnrecapBuild + WSUnrecapLand + WSOdinaryrecap + WSOdinarygain;

            let Taxsavingtotal: number = 0.35 * DEPClac;
            let WSTaxsavingtotal: number = 0.35 * (BuildDep + LandDep + propDep);

            //#endregion


            //#region Assumptions
            for (let i = 1; i < 9; i++) {
                let obj = new AssumptionsCapitalGainsModel();

                switch (i) {
                    case 1:
                        obj.Assumptions = "Cost without CS";
                        obj.Land = objReports.FormFields.PurchasePriceOfLand;
                        obj.Building = objReports.FormFields.Depreciable_DepreciableBasis;
                        obj._15_LandImprov = undefined;
                        obj._7_PersonalProperty = undefined;
                        obj._5_PersonalProperty = undefined;
                        obj.Total = objReports.FormFields.PurchasePriceOfLand + objReports.FormFields.Depreciable_DepreciableBasis;
                        break;
                    case 2:
                        obj.Assumptions = "Cost with CS";
                        obj.Land = objReports.FormFields.PurchasePriceOfLand;
                        obj.Building = Build;
                        obj._15_LandImprov = Total15yrs;
                        obj._7_PersonalProperty = Total7yrs;
                        obj._5_PersonalProperty = Total5yrs;
                        obj.Total = COSTWithoutTotal;

                        break;
                    case 3:
                        obj.Assumptions = "Accum. deprec. before CS";
                        obj.Land = "N/A";
                        obj.Building = BeforeCS;
                        obj._15_LandImprov = "-";
                        obj._7_PersonalProperty = "-";
                        obj._5_PersonalProperty = "-";
                        obj.Total = BeforeCS;
                        break;
                    case 4:
                        obj.Assumptions = "Accum. deprec. after CS";
                        obj.Land = "N/A";
                        obj.Building = afterCS;
                        obj._15_LandImprov = Aftercs15;
                        obj._7_PersonalProperty = Aftercs7;
                        obj._5_PersonalProperty = Aftercs5;
                        obj.Total = afterCS + Aftercs15 + Aftercs7 + Aftercs5;
                        break;
                    case 5:
                        obj.Assumptions = "Net basis before CS";
                        obj.Land = objReports.FormFields.PurchasePriceOfLand;
                        obj.Building = netBeforeCS;
                        obj._15_LandImprov = "-";
                        obj._7_PersonalProperty = "-";
                        obj._5_PersonalProperty = "-";
                        obj.Total = objReports.FormFields.PurchasePriceOfLand + netBeforeCS;
                        break;
                    case 6:
                        obj.Assumptions = "Net basis after CS";
                        obj.Land = objReports.FormFields.PurchasePriceOfLand;
                        obj.Building = NetafterCs;
                        obj._15_LandImprov = Total15yrs - Aftercs15;
                        obj._7_PersonalProperty = Total7yrs - Aftercs7;
                        obj._5_PersonalProperty = Total5yrs - Aftercs5;
                        obj.Total = (objReports.FormFields.PurchasePriceOfLand + NetafterCs + (Total15yrs - Aftercs15) + (Total7yrs - Aftercs7) + (Total5yrs - Aftercs5));
                        break;
                    case 7:
                        obj.Assumptions = "Selling price without CS";
                        obj.Land = objReports.FormFields.SalesPriceOfLand;
                        obj.Building = objReports.FormFields.TotalSalesPrice - objReports.FormFields.SalesPriceOfLand;
                        obj._15_LandImprov = "-";
                        obj._7_PersonalProperty = "-";
                        obj._5_PersonalProperty = "-";
                        obj.Total = objReports.FormFields.TotalSalesPrice;
                        break;
                    case 8:
                        obj.Assumptions = "Selling price with CS";
                        obj.Land = objReports.FormFields.SalesPriceOfLand;
                        obj.Building = objReports.FormFields.TotalSalesPrice - objReports.FormFields.SalesPriceOfLand - value3 - value2 - value1;
                        obj._15_LandImprov = sp15withCS;
                        obj._7_PersonalProperty = sp7withCS;
                        obj._5_PersonalProperty = sp5withCS;
                        obj.Total = objReports.FormFields.TotalSalesPrice;
                        break;
                    default:
                        obj.Land = undefined;
                        obj.Building = undefined;
                        obj._15_LandImprov = undefined;
                        obj._7_PersonalProperty = undefined;
                        obj._5_PersonalProperty = undefined;
                        obj.Total = undefined;
                        break;
                }
                objReports.CapitalGains.Assumptions.push(obj);
            }
            //#endregion

            //#region Tax Consequence
            for (let i = 1; i < 12; i++) {
                let obj = new TaxConsequenceCapitalGainsModel();

                switch (i) {
                    case 1:
                        obj.TaxConsequence = "Cost";
                        obj.WOS_Land = objReports.FormFields.PurchasePriceOfLand;
                        obj.WOS_Building = objReports.FormFields.Depreciable_DepreciableBasis;
                        obj.WOS_LandImp = "-";
                        obj.WOS_PeRProp = "-";
                        obj.WOS_Total = objReports.FormFields.PurchasePriceOfLand + objReports.FormFields.Depreciable_DepreciableBasis;
                        obj.WS_Land = objReports.FormFields.PurchasePriceOfLand;
                        obj.WS_Building = NPV39Val;
                        obj.WS_LandImp = Total15yrs;
                        obj.WS_PerProp = Total7yrs + Total5yrs;
                        obj.WS_Total = objReports.FormFields.PurchasePriceOfLand + NPV39Val + Total15yrs + Total7yrs + Total5yrs;
                        obj.Change = 0;
                        break;
                    case 2:
                        obj.TaxConsequence = "Depreciation";
                        obj.WOS_Land = "-";
                        obj.WOS_Building = DEPClac;
                        obj.WOS_LandImp = "-";
                        obj.WOS_PeRProp = "-";
                        obj.WOS_Total = DEPClac;
                        obj.WS_Land = "-";
                        obj.WS_Building = BuildDep;
                        obj.WS_LandImp = LandDep;
                        obj.WS_PerProp = propDep;
                        obj.WS_Total = BuildDep + LandDep + propDep;
                        obj.Change = ChangeDep;
                        break;
                    case 3:
                        obj.TaxConsequence = "Net basis";
                        obj.WOS_Land = objReports.FormFields.PurchasePriceOfLand;
                        obj.WOS_Building = Netland;
                        obj.WOS_LandImp = "-";
                        obj.WOS_PeRProp = "-";
                        obj.WOS_Total = objReports.FormFields.PurchasePriceOfLand + Netland;
                        obj.WS_Land = objReports.FormFields.PurchasePriceOfLand;
                        obj.WS_Building = NPV39Val - BuildDep;
                        obj.WS_LandImp = Total15yrs - LandDep;
                        obj.WS_PerProp = (Total7yrs + Total5yrs) - propDep;
                        obj.WS_Total = TotalNet;
                        obj.Change = ChangeNet;
                        break;
                    case 4:
                        obj.TaxConsequence = "Selling price";
                        obj.WOS_Land = objReports.FormFields.SalesPriceOfLand;
                        obj.WOS_Building = objReports.FormFields.TotalSalesPrice - objReports.FormFields.SalesPriceOfLand;
                        obj.WOS_LandImp = "-";
                        obj.WOS_PeRProp = "-";
                        obj.WOS_Total = objReports.FormFields.TotalSalesPrice;
                        obj.WS_Land = objReports.FormFields.SalesPriceOfLand;
                        obj.WS_Building = SellingBuild;
                        obj.WS_LandImp = SellingLand;
                        obj.WS_PerProp = SellingProp;
                        obj.WS_Total = objReports.FormFields.TotalSalesPrice;
                        obj.Change = 0;
                        break;
                    case 5:
                        obj.TaxConsequence = "Total gain";
                        obj.WOS_Land = objReports.FormFields.SalesPriceOfLand - objReports.FormFields.PurchasePriceOfLand;
                        obj.WOS_Building = TotalGainBuilding;
                        obj.WOS_LandImp = "-";
                        obj.WOS_PeRProp = "-";
                        obj.WOS_Total = Gaintotal;
                        obj.WS_Land = objReports.FormFields.SalesPriceOfLand - objReports.FormFields.PurchasePriceOfLand;
                        obj.WS_Building = GainBuilding;
                        obj.WS_LandImp = Gainland;
                        obj.WS_PerProp = GainProp;
                        obj.WS_Total = Gainwithstudy;
                        obj.Change = GainChange;
                        break;
                    case 6:
                        obj.TaxConsequence = "Tax Liability:";
                        obj.WOS_Land = undefined;
                        obj.WOS_Building = undefined;
                        obj.WOS_LandImp = "-";
                        obj.WOS_PeRProp = "-";
                        obj.WOS_Total = undefined;
                        obj.WS_Land = undefined;
                        obj.WS_Building = undefined;
                        obj.WS_LandImp = undefined;
                        obj.WS_PerProp = undefined;
                        obj.WS_Total = undefined;
                        obj.Change = undefined;
                        break;
                    case 7:
                        obj.TaxConsequence = "Section 1231 *";
                        obj.WOS_Land = SectionLand;
                        obj.WOS_Building = SectionBuilding;
                        obj.WOS_LandImp = "-";
                        obj.WOS_PeRProp = "-";
                        obj.WOS_Total = SectionLand + SectionBuilding;
                        obj.WS_Land = WSSectionLand;
                        obj.WS_Building = WSSectionBuilding;
                        obj.WS_LandImp = WSSectionland;
                        obj.WS_PerProp = WSSectionProp;
                        obj.WS_Total = WSSectionLand + WSSectionBuilding + WSSectionland + WSSectionProp;
                        obj.Change = SectionChange;
                        break;
                    case 8:
                        obj.TaxConsequence = "Unrecap. 1250-25%";
                        obj.WOS_Land = undefined;
                        obj.WOS_Building = UnrecapLand;
                        obj.WOS_LandImp = "-";
                        obj.WOS_PeRProp = "N/A";
                        obj.WOS_Total = UnrecapLand;
                        obj.WS_Land = "N/A";
                        obj.WS_Building = WSUnrecapBuild;
                        obj.WS_LandImp = WSUnrecapLand;
                        obj.WS_PerProp = "-";
                        obj.WS_Total = WSUnrecapBuild + WSUnrecapLand;
                        obj.Change = (WSUnrecapBuild + WSUnrecapLand) - UnrecapLand;
                        break;
                    case 9:
                        obj.TaxConsequence = "Ordinary recap-35%";
                        obj.WOS_Land = "N/A";
                        obj.WOS_Building = "N/A";
                        obj.WOS_LandImp = "-";
                        obj.WOS_PeRProp = "-";
                        obj.WOS_Total = 0;
                        obj.WS_Land = "N/A";
                        obj.WS_Building = "N/A";
                        obj.WS_LandImp = WSOdinaryrecap;
                        obj.WS_PerProp = WSOdinarygain;
                        obj.WS_Total = WSOdinaryrecap + WSOdinarygain;
                        obj.Change = WSOdinaryrecap + WSOdinarygain;
                        break;
                    case 10:
                        obj.TaxConsequence = "";
                        obj.WOS_Land = undefined;
                        obj.WOS_Building = undefined;
                        obj.WOS_LandImp = undefined;
                        obj.WOS_PeRProp = "Total tax";
                        obj.WOS_Total = SectionLand + SectionBuilding + UnrecapLand;
                        obj.WS_Land = undefined;
                        obj.WS_Building = undefined;
                        obj.WS_LandImp = undefined;
                        obj.WS_PerProp = undefined;
                        obj.WS_Total = WSTotaltax;
                        obj.Change = WSTotaltax - (SectionLand + SectionBuilding + UnrecapLand);
                        break;
                    case 11:
                        obj.TaxConsequence = "";
                        obj.WOS_Land = undefined;
                        obj.WOS_Building = undefined;
                        obj.WOS_LandImp = undefined;
                        obj.WOS_PeRProp = "Tax savings from depreciation";
                        obj.WOS_Total = Taxsavingtotal;
                        obj.WS_Land = undefined;
                        obj.WS_Building = undefined;
                        obj.WS_LandImp = undefined;
                        obj.WS_PerProp = undefined;
                        obj.WS_Total = WSTaxsavingtotal;
                        obj.Change = WSTaxsavingtotal - Taxsavingtotal;
                        break;
                    default:
                        obj.TaxConsequence = "";
                        obj.WOS_Land = undefined;
                        obj.WOS_Building = undefined;
                        obj.WOS_LandImp = undefined;
                        obj.WOS_PeRProp = undefined;
                        obj.WOS_Total = undefined;
                        obj.WS_Land = undefined;
                        obj.WS_Building = undefined;
                        obj.WS_LandImp = undefined;
                        obj.WS_PerProp = undefined;
                        obj.WS_Total = undefined;
                        break;
                }
                objReports.CapitalGains.TaxConsequence.push(obj);
            }
            //#endregion

            objReports.CapitalGains.Lt_PreparedFor = objReports.FormFields.ClientInfo_Company;
            objReports.CapitalGains.Lt_Property = objReports.FormFields.PropertyInfo_AditionalDescription;
            objReports.CapitalGains.Lt_PreparedBy = objReports.FormFields.OConnorInfo_PreparedBy;
            objReports.CapitalGains.Lt_Date = objReports.FormFields.OConnorInfo_ReportDate;
            objReports.CapitalGains.Rt_PurchaseDate = objReports.FormFields.MonthBuilding + "/" + objReports.FormFields.YearBuilding;
            objReports.CapitalGains.Rt_PurchasePrice = objReports.FormFields.PurchasePriceOfLand + objReports.FormFields.Depreciable_DepreciableBasis;
            objReports.CapitalGains.Rt_SaleDate = objReports.FormFields.MonthOfSale + "/" + objReports.FormFields.YearOfSale;
            objReports.CapitalGains.Rt_SalePrice = objReports.FormFields.TotalSalesPrice;

            objReports.CapitalGains.SavingsFromCostSegregation = Math.round((WSTaxsavingtotal - Taxsavingtotal) - (WSTotaltax - (SectionLand + SectionBuilding + UnrecapLand)));

            return objReports;

        } catch (error) {
            this.ApiClicnt.EventLog("getCommon_CapitalGainsdata", "Error", error);
            alert(error.message);
            return undefined;
        }
    }

    public getCommon_YieldData(objReports: ReportsModel) {

        let CapRate: number = objReports.FormFields.CapRate;
        let ProjectedNOI: number = objReports.FormFields.Projected_NOI;
        try {
            if (CapRate == undefined) {
                CapRate = (objReports.FormFields.Projected_NOI / (objReports.FormFields.Depreciable_DepreciableBasis + objReports.FormFields.PurchasePriceOfLand)) * 100;
            }
            if (ProjectedNOI == undefined) {
                ProjectedNOI = (objReports.FormFields.Depreciable_DepreciableBasis + objReports.FormFields.PurchasePriceOfLand) * (objReports.FormFields.CapRate / 100);
            }

            let PurchasePrice2: number = 0;
            PurchasePrice2 = objReports.FormFields.Depreciable_DepreciableBasis + objReports.FormFields.PurchasePriceOfLand;

            let TaxableWithoutCost: number = 0;
            TaxableWithoutCost = ProjectedNOI - objReports.CalculativeFields.cumulativeValue;

            let TaxableWithCost: number = 0;
            TaxableWithCost = ProjectedNOI - objReports.CalculativeFields.FirstYearDepreciation;

            let TaxWithoutcost: number = 0;
            TaxWithoutcost = TaxableWithoutCost * (objReports.FormFields.TaxRate / 100);

            let Taxwithcost: number = 0;
            Taxwithcost = TaxableWithCost * (objReports.FormFields.TaxRate / 100);

            let Netwithoutcost: number = 0;
            Netwithoutcost = ProjectedNOI - TaxWithoutcost;

            let Netwithcost: number = 0;
            Netwithcost = ProjectedNOI - Taxwithcost;

            let YeildWithoutcost: number = 0;
            YeildWithoutcost = (Netwithoutcost / PurchasePrice2) * 100;

            let Yeildwithcost: number = 0;
            Yeildwithcost = (Netwithcost / PurchasePrice2) * 100;

            let Perchaseinyield: number = 0;
            Perchaseinyield = ((Yeildwithcost - YeildWithoutcost) / YeildWithoutcost) * 100;

            let Dollerinyield: number = 0;
            Dollerinyield = Netwithcost - Netwithoutcost;

            for (let i = 1; i <= 7; i++) {

                let objYieldList = new Yield_ListModel();

                switch (i) {
                    case 1:
                        objYieldList.Index = "NOI";
                        objYieldList.Without_CostSegregation = Math.round(ProjectedNOI);
                        objYieldList.With_CostSegregation = Math.round(ProjectedNOI);

                        break;
                    case 2:
                        objYieldList.Index = "Depreciation";
                        objYieldList.Without_CostSegregation = Math.round(objReports.CalculativeFields.cumulativeValue);
                        objYieldList.With_CostSegregation = Math.round(objReports.CalculativeFields.FirstYearDepreciation);
                        break;
                    case 3:
                        objYieldList.Index = "Taxable";
                        objYieldList.Without_CostSegregation = Math.round(TaxableWithoutCost);
                        objYieldList.With_CostSegregation = Math.round(TaxableWithCost);
                        break;
                    case 4:
                        objYieldList.Index = "Tax Rate";
                        objYieldList.Without_CostSegregation = Math.round(objReports.FormFields.TaxRate);
                        objYieldList.With_CostSegregation = Math.round(objReports.FormFields.TaxRate);
                        break;
                    case 5:
                        objYieldList.Index = "Tax";
                        objYieldList.Without_CostSegregation = Math.round(TaxWithoutcost);
                        objYieldList.With_CostSegregation = Math.round(Taxwithcost);
                        break;
                    case 6:
                        objYieldList.Index = "Net";
                        objYieldList.Without_CostSegregation = Math.round(Netwithoutcost);
                        objYieldList.With_CostSegregation = Math.round(Netwithcost);
                        break;
                    case 7:
                        objYieldList.Index = "Yield";
                        objYieldList.Without_CostSegregation = YeildWithoutcost.toFixed(2);
                        objYieldList.With_CostSegregation = Yeildwithcost.toFixed(2);
                        break;
                    default:
                        objYieldList.Index = undefined;
                        objYieldList.Without_CostSegregation = undefined;
                        objYieldList.With_CostSegregation = undefined;
                        break;
                }
                objReports.Yield.YieldList.push(objYieldList);
            }

            objReports.Yield.Lt_CompanyName = "";
            objReports.Yield.Lt_Address = objReports.FormFields.OConnorInfo_Address;
            objReports.Yield.Lt_City = objReports.FormFields.OConnorInfo_City;
            objReports.Yield.Lt_State = objReports.FormFields.OConnorInfo_State;
            objReports.Yield.Lt_Zip = objReports.FormFields.OConnorInfo_Zip;
            objReports.Yield.Lt_PhoneNo = objReports.FormFields.OConnorInfo_Phone;
            objReports.Yield.Date = objReports.FormFields.OConnorInfo_ReportDate;
            objReports.Yield.Rt_PreparedFor_Name = objReports.FormFields.ClientInfo_ContactName;
            objReports.Yield.Rt_PreparedFor_Company = objReports.FormFields.ClientInfo_Company;
            objReports.Yield.Rt_Property_Address = objReports.FormFields.PropertyInfo_PropertyAddress;
            objReports.Yield.Rt_Property_State = objReports.FormFields.PropertyInfo_City + objReports.FormFields.PropertyInfo_State + objReports.FormFields.PropertyInfo_Zip;
            objReports.Yield.Rt_Property_Extra = objReports.FormFields.PropertyInfo_AditionalDescription;
            objReports.Yield.Rt_PreparedBy_Name = objReports.FormFields.OConnorInfo_PreparedBy;

            objReports.Yield.PurchasePrice = Math.round(objReports.FormFields.Depreciable_DepreciableBasis + objReports.FormFields.PurchasePriceOfLand);
            objReports.Yield.CapRate = CapRate;
            objReports.Yield.NetOperatingIncome = Math.round(ProjectedNOI);
            objReports.Yield.TaxYear = Math.round(objReports.FormFields.YearStudyApplied);
            objReports.Yield.PercentageIncreaseInYield = Perchaseinyield;
            objReports.Yield.DollarIncreaseInYield = Math.round(Dollerinyield);

            return objReports;
        } catch (error) {
            this.ApiClicnt.EventLog("getCommon_YieldData", "Error", error);
            alert(error.message);
            return undefined;
        }
    }
    //#endregion


    public UseMidQuarterValues(WhichQuarter: number, objApplicationConstants = undefined, propType: string = "") {

        let ApplicationConstants = new ApplicationConstantsModel();
        if (objApplicationConstants !== undefined) {
            ApplicationConstants = objApplicationConstants;
        }

        //#region switch Case
        switch (WhichQuarter) {
            case 1:
                if (propType.toLowerCase() == "commercial31.5") {
                    ApplicationConstants.f5y1 = 0;
                } else {
                    ApplicationConstants.f5y1 = 0.35;
                }
                ApplicationConstants.f5y2 = 0.26;
                ApplicationConstants.f5y3 = 0.156;
                ApplicationConstants.f5y4 = 0.1101;
                ApplicationConstants.f5y5 = 0.1101;
                ApplicationConstants.f5y6 = 0.0138;

                ApplicationConstants.f7y1 = 0.25;
                ApplicationConstants.f7y2 = 0.2143;
                ApplicationConstants.f7y3 = 0.1531;
                ApplicationConstants.f7y4 = 0.1093;
                ApplicationConstants.f7y5 = 0.0875;
                ApplicationConstants.f7y6 = 0.0874;
                ApplicationConstants.f7y7 = 0.0875;
                ApplicationConstants.f7y8 = 0.0109;

                ApplicationConstants.f15y1 = 0.0875;
                ApplicationConstants.f15y2 = 0.0913;
                ApplicationConstants.f15y3 = 0.0821;
                ApplicationConstants.f15y4 = 0.0739;
                ApplicationConstants.f15y5 = 0.0665;
                ApplicationConstants.f15y6 = 0.0599;
                ApplicationConstants.f15y7 = 0.059;
                ApplicationConstants.f15y8 = 0.0591;
                ApplicationConstants.f15y9 = 0.059;
                ApplicationConstants.f15y10 = 0.0591;
                ApplicationConstants.f15y11 = 0.059;
                ApplicationConstants.f15y12 = 0.0591;
                ApplicationConstants.f15y13 = 0.059;
                ApplicationConstants.f15y14 = 0.0591;
                ApplicationConstants.f15y15 = 0.059;
                ApplicationConstants.f15y16 = 0.0074;
                break;
            case 2:
                ApplicationConstants.f5y1 = 0.25;
                ApplicationConstants.f5y2 = 0.3;
                ApplicationConstants.f5y3 = 0.18;
                ApplicationConstants.f5y4 = 0.1137;
                ApplicationConstants.f5y5 = 0.1137;
                ApplicationConstants.f5y6 = 0.0426;

                ApplicationConstants.f7y1 = 0.1785;
                ApplicationConstants.f7y2 = 0.2347;
                ApplicationConstants.f7y3 = 0.1676;
                ApplicationConstants.f7y4 = 0.1197;
                ApplicationConstants.f7y5 = 0.0887;
                ApplicationConstants.f7y6 = 0.0887;
                ApplicationConstants.f7y7 = 0.0887;
                ApplicationConstants.f7y8 = 0.0334;

                ApplicationConstants.f15y1 = 0.0625;
                ApplicationConstants.f15y2 = 0.0938;
                ApplicationConstants.f15y3 = 0.0844;
                ApplicationConstants.f15y4 = 0.0759;
                ApplicationConstants.f15y5 = 0.0683;
                ApplicationConstants.f15y6 = 0.0615;
                ApplicationConstants.f15y7 = 0.0591;
                ApplicationConstants.f15y8 = 0.059;
                ApplicationConstants.f15y9 = 0.0591;
                ApplicationConstants.f15y10 = 0.059;
                ApplicationConstants.f15y11 = 0.0591;
                ApplicationConstants.f15y12 = 0.059;
                ApplicationConstants.f15y13 = 0.0591;
                ApplicationConstants.f15y14 = 0.059;
                ApplicationConstants.f15y15 = 0.0591;
                ApplicationConstants.f15y16 = 0.0221;
                break;
            case 3:
                ApplicationConstants.f5y1 = 0.15;
                ApplicationConstants.f5y2 = 0.34;
                ApplicationConstants.f5y3 = 0.204;
                ApplicationConstants.f5y4 = 0.1224;
                ApplicationConstants.f5y5 = 0.113;
                ApplicationConstants.f5y6 = 0.0706;

                ApplicationConstants.f7y1 = 0.1071;
                ApplicationConstants.f7y2 = 0.2551;
                ApplicationConstants.f7y3 = 0.1822;
                ApplicationConstants.f7y4 = 0.1302;
                ApplicationConstants.f7y5 = 0.093;
                ApplicationConstants.f7y6 = 0.0885;
                ApplicationConstants.f7y7 = 0.0886;
                ApplicationConstants.f7y8 = 0.0553;

                ApplicationConstants.f15y1 = 0.0375;
                ApplicationConstants.f15y2 = 0.0963;
                ApplicationConstants.f15y3 = 0.0866;
                ApplicationConstants.f15y4 = 0.078;
                ApplicationConstants.f15y5 = 0.0702;
                ApplicationConstants.f15y6 = 0.0631;
                ApplicationConstants.f15y7 = 0.059;
                ApplicationConstants.f15y8 = 0.059;
                ApplicationConstants.f15y9 = 0.0591;
                ApplicationConstants.f15y10 = 0.059;
                ApplicationConstants.f15y11 = 0.0591;
                ApplicationConstants.f15y12 = 0.059;
                ApplicationConstants.f15y13 = 0.0591;
                ApplicationConstants.f15y14 = 0.059;
                ApplicationConstants.f15y15 = 0.0591;
                ApplicationConstants.f15y16 = 0.0369;
                break;

            case 4:
                ApplicationConstants.f5y1 = 0.05;
                ApplicationConstants.f5y2 = 0.38;
                ApplicationConstants.f5y3 = 0.228;
                ApplicationConstants.f5y4 = 0.1368;
                ApplicationConstants.f5y5 = 0.1094;
                ApplicationConstants.f5y6 = 0.0958;

                ApplicationConstants.f7y1 = 0.0357;
                ApplicationConstants.f7y2 = 0.2755;
                ApplicationConstants.f7y3 = 0.1968;
                ApplicationConstants.f7y4 = 0.1406;
                ApplicationConstants.f7y5 = 0.1004;
                ApplicationConstants.f7y6 = 0.0873;
                ApplicationConstants.f7y7 = 0.0873;
                ApplicationConstants.f7y8 = 0.0764;

                ApplicationConstants.f15y1 = 0.0125;
                ApplicationConstants.f15y2 = 0.0988;
                ApplicationConstants.f15y3 = 0.0889;
                ApplicationConstants.f15y4 = 0.08;
                ApplicationConstants.f15y5 = 0.072;
                ApplicationConstants.f15y6 = 0.0648;
                ApplicationConstants.f15y7 = 0.059;
                ApplicationConstants.f15y8 = 0.059;
                ApplicationConstants.f15y9 = 0.059;
                ApplicationConstants.f15y10 = 0.0591;
                ApplicationConstants.f15y11 = 0.059;
                ApplicationConstants.f15y12 = 0.0591;
                ApplicationConstants.f15y13 = 0.059;
                ApplicationConstants.f15y14 = 0.0591;
                ApplicationConstants.f15y15 = 0.059;
                ApplicationConstants.f15y16 = 0.0517;
                break;
        }
        //#endregion

        return ApplicationConstants;
    }

    public UseBonusDeprValues(UserGivenvalue: number, objReports: ReportsModel) {

        UserGivenvalue = UserGivenvalue / 100;

        //#region  year
        objReports.CalculativeFields.yr7dep = Math.round(objReports.CalculativeFields.yr7dep * UserGivenvalue);
        objReports.CalculativeFields.yr5dep = Math.round(objReports.CalculativeFields.yr5dep * UserGivenvalue);
        objReports.CalculativeFields.yr15dep = Math.round(objReports.CalculativeFields.yr15dep * UserGivenvalue);
        if (UserGivenvalue == 1) {
            objReports.ApplicationConstants.f5y1 = 1;
            objReports.ApplicationConstants.f7y1 = 1;
            objReports.ApplicationConstants.f15y1 = 1;
            objReports.ApplicationConstants.f15y6 = 0;
            objReports.ApplicationConstants.f15y11 = 0;

            objReports.ApplicationConstants.f5y2 = 0;
            objReports.ApplicationConstants.f5y3 = 0;
            objReports.ApplicationConstants.f5y4 = 0;
            objReports.ApplicationConstants.f5y5 = 0;

            objReports.ApplicationConstants.f7y2 = 0;
            objReports.ApplicationConstants.f7y3 = 0;
            objReports.ApplicationConstants.f7y4 = 0;
            objReports.ApplicationConstants.f7y5 = 0;
            objReports.ApplicationConstants.f7y6 = 0;
            objReports.ApplicationConstants.f7y7 = 0;

            objReports.ApplicationConstants.f15y2 = 0;
            objReports.ApplicationConstants.f15y3 = 0;
            objReports.ApplicationConstants.f15y4 = 0;
            objReports.ApplicationConstants.f15y5 = 0;
            objReports.ApplicationConstants.f15y7 = 0;
            objReports.ApplicationConstants.f15y8 = 0;
            objReports.ApplicationConstants.f15y9 = 0;
            objReports.ApplicationConstants.f15y10 = 0;
            objReports.ApplicationConstants.f15y12 = 0;
            objReports.ApplicationConstants.f15y13 = 0;
            objReports.ApplicationConstants.f15y14 = 0;
            objReports.ApplicationConstants.f15y15 = 0;
            objReports.ApplicationConstants.f15y16 = 0;
        }
        else {
            objReports.ApplicationConstants.f5y1 = objReports.ApplicationConstants.f5y1 + (UserGivenvalue * 2);
            objReports.ApplicationConstants.f7y1 = objReports.ApplicationConstants.f7y1 + (UserGivenvalue * 2);
            objReports.ApplicationConstants.f5y1 = objReports.ApplicationConstants.f5y1 + (UserGivenvalue * 2);
        }

        //#endregion

        return objReports;
    }
    //#endregion



    //#region ADS
    public getADS_CommonCalculationFields(objReports: ReportsModel) {

        let AfterInflationFactor: number = 0;
        let YrFactorArray: number = 0;
        let dep9: number = 0;
        let dep12: number = 0;
        let dep20: number = 0;
        let dep30: number = 0;
        let dep31o5: number = 0;
        let dep40: number = 0;
        let depMax: number = 0;

        try {
            if (objReports.FormFields.PropertyType.toLowerCase() == "apartments") {
                //#region appartments
                objReports.ApplicationConstants.TenantImpPerSqFt = 0.3;
                objReports.ApplicationConstants.CarpetCost = 2;
                objReports.ApplicationConstants.SitePrepWorkCost = 0.2;
                objReports.ApplicationConstants.PavingCost = 2.5;
                objReports.ApplicationConstants.UtilitiesCost = 0.2;
                objReports.ApplicationConstants.AppliancesCost = 1000;
                objReports.ApplicationConstants.LandscapingCost = 0.15;

                if (objReports.FormFields.YearBuilding == 2007 || objReports.FormFields.YearBuilding >= 2021) {
                    AfterInflationFactor = 1;
                }
                else {
                    for (let i = 1987; i <= 2020; i++) {
                        if (i == objReports.FormFields.YearBuilding) {
                            //#region YearFactor
                            switch (i) {
                                case 2020:
                                    YrFactorArray = 0;
                                    break;
                                case 2019:
                                    YrFactorArray = 0;
                                    break;
                                case 2018:
                                    YrFactorArray = 0;
                                    break;
                                case 2017:
                                    YrFactorArray = 0;
                                    break;
                                case 2016:
                                    YrFactorArray = 0;
                                    break;
                                case 2015:
                                    YrFactorArray = 0;
                                    break;
                                case 2014:
                                    YrFactorArray = 0;
                                    break;
                                case 2013:
                                    YrFactorArray = 0;
                                    break;
                                case 2012:
                                    YrFactorArray = 0;
                                    break;
                                case 2011:
                                    YrFactorArray = 0;
                                    break;
                                case 2010:
                                    YrFactorArray = 0;
                                    break;
                                case 2009:
                                    YrFactorArray = 0;
                                    break;
                                case 2008:
                                    YrFactorArray = 0;
                                    break;
                                case 2007:
                                    YrFactorArray = 0;
                                    break;
                                case 2006:
                                    YrFactorArray = 0;
                                    break;
                                case 2005:
                                    YrFactorArray = 0.0051;
                                    break;
                                case 2004:
                                    YrFactorArray = 0.0168;
                                    break;
                                case 2003:
                                    YrFactorArray = 0.0293;
                                    break;
                                case 2002:
                                    YrFactorArray = 0.0382;
                                    break;
                                case 2001:
                                    YrFactorArray = 0.0498;
                                    break;
                                case 2000:
                                    YrFactorArray = 0.0562;
                                    break;
                                case 1999:
                                    YrFactorArray = 0.0733;
                                    break;
                                case 1998:
                                    YrFactorArray = 0.0869;
                                    break;
                                case 1997:
                                    YrFactorArray = 0.1013;
                                    break;
                                case 1996:
                                    YrFactorArray = 0.1207;
                                    break;
                                case 1995:
                                    YrFactorArray = 0.1301;
                                    break;
                                case 1994:
                                    YrFactorArray = 0.1468;
                                    break;
                                case 1993:
                                    YrFactorArray = 0.1621;
                                    break;
                                case 1992:
                                    YrFactorArray = 0.1894;
                                    break;
                                case 1991:
                                    YrFactorArray = 0.211;
                                    break;
                                case 1990:
                                    YrFactorArray = 0.2226;
                                    break;
                                case 1989:
                                    YrFactorArray = 0.2386;
                                    break;
                                case 1988:
                                    YrFactorArray = 0.2386;
                                    break;
                                case 1987:
                                    YrFactorArray = 0.2386;
                                    break;
                            }
                            //#endregion

                            AfterInflationFactor = 1 - YrFactorArray;
                        }
                    }
                }
                objReports.FormFields.DiscountRate = objReports.FormFields.DiscountRate / 100;
                let AfterTaxStudy: number = objReports.FormFields.CostSegregationStudyFee * (1 - (objReports.FormFields.TaxRate / 100));  //AfterTaxCostofStudy
                objReports.FormFields.EstimatedPercentOfLand = objReports.FormFields.EstimatedPercentOfLand / 100;
                let PavementSqFt: number = objReports.FormFields.EstimatedPercentOfLand * objReports.FormFields.LandSquareFootage;
                dep9 = (objReports.FormFields.Flooring * objReports.ApplicationConstants.CarpetCost) + (objReports.FormFields.Flooring * objReports.ApplicationConstants.TenantImpPerSqFt) + (objReports.FormFields.NumberOfUnitsWithAppliances * objReports.ApplicationConstants.AppliancesCost);
                dep9 = Math.round(dep9 * AfterInflationFactor);   //dep9 calc
                dep12 = 0; //dep12 calc
                dep20 = 0;
                if (objReports.FormFields.NumberOfStories !== undefined && objReports.FormFields.Building !== undefined && objReports.FormFields.NumberOfStories > 0 && objReports.FormFields.Building > 0) {
                    objReports.ApplicationConstants.LandscapingCost = 2;
                    objReports.FormFields.Building = objReports.FormFields.Building / objReports.FormFields.NumberOfStories;
                    objReports.FormFields.LandscapingSquareFootage = objReports.FormFields.LandSquareFootage - PavementSqFt - objReports.FormFields.Building;
                    dep20 = Math.round((objReports.FormFields.LandSquareFootage * objReports.ApplicationConstants.SitePrepWorkCost) + (PavementSqFt * objReports.ApplicationConstants.PavingCost) + (objReports.FormFields.LandscapingSquareFootage * objReports.ApplicationConstants.LandscapingCost) + (objReports.FormFields.LandSquareFootage * objReports.ApplicationConstants.UtilitiesCost));
                } else {
                    objReports.FormFields.Building = 0;
                    objReports.FormFields.NumberOfStories = 0;
                    objReports.FormFields.LandscapingSquareFootage = 0;
                    dep20 = Math.round((objReports.FormFields.LandSquareFootage * objReports.ApplicationConstants.SitePrepWorkCost) + (PavementSqFt * objReports.ApplicationConstants.PavingCost) + (objReports.FormFields.LandSquareFootage * objReports.ApplicationConstants.LandscapingCost) + (objReports.FormFields.LandSquareFootage * objReports.ApplicationConstants.UtilitiesCost));
                }
                dep20 = Math.round(dep20 * AfterInflationFactor);  //dep20 calc

                dep30 = objReports.FormFields.Depreciable_DepreciableBasis - dep9 - dep12 - dep20;
                depMax = dep30;
                objReports.CalculativeFields._4th_depYearMaxValue = 30;
                //#endregion
            } else if (objReports.FormFields.PropertyType.toLowerCase() == "commercial31.5") {
                //#region commercial31o5
                let TenantImpPerSqFt: number = 1.5;
                let CarpetCost: number = 2.5;
                let SitePrepWorkCost: number = 0.25;
                let PavingCost: number = 2.5;
                let UtilitiesCost: number = 0.2;
                let LandscapingCost: number = 0.15;
                let PavingPercent: number = objReports.FormFields.EstimatedPercentOfLand / 100;

                //#region YrFactor
                if (objReports.FormFields.YearBuilding == 2007 || objReports.FormFields.YearBuilding >= 2021) {
                    AfterInflationFactor = 1;
                }
                else {
                    for (let i = 1987; i <= 2020; i++) {
                        if (i == objReports.FormFields.YearBuilding) {
                            //#region YearFactor
                            switch (i) {
                                case 2020:
                                    YrFactorArray = 0;
                                    break;
                                case 2019:
                                    YrFactorArray = 0;
                                    break;
                                case 2018:
                                    YrFactorArray = 0;
                                    break;
                                case 2017:
                                    YrFactorArray = 0;
                                    break;
                                case 2016:
                                    YrFactorArray = 0;
                                    break;
                                case 2015:
                                    YrFactorArray = 0;
                                    break;
                                case 2014:
                                    YrFactorArray = 0;
                                    break;
                                case 2013:
                                    YrFactorArray = 0;
                                    break;
                                case 2012:
                                    YrFactorArray = 0;
                                    break;
                                case 2011:
                                    YrFactorArray = 0;
                                    break;
                                case 2010:
                                    YrFactorArray = 0;
                                    break;
                                case 2009:
                                    YrFactorArray = 0;
                                    break;
                                case 2008:
                                    YrFactorArray = 0;
                                    break;
                                case 2007:
                                    YrFactorArray = 0;
                                    break;
                                case 2006:
                                    YrFactorArray = 0;
                                    break;
                                case 2005:
                                    YrFactorArray = 0.0051;
                                    break;
                                case 2004:
                                    YrFactorArray = 0.0168;
                                    break;
                                case 2003:
                                    YrFactorArray = 0.0293;
                                    break;
                                case 2002:
                                    YrFactorArray = 0.0382;
                                    break;
                                case 2001:
                                    YrFactorArray = 0.0498;
                                    break;
                                case 2000:
                                    YrFactorArray = 0.0562;
                                    break;
                                case 1999:
                                    YrFactorArray = 0.0733;
                                    break;
                                case 1998:
                                    YrFactorArray = 0.0869;
                                    break;
                                case 1997:
                                    YrFactorArray = 0.1013;
                                    break;
                                case 1996:
                                    YrFactorArray = 0.1207;
                                    break;
                                case 1995:
                                    YrFactorArray = 0.1301;
                                    break;
                                case 1994:
                                    YrFactorArray = 0.1468;
                                    break;
                                case 1993:
                                    YrFactorArray = 0.1621;
                                    break;
                                case 1992:
                                    YrFactorArray = 0.1894;
                                    break;
                                case 1991:
                                    YrFactorArray = 0.211;
                                    break;
                                case 1990:
                                    YrFactorArray = 0.2226;
                                    break;
                                case 1989:
                                    YrFactorArray = 0.2386;
                                    break;
                                case 1988:
                                    YrFactorArray = 0.2386;
                                    break;
                                case 1987:
                                    YrFactorArray = 0.2386;
                                    break;
                            }
                            //#endregion

                            AfterInflationFactor = 1 - YrFactorArray;
                        }
                    }
                }
                //#endregion

                //#region dep Calc
                objReports.FormFields.DiscountRate = objReports.FormFields.DiscountRate / 100;
                let PavementSqFt: number = Math.round(PavingPercent * objReports.FormFields.LandSquareFootage);
                dep9 = (objReports.FormFields.Flooring * CarpetCost) + (objReports.FormFields.Flooring * TenantImpPerSqFt);
                dep9 = Math.round(Math.round(dep9) * AfterInflationFactor);

                if (objReports.FormFields.NumberOfStories !== undefined && objReports.FormFields.Building !== undefined && objReports.FormFields.NumberOfStories > 0 && objReports.FormFields.Building > 0) {
                    LandscapingCost = 2;
                    objReports.FormFields.Building = objReports.FormFields.Building / objReports.FormFields.NumberOfStories;
                    objReports.FormFields.LandscapingSquareFootage = objReports.FormFields.LandSquareFootage - PavementSqFt - objReports.FormFields.Building;
                    dep20 = (objReports.FormFields.LandSquareFootage * SitePrepWorkCost) + (PavementSqFt * PavingCost) + (objReports.FormFields.LandscapingSquareFootage * LandscapingCost) + (objReports.FormFields.LandSquareFootage * UtilitiesCost);
                }
                else {
                    objReports.FormFields.NumberOfStories = 0;
                    objReports.FormFields.Building = 0;
                    objReports.FormFields.LandscapingSquareFootage = 0;
                    dep20 = (objReports.FormFields.LandSquareFootage * SitePrepWorkCost) + (PavementSqFt * PavingCost) + (objReports.FormFields.LandSquareFootage * LandscapingCost) + (objReports.FormFields.LandSquareFootage * UtilitiesCost);

                }
                dep20 = Math.round(dep20 * AfterInflationFactor);  //dep20 calc


                dep31o5 = objReports.FormFields.Depreciable_DepreciableBasis - dep9 - dep12 - dep20;
                //#endregion

                depMax = dep31o5;
                objReports.CalculativeFields._4th_depYearMaxValue = 31.5;
                //#endregion
            }
            else if (objReports.FormFields.PropertyType.toLowerCase() == "commercial") {
                //#region commercial
                let TenantImpPerSqFt: number = 1.5;
                let CarpetCost: number = 2.5;
                let LandscapingCost: number = 0.15;
                let PavementSqFt: number = 0;
                let PavingPercent: number = objReports.FormFields.EstimatedPercentOfLand / 100;
                let SitePrepWorkCost: number = 0.25;
                let PavingCost: number = 2.5;
                let UtilitiesCost: number = 0.2;

                //#region 
                if (objReports.FormFields.YearBuilding == 2007 || objReports.FormFields.YearBuilding >= 2021) {
                    AfterInflationFactor = 1;
                }
                else {
                    for (let i = 1987; i <= 2020; i++) {
                        if (i == objReports.FormFields.YearBuilding) {
                            //#region YearFactor
                            switch (i) {
                                case 2020:
                                    YrFactorArray = 0;
                                    break;
                                case 2019:
                                    YrFactorArray = 0;
                                    break;
                                case 2018:
                                    YrFactorArray = 0;
                                    break;
                                case 2017:
                                    YrFactorArray = 0;
                                    break;
                                case 2016:
                                    YrFactorArray = 0;
                                    break;
                                case 2015:
                                    YrFactorArray = 0;
                                    break;
                                case 2014:
                                    YrFactorArray = 0;
                                    break;
                                case 2013:
                                    YrFactorArray = 0;
                                    break;
                                case 2012:
                                    YrFactorArray = 0;
                                    break;
                                case 2011:
                                    YrFactorArray = 0;
                                    break;
                                case 2010:
                                    YrFactorArray = 0;
                                    break;
                                case 2009:
                                    YrFactorArray = 0;
                                    break;
                                case 2008:
                                    YrFactorArray = 0;
                                    break;
                                case 2007:
                                    YrFactorArray = 0;
                                    break;
                                case 2006:
                                    YrFactorArray = 0;
                                    break;
                                case 2005:
                                    YrFactorArray = 0.0051;
                                    break;
                                case 2004:
                                    YrFactorArray = 0.0168;
                                    break;
                                case 2003:
                                    YrFactorArray = 0.0293;
                                    break;
                                case 2002:
                                    YrFactorArray = 0.0382;
                                    break;
                                case 2001:
                                    YrFactorArray = 0.0498;
                                    break;
                                case 2000:
                                    YrFactorArray = 0.0562;
                                    break;
                                case 1999:
                                    YrFactorArray = 0.0733;
                                    break;
                                case 1998:
                                    YrFactorArray = 0.0869;
                                    break;
                                case 1997:
                                    YrFactorArray = 0.1013;
                                    break;
                                case 1996:
                                    YrFactorArray = 0.1207;
                                    break;
                                case 1995:
                                    YrFactorArray = 0.1301;
                                    break;
                                case 1994:
                                    YrFactorArray = 0.1468;
                                    break;
                                case 1993:
                                    YrFactorArray = 0.1621;
                                    break;
                                case 1992:
                                    YrFactorArray = 0.1894;
                                    break;
                                case 1991:
                                    YrFactorArray = 0.211;
                                    break;
                                case 1990:
                                    YrFactorArray = 0.2226;
                                    break;
                                case 1989:
                                    YrFactorArray = 0.2386;
                                    break;
                                case 1988:
                                    YrFactorArray = 0.2386;
                                    break;
                                case 1987:
                                    YrFactorArray = 0.2386;
                                    break;
                            }
                            //#endregion

                            AfterInflationFactor = 1 - YrFactorArray;
                        }
                    }
                }
                //#endregion
                objReports.FormFields.DiscountRate = objReports.FormFields.DiscountRate / 100;
                PavementSqFt = PavingPercent * objReports.FormFields.LandSquareFootage;
                dep9 = (objReports.FormFields.Flooring * CarpetCost) + (objReports.FormFields.Flooring * TenantImpPerSqFt);
                dep9 = Math.round(dep9 * AfterInflationFactor);
                objReports.CalculativeFields.yr5dep = Math.round(dep9);


                if (objReports.FormFields.NumberOfStories !== undefined && objReports.FormFields.Building !== undefined && objReports.FormFields.NumberOfStories > 0 && objReports.FormFields.Building > 0) {
                    LandscapingCost = 2;
                    objReports.FormFields.Building = objReports.FormFields.Building / objReports.FormFields.NumberOfStories;
                    objReports.FormFields.LandscapingSquareFootage = objReports.FormFields.LandSquareFootage - PavementSqFt - objReports.FormFields.Building;
                    dep20 = (objReports.FormFields.LandSquareFootage * SitePrepWorkCost) + (PavementSqFt * PavingCost) + (objReports.FormFields.LandscapingSquareFootage * LandscapingCost) + (objReports.FormFields.LandSquareFootage * UtilitiesCost);
                }
                else {
                    dep20 = (objReports.FormFields.LandSquareFootage * SitePrepWorkCost) + (PavementSqFt * PavingCost) + (objReports.FormFields.LandSquareFootage * LandscapingCost) + (objReports.FormFields.LandSquareFootage * UtilitiesCost);
                }
                dep20 = Math.round(dep20 * AfterInflationFactor);  //dep20 calc

                dep40 = objReports.FormFields.Depreciable_DepreciableBasis - dep9 - dep12 - dep20;
                depMax = dep40;
                objReports.CalculativeFields._4th_depYearMaxValue = 40;
                //#endregion
            }
            else if (objReports.FormFields.PropertyType.toLowerCase() == "selfstorage") {
                //#region selfstorage
                let DoorsCost: number = 325;
                let ACCost: number = 500;
                let YrFactorArray: number = 0;
                let LandscapingCost: number = 0.05;
                let SitePrepWorkCost: number = 0.2;
                let PavementSqFt: number = 0;
                let Pavementpercent: number = 0;
                let PavingCost: number = 2.5;
                let UtilitiesCost: number = 0.2;

                Pavementpercent = objReports.FormFields.EstimatedPercentOfLand / 100;
                PavementSqFt = Pavementpercent * objReports.FormFields.LandSquareFootage;

                //#region AfterInflationFactor
                if (objReports.FormFields.YearBuilding == 2007 || objReports.FormFields.YearBuilding >= 2021) {
                    AfterInflationFactor = 1;
                }
                else {
                    for (let i = 1987; i <= 2020; i++) {
                        if (i == objReports.FormFields.YearBuilding) {
                            //#region YearFactor
                            switch (i) {
                                case 2020:
                                    YrFactorArray = 0;
                                    break;
                                case 2019:
                                    YrFactorArray = 0;
                                    break;
                                case 2018:
                                    YrFactorArray = 0;
                                    break;
                                case 2017:
                                    YrFactorArray = 0;
                                    break;
                                case 2016:
                                    YrFactorArray = 0;
                                    break;
                                case 2015:
                                    YrFactorArray = 0;
                                    break;
                                case 2014:
                                    YrFactorArray = 0;
                                    break;
                                case 2013:
                                    YrFactorArray = 0;
                                    break;
                                case 2012:
                                    YrFactorArray = 0;
                                    break;
                                case 2011:
                                    YrFactorArray = 0;
                                    break;
                                case 2010:
                                    YrFactorArray = 0;
                                    break;
                                case 2009:
                                    YrFactorArray = 0;
                                    break;
                                case 2008:
                                    YrFactorArray = 0;
                                    break;
                                case 2007:
                                    YrFactorArray = 0;
                                    break;
                                case 2006:
                                    YrFactorArray = 0;
                                    break;
                                case 2005:
                                    YrFactorArray = 0.0051;
                                    break;
                                case 2004:
                                    YrFactorArray = 0.0168;
                                    break;
                                case 2003:
                                    YrFactorArray = 0.0293;
                                    break;
                                case 2002:
                                    YrFactorArray = 0.0382;
                                    break;
                                case 2001:
                                    YrFactorArray = 0.0498;
                                    break;
                                case 2000:
                                    YrFactorArray = 0.0562;
                                    break;
                                case 1999:
                                    YrFactorArray = 0.0733;
                                    break;
                                case 1998:
                                    YrFactorArray = 0.0869;
                                    break;
                                case 1997:
                                    YrFactorArray = 0.1013;
                                    break;
                                case 1996:
                                    YrFactorArray = 0.1207;
                                    break;
                                case 1995:
                                    YrFactorArray = 0.1301;
                                    break;
                                case 1994:
                                    YrFactorArray = 0.1468;
                                    break;
                                case 1993:
                                    YrFactorArray = 0.1621;
                                    break;
                                case 1992:
                                    YrFactorArray = 0.1894;
                                    break;
                                case 1991:
                                    YrFactorArray = 0.211;
                                    break;
                                case 1990:
                                    YrFactorArray = 0.2226;
                                    break;
                                case 1989:
                                    YrFactorArray = 0.2386;
                                    break;
                                case 1988:
                                    YrFactorArray = 0.2386;
                                    break;
                                case 1987:
                                    YrFactorArray = 0.2386;
                                    break;
                            }
                            //#endregion

                            AfterInflationFactor = 1 - YrFactorArray;
                        }
                    }
                }
                //#endregion
                objReports.FormFields.DiscountRate = objReports.FormFields.DiscountRate / 100;
                dep9 = Math.round((objReports.FormFields.StorageAccessDoors * DoorsCost) + (objReports.FormFields.NumberOf_ACtons * ACCost));
                dep9 = Math.round(dep9 * AfterInflationFactor);
                objReports.CalculativeFields.yr5dep = Math.round(dep9);

                if (objReports.FormFields.NumberOfStories !== undefined && objReports.FormFields.Building !== undefined && objReports.FormFields.NumberOfStories > 0 && objReports.FormFields.Building > 0) {
                    LandscapingCost = 2;
                    objReports.FormFields.Building = objReports.FormFields.Building / objReports.FormFields.NumberOfStories;
                    objReports.FormFields.LandscapingSquareFootage = objReports.FormFields.LandSquareFootage - PavementSqFt - objReports.FormFields.Building;
                    dep20 = Math.round((objReports.FormFields.LandSquareFootage * SitePrepWorkCost) + (PavementSqFt * PavingCost) + (objReports.FormFields.LandscapingSquareFootage * LandscapingCost) + (objReports.FormFields.LandSquareFootage * UtilitiesCost));
                }
                else {
                    objReports.FormFields.Building = 0;
                    objReports.FormFields.NumberOfStories = 0;
                    objReports.FormFields.LandscapingSquareFootage = 0;
                    dep20 = Math.round((objReports.FormFields.LandSquareFootage * SitePrepWorkCost) + (PavementSqFt * PavingCost) + (objReports.FormFields.LandSquareFootage * LandscapingCost) + (objReports.FormFields.LandSquareFootage * UtilitiesCost));
                }
                dep20 = Math.round(dep20) * AfterInflationFactor;  //dep20 calc
                objReports.CalculativeFields.yr15dep = Math.round(dep20);

                dep40 = Math.round(objReports.FormFields.Depreciable_DepreciableBasis - objReports.CalculativeFields.yr5dep - dep12 - objReports.CalculativeFields.yr15dep);
                objReports.CalculativeFields.yr40dep = Math.round(dep40);
                depMax = dep40;
                objReports.CalculativeFields._4th_depYearMaxValue = 40;
                //#endregion
            }

            objReports.CalculativeFields.dep9 = dep9;
            objReports.CalculativeFields.dep12 = dep12;
            objReports.CalculativeFields.dep20 = dep20;
            objReports.CalculativeFields.dep30 = dep30;
            objReports.CalculativeFields.dep31o5 = dep31o5;
            objReports.CalculativeFields.dep40 = dep40;
            objReports.CalculativeFields.depMax = depMax;

            objReports.CalculativeFields._1st_depYearMaxValue = 9;
            objReports.CalculativeFields._2nd_depYearMaxValue = 12;
            objReports.CalculativeFields._3rd_depYearMaxValue = 20;
            objReports.CalculativeFields.IsADScalcualtion = objReports.FormFields.IsADScalculation;


            return objReports;

        } catch (error) {
            this.ApiClicnt.EventLog("getADS_CommonCalculationFields", "Error", error);
            alert(error.message);
            return undefined;
        }
    }

    public getADS_Specified_NPV_Inputs(objReports: ReportsModel) {

        let inputerrorflag: boolean = false;

        try {
            if ((objReports.FormFields.Specified_NPV9years === 0 && objReports.FormFields.Specified_NPV12years === 0 && objReports.FormFields.Specified_NPV20years === 0) && (objReports.FormFields.Specified_NPV9years_Percent === 0 && objReports.FormFields.Specified_NPV12years_Percent === 0 && objReports.FormFields.Specified_NPV20years_Percent === 0)) {
                // take current dep value
            } else {
                if ((objReports.FormFields.Specified_NPV9years_Percent * objReports.FormFields.Depreciable_DepreciableBasis) == objReports.FormFields.Specified_NPV9years && (objReports.FormFields.Specified_NPV12years * objReports.FormFields.Depreciable_DepreciableBasis) == objReports.FormFields.Specified_NPV12years_Percent && (objReports.FormFields.Specified_NPV20years * objReports.FormFields.Depreciable_DepreciableBasis) == objReports.FormFields.Specified_NPV20years_Percent) {
                    objReports.CalculativeFields.dep40 = objReports.FormFields.Depreciable_DepreciableBasis - objReports.FormFields.Specified_NPV9years - objReports.FormFields.Specified_NPV12years - objReports.FormFields.Specified_NPV20years;
                }
                if (objReports.FormFields.Specified_NPV9years_Percent == 0 && objReports.FormFields.Specified_NPV9years != 0) {
                    objReports.FormFields.Specified_NPV9years_Percent = objReports.FormFields.Specified_NPV9years / objReports.FormFields.Depreciable_DepreciableBasis;
                }
                else {
                    if (objReports.FormFields.Specified_NPV9years_Percent != 0 && objReports.FormFields.Specified_NPV9years == 0) {
                        objReports.FormFields.Specified_NPV9years = objReports.FormFields.Specified_NPV9years_Percent * objReports.FormFields.Depreciable_DepreciableBasis;
                    }
                }
                if (objReports.FormFields.Specified_NPV12years_Percent == 0 && objReports.FormFields.Specified_NPV12years != 0) {
                    objReports.FormFields.Specified_NPV12years_Percent = objReports.FormFields.Specified_NPV12years / objReports.FormFields.Depreciable_DepreciableBasis;
                }
                else {
                    if (objReports.FormFields.Specified_NPV12years_Percent != 0 && objReports.FormFields.Specified_NPV12years == 0) {
                        objReports.FormFields.Specified_NPV12years = objReports.FormFields.Specified_NPV12years_Percent * objReports.FormFields.Depreciable_DepreciableBasis;
                    }
                }
                if (objReports.FormFields.Specified_NPV20years_Percent == 0 && objReports.FormFields.Specified_NPV20years != 0) {
                    objReports.FormFields.Specified_NPV20years_Percent = objReports.FormFields.Specified_NPV20years / objReports.FormFields.Depreciable_DepreciableBasis;
                }
                else {
                    if (objReports.FormFields.Specified_NPV20years_Percent != 0 && objReports.FormFields.Specified_NPV20years == 0) {
                        objReports.FormFields.Specified_NPV20years = objReports.FormFields.Specified_NPV20years_Percent * objReports.FormFields.Depreciable_DepreciableBasis;
                    }
                }

                if ((Math.abs((objReports.FormFields.Specified_NPV20years_Percent * objReports.FormFields.Depreciable_DepreciableBasis) - objReports.FormFields.Specified_NPV20years) < 10) && (Math.abs((objReports.FormFields.Specified_NPV12years_Percent * objReports.FormFields.Depreciable_DepreciableBasis) - objReports.FormFields.Specified_NPV12years) < 10) && (Math.abs((objReports.FormFields.Specified_NPV9years_Percent * objReports.FormFields.Depreciable_DepreciableBasis) - objReports.FormFields.Specified_NPV9years) < 10)) {
                    objReports.FormFields.Specified_NPVMaxyears = objReports.FormFields.Depreciable_DepreciableBasis - objReports.FormFields.Specified_NPV9years - objReports.FormFields.Specified_NPV12years - objReports.FormFields.Specified_NPV20years
                    objReports.FormFields.Specified_NPVMaxyears_Percent = 1 - objReports.FormFields.Specified_NPV9years_Percent - objReports.FormFields.Specified_NPV12years_Percent - objReports.FormFields.Specified_NPV20years_Percent

                    if (objReports.FormFields.PropertyType.toLowerCase() == "apartments") {
                        objReports.CalculativeFields.dep30 = objReports.FormFields.Specified_NPVMaxyears;
                        objReports.CalculativeFields.depMax = objReports.CalculativeFields.dep30;
                    }
                    else if (objReports.FormFields.PropertyType.toLowerCase() == "commercial31.5") {
                        objReports.CalculativeFields.dep31o5 = objReports.FormFields.Specified_NPVMaxyears;
                        objReports.CalculativeFields.depMax = objReports.CalculativeFields.dep31o5;
                    }
                    else if (objReports.FormFields.PropertyType.toLowerCase() == "commercial" || objReports.FormFields.PropertyType.toLowerCase() == "selfstorage") {
                        objReports.CalculativeFields.dep40 = objReports.FormFields.Specified_NPVMaxyears;
                        objReports.CalculativeFields.depMax = objReports.CalculativeFields.dep40;
                    }

                    inputerrorflag = false;
                }
                else {
                    inputerrorflag = true;
                }
                if (inputerrorflag == true) {
                    alert("Error: Discrepancy in Optional NPV Inputs fields between the value and percentage. Please correct");
                }
                objReports.CalculativeFields.dep9 = objReports.FormFields.Specified_NPV9years;
                objReports.CalculativeFields.dep12 = objReports.FormFields.Specified_NPV12years;
                objReports.CalculativeFields.dep20 = objReports.FormFields.Specified_NPV20years;
            }
            return objReports;
        } catch (error) {
            this.ApiClicnt.EventLog("getADS_Specified_NPV_Inputs", "Error", error);
            alert(error.message);
            return undefined;
        }
    }


    //#region ADS Commercial Methods
    public getADS_Commercial_NPVdata(objReports: ReportsModel) {

        objReports.ApplicationConstants = this.getADS_Commercial_ApplicationConstants_Data();
        let ADSFlag: boolean = true;

        //#region Input Fields
        let WhichQuarter = 0;

        let Accum40Remainder = 0;
        let Accum20Remainder = 0;
        let Accum12Remainder = 0;
        let Accum9Remainder = 0;

        let total20 = 0;
        let total12 = 0;
        let total9 = 0;
        let total40 = 0;

        let tmpFloat = 0;
        let year40_value;
        let IP_cellvalue49_6 = 0;
        let IP_cellvalue50_6 = 0;
        let IP_cellvalue51_6 = 0;
        let IP_cellvalue52_6 = 0;
        let CostSegStartYear = objReports.FormFields.YearStudyApplied - objReports.FormFields.YearBuilding + 1;
        let AfterTaxStudy = objReports.FormFields.CostSegregationStudyFee * (1 - (objReports.FormFields.TaxRate / 100));
        let YearBuild: number = objReports.FormFields.YearBuilding;
        //#endregion

        objReports.CalculativeFields.yr40dep = objReports.CalculativeFields.dep40;
        objReports.CalculativeFields.yr12dep = objReports.CalculativeFields.dep12;
        objReports.CalculativeFields.yr20dep = objReports.CalculativeFields.dep20;
        objReports.CalculativeFields.yr9dep = objReports.CalculativeFields.dep9;

        let Calc9Remainder =Math.round(objReports.CalculativeFields.yr9dep);
        let Calc12Remainder = Math.round(objReports.CalculativeFields.yr12dep);
        let Calc20Remainder = Math.round(objReports.CalculativeFields.yr20dep);
        let Calc40Remainder = 0;

        let AdvisorFlag: boolean = true;

        try {
            //#region UseMidQuarter
            if (objReports.FormFields.chkMidQuarter == true) {
                if ((objReports.FormFields.MonthBuilding > 0) && (objReports.FormFields.MonthBuilding < 4)) {
                    WhichQuarter = 1;
                }
                else if ((objReports.FormFields.MonthBuilding > 3) && (objReports.FormFields.MonthBuilding < 7)) {
                    WhichQuarter = 2;
                }
                else if ((objReports.FormFields.MonthBuilding > 6) && (objReports.FormFields.MonthBuilding < 10)) {
                    WhichQuarter = 3;
                }
                else if ((objReports.FormFields.MonthBuilding > 9) && (objReports.FormFields.MonthBuilding < 13)) {
                    WhichQuarter = 4;
                }

                objReports.ApplicationConstants = this.UseADS_MidQuarterValues(WhichQuarter);
            }
            //#endregion

            //#region NPV-Commercial UseBonusDepr
            if (objReports.FormFields.chkBonusDepr == true) {
                objReports = this.UseADS_BonusDeprValues(objReports.FormFields.BonusDeprepreciationValue, objReports);
            }
            //#endregion


            //#region NPV_Commercial
            for (let i = 1; i <= 41; i++) {
                let objNPVList = new NPV_ListModel();

                //#region Year #
                objNPVList.YearNo = i;
                //#endregion

                //#region Year
                objNPVList.StraightLine_Year = YearBuild;
                YearBuild = YearBuild + 1;
                //#endregion

                //#region Annual

                if (i == 1) {
                    objNPVList.StraightLine_Annual = parseFloat((objReports.FormFields.Depreciable_DepreciableBasis / 40 * ((12 - objReports.FormFields.MonthBuilding + 0.5) / 12)).toFixed(2));
                }
                else if (i <= 40) {
                    objNPVList.StraightLine_Annual = parseFloat((objReports.FormFields.Depreciable_DepreciableBasis * 1 / 40).toFixed(2));
                }
                else if (i == 41) {
                    objNPVList.StraightLine_Annual = parseFloat((objReports.FormFields.Depreciable_DepreciableBasis / 40 * (objReports.FormFields.MonthBuilding - 0.5) / 12).toFixed(2));
                }

                //#endregion

                //#region Cumulative
                if (CostSegStartYear == i) {
                    let Annual: number = 0;
                    objReports.NPV.NPV_List.forEach(x => (Annual = Annual + Math.round(x.StraightLine_Annual)));

                    Annual += objNPVList.StraightLine_Annual;

                    objNPVList.StraightLine_Cumulative = Math.round(Annual);
                }
                //#endregion

                //#region 40 year
                if (CostSegStartYear == i) {
                    tmpFloat = objReports.CalculativeFields.yr40dep / 40 * ((12 - objReports.FormFields.MonthBuilding + 0.5) / 12);

                    if (i == 1) {
                        objNPVList.CostSeg_40Years = tmpFloat;
                    }
                    else if (i == 41) {
                        objNPVList.CostSeg_40Years = objReports.CalculativeFields.yr40dep;
                    }
                    else if (IP_cellvalue49_6 > 0) {
                        objNPVList.CostSeg_40Years = IP_cellvalue49_6;
                        Accum40Remainder = objReports.CalculativeFields.yr40dep - IP_cellvalue49_6;
                    }
                    else {
                        year40_value = tmpFloat + (objReports.CalculativeFields.yr40dep * 0.025641026 * (CostSegStartYear - 1));
                        objNPVList.CostSeg_40Years = year40_value;
                        Calc40Remainder = objReports.CalculativeFields.yr40dep - year40_value;
                    }
                }

                if (CostSegStartYear < i) {
                    if (i == 41) {
                        objNPVList.CostSeg_40Years = objReports.CalculativeFields.yr40dep / 40 * (objReports.FormFields.MonthBuilding - 0.5) / 12;
                    }

                    else {
                        objNPVList.CostSeg_40Years = (objReports.CalculativeFields.yr40dep * 0.025641026);
                    }

                    if ((IP_cellvalue49_6 > 0) && (Calc40Remainder > 0) && (tmpFloat > 0)) {
                        objNPVList.CostSeg_40Years = objNPVList.CostSeg_40Years * (Accum40Remainder / Calc40Remainder);
                    }
                }
                //#endregion

                //#region 20 YEAR
                if (CostSegStartYear == i) {
                    if (CostSegStartYear <= 20) {
                        switch (CostSegStartYear) {
                            case 1:
                                objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y1) * (objReports.CalculativeFields.yr20dep);
                                break;
                            case 2:
                                objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y1 + objReports.ApplicationConstants.f20y2) * (objReports.CalculativeFields.yr20dep);
                                break;
                            case 3:
                                objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y1 + objReports.ApplicationConstants.f20y2 + objReports.ApplicationConstants.f20y3) * (objReports.CalculativeFields.yr20dep);
                                break;
                            case 4:
                                objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y1 + objReports.ApplicationConstants.f20y2 + objReports.ApplicationConstants.f20y3 + objReports.ApplicationConstants.f20y4) * (objReports.CalculativeFields.yr20dep);
                                break;
                            case 5:
                                objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y1 + objReports.ApplicationConstants.f20y2 + objReports.ApplicationConstants.f20y3 + objReports.ApplicationConstants.f20y4 + objReports.ApplicationConstants.f20y5) * (objReports.CalculativeFields.yr20dep);
                                break;
                            case 6:
                                objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y1 + objReports.ApplicationConstants.f20y2 + objReports.ApplicationConstants.f20y3 + objReports.ApplicationConstants.f20y4 + objReports.ApplicationConstants.f20y5 + objReports.ApplicationConstants.f20y6) * (objReports.CalculativeFields.yr20dep);
                                break;
                            case 7:
                                objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y1 + objReports.ApplicationConstants.f20y2 + objReports.ApplicationConstants.f20y3 + objReports.ApplicationConstants.f20y4 + objReports.ApplicationConstants.f20y5 + objReports.ApplicationConstants.f20y6 + objReports.ApplicationConstants.f20y7) * (objReports.CalculativeFields.yr20dep);
                                break;
                            case 8:
                                objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y1 + objReports.ApplicationConstants.f20y2 + objReports.ApplicationConstants.f20y3 + objReports.ApplicationConstants.f20y4 + objReports.ApplicationConstants.f20y5 + objReports.ApplicationConstants.f20y6 + objReports.ApplicationConstants.f20y7 + objReports.ApplicationConstants.f20y8) * (objReports.CalculativeFields.yr20dep);
                                break;
                            case 9:
                                objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y1 + objReports.ApplicationConstants.f20y2 + objReports.ApplicationConstants.f20y3 + objReports.ApplicationConstants.f20y4 + objReports.ApplicationConstants.f20y5 + objReports.ApplicationConstants.f20y6 + objReports.ApplicationConstants.f20y7 + objReports.ApplicationConstants.f20y8 + objReports.ApplicationConstants.f20y9) * (objReports.CalculativeFields.yr20dep);
                                break;
                            case 10:
                                objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y1 + objReports.ApplicationConstants.f20y2 + objReports.ApplicationConstants.f20y3 + objReports.ApplicationConstants.f20y4 + objReports.ApplicationConstants.f20y5 + objReports.ApplicationConstants.f20y6 + objReports.ApplicationConstants.f20y7 + objReports.ApplicationConstants.f20y8 + objReports.ApplicationConstants.f20y9 + objReports.ApplicationConstants.f20y10) * (objReports.CalculativeFields.yr20dep);
                                break;
                            case 11:
                                objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y1 + objReports.ApplicationConstants.f20y2 + objReports.ApplicationConstants.f20y3 + objReports.ApplicationConstants.f20y4 + objReports.ApplicationConstants.f20y5 + objReports.ApplicationConstants.f20y6 + objReports.ApplicationConstants.f20y7 + objReports.ApplicationConstants.f20y8 + objReports.ApplicationConstants.f20y9 + objReports.ApplicationConstants.f20y10 + objReports.ApplicationConstants.f20y11) * (objReports.CalculativeFields.yr20dep);
                                break;
                            case 12:
                                objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y1 + objReports.ApplicationConstants.f20y2 + objReports.ApplicationConstants.f20y3 + objReports.ApplicationConstants.f20y4 + objReports.ApplicationConstants.f20y5 + objReports.ApplicationConstants.f20y6 + objReports.ApplicationConstants.f20y7 + objReports.ApplicationConstants.f20y8 + objReports.ApplicationConstants.f20y9 + objReports.ApplicationConstants.f20y10 + objReports.ApplicationConstants.f20y11 + objReports.ApplicationConstants.f20y12) * (objReports.CalculativeFields.yr20dep);
                                break;
                            case 13:
                                objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y1 + objReports.ApplicationConstants.f20y2 + objReports.ApplicationConstants.f20y3 + objReports.ApplicationConstants.f20y4 + objReports.ApplicationConstants.f20y5 + objReports.ApplicationConstants.f20y6 + objReports.ApplicationConstants.f20y7 + objReports.ApplicationConstants.f20y8 + objReports.ApplicationConstants.f20y9 + objReports.ApplicationConstants.f20y10 + objReports.ApplicationConstants.f20y11 + objReports.ApplicationConstants.f20y12 + objReports.ApplicationConstants.f20y13) * (objReports.CalculativeFields.yr20dep);
                                break;
                            case 14:
                                objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y1 + objReports.ApplicationConstants.f20y2 + objReports.ApplicationConstants.f20y3 + objReports.ApplicationConstants.f20y4 + objReports.ApplicationConstants.f20y5 + objReports.ApplicationConstants.f20y6 + objReports.ApplicationConstants.f20y7 + objReports.ApplicationConstants.f20y8 + objReports.ApplicationConstants.f20y9 + objReports.ApplicationConstants.f20y10 + objReports.ApplicationConstants.f20y11 + objReports.ApplicationConstants.f20y12 + objReports.ApplicationConstants.f20y13 + objReports.ApplicationConstants.f20y14) * (objReports.CalculativeFields.yr20dep);
                                break;
                            case 15:
                                objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y1 + objReports.ApplicationConstants.f20y2 + objReports.ApplicationConstants.f20y3 + objReports.ApplicationConstants.f20y4 + objReports.ApplicationConstants.f20y5 + objReports.ApplicationConstants.f20y6 + objReports.ApplicationConstants.f20y7 + objReports.ApplicationConstants.f20y8 + objReports.ApplicationConstants.f20y9 + objReports.ApplicationConstants.f20y10 + objReports.ApplicationConstants.f20y11 + objReports.ApplicationConstants.f20y12 + objReports.ApplicationConstants.f20y13 + objReports.ApplicationConstants.f20y14 + objReports.ApplicationConstants.f20y15) * (objReports.CalculativeFields.yr20dep);
                                break;
                            case 16:
                                objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y1 + objReports.ApplicationConstants.f20y2 + objReports.ApplicationConstants.f20y3 + objReports.ApplicationConstants.f20y4 + objReports.ApplicationConstants.f20y5 + objReports.ApplicationConstants.f20y6 + objReports.ApplicationConstants.f20y7 + objReports.ApplicationConstants.f20y8 + objReports.ApplicationConstants.f20y9 + objReports.ApplicationConstants.f20y10 + objReports.ApplicationConstants.f20y11 + objReports.ApplicationConstants.f20y12 + objReports.ApplicationConstants.f20y13 + objReports.ApplicationConstants.f20y14 + objReports.ApplicationConstants.f20y15 + objReports.ApplicationConstants.f20y16) * (objReports.CalculativeFields.yr20dep);
                                break;
                            case 17:
                                objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y1 + objReports.ApplicationConstants.f20y2 + objReports.ApplicationConstants.f20y3 + objReports.ApplicationConstants.f20y4 + objReports.ApplicationConstants.f20y5 + objReports.ApplicationConstants.f20y6 + objReports.ApplicationConstants.f20y7 + objReports.ApplicationConstants.f20y8 + objReports.ApplicationConstants.f20y9 + objReports.ApplicationConstants.f20y10 + objReports.ApplicationConstants.f20y11 + objReports.ApplicationConstants.f20y12 + objReports.ApplicationConstants.f20y13 + objReports.ApplicationConstants.f20y14 + objReports.ApplicationConstants.f20y15 + objReports.ApplicationConstants.f20y16 + objReports.ApplicationConstants.f20y17) * (objReports.CalculativeFields.yr20dep);
                                break;
                            case 18:
                                objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y1 + objReports.ApplicationConstants.f20y2 + objReports.ApplicationConstants.f20y3 + objReports.ApplicationConstants.f20y4 + objReports.ApplicationConstants.f20y5 + objReports.ApplicationConstants.f20y6 + objReports.ApplicationConstants.f20y7 + objReports.ApplicationConstants.f20y8 + objReports.ApplicationConstants.f20y9 + objReports.ApplicationConstants.f20y10 + objReports.ApplicationConstants.f20y11 + objReports.ApplicationConstants.f20y12 + objReports.ApplicationConstants.f20y13 + objReports.ApplicationConstants.f20y14 + objReports.ApplicationConstants.f20y15 + objReports.ApplicationConstants.f20y16 + objReports.ApplicationConstants.f20y17 + objReports.ApplicationConstants.f20y18) * (objReports.CalculativeFields.yr20dep);
                                break;
                            case 19:
                                objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y1 + objReports.ApplicationConstants.f20y2 + objReports.ApplicationConstants.f20y3 + objReports.ApplicationConstants.f20y4 + objReports.ApplicationConstants.f20y5 + objReports.ApplicationConstants.f20y6 + objReports.ApplicationConstants.f20y7 + objReports.ApplicationConstants.f20y8 + objReports.ApplicationConstants.f20y9 + objReports.ApplicationConstants.f20y10 + objReports.ApplicationConstants.f20y11 + objReports.ApplicationConstants.f20y12 + objReports.ApplicationConstants.f20y13 + objReports.ApplicationConstants.f20y14 + objReports.ApplicationConstants.f20y15 + objReports.ApplicationConstants.f20y16 + objReports.ApplicationConstants.f20y17 + objReports.ApplicationConstants.f20y18 + objReports.ApplicationConstants.f20y19) * (objReports.CalculativeFields.yr20dep);
                                break;
                            case 20:
                                objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y1 + objReports.ApplicationConstants.f20y2 + objReports.ApplicationConstants.f20y3 + objReports.ApplicationConstants.f20y4 + objReports.ApplicationConstants.f20y5 + objReports.ApplicationConstants.f20y6 + objReports.ApplicationConstants.f20y7 + objReports.ApplicationConstants.f20y8 + objReports.ApplicationConstants.f20y9 + objReports.ApplicationConstants.f20y10 + objReports.ApplicationConstants.f20y11 + objReports.ApplicationConstants.f20y12 + objReports.ApplicationConstants.f20y13 + objReports.ApplicationConstants.f20y14 + objReports.ApplicationConstants.f20y15 + objReports.ApplicationConstants.f20y16 + objReports.ApplicationConstants.f20y17 + objReports.ApplicationConstants.f20y18 + objReports.ApplicationConstants.f20y19 + objReports.ApplicationConstants.f20y20) * (objReports.CalculativeFields.yr20dep);
                                break;
                        }
                    }
                    else if (CostSegStartYear >= 21) {

                        objNPVList.CostSeg_20Years = 1 * (objReports.CalculativeFields.yr20dep);
                    }

                    if (objNPVList.CostSeg_20Years !== undefined) {
                        Calc20Remainder = Calc20Remainder - objNPVList.CostSeg_20Years;
                    }

                    if (IP_cellvalue50_6 > 0) {
                        objNPVList.CostSeg_20Years = IP_cellvalue50_6;
                        Accum20Remainder = objReports.CalculativeFields.yr20dep - objNPVList.CostSeg_20Years;
                    }
                }

                if (Calc20Remainder > 0) {
                    if (CostSegStartYear < i) {
                        switch (i) {
                            case 1:
                                objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y1) * (objReports.CalculativeFields.yr20dep);
                                break;
                            case 2:
                                objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y2) * (objReports.CalculativeFields.yr20dep);
                                break;
                            case 3:
                                objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y3) * (objReports.CalculativeFields.yr20dep);
                                break;
                            case 4:
                                objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y4) * (objReports.CalculativeFields.yr20dep);
                                break;
                            case 5:
                                objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y5) * (objReports.CalculativeFields.yr20dep);
                                break;
                            case 6:
                                objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y6) * (objReports.CalculativeFields.yr20dep);
                                break;
                            case 7:
                                objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y7) * (objReports.CalculativeFields.yr20dep);
                                break;
                            case 8:
                                objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y8) * (objReports.CalculativeFields.yr20dep);
                                break;
                            case 9:
                                objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y9) * (objReports.CalculativeFields.yr20dep);
                                break;
                            case 10:
                                objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y10) * (objReports.CalculativeFields.yr20dep);
                                break;
                            case 11:
                                objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y11) * (objReports.CalculativeFields.yr20dep);
                                break;
                            case 12:
                                objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y12) * (objReports.CalculativeFields.yr20dep);
                                break;
                            case 13:
                                objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y13) * (objReports.CalculativeFields.yr20dep);
                                break;
                            case 14:
                                objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y14) * (objReports.CalculativeFields.yr20dep);
                                break;
                            case 15:
                                objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y15) * (objReports.CalculativeFields.yr20dep);
                                break;
                            case 16:
                                objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y16) * (objReports.CalculativeFields.yr20dep);
                                break;
                            case 17:
                                objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y17) * (objReports.CalculativeFields.yr20dep);
                                break;
                            case 18:
                                objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y18) * (objReports.CalculativeFields.yr20dep);
                                break;
                            case 19:
                                objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y19) * (objReports.CalculativeFields.yr20dep);
                                break;
                            case 20:
                                objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y20) * (objReports.CalculativeFields.yr20dep);
                                break;
                            case 21:
                                objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y21) * (objReports.CalculativeFields.yr20dep);
                                break;

                        }

                        if ((IP_cellvalue50_6 > 0) && (Calc20Remainder > 0) && (objNPVList.CostSeg_20Years > 0)) {
                            objNPVList.CostSeg_20Years = (objNPVList.CostSeg_20Years * (Accum20Remainder / Calc20Remainder));
                        }
                    }
                }

                //#endregion

                //#region 12 Year
                if (CostSegStartYear == i) {
                    if (CostSegStartYear <= 12) {
                        switch (CostSegStartYear) {
                            case 1:
                                objNPVList.CostSeg_12Years = (objReports.ApplicationConstants.f12y1) * (objReports.CalculativeFields.yr12dep);
                                break;
                            case 2:
                                objNPVList.CostSeg_12Years = (objReports.ApplicationConstants.f12y1 + objReports.ApplicationConstants.f12y2) * (objReports.CalculativeFields.yr12dep);
                                break;
                            case 3:
                                objNPVList.CostSeg_12Years = (objReports.ApplicationConstants.f12y1 + objReports.ApplicationConstants.f12y2 + objReports.ApplicationConstants.f12y3) * (objReports.CalculativeFields.yr12dep);
                                break;
                            case 4:
                                objNPVList.CostSeg_12Years = (objReports.ApplicationConstants.f12y1 + objReports.ApplicationConstants.f12y2 + objReports.ApplicationConstants.f12y3 + objReports.ApplicationConstants.f12y4) * (objReports.CalculativeFields.yr12dep);
                                break;
                            case 5:
                                objNPVList.CostSeg_12Years = (objReports.ApplicationConstants.f12y1 + objReports.ApplicationConstants.f12y2 + objReports.ApplicationConstants.f12y3 + objReports.ApplicationConstants.f12y4 + objReports.ApplicationConstants.f12y5 * objReports.CalculativeFields.yr12dep);
                                break;
                            case 6:
                                objNPVList.CostSeg_12Years = (objReports.ApplicationConstants.f12y1 + objReports.ApplicationConstants.f12y2 + objReports.ApplicationConstants.f12y3 + objReports.ApplicationConstants.f12y4 + objReports.ApplicationConstants.f12y5 + objReports.ApplicationConstants.f12y6) * (objReports.CalculativeFields.yr12dep);
                                break;
                            case 7:
                                objNPVList.CostSeg_12Years = (objReports.ApplicationConstants.f12y1 + objReports.ApplicationConstants.f12y2 + objReports.ApplicationConstants.f12y3 + objReports.ApplicationConstants.f12y4 + objReports.ApplicationConstants.f12y5 + objReports.ApplicationConstants.f12y6 + objReports.ApplicationConstants.f12y7) * (objReports.CalculativeFields.yr12dep);
                                break;
                            case 8:
                                objNPVList.CostSeg_12Years = (objReports.ApplicationConstants.f12y1 + objReports.ApplicationConstants.f12y2 + objReports.ApplicationConstants.f12y3 + objReports.ApplicationConstants.f12y4 + objReports.ApplicationConstants.f12y5 + objReports.ApplicationConstants.f12y6 + objReports.ApplicationConstants.f12y7 + objReports.ApplicationConstants.f12y8) * (objReports.CalculativeFields.yr12dep);
                                break;
                            case 9:
                                objNPVList.CostSeg_12Years = (objReports.ApplicationConstants.f12y1 + objReports.ApplicationConstants.f12y2 + objReports.ApplicationConstants.f12y3 + objReports.ApplicationConstants.f12y4 + objReports.ApplicationConstants.f12y5 + objReports.ApplicationConstants.f12y6 + objReports.ApplicationConstants.f12y7 + objReports.ApplicationConstants.f12y8 + objReports.ApplicationConstants.f12y9) * (objReports.CalculativeFields.yr12dep);
                                break;
                            case 10:
                                objNPVList.CostSeg_12Years = (objReports.ApplicationConstants.f12y1 + objReports.ApplicationConstants.f12y2 + objReports.ApplicationConstants.f12y3 + objReports.ApplicationConstants.f12y4 + objReports.ApplicationConstants.f12y5 + objReports.ApplicationConstants.f12y6 + objReports.ApplicationConstants.f12y7 + objReports.ApplicationConstants.f12y8 + objReports.ApplicationConstants.f12y9 + objReports.ApplicationConstants.f12y10) * (objReports.CalculativeFields.yr12dep);
                                break;
                            case 11:
                                objNPVList.CostSeg_12Years = (objReports.ApplicationConstants.f12y1 + objReports.ApplicationConstants.f12y2 + objReports.ApplicationConstants.f12y3 + objReports.ApplicationConstants.f12y4 + objReports.ApplicationConstants.f12y5 + objReports.ApplicationConstants.f12y6 + objReports.ApplicationConstants.f12y7 + objReports.ApplicationConstants.f12y8 + objReports.ApplicationConstants.f12y9 + objReports.ApplicationConstants.f12y10 + objReports.ApplicationConstants.f12y11) * (objReports.CalculativeFields.yr12dep);
                                break;
                            case 12:
                                objNPVList.CostSeg_12Years = (objReports.ApplicationConstants.f12y1 + objReports.ApplicationConstants.f12y2 + objReports.ApplicationConstants.f12y3 + objReports.ApplicationConstants.f12y4 + objReports.ApplicationConstants.f12y5 + objReports.ApplicationConstants.f12y6 + objReports.ApplicationConstants.f12y7 + objReports.ApplicationConstants.f12y8 + objReports.ApplicationConstants.f12y9 + objReports.ApplicationConstants.f12y10 + objReports.ApplicationConstants.f12y11 + objReports.ApplicationConstants.f12y12) * (objReports.CalculativeFields.yr12dep);
                                break;
                        }
                    }
                    else if (CostSegStartYear > 13) {
                        // if (objReports.FormFields.chkBonusDepr == true) {
                        //     objReports.CalculativeFields.yr12dep = (objReports.CalculativeFields.yr12dep) * 2;
                        // }
                        objNPVList.CostSeg_12Years = 1 * objReports.CalculativeFields.yr12dep;
                    }

                    if (objNPVList.CostSeg_12Years != undefined) {
                        Calc12Remainder = Calc12Remainder - objNPVList.CostSeg_12Years;
                    }

                    if (IP_cellvalue51_6 > 0) {
                        objNPVList.CostSeg_12Years = IP_cellvalue51_6;
                    }
                }

                if (Calc12Remainder > 0) {
                    if (CostSegStartYear < i) {
                        switch (i) {
                            case 1:
                                objNPVList.CostSeg_12Years = (objReports.ApplicationConstants.f12y1) * (objReports.CalculativeFields.yr12dep);
                                break;
                            case 2:
                                objNPVList.CostSeg_12Years = (objReports.ApplicationConstants.f12y2) * (objReports.CalculativeFields.yr12dep);
                                break;
                            case 3:
                                objNPVList.CostSeg_12Years = (objReports.ApplicationConstants.f12y3) * (objReports.CalculativeFields.yr12dep);
                                break;
                            case 4:
                                objNPVList.CostSeg_12Years = (objReports.ApplicationConstants.f12y4) * (objReports.CalculativeFields.yr12dep);
                                break;
                            case 5:
                                objNPVList.CostSeg_12Years = (objReports.ApplicationConstants.f12y5) * (objReports.CalculativeFields.yr12dep);
                                break;
                            case 6:
                                objNPVList.CostSeg_12Years = (objReports.ApplicationConstants.f12y6) * (objReports.CalculativeFields.yr12dep);
                                break;
                            case 7:
                                objNPVList.CostSeg_12Years = (objReports.ApplicationConstants.f12y7) * (objReports.CalculativeFields.yr12dep);
                                break;
                            case 8:
                                objNPVList.CostSeg_12Years = (objReports.ApplicationConstants.f12y8) * (objReports.CalculativeFields.yr12dep);
                                break;
                            case 9:
                                objNPVList.CostSeg_12Years = (objReports.ApplicationConstants.f12y9) * (objReports.CalculativeFields.yr12dep);
                                break;
                            case 10:
                                objNPVList.CostSeg_12Years = (objReports.ApplicationConstants.f12y10) * (objReports.CalculativeFields.yr12dep);
                                break;
                            case 11:
                                objNPVList.CostSeg_12Years = (objReports.ApplicationConstants.f12y11) * (objReports.CalculativeFields.yr12dep);
                                break;
                            case 12:
                                objNPVList.CostSeg_12Years = (objReports.ApplicationConstants.f12y12) * (objReports.CalculativeFields.yr12dep);
                                break;
                            case 13:
                                objNPVList.CostSeg_12Years = (objReports.ApplicationConstants.f12y13) * (objReports.CalculativeFields.yr12dep);
                                break;
                        }
                        if ((IP_cellvalue51_6 > 0) && (Calc9Remainder > 0) && (objNPVList.CostSeg_12Years > 0)) {
                            objNPVList.CostSeg_12Years = objNPVList.CostSeg_12Years * (Accum12Remainder / Calc12Remainder);
                        }
                    }
                }
                //#endregion

                //#region 9 Year
                if (CostSegStartYear == i) {
                    if (CostSegStartYear <= 9) {
                        switch (CostSegStartYear) {
                            case 1:
                                objNPVList.CostSeg_9Years = (objReports.ApplicationConstants.f9y1) * (objReports.CalculativeFields.yr9dep);
                                break;
                            case 2:
                                objNPVList.CostSeg_9Years = (objReports.ApplicationConstants.f9y1 + objReports.ApplicationConstants.f9y2) * (objReports.CalculativeFields.yr9dep);
                                break;
                            case 3:
                                objNPVList.CostSeg_9Years = (objReports.ApplicationConstants.f9y1 + objReports.ApplicationConstants.f9y2 + objReports.ApplicationConstants.f9y3) * (objReports.CalculativeFields.yr9dep);
                                break;
                            case 4:
                                objNPVList.CostSeg_9Years = (objReports.ApplicationConstants.f9y1 + objReports.ApplicationConstants.f9y2 + objReports.ApplicationConstants.f9y3 + objReports.ApplicationConstants.f9y4) * (objReports.CalculativeFields.yr9dep);
                                break;
                            case 5:
                                objNPVList.CostSeg_9Years = (objReports.ApplicationConstants.f9y1 + objReports.ApplicationConstants.f9y2 + objReports.ApplicationConstants.f9y3 + objReports.ApplicationConstants.f9y4 + objReports.ApplicationConstants.f9y5) * (objReports.CalculativeFields.yr9dep);
                                break;
                            case 6:
                                objNPVList.CostSeg_9Years = (objReports.ApplicationConstants.f9y1 + objReports.ApplicationConstants.f9y2 + objReports.ApplicationConstants.f9y3 + objReports.ApplicationConstants.f9y4 + objReports.ApplicationConstants.f9y5 + objReports.ApplicationConstants.f9y6) * (objReports.CalculativeFields.yr9dep);
                                break;
                            case 7:
                                objNPVList.CostSeg_9Years = (objReports.ApplicationConstants.f9y1 + objReports.ApplicationConstants.f9y2 + objReports.ApplicationConstants.f9y3 + objReports.ApplicationConstants.f9y4 + objReports.ApplicationConstants.f9y5 + objReports.ApplicationConstants.f9y6 + objReports.ApplicationConstants.f9y7) * (objReports.CalculativeFields.yr9dep);
                                break;
                            case 8:
                                objNPVList.CostSeg_9Years = (objReports.ApplicationConstants.f9y1 + objReports.ApplicationConstants.f9y2 + objReports.ApplicationConstants.f9y3 + objReports.ApplicationConstants.f9y4 + objReports.ApplicationConstants.f9y5 + objReports.ApplicationConstants.f9y6 + objReports.ApplicationConstants.f9y7 + objReports.ApplicationConstants.f9y8) * (objReports.CalculativeFields.yr9dep);
                                break;
                            case 9:
                                objNPVList.CostSeg_9Years = (objReports.ApplicationConstants.f9y1 + objReports.ApplicationConstants.f9y2 + objReports.ApplicationConstants.f9y3 + objReports.ApplicationConstants.f9y4 + objReports.ApplicationConstants.f9y5 + objReports.ApplicationConstants.f9y6 + objReports.ApplicationConstants.f9y7 + objReports.ApplicationConstants.f9y8 + objReports.ApplicationConstants.f9y9) * (objReports.CalculativeFields.yr9dep);
                                break;
                        }
                    }
                    else if (CostSegStartYear >= 10) {
                        // if (objReports.FormFields.chkBonusDepr == true) {
                        //     objReports.CalculativeFields.yr9dep = (objReports.CalculativeFields.yr9dep) * 2;
                        // }
                        objNPVList.CostSeg_9Years = 1 * objReports.CalculativeFields.yr9dep;
                    }

                    if (objNPVList.CostSeg_9Years !== undefined) {
                        Calc9Remainder = Calc9Remainder - objNPVList.CostSeg_9Years;
                    }

                    if (IP_cellvalue52_6 > 0) {
                        objNPVList.CostSeg_9Years = IP_cellvalue52_6;
                        Accum9Remainder = objReports.CalculativeFields.yr9dep - objNPVList.CostSeg_9Years;
                    }
                }

                if (Calc9Remainder > 0) {
                    if (CostSegStartYear < i) {
                        switch (i) {
                            case 1:
                                objNPVList.CostSeg_9Years = (objReports.ApplicationConstants.f9y1) * (objReports.CalculativeFields.yr9dep);
                                break;
                            case 2:
                                objNPVList.CostSeg_9Years = (objReports.ApplicationConstants.f9y2) * (objReports.CalculativeFields.yr9dep);
                                break;
                            case 3:
                                objNPVList.CostSeg_9Years = (objReports.ApplicationConstants.f9y3) * (objReports.CalculativeFields.yr9dep);
                                break;
                            case 4:
                                objNPVList.CostSeg_9Years = (objReports.ApplicationConstants.f9y4) * (objReports.CalculativeFields.yr9dep);
                                break;
                            case 5:
                                objNPVList.CostSeg_9Years = (objReports.ApplicationConstants.f9y5) * (objReports.CalculativeFields.yr9dep);
                                break;
                            case 6:
                                objNPVList.CostSeg_9Years = (objReports.ApplicationConstants.f9y6) * (objReports.CalculativeFields.yr9dep);
                                break;
                            case 7:
                                objNPVList.CostSeg_9Years = (objReports.ApplicationConstants.f9y7) * (objReports.CalculativeFields.yr9dep);
                                break;
                            case 8:
                                objNPVList.CostSeg_9Years = (objReports.ApplicationConstants.f9y8) * (objReports.CalculativeFields.yr9dep);
                                break;
                            case 9:
                                objNPVList.CostSeg_9Years = (objReports.ApplicationConstants.f9y9) * (objReports.CalculativeFields.yr9dep);
                                break;
                            case 10:
                                objNPVList.CostSeg_9Years = (objReports.ApplicationConstants.f9y10) * (objReports.CalculativeFields.yr9dep);
                                break;
                        }

                        if ((IP_cellvalue52_6 > 0) && (Calc20Remainder > 0) && (objNPVList.CostSeg_9Years > 0)) {
                            objNPVList.CostSeg_9Years = objNPVList.CostSeg_9Years * (Accum9Remainder / Calc9Remainder);
                        }
                    }
                }
                //#endregion

                //#region Total
                if (CostSegStartYear <= i) {
                    if (objNPVList.CostSeg_20Years !== undefined) {
                        total20 = objNPVList.CostSeg_20Years;
                    }
                    else {
                        total20 = 0;
                    }

                    if (objNPVList.CostSeg_12Years !== undefined) {
                        total12 = objNPVList.CostSeg_12Years;
                    }
                    else {
                        total12 = 0;
                    }
                    if (objNPVList.CostSeg_9Years !== undefined) {
                        total9 = objNPVList.CostSeg_9Years;
                    }
                    else {
                        total9 = 0;
                    }

                    if (objNPVList.CostSeg_40Years !== undefined) {
                        total40 = objNPVList.CostSeg_40Years;
                    }
                    else {
                        total40 = 0;
                    }

                    objNPVList.CostSeg_Total = parseFloat((total20 + total12 + total9 + total40).toFixed(2));
                }
                //#endregion

                //#region Difference in Depreciation
                if (CostSegStartYear <= i) {
                    if (objNPVList.StraightLine_Cumulative !== undefined) {
                        let a: number = objNPVList.StraightLine_Cumulative;
                        if (a > 0) {
                            objNPVList.Difference_In_Depreciation = objNPVList.CostSeg_Total - objNPVList.StraightLine_Cumulative;
                        }
                        else {
                            objNPVList.Difference_In_Depreciation = objNPVList.CostSeg_Total - objNPVList.StraightLine_Annual;
                        }
                    }
                    else {
                        objNPVList.Difference_In_Depreciation = objNPVList.CostSeg_Total - objNPVList.StraightLine_Annual;
                    }
                }
                //#endregion

                //#region Tax savings at specified rate
                if (CostSegStartYear <= i) {
                    if (objNPVList.Difference_In_Depreciation !== undefined) {
                        let b: number = objNPVList.Difference_In_Depreciation;
                        if (b != 0) {
                            objNPVList.TaxSavingsAtSpecifiedRate = objNPVList.Difference_In_Depreciation * objReports.FormFields.TaxRate / 100;
                        }
                    }
                }
                //#endregion

                //#region Present value of tax savings
                if (CostSegStartYear <= i) {
                    if (objNPVList.TaxSavingsAtSpecifiedRate !== undefined) {
                        let TSAS: number = objNPVList.TaxSavingsAtSpecifiedRate;
                        if (TSAS != 0) {
                            switch (i) {
                                case 1:
                                    objNPVList.PresentValueOfTaxSavings = TSAS * (objReports.ApplicationConstants.pvts_1);
                                    break;
                                case 2:
                                    objNPVList.PresentValueOfTaxSavings = TSAS * (objReports.ApplicationConstants.pvts_2);
                                    break;
                                case 3:
                                    objNPVList.PresentValueOfTaxSavings = TSAS * (objReports.ApplicationConstants.pvts_3);
                                    break;
                                case 4:
                                    objNPVList.PresentValueOfTaxSavings = TSAS * (objReports.ApplicationConstants.pvts_4);
                                    break;
                                case 5:
                                    objNPVList.PresentValueOfTaxSavings = TSAS * (objReports.ApplicationConstants.pvts_5);
                                    break;
                                case 6:
                                    objNPVList.PresentValueOfTaxSavings = TSAS * (objReports.ApplicationConstants.pvts_6);
                                    break;
                                case 7:
                                    objNPVList.PresentValueOfTaxSavings = TSAS * (objReports.ApplicationConstants.pvts_7);
                                    break;
                                case 8:
                                    objNPVList.PresentValueOfTaxSavings = TSAS * (objReports.ApplicationConstants.pvts_8);
                                    break;
                                case 9:
                                    objNPVList.PresentValueOfTaxSavings = TSAS * (objReports.ApplicationConstants.pvts_9);
                                    break;
                                case 10:
                                    objNPVList.PresentValueOfTaxSavings = TSAS * (objReports.ApplicationConstants.pvts_10);
                                    break;
                                case 11:
                                    objNPVList.PresentValueOfTaxSavings = TSAS * (objReports.ApplicationConstants.pvts_11);
                                    break;
                                case 12:
                                    objNPVList.PresentValueOfTaxSavings = TSAS * (objReports.ApplicationConstants.pvts_12);
                                    break;
                                case 13:
                                    objNPVList.PresentValueOfTaxSavings = TSAS * (objReports.ApplicationConstants.pvts_13);
                                    break;
                                case 14:
                                    objNPVList.PresentValueOfTaxSavings = TSAS * (objReports.ApplicationConstants.pvts_14);
                                    break;
                                case 15:
                                    objNPVList.PresentValueOfTaxSavings = TSAS * (objReports.ApplicationConstants.pvts_15);
                                    break;
                                case 16:
                                    objNPVList.PresentValueOfTaxSavings = TSAS * (objReports.ApplicationConstants.pvts_16);
                                    break;
                                case 17:
                                    objNPVList.PresentValueOfTaxSavings = TSAS * (objReports.ApplicationConstants.pvts_17);
                                    break;
                                case 18:
                                    objNPVList.PresentValueOfTaxSavings = TSAS * (objReports.ApplicationConstants.pvts_18);
                                    break;
                                case 19:
                                    objNPVList.PresentValueOfTaxSavings = TSAS * (objReports.ApplicationConstants.pvts_19);
                                    break;
                                case 20:
                                    objNPVList.PresentValueOfTaxSavings = TSAS * (objReports.ApplicationConstants.pvts_20);
                                    break;
                                case 21:
                                    objNPVList.PresentValueOfTaxSavings = TSAS * (objReports.ApplicationConstants.pvts_21);
                                    break;
                                case 22:
                                    objNPVList.PresentValueOfTaxSavings = TSAS * (objReports.ApplicationConstants.pvts_22);
                                    break;
                                case 23:
                                    objNPVList.PresentValueOfTaxSavings = TSAS * (objReports.ApplicationConstants.pvts_23);
                                    break;
                                case 24:
                                    objNPVList.PresentValueOfTaxSavings = TSAS * (objReports.ApplicationConstants.pvts_24);
                                    break;
                                case 25:
                                    objNPVList.PresentValueOfTaxSavings = TSAS * (objReports.ApplicationConstants.pvts_25);
                                    break;
                                case 26:
                                    objNPVList.PresentValueOfTaxSavings = TSAS * (objReports.ApplicationConstants.pvts_26);
                                    break;
                                case 27:
                                    objNPVList.PresentValueOfTaxSavings = TSAS * (objReports.ApplicationConstants.pvts_27);
                                    break;
                                case 28:
                                    objNPVList.PresentValueOfTaxSavings = TSAS * (objReports.ApplicationConstants.pvts_28);
                                    break;
                                case 29:
                                    objNPVList.PresentValueOfTaxSavings = TSAS * (objReports.ApplicationConstants.pvts_29);
                                    break;
                                case 30:
                                    objNPVList.PresentValueOfTaxSavings = TSAS * (objReports.ApplicationConstants.pvts_30);
                                    break;
                                case 31:
                                    objNPVList.PresentValueOfTaxSavings = TSAS * (objReports.ApplicationConstants.pvts_31);
                                    break;
                                case 32:
                                    objNPVList.PresentValueOfTaxSavings = TSAS * (objReports.ApplicationConstants.pvts_32);
                                    break;
                                case 33:
                                    objNPVList.PresentValueOfTaxSavings = TSAS * (objReports.ApplicationConstants.pvts_33);
                                    break;
                                case 34:
                                    objNPVList.PresentValueOfTaxSavings = TSAS * (objReports.ApplicationConstants.pvts_34);
                                    break;
                                case 35:
                                    objNPVList.PresentValueOfTaxSavings = TSAS * (objReports.ApplicationConstants.pvts_35);
                                    break;
                                case 36:
                                    objNPVList.PresentValueOfTaxSavings = TSAS * (objReports.ApplicationConstants.pvts_36);
                                    break;
                                case 37:
                                    objNPVList.PresentValueOfTaxSavings = TSAS * (objReports.ApplicationConstants.pvts_37);
                                    break;
                                case 38:
                                    objNPVList.PresentValueOfTaxSavings = TSAS * (objReports.ApplicationConstants.pvts_38);
                                    break;
                                case 39:
                                    objNPVList.PresentValueOfTaxSavings = TSAS * (objReports.ApplicationConstants.pvts_39);
                                    break;
                                case 40:
                                    objNPVList.PresentValueOfTaxSavings = TSAS * (objReports.ApplicationConstants.pvts_40);
                                    break;
                                case 41:
                                    objNPVList.PresentValueOfTaxSavings = TSAS * (objReports.ApplicationConstants.pvts_41);
                                    break;
                                default:
                                    objNPVList.PresentValueOfTaxSavings === undefined;
                                    break;
                            }
                            objNPVList.PresentValueOfTaxSavings = parseFloat(objNPVList.PresentValueOfTaxSavings.toFixed(2));
                        }
                    } else {
                        objNPVList.PresentValueOfTaxSavings = parseFloat(((objNPVList.TaxSavingsAtSpecifiedRate === undefined ? 0 : objNPVList.TaxSavingsAtSpecifiedRate) - AfterTaxStudy).toFixed(2));
                    }
                }
                //#endregion

                //#region Cumulative present value of tax savings
                if (CostSegStartYear <= i) {
                    if (i == 1) {
                        if (objNPVList.PresentValueOfTaxSavings !== undefined) {
                            objNPVList.CumulativePresentValueOfTaxSavings = objNPVList.PresentValueOfTaxSavings;
                        }
                    }
                    else {
                        let pre_cumulative: number = objReports.NPV.NPV_List[i - 2].CumulativePresentValueOfTaxSavings;
                        if (objNPVList.PresentValueOfTaxSavings !== undefined) {
                            if (objReports.NPV.NPV_List[i - 2].CumulativePresentValueOfTaxSavings !== undefined) {
                                objNPVList.CumulativePresentValueOfTaxSavings = objNPVList.PresentValueOfTaxSavings + pre_cumulative;
                            }
                            else if (objNPVList.PresentValueOfTaxSavings !== undefined) {
                                objNPVList.CumulativePresentValueOfTaxSavings = objNPVList.PresentValueOfTaxSavings;
                            }
                        } else {
                            objNPVList.CumulativePresentValueOfTaxSavings = (objNPVList.PresentValueOfTaxSavings === undefined ? 0 : objNPVList.PresentValueOfTaxSavings) + (pre_cumulative === undefined ? 0 : pre_cumulative);
                        }
                    }
                }
                //#endregion

                if (objNPVList.CostSeg_40Years !== undefined) {
                    objNPVList.CostSeg_MaxYears = objNPVList.CostSeg_40Years;
                } else if (objNPVList.CostSeg_31o5Years !== undefined) {
                    objNPVList.CostSeg_MaxYears = objNPVList.CostSeg_31o5Years;
                } else if (objNPVList.CostSeg_30Years !== undefined) {
                    objNPVList.CostSeg_MaxYears = objNPVList.CostSeg_30Years;
                }

                objReports.NPV.NPV_List.push(objNPVList);
            }
            //#endregion

            //#region  NPV TotalList
            let NPV_TotalLst: NPV_TotalListModel = new NPV_TotalListModel();
            NPV_TotalLst.Index = "Total $";
            objReports.NPV.NPV_List.forEach(x => (NPV_TotalLst.StraightLine_Annual = NPV_TotalLst.StraightLine_Annual + (x.StraightLine_Annual === undefined ? 0 : x.StraightLine_Annual)));
            objReports.NPV.NPV_List.forEach(x => (NPV_TotalLst.CostSeg_MaxYears = NPV_TotalLst.CostSeg_MaxYears + (x.CostSeg_MaxYears === undefined ? 0 : x.CostSeg_MaxYears)));
            objReports.NPV.NPV_List.forEach(x => (NPV_TotalLst.CostSeg_20Years = (NPV_TotalLst.CostSeg_20Years === undefined ? 0 : NPV_TotalLst.CostSeg_20Years) + (x.CostSeg_20Years === undefined ? 0 : x.CostSeg_20Years)));
            objReports.NPV.NPV_List.forEach(x => (NPV_TotalLst.CostSeg_12Years = (NPV_TotalLst.CostSeg_12Years === undefined ? 0 : NPV_TotalLst.CostSeg_12Years) + (x.CostSeg_12Years === undefined ? 0 : x.CostSeg_12Years)));
            objReports.NPV.NPV_List.forEach(x => (NPV_TotalLst.CostSeg_9Years =(NPV_TotalLst.CostSeg_9Years === undefined ? 0 : NPV_TotalLst.CostSeg_9Years) + (x.CostSeg_9Years === undefined ? 0 : x.CostSeg_9Years)));
            objReports.NPV.NPV_List.forEach(x => (NPV_TotalLst.CostSeg_Total = NPV_TotalLst.CostSeg_Total + (x.CostSeg_Total === undefined ? 0 : x.CostSeg_Total)));
            objReports.NPV.NPV_TotalList.push(NPV_TotalLst);

            NPV_TotalLst = new NPV_TotalListModel();
            NPV_TotalLst.Index = "Total %";
            NPV_TotalLst.StraightLine_Annual = objReports.NPV.NPV_TotalList[0].StraightLine_Annual * 100 / objReports.FormFields.Depreciable_DepreciableBasis;
            NPV_TotalLst.CostSeg_MaxYears = objReports.NPV.NPV_TotalList[0].CostSeg_MaxYears * 100 / objReports.FormFields.Depreciable_DepreciableBasis;
            NPV_TotalLst.CostSeg_20Years = objReports.NPV.NPV_TotalList[0].CostSeg_20Years * 100 / objReports.FormFields.Depreciable_DepreciableBasis;
            NPV_TotalLst.CostSeg_12Years = objReports.NPV.NPV_TotalList[0].CostSeg_12Years * 100 / objReports.FormFields.Depreciable_DepreciableBasis;
            NPV_TotalLst.CostSeg_9Years = objReports.NPV.NPV_TotalList[0].CostSeg_9Years * 100 / objReports.FormFields.Depreciable_DepreciableBasis;
            NPV_TotalLst.CostSeg_Total = objReports.NPV.NPV_TotalList[0].CostSeg_Total * 100 / objReports.FormFields.Depreciable_DepreciableBasis;
            if ((NPV_TotalLst.CostSeg_Total / 100) > 1.002 || (Math.round(NPV_TotalLst.CostSeg_Total) / 100) < 0.999) {
                alert("Warning:  Depreciation does not total 100%");
            }
            objReports.NPV.NPV_TotalList.push(NPV_TotalLst);
            //#endregion

            //#region  Assign Values
            objReports.NPV.NPV_Property.Lt_CompanyName = "";
            objReports.NPV.NPV_Property.Lt_Address = objReports.FormFields.OConnorInfo_Address;
            objReports.NPV.NPV_Property.Lt_City = objReports.FormFields.OConnorInfo_City;
            objReports.NPV.NPV_Property.Lt_State = objReports.FormFields.OConnorInfo_State;
            objReports.NPV.NPV_Property.Lt_Zip = objReports.FormFields.OConnorInfo_Zip;
            objReports.NPV.NPV_Property.Lt_PhoneNo = objReports.FormFields.OConnorInfo_Phone;
            objReports.NPV.NPV_Property.Date = objReports.FormFields.OConnorInfo_ReportDate;
            objReports.NPV.NPV_Property.Rt_PreparedFor_Name = objReports.FormFields.ClientInfo_ContactName;
            objReports.NPV.NPV_Property.Rt_PreparedFor_Company = objReports.FormFields.ClientInfo_Company;
            objReports.NPV.NPV_Property.Rt_Property_Address = objReports.FormFields.PropertyInfo_PropertyAddress;
            objReports.NPV.NPV_Property.Rt_Property_State = objReports.FormFields.PropertyInfo_City + ", " + objReports.FormFields.PropertyInfo_State + " - " + objReports.FormFields.PropertyInfo_Zip;
            objReports.NPV.NPV_Property.Rt_Property_Extra = objReports.FormFields.PropertyInfo_AditionalDescription;
            objReports.NPV.NPV_Property.Rt_PreparedBy_Name = objReports.FormFields.OConnorInfo_PreparedBy;

            objReports.NPV.NPV_Property.Month_Of_Purchase = objReports.FormFields.MonthBuilding;
            objReports.NPV.NPV_Property.Year_Of_Purchase = objReports.FormFields.YearBuilding;
            objReports.NPV.NPV_Property.DiscountRate = objReports.FormFields.DiscountRate * 100;
            objReports.NPV.NPV_Property.Year_Study_Applied = objReports.FormFields.YearStudyApplied;
            objReports.NPV.NPV_Property.TaxRate = objReports.FormFields.TaxRate;
            objReports.NPV.NPV_Property.Depreciable_Basis = objReports.FormFields.Depreciable_DepreciableBasis;
            objReports.NPV.NPV_Property.Cost_Segregation_Study_Fee = objReports.FormFields.CostSegregationStudyFee;
            objReports.NPV.NPV_Property.After_Tax_Cost_Of_Study = AfterTaxStudy;
            objReports.NPV.NPV_Property._9yrs_200Percent_DB_Depreciation = objReports.CalculativeFields.dep9;
            objReports.NPV.NPV_Property._12yrs_200Percent_DB_Depreciation = objReports.CalculativeFields.dep12;
            objReports.NPV.NPV_Property._20yrs_200Percent_DB_Depreciation = objReports.CalculativeFields.dep20;
            objReports.NPV.NPV_Property._Max_yrs_200Percent_DB_Depreciation = objReports.CalculativeFields.dep40;
            objReports.NPV.NPV_Property.AdvisorFlag = AdvisorFlag;
            objReports.NPV.NPV_Property.BonusDepFlag = objReports.FormFields.chkBonusDepr;
            objReports.NPV.NPV_Property.MidQuatFlag = objReports.FormFields.chkMidQuarter;

            objReports.NPV.NPV_Property.Depreciation_Max_Year = 40;
            objReports.NPV.NPV_Property.PropertyType = this.getPropertyTypeTitle(objReports.FormFields.PropertyType);

            //#region Impact of costSegregation
            if (objReports.FormFields.CostSegregationStudyFee > 0 && AfterTaxStudy > 0) {
                let Tempflat: number = 0;
                let NumDec: number = 0;
                Tempflat = objReports.NPV.NPV_List[Math.round(CostSegStartYear) - 1].TaxSavingsAtSpecifiedRate / AfterTaxStudy;
                if (Tempflat > 100) {
                    NumDec = 0;
                }
                else {
                    NumDec = 1;
                }
                if (Tempflat > 0 && Tempflat < 100000) {
                    objReports.NPV.NPV_Property.Benefit_CostRatio_1stTaxYear = parseFloat((Tempflat).toFixed(NumDec)) + ":1";
                }
                Tempflat = ((objReports.NPV.NPV_List[Math.round(CostSegStartYear - 1) + 4].CumulativePresentValueOfTaxSavings) + AfterTaxStudy) / AfterTaxStudy;
                if (Tempflat > 100) {
                    NumDec = 0;
                }
                else {
                    NumDec = 1;
                }
                if (Tempflat > 0 && Tempflat < 100000) {
                    objReports.NPV.NPV_Property.Benefit_CostRatio_5TaxYears = parseFloat((Tempflat).toFixed(NumDec)) + ":1";
                }
                else {
                    objReports.NPV.NPV_Property.Benefit_CostRatio_1stTaxYear = undefined;
                    objReports.NPV.NPV_Property.Benefit_CostRatio_5TaxYears = undefined;
                }
                objReports.NPV.NPV_Property.Cumulative_TaxSavings_1stTaxYear = parseFloat((objReports.NPV.NPV_List[Math.round(CostSegStartYear - 1)].CumulativePresentValueOfTaxSavings).toFixed(2));
                if (CostSegStartYear < 35) {
                    objReports.NPV.NPV_Property.Cumulative_TaxSavings_5TaxYears = parseFloat((objReports.NPV.NPV_List[Math.round(CostSegStartYear - 1) + 4].CumulativePresentValueOfTaxSavings).toFixed(2));
                }
            } else {
                objReports.NPV.NPV_Property.Cumulative_TaxSavings_1stTaxYear = parseFloat((objReports.NPV.NPV_List[Math.round(CostSegStartYear - 1)].CumulativePresentValueOfTaxSavings).toFixed(2));
                objReports.NPV.NPV_Property.Cumulative_TaxSavings_5TaxYears = parseFloat((objReports.NPV.NPV_List[Math.round(CostSegStartYear - 1) + 4].CumulativePresentValueOfTaxSavings).toFixed(2));
            }
            //#endregion

            //#endregion

            return objReports;

        } catch (error) {
            this.ApiClicnt.EventLog("getADS_Commercial_NPVdata", "Error", error);
            alert(error.message);
            return undefined;
        }
    }

    public getADS_Commercial_Depreciationdata(objReports: ReportsModel) {

        let WhichQuarter: number = 0;
        let y1dep40: number = 0;
        let value: number = 0;
        try {
            objReports.CalculativeFields.yr9dep = objReports.CalculativeFields.dep9;
            objReports.CalculativeFields.yr12dep = objReports.CalculativeFields.dep12;
            objReports.CalculativeFields.yr20dep = objReports.CalculativeFields.dep20;
            objReports.CalculativeFields.yr40dep = objReports.CalculativeFields.dep40;

            objReports.ApplicationConstants = this.getADS_Commercial_ApplicationConstants_Data();

            //#region UseMidQuarter
            if (objReports.FormFields.chkMidQuarter == true) {
                if ((objReports.FormFields.MonthBuilding > 0) && (objReports.FormFields.MonthBuilding < 4)) {
                    WhichQuarter = 1;
                }
                else if ((objReports.FormFields.MonthBuilding > 3) && (objReports.FormFields.MonthBuilding < 7)) {
                    WhichQuarter = 2;
                }
                else if ((objReports.FormFields.MonthBuilding > 6) && (objReports.FormFields.MonthBuilding < 10)) {
                    WhichQuarter = 3;
                }
                else if ((objReports.FormFields.MonthBuilding > 9) && (objReports.FormFields.MonthBuilding < 13)) {
                    WhichQuarter = 4;
                }

                objReports.ApplicationConstants = this.UseADS_MidQuarterValues(WhichQuarter);
            }
            //#endregion

            y1dep40 = objReports.CalculativeFields.yr40dep / 40 * ((12 - objReports.FormFields.MonthBuilding + 0.5) / 12);
            for (let i = 1; i <= 41; i++) {
                let objDepreciationList = new Depreciation_ListModel();

                //#region 40 year
                objDepreciationList.Year = i;

                if (i == 1) {
                    objDepreciationList.YearDepreciation = y1dep40;
                }
                if (i == 41) {
                    objDepreciationList.YearDepreciation = (objReports.CalculativeFields.yr40dep * 0.025641026) - y1dep40;
                }
                if (i > 1 && i < 41) {
                    objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr40dep * 0.025641026;
                }

                objReports.Depreciation._40YearsDepreciation.push(objDepreciationList);
                //#endregion

                //#region 20 year
                if (i >= 1 && i <= 21) {
                    objDepreciationList = new Depreciation_ListModel();
                    objDepreciationList.Year = i;
                    switch (i) {
                        case 1:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f20y1) * (objReports.CalculativeFields.yr20dep);
                            break;
                        case 2:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f20y2) * (objReports.CalculativeFields.yr20dep);
                            break;
                        case 3:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f20y3) * (objReports.CalculativeFields.yr20dep);
                            break;
                        case 4:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f20y4) * (objReports.CalculativeFields.yr20dep);
                            break;
                        case 5:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f20y5) * (objReports.CalculativeFields.yr20dep);
                            break;
                        case 6:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f20y6) * (objReports.CalculativeFields.yr20dep);
                            break;
                        case 7:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f20y7) * (objReports.CalculativeFields.yr20dep);
                            break;
                        case 8:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f20y8) * (objReports.CalculativeFields.yr20dep);
                            break;
                        case 9:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f20y9) * (objReports.CalculativeFields.yr20dep);
                            break;
                        case 10:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f20y10) * (objReports.CalculativeFields.yr20dep);
                            break;
                        case 11:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f20y11) * (objReports.CalculativeFields.yr20dep);
                            break;
                        case 12:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f20y12) * (objReports.CalculativeFields.yr20dep);
                            break;
                        case 13:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f20y13) * (objReports.CalculativeFields.yr20dep);
                            break;
                        case 14:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f20y14) * (objReports.CalculativeFields.yr20dep);
                            break;
                        case 15:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f20y15) * (objReports.CalculativeFields.yr20dep);
                            break;
                        case 16:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f20y16) * (objReports.CalculativeFields.yr20dep);
                            break;
                        case 17:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f20y17) * (objReports.CalculativeFields.yr20dep);
                            break;
                        case 18:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f20y18) * (objReports.CalculativeFields.yr20dep);
                            break;
                        case 19:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f20y19) * (objReports.CalculativeFields.yr20dep);
                            break;
                        case 20:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f20y20) * (objReports.CalculativeFields.yr20dep);
                            break;
                        case 21:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f20y21) * (objReports.CalculativeFields.yr20dep);
                            break;
                    }
                    objReports.Depreciation._20YearsDepreciation.push(objDepreciationList);
                }
                //#endregion

                //#region 12 year
                if (i >= 1 && i <= 13) {
                    objDepreciationList = new Depreciation_ListModel();
                    objDepreciationList.Year = i;
                    switch (i) {
                        case 1:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f12y1) * (objReports.CalculativeFields.yr12dep);
                            break;
                        case 2:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f12y2) * (objReports.CalculativeFields.yr12dep);
                            break;
                        case 3:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f12y3) * (objReports.CalculativeFields.yr12dep);
                            break;
                        case 4:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f12y4) * (objReports.CalculativeFields.yr12dep);
                            break;
                        case 5:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f12y5) * (objReports.CalculativeFields.yr12dep);
                            break;
                        case 6:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f12y6) * (objReports.CalculativeFields.yr12dep);
                            break;
                        case 7:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f12y7) * (objReports.CalculativeFields.yr12dep);
                            break;
                        case 8:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f12y8) * (objReports.CalculativeFields.yr12dep);
                            break;
                        case 9:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f12y9) * (objReports.CalculativeFields.yr12dep);
                            break;
                        case 10:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f12y10) * (objReports.CalculativeFields.yr12dep);
                            break;
                        case 11:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f12y11) * (objReports.CalculativeFields.yr12dep);
                            break;
                        case 12:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f12y12) * (objReports.CalculativeFields.yr12dep);
                            break;
                        case 13:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f12y13) * (objReports.CalculativeFields.yr12dep);
                            break;
                    }
                    objReports.Depreciation._12YearsDepreciation.push(objDepreciationList);
                }
                //#endregion

                //#region 9 year
                if (i >= 1 && i <= 10) {
                    objDepreciationList = new Depreciation_ListModel();
                    objDepreciationList.Year = i;
                    switch (i) {
                        case 1:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f9y1) * (objReports.CalculativeFields.yr9dep);
                            break;
                        case 2:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f9y2) * (objReports.CalculativeFields.yr9dep);
                            break;
                        case 3:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f9y3) * (objReports.CalculativeFields.yr9dep);
                            break;
                        case 4:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f9y4) * (objReports.CalculativeFields.yr9dep);
                            break;
                        case 5:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f9y5) * (objReports.CalculativeFields.yr9dep);
                            break;
                        case 6:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f9y6) * (objReports.CalculativeFields.yr9dep);
                            break;
                        case 7:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f9y7) * (objReports.CalculativeFields.yr9dep);
                            break;
                        case 8:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f9y8) * (objReports.CalculativeFields.yr9dep);
                            break;
                        case 9:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f9y9) * (objReports.CalculativeFields.yr9dep);
                            break;
                        case 10:
                            objDepreciationList.YearDepreciation = (objReports.ApplicationConstants.f9y10) * (objReports.CalculativeFields.yr9dep);
                            break;
                    }
                    objReports.Depreciation._9YearsDepreciation.push(objDepreciationList);
                }
                //#endregion
            }

            value = 0;
            objReports.Depreciation._40YearsDepreciation.forEach(x => value = (value + x.YearDepreciation));
            objReports.Depreciation._40YearsBasis = value;
            objReports.Depreciation._MaxYearsBasis = value;
            value = 0;
            objReports.Depreciation._20YearsDepreciation.forEach(x => value = (value + x.YearDepreciation));
            objReports.Depreciation._20YearsBasis = value;
            value = 0;
            objReports.Depreciation._12YearsDepreciation.forEach(x => value = (value + x.YearDepreciation));
            objReports.Depreciation._12YearsBasis = value;
            value = 0;
            objReports.Depreciation._9YearsDepreciation.forEach(x => value = (value + x.YearDepreciation));
            objReports.Depreciation._9YearsBasis = value;
            objReports.Depreciation.Depreciation_Max_Year = 40;
            objReports.Depreciation._MaxYearsBasis = objReports.CalculativeFields.dep40;
            objReports.Depreciation._40YearsBasis = objReports.CalculativeFields.dep40;
            objReports.Depreciation._20YearsBasis = objReports.CalculativeFields.dep20;
            objReports.Depreciation._12YearsBasis = objReports.CalculativeFields.dep12;
            objReports.Depreciation._9YearsBasis = objReports.CalculativeFields.dep9;

            objReports.Depreciation._MaxYearsDepreciation = objReports.Depreciation._40YearsDepreciation;

            return objReports;
        } catch (error) {
            this.ApiClicnt.EventLog("getADS_Commercial_Depreciationdata", "Error", error);
            alert(error.message);
            return undefined;
        }
    }

    public getADS_Commercial_ApplicationConstants_Data() {

        let ApplicationConstants = new ApplicationConstantsModel();

        ApplicationConstants.f9y1 = 0.0556;
        ApplicationConstants.f9y2 = 0.1111;
        ApplicationConstants.f9y3 = 0.1111;
        ApplicationConstants.f9y4 = 0.1111;
        ApplicationConstants.f9y5 = 0.1111;
        ApplicationConstants.f9y6 = 0.1111;
        ApplicationConstants.f9y7 = 0.1111;
        ApplicationConstants.f9y8 = 0.1111;
        ApplicationConstants.f9y9 = 0.1111;
        ApplicationConstants.f9y10 = 0.0556;

        ApplicationConstants.f12y1 = 0.0417;
        ApplicationConstants.f12y2 = 0.0833;
        ApplicationConstants.f12y3 = 0.0833;
        ApplicationConstants.f12y4 = 0.0833;
        ApplicationConstants.f12y5 = 0.0833;
        ApplicationConstants.f12y6 = 0.0833;
        ApplicationConstants.f12y7 = 0.0833;
        ApplicationConstants.f12y8 = 0.0833;
        ApplicationConstants.f12y9 = 0.0833;
        ApplicationConstants.f12y10 = 0.0833;
        ApplicationConstants.f12y11 = 0.0833;
        ApplicationConstants.f12y12 = 0.0833;
        ApplicationConstants.f12y13 = 0.0417;

        ApplicationConstants.f20y1 = 0.025;
        ApplicationConstants.f20y2 = 0.05;
        ApplicationConstants.f20y3 = 0.05;
        ApplicationConstants.f20y4 = 0.05;
        ApplicationConstants.f20y5 = 0.05;
        ApplicationConstants.f20y6 = 0.05;
        ApplicationConstants.f20y7 = 0.05;
        ApplicationConstants.f20y8 = 0.05;
        ApplicationConstants.f20y9 = 0.05;
        ApplicationConstants.f20y10 = 0.05;
        ApplicationConstants.f20y11 = 0.05;
        ApplicationConstants.f20y12 = 0.05;
        ApplicationConstants.f20y13 = 0.05;
        ApplicationConstants.f20y14 = 0.05;
        ApplicationConstants.f20y15 = 0.05;
        ApplicationConstants.f20y16 = 0.05;
        ApplicationConstants.f20y17 = 0.05;
        ApplicationConstants.f20y18 = 0.05;
        ApplicationConstants.f20y19 = 0.05;
        ApplicationConstants.f20y20 = 0.05;
        ApplicationConstants.f20y21 = 0.025;

        ApplicationConstants.f40y1 = 0.0125;
        ApplicationConstants.f40y2 = 0.025;
        ApplicationConstants.f40y3 = 0.025;
        ApplicationConstants.f40y4 = 0.025;
        ApplicationConstants.f40y5 = 0.025;
        ApplicationConstants.f40y6 = 0.025;
        ApplicationConstants.f40y7 = 0.025;
        ApplicationConstants.f40y8 = 0.025;
        ApplicationConstants.f40y9 = 0.025;
        ApplicationConstants.f40y10 = 0.025;
        ApplicationConstants.f40y11 = 0.025;
        ApplicationConstants.f40y12 = 0.025;
        ApplicationConstants.f40y13 = 0.025;
        ApplicationConstants.f40y14 = 0.025;
        ApplicationConstants.f40y15 = 0.025;
        ApplicationConstants.f40y16 = 0.025;
        ApplicationConstants.f40y17 = 0.025;
        ApplicationConstants.f40y18 = 0.025;
        ApplicationConstants.f40y19 = 0.025;
        ApplicationConstants.f40y20 = 0.025;
        ApplicationConstants.f40y21 = 0.025;
        ApplicationConstants.f40y22 = 0.025;
        ApplicationConstants.f40y23 = 0.025;
        ApplicationConstants.f40y24 = 0.025;
        ApplicationConstants.f40y25 = 0.025;
        ApplicationConstants.f40y26 = 0.025;
        ApplicationConstants.f40y27 = 0.025;
        ApplicationConstants.f40y28 = 0.025;
        ApplicationConstants.f40y29 = 0.025;
        ApplicationConstants.f40y30 = 0.025;
        ApplicationConstants.f40y31 = 0.025;
        ApplicationConstants.f40y32 = 0.025;
        ApplicationConstants.f40y33 = 0.025;
        ApplicationConstants.f40y34 = 0.025;
        ApplicationConstants.f40y35 = 0.025;
        ApplicationConstants.f40y36 = 0.025;
        ApplicationConstants.f40y37 = 0.025;
        ApplicationConstants.f40y38 = 0.025;
        ApplicationConstants.f40y39 = 0.025;
        ApplicationConstants.f40y40 = 0.025;
        ApplicationConstants.f40y41 = 0.0125;

        ApplicationConstants.pvts_1 = 1.00000;
        ApplicationConstants.pvts_2 = 0.952380944307722;
        ApplicationConstants.pvts_3 = 0.907029473507287;
        ApplicationConstants.pvts_4 = 0.863837536119802;
        ApplicationConstants.pvts_5 = 0.822702423965575;
        ApplicationConstants.pvts_6 = 0.783526247079802;
        ApplicationConstants.pvts_7 = 0.74621536843491;
        ApplicationConstants.pvts_8 = 0.710681302767058;
        ApplicationConstants.pvts_9 = 0.67683920924619;
        ApplicationConstants.pvts_10 = 0.64460889048389;
        ApplicationConstants.pvts_11 = 0.613913114091291;
        ApplicationConstants.pvts_12 = 0.584679264915272;
        ApplicationConstants.pvts_13 = 0.556837290902541;
        ApplicationConstants.pvts_14 = 0.530321327968725;
        ApplicationConstants.pvts_15 = 0.505067836836554;
        ApplicationConstants.pvts_16 = 0.481017375744394;
        ApplicationConstants.pvts_17 = 0.4581115943853;
        ApplicationConstants.pvts_18 = 0.436296756247841;
        ApplicationConstants.pvts_19 = 0.415520719941194;
        ApplicationConstants.pvts_20 = 0.395734018710809;
        ApplicationConstants.pvts_21 = 0.376889541361909;
        ApplicationConstants.pvts_22 = 0.358942420089977;
        ApplicationConstants.pvts_23 = 0.341849923652647;
        ApplicationConstants.pvts_24 = 0.325571355628645;
        ApplicationConstants.pvts_25 = 0.310067957521549;
        ApplicationConstants.pvts_26 = 0.295302816477649;
        ApplicationConstants.pvts_27 = 0.281240777398198;
        ApplicationConstants.pvts_28 = 0.267848359236796;
        ApplicationConstants.pvts_29 = 0.255093675282606;
        ApplicationConstants.pvts_30 = 0.242946357239616;
        ApplicationConstants.pvts_31 = 0.231377482921168;
        ApplicationConstants.pvts_32 = 0.220359507387607;
        ApplicationConstants.pvts_33 = 0.20986619736309;
        ApplicationConstants.pvts_34 = 0.199872568775403;
        ApplicationConstants.pvts_35 = 0.190354827270074;
        ApplicationConstants.pvts_36 = 0.181290311557145;
        ApplicationConstants.pvts_37 = 0.172657439455719;
        ApplicationConstants.pvts_38 = 0.164435656507814;
        ApplicationConstants.pvts_39 = 0.156605387039175;
        ApplicationConstants.pvts_40 = 0.152831168664844;
        ApplicationConstants.pvts_41 = 0.144805142456572;

        return ApplicationConstants;
    }
    //#endregion


    //#region ADS Apartments Methods
    public getADS_Apartments_NPVdata(objReports: ReportsModel) {

        let WhichQuarter: number = 0;
        let BonusDeprPct: number = 0;
        let tmpFloat = 0;
        let Accum30Remainder = 0;
        let Accum20Remainder = 0;
        let Accum12Remainder = 0;
        let Accum9Remainder = 0;

        let total20 = 0;
        let total12 = 0;
        let total9 = 0;
        let total30 = 0;

        let dep5 = 0;
        let dep15 = 0;

        let Cellvalue48_6 = 0;
        let Cellvalue49_6 = 0;
        let Cellvalue50_6 = 0;
        let Cellvalue51_6 = 0;
        let Cellvalue52_6 = 0;
        let cellvalueG59 = 0;
        let CellvalueG58 = 0;
        let CellvalueL59 = 0;

        let AdvisorFlag: boolean = true;

        let IP_YearBuild: number = objReports.FormFields.YearBuilding;

        try {

            objReports.CalculativeFields.yr9dep = objReports.CalculativeFields.dep9;
            objReports.CalculativeFields.yr12dep = objReports.CalculativeFields.dep12;
            objReports.CalculativeFields.yr20dep = objReports.CalculativeFields.dep20;
            objReports.CalculativeFields.yr30dep = objReports.CalculativeFields.dep30;

            let Calc9Remainder =Math.round(objReports.CalculativeFields.yr9dep);
            let Calc12Remainder = Math.round(objReports.CalculativeFields.yr12dep);
            let Calc20Remainder = Math.round(objReports.CalculativeFields.yr20dep);
            let Calc30Remainder = Math.round(objReports.CalculativeFields.yr30dep);

            objReports.ApplicationConstants = this.getADS_Apartments_ApplicationConstants_Data();

            let AfterTaxStudy = objReports.FormFields.CostSegregationStudyFee * (1 - (objReports.FormFields.TaxRate / 100));

            let CostSegStartYear = objReports.FormFields.YearStudyApplied - objReports.FormFields.YearBuilding + 1;

            //#region UseMidQuarter
            if (objReports.FormFields.chkMidQuarter == true) {
                if ((objReports.FormFields.MonthBuilding > 0) && (objReports.FormFields.MonthBuilding < 4)) {
                    WhichQuarter = 1;
                }
                else if ((objReports.FormFields.MonthBuilding > 3) && (objReports.FormFields.MonthBuilding < 7)) {
                    WhichQuarter = 2;
                }
                else if ((objReports.FormFields.MonthBuilding > 6) && (objReports.FormFields.MonthBuilding < 10)) {
                    WhichQuarter = 3;
                }
                else if ((objReports.FormFields.MonthBuilding > 9) && (objReports.FormFields.MonthBuilding < 13)) {
                    WhichQuarter = 4;
                }

                objReports.ApplicationConstants = this.UseADS_MidQuarterValues(WhichQuarter, objReports.ApplicationConstants);
            }
            //#endregion

            //#region UseBonusDepr
            if (objReports.FormFields.chkBonusDepr == true) {
                BonusDeprPct = objReports.FormFields.BonusDeprepreciationValue / 100;
                if (BonusDeprPct == 1) {
                    objReports.ApplicationConstants.f15y1 = 1;
                }
                else if (BonusDeprPct == 0.5) {
                    objReports.ApplicationConstants.f15y1 = objReports.ApplicationConstants.f15y1 + (BonusDeprPct * 2);
                }
                else {
                    objReports.ApplicationConstants.f15y1 = BonusDeprPct;
                }

                if (BonusDeprPct == 1) {
                    objReports.ApplicationConstants.f7y1 = 1;
                }
                else {
                    objReports.ApplicationConstants.f7y1 = objReports.ApplicationConstants.f7y1 + (BonusDeprPct * 2);
                }

                if (BonusDeprPct == 1) {
                    objReports.ApplicationConstants.f5y1 = 1;
                }
                else {
                    objReports.ApplicationConstants.f5y1 = objReports.ApplicationConstants.f5y1 + (BonusDeprPct * 2);
                }

                objReports.CalculativeFields.yr12dep = Math.floor(objReports.CalculativeFields.yr12dep * BonusDeprPct);
                objReports.CalculativeFields.yr20dep = Math.floor(objReports.CalculativeFields.yr20dep * BonusDeprPct);
                objReports.CalculativeFields.yr9dep = Math.floor(objReports.CalculativeFields.yr9dep * BonusDeprPct);
            }
            //#endregion

            //#region NPV Table Calc
            for (let i = 1; i <= 31; i++) {
                let objNPVList = new NPV_ListModel();

                objNPVList.YearNo = i;

                objNPVList.StraightLine_Year = IP_YearBuild;
                IP_YearBuild = IP_YearBuild + 1;

                //#region Annual
                if (i == 1) {
                    if ((objReports.FormFields.MonthBuilding <= 12) && (objReports.FormFields.MonthBuilding != 6.5)) {
                        switch (objReports.FormFields.MonthBuilding) {
                            case 1:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r1m1;
                                break;
                            case 2:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r1m2;
                                break;
                            case 3:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r1m3;
                                break;
                            case 4:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r1m4;
                                break;
                            case 5:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r1m5;
                                break;
                            case 6:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r1m6;
                                break;
                            case 7:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r1m7;
                                break;
                            case 8:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r1m8;
                                break;
                            case 9:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r1m9;
                                break;
                            case 10:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r1m10;
                                break;
                            case 11:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r1m11;
                                break;
                            case 12:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r1m12;
                                break;
                        }
                    }
                    else if (objReports.FormFields.MonthBuilding == 6.5) {
                        objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * (objReports.ApplicationConstants.r1m6 + objReports.ApplicationConstants.r1m7) / 2;
                    }
                }
                else if ((i > 1) && (i <= 29)) {
                    switch (i) {
                        case 2:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f29y2;
                            break;
                        case 3:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f29y3;
                            break;
                        case 4:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f29y4;
                            break;
                        case 5:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f29y5;
                            break;
                        case 6:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f29y6;
                            break;
                        case 7:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f29y7;
                            break;
                        case 8:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f29y8;
                            break;
                        case 9:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f29y9;
                            break;
                        case 10:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f29y10;
                            break;
                        case 11:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f29y11;
                            break;
                        case 12:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f29y12;
                            break;
                        case 13:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f29y13;
                            break;
                        case 14:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f29y14;
                            break;
                        case 15:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f29y15;
                            break;
                        case 16:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f29y16;
                            break;
                        case 17:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f29y17;
                            break;
                        case 18:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f29y18;
                            break;
                        case 19:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f29y19;
                            break;
                        case 20:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f29y20;
                            break;
                        case 21:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f29y21;
                            break;
                        case 22:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f29y22;
                            break;
                        case 23:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f29y23;
                            break;
                        case 24:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f29y24;
                            break;
                        case 25:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f29y25;
                            break;
                        case 26:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f29y26;
                            break;
                        case 27:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f29y27;
                            break;
                        case 28:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f29y28;
                            break;
                        case 29:
                            objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.f29y29;
                            break;
                    }
                }
                else if (i == 30) {
                    if ((objReports.FormFields.MonthBuilding <= 12) && (objReports.FormFields.MonthBuilding != 6.5)) {
                        switch (objReports.FormFields.MonthBuilding) {
                            case 1:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r30m1;
                                break;
                            case 2:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r30m2;
                                break;
                            case 3:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r30m3;
                                break;
                            case 4:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r30m4;
                                break;
                            case 5:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r30m5;
                                break;
                            case 6:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r30m6;
                                break;
                            case 7:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r30m7;
                                break;
                            case 8:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r30m8;
                                break;
                            case 9:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r30m9;
                                break;
                            case 10:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r30m10;
                                break;
                            case 11:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r30m11;
                                break;
                            case 12:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r30m12;
                                break;
                        }
                    }
                    else if (objReports.FormFields.MonthBuilding == 6.5) {
                        objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * (objReports.ApplicationConstants.r30m6 + objReports.ApplicationConstants.r30m7) / 2;
                    }
                }
                else if (i == 31) {
                    if ((objReports.FormFields.MonthBuilding <= 12) && (objReports.FormFields.MonthBuilding != 6.5)) {
                        switch (objReports.FormFields.MonthBuilding) {
                            case 1:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r31m1;
                                break;
                            case 2:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r31m2;
                                break;
                            case 3:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r31m3;
                                break;
                            case 4:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r31m4;
                                break;
                            case 5:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r31m5;
                                break;
                            case 6:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r31m6;
                                break;
                            case 7:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r31m7;
                                break;
                            case 8:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r31m8;
                                break;
                            case 9:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r31m9;
                                break;
                            case 10:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r31m10;
                                break;
                            case 11:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r31m11;
                                break;
                            case 12:
                                objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * objReports.ApplicationConstants.r31m12;
                                break;
                        }
                    }
                    else if (objReports.FormFields.MonthBuilding == 6.5) {
                        objNPVList.StraightLine_Annual = objReports.FormFields.Depreciable_DepreciableBasis * (objReports.ApplicationConstants.r31m6 + objReports.ApplicationConstants.r31m7) / 2;
                    }
                }
                //#endregion
                if (objNPVList.StraightLine_Annual !== 0) {
                    //#region Cumulative 
                    let Annual: number = 0;
                    if (CostSegStartYear == i) {
                        objReports.NPV.NPV_List.forEach(x => Annual = (Annual + Math.round(x.StraightLine_Annual)));

                        Annual += objNPVList.StraightLine_Annual;
                        objNPVList.StraightLine_Cumulative = Math.round(Annual);

                        if (Cellvalue48_6 > 0) {
                            objNPVList.StraightLine_Cumulative = Cellvalue48_6;
                        }
                    }

                    //#endregion

                    //#region 30yrs
                    if (CostSegStartYear == i) {
                        if ((objReports.FormFields.MonthBuilding <= 12) && (objReports.FormFields.MonthBuilding != 6.5)) {
                            switch (objReports.FormFields.MonthBuilding) {
                                case 1:
                                    tmpFloat = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r1m1;
                                    break;
                                case 2:
                                    tmpFloat = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r1m2;
                                    break;
                                case 3:
                                    tmpFloat = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r1m3;
                                    break;
                                case 4:
                                    tmpFloat = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r1m4;
                                    break;
                                case 5:
                                    tmpFloat = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r1m5;
                                    break;
                                case 6:
                                    tmpFloat = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r1m6;
                                    break;
                                case 7:
                                    tmpFloat = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r1m7;
                                    break;
                                case 8:
                                    tmpFloat = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r1m8;
                                    break;
                                case 9:
                                    tmpFloat = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r1m9;
                                    break;
                                case 10:
                                    tmpFloat = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r1m10;
                                    break;
                                case 11:
                                    tmpFloat = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r1m11;
                                    break;
                                case 12:
                                    tmpFloat = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r1m12;
                                    break;
                            }
                        }
                        else if (objReports.FormFields.MonthBuilding == 6.5) {
                            tmpFloat = objReports.CalculativeFields.yr30dep * (objReports.ApplicationConstants.r1m6 + objReports.ApplicationConstants.r1m7) / 2;
                        }

                        if (i == 1) {
                            objNPVList.CostSeg_30Years = tmpFloat;
                        }

                        if ((i == 31) && (objReports.FormFields.MonthBuilding < 6)) {
                            objNPVList.CostSeg_30Years = objReports.CalculativeFields.yr30dep;
                        }


                        if ((i > 1) && (i < 31)) {
                            switch (i) {
                                case 2:
                                    objNPVList.CostSeg_30Years = tmpFloat + (objReports.ApplicationConstants.f29y2 * objReports.CalculativeFields.yr30dep);
                                    break;
                                case 3:
                                    objNPVList.CostSeg_30Years = tmpFloat + (objReports.ApplicationConstants.acc30_3 * objReports.CalculativeFields.yr30dep);
                                    break;
                                case 4:
                                    objNPVList.CostSeg_30Years = tmpFloat + (objReports.ApplicationConstants.acc30_4 * objReports.CalculativeFields.yr30dep);
                                    break;
                                case 5:
                                    objNPVList.CostSeg_30Years = tmpFloat + (objReports.ApplicationConstants.acc30_5 * objReports.CalculativeFields.yr30dep);
                                    break;
                                case 6:
                                    objNPVList.CostSeg_30Years = tmpFloat + (objReports.ApplicationConstants.acc30_6 * objReports.CalculativeFields.yr30dep);
                                    break;
                                case 7:
                                    objNPVList.CostSeg_30Years = tmpFloat + (objReports.ApplicationConstants.acc30_7 * objReports.CalculativeFields.yr30dep);
                                    break;
                                case 8:
                                    objNPVList.CostSeg_30Years = tmpFloat + (objReports.ApplicationConstants.acc30_8 * objReports.CalculativeFields.yr30dep);
                                    break;
                                case 9:
                                    objNPVList.CostSeg_30Years = tmpFloat + (objReports.ApplicationConstants.acc30_9 * objReports.CalculativeFields.yr30dep);
                                    break;
                                case 10:
                                    objNPVList.CostSeg_30Years = tmpFloat + (objReports.ApplicationConstants.acc30_10 * objReports.CalculativeFields.yr30dep);
                                    break;
                                case 11:
                                    objNPVList.CostSeg_30Years = tmpFloat + (objReports.ApplicationConstants.acc30_11 * objReports.CalculativeFields.yr30dep);
                                    break;
                                case 12:
                                    objNPVList.CostSeg_30Years = tmpFloat + (objReports.ApplicationConstants.acc30_12 * objReports.CalculativeFields.yr30dep);
                                    break;
                                case 13:
                                    objNPVList.CostSeg_30Years = tmpFloat + (objReports.ApplicationConstants.acc30_13 * objReports.CalculativeFields.yr30dep);
                                    break;
                                case 14:
                                    objNPVList.CostSeg_30Years = tmpFloat + (objReports.ApplicationConstants.acc30_14 * objReports.CalculativeFields.yr30dep);
                                    break;
                                case 15:
                                    objNPVList.CostSeg_30Years = tmpFloat + (objReports.ApplicationConstants.acc30_15 * objReports.CalculativeFields.yr30dep);
                                    break;
                                case 16:
                                    objNPVList.CostSeg_30Years = tmpFloat + (objReports.ApplicationConstants.acc30_16 * objReports.CalculativeFields.yr30dep);
                                    break;
                                case 17:
                                    objNPVList.CostSeg_30Years = tmpFloat + (objReports.ApplicationConstants.acc30_17 * objReports.CalculativeFields.yr30dep);
                                    break;
                                case 18:
                                    objNPVList.CostSeg_30Years = tmpFloat + (objReports.ApplicationConstants.acc30_18 * objReports.CalculativeFields.yr30dep);
                                    break;
                                case 19:
                                    objNPVList.CostSeg_30Years = tmpFloat + (objReports.ApplicationConstants.acc30_19 * objReports.CalculativeFields.yr30dep);
                                    break;
                                case 20:
                                    objNPVList.CostSeg_30Years = tmpFloat + (objReports.ApplicationConstants.acc30_20 * objReports.CalculativeFields.yr30dep);
                                    break;
                                case 21:
                                    objNPVList.CostSeg_30Years = tmpFloat + (objReports.ApplicationConstants.acc30_21 * objReports.CalculativeFields.yr30dep);
                                    break;
                                case 22:
                                    objNPVList.CostSeg_30Years = tmpFloat + (objReports.ApplicationConstants.acc30_22 * objReports.CalculativeFields.yr30dep);
                                    break;
                                case 23:
                                    objNPVList.CostSeg_30Years = tmpFloat + (objReports.ApplicationConstants.acc30_23 * objReports.CalculativeFields.yr30dep);
                                    break;
                                case 24:
                                    objNPVList.CostSeg_30Years = tmpFloat + (objReports.ApplicationConstants.acc30_24 * objReports.CalculativeFields.yr30dep);
                                    break;
                                case 25:
                                    objNPVList.CostSeg_30Years = tmpFloat + (objReports.ApplicationConstants.acc30_25 * objReports.CalculativeFields.yr30dep);
                                    break;
                                case 26:
                                    objNPVList.CostSeg_30Years = tmpFloat + (objReports.ApplicationConstants.acc30_26 * objReports.CalculativeFields.yr30dep);
                                    break;
                                case 27:
                                    objNPVList.CostSeg_30Years = tmpFloat + (objReports.ApplicationConstants.acc30_27 * objReports.CalculativeFields.yr30dep);
                                    break;
                                case 28:
                                    objNPVList.CostSeg_30Years = tmpFloat + (objReports.ApplicationConstants.acc30_28 * objReports.CalculativeFields.yr30dep);
                                    break;
                                case 29:
                                    objNPVList.CostSeg_30Years = tmpFloat + (objReports.ApplicationConstants.acc30_29 * objReports.CalculativeFields.yr30dep);
                                    break;
                                case 30:
                                    objNPVList.CostSeg_30Years = tmpFloat + (objReports.ApplicationConstants.acc30_30 * objReports.CalculativeFields.yr30dep);
                                    break;
                                case 31:
                                    objNPVList.CostSeg_30Years = undefined;
                                    break;
                                default:
                                    objNPVList.CostSeg_30Years = undefined;
                                    break;
                            }
                        }

                        if (objNPVList.CostSeg_30Years !== undefined) {
                            Calc30Remainder = objReports.CalculativeFields.yr30dep - objNPVList.CostSeg_30Years;
                        }

                        if (Cellvalue49_6 > 0) {
                            objNPVList.CostSeg_30Years = Cellvalue49_6;
                            Accum30Remainder = objReports.CalculativeFields.yr30dep - objNPVList.CostSeg_30Years;
                        }
                    }

                    if (CostSegStartYear < i) {
                        if (i == 30) {
                            if ((objReports.FormFields.MonthBuilding <= 12) && (objReports.FormFields.MonthBuilding != 6.5)) {
                                switch (objReports.FormFields.MonthBuilding) {
                                    case 1:
                                        objNPVList.CostSeg_30Years = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r30m1;
                                        break;
                                    case 2:
                                        objNPVList.CostSeg_30Years = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r30m2;
                                        break;
                                    case 3:
                                        objNPVList.CostSeg_30Years = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r30m3;
                                        break;
                                    case 4:
                                        objNPVList.CostSeg_30Years = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r30m4;
                                        break;
                                    case 5:
                                        objNPVList.CostSeg_30Years = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r30m5;
                                        break;
                                    case 6:
                                        objNPVList.CostSeg_30Years = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r30m6;
                                        break;
                                    case 7:
                                        objNPVList.CostSeg_30Years = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r30m7;
                                        break;
                                    case 8:
                                        objNPVList.CostSeg_30Years = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r30m8;
                                        break;
                                    case 9:
                                        objNPVList.CostSeg_30Years = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r30m9;
                                        break;
                                    case 10:
                                        objNPVList.CostSeg_30Years = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r30m10;
                                        break;
                                    case 11:
                                        objNPVList.CostSeg_30Years = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r30m11;
                                        break;
                                    case 12:
                                        objNPVList.CostSeg_30Years = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r30m12;
                                        break;
                                    default:
                                        objNPVList.CostSeg_30Years = undefined;
                                        break;
                                }
                            }
                            else if (objReports.FormFields.MonthBuilding == 6.5) {
                                objNPVList.CostSeg_30Years = objReports.CalculativeFields.yr30dep * (objReports.ApplicationConstants.r30m7 + objReports.ApplicationConstants.r30m6) / 2;
                            }
                        }

                        if (i == 31) {

                            if ((objReports.FormFields.MonthBuilding <= 12) && (objReports.FormFields.MonthBuilding != 6.5)) {
                                switch (objReports.FormFields.MonthBuilding) {
                                    case 1:
                                        objNPVList.CostSeg_30Years = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r31m1;
                                        break;
                                    case 2:
                                        objNPVList.CostSeg_30Years = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r31m2;
                                        break;
                                    case 3:
                                        objNPVList.CostSeg_30Years = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r31m3;
                                        break;
                                    case 4:
                                        objNPVList.CostSeg_30Years = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r31m4;
                                        break;
                                    case 5:
                                        objNPVList.CostSeg_30Years = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r31m5;
                                        break;
                                    case 6:
                                        objNPVList.CostSeg_30Years = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r31m6;
                                        break;
                                    case 7:
                                        objNPVList.CostSeg_30Years = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r31m7;
                                        break;
                                    case 8:
                                        objNPVList.CostSeg_30Years = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r31m8;
                                        break;
                                    case 9:
                                        objNPVList.CostSeg_30Years = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r31m9;
                                        break;
                                    case 10:
                                        objNPVList.CostSeg_30Years = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r31m10;
                                        break;
                                    case 11:
                                        objNPVList.CostSeg_30Years = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r31m11;
                                        break;
                                    case 12:
                                        objNPVList.CostSeg_30Years = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r31m12;
                                        break;
                                    default:
                                        objNPVList.CostSeg_30Years = undefined;
                                        break;
                                }
                            }
                            else if (objReports.FormFields.MonthBuilding == 6.5) {
                                objNPVList.CostSeg_30Years = objReports.CalculativeFields.yr30dep * (objReports.ApplicationConstants.r31m7 + objReports.ApplicationConstants.r31m6) / 2;
                            }
                        }


                        if ((i > 1) && (i < 30)) {
                            switch (i) {
                                case 2:
                                    objNPVList.CostSeg_30Years = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.f29y2;
                                    break;
                                case 3:
                                    objNPVList.CostSeg_30Years = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.f29y3;
                                    break;
                                case 4:
                                    objNPVList.CostSeg_30Years = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.f29y4;
                                    break;
                                case 5:
                                    objNPVList.CostSeg_30Years = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.f29y5;
                                    break;
                                case 6:
                                    objNPVList.CostSeg_30Years = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.f29y6;
                                    break;
                                case 7:
                                    objNPVList.CostSeg_30Years = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.f29y7;
                                    break;
                                case 8:
                                    objNPVList.CostSeg_30Years = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.f29y8;
                                    break;
                                case 9:
                                    objNPVList.CostSeg_30Years = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.f29y9;
                                    break;
                                case 10:
                                    objNPVList.CostSeg_30Years = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.f29y10;
                                    break;
                                case 11:
                                    objNPVList.CostSeg_30Years = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.f29y11;
                                    break;
                                case 12:
                                    objNPVList.CostSeg_30Years = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.f29y12;
                                    break;
                                case 13:
                                    objNPVList.CostSeg_30Years = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.f29y13;
                                    break;
                                case 14:
                                    objNPVList.CostSeg_30Years = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.f29y14;
                                    break;
                                case 15:
                                    objNPVList.CostSeg_30Years = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.f29y15;
                                    break;
                                case 16:
                                    objNPVList.CostSeg_30Years = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.f29y16;
                                    break;
                                case 17:
                                    objNPVList.CostSeg_30Years = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.f29y17;
                                    break;
                                case 18:
                                    objNPVList.CostSeg_30Years = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.f29y18;
                                    break;
                                case 19:
                                    objNPVList.CostSeg_30Years = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.f29y19;
                                    break;
                                case 20:
                                    objNPVList.CostSeg_30Years = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.f29y20;
                                    break;
                                case 21:
                                    objNPVList.CostSeg_30Years = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.f29y21;
                                    break;
                                case 22:
                                    objNPVList.CostSeg_30Years = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.f29y22;
                                    break;
                                case 23:
                                    objNPVList.CostSeg_30Years = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.f29y23;
                                    break;
                                case 24:
                                    objNPVList.CostSeg_30Years = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.f29y24;
                                    break;
                                case 25:
                                    objNPVList.CostSeg_30Years = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.f29y25;
                                    break;
                                case 26:
                                    objNPVList.CostSeg_30Years = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.f29y26;
                                    break;
                                case 27:
                                    objNPVList.CostSeg_30Years = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.f29y27;
                                    break;
                                case 28:
                                    objNPVList.CostSeg_30Years = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.f29y28;
                                    break;
                                case 29:
                                    objNPVList.CostSeg_30Years = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.f29y29;
                                    break;
                                default:
                                    objNPVList.CostSeg_30Years = undefined;
                                    break;
                            }
                        }

                        if ((Cellvalue49_6 > 0) && (Calc30Remainder > 0) && (objNPVList.CostSeg_30Years > 0)) {
                            objNPVList.CostSeg_30Years = objNPVList.CostSeg_30Years * (Accum30Remainder / Calc30Remainder);
                        }
                    }

                    //#endregion

                    //#region 20years

                    if (CostSegStartYear == i) {
                        switch (Math.round(CostSegStartYear)) {
                            case 1:
                                objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y1) * (objReports.CalculativeFields.yr20dep);
                                break;
                            case 2:
                                objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y1 + objReports.ApplicationConstants.f20y2) * (objReports.CalculativeFields.yr20dep);
                                break;
                            case 3:
                                objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y1 + objReports.ApplicationConstants.f20y2 + objReports.ApplicationConstants.f20y3) * (objReports.CalculativeFields.yr20dep);
                                break;
                            case 4:
                                objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y1 + objReports.ApplicationConstants.f20y2 + objReports.ApplicationConstants.f20y3 + objReports.ApplicationConstants.f20y4) * (objReports.CalculativeFields.yr20dep);
                                break;
                            case 5:
                                objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y1 + objReports.ApplicationConstants.f20y2 + objReports.ApplicationConstants.f20y3 + objReports.ApplicationConstants.f20y4 + objReports.ApplicationConstants.f20y5) * (objReports.CalculativeFields.yr20dep);
                                break;
                            case 6:
                                objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y1 + objReports.ApplicationConstants.f20y2 + objReports.ApplicationConstants.f20y3 + objReports.ApplicationConstants.f20y4 + objReports.ApplicationConstants.f20y5 + objReports.ApplicationConstants.f20y6) * (objReports.CalculativeFields.yr20dep);
                                break;
                            case 7:
                                objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y1 + objReports.ApplicationConstants.f20y2 + objReports.ApplicationConstants.f20y3 + objReports.ApplicationConstants.f20y4 + objReports.ApplicationConstants.f20y5 + objReports.ApplicationConstants.f20y6 + objReports.ApplicationConstants.f20y7) * (objReports.CalculativeFields.yr20dep);
                                break;
                            case 8:
                                objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y1 + objReports.ApplicationConstants.f20y2 + objReports.ApplicationConstants.f20y3 + objReports.ApplicationConstants.f20y4 + objReports.ApplicationConstants.f20y5 + objReports.ApplicationConstants.f20y6 + objReports.ApplicationConstants.f20y7 + objReports.ApplicationConstants.f20y8) * (objReports.CalculativeFields.yr20dep);
                                break;
                            case 9:
                                objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y1 + objReports.ApplicationConstants.f20y2 + objReports.ApplicationConstants.f20y3 + objReports.ApplicationConstants.f20y4 + objReports.ApplicationConstants.f20y5 + objReports.ApplicationConstants.f20y6 + objReports.ApplicationConstants.f20y7 + objReports.ApplicationConstants.f20y8 + objReports.ApplicationConstants.f20y9) * (objReports.CalculativeFields.yr20dep);
                                break;
                            case 10:
                                objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y1 + objReports.ApplicationConstants.f20y2 + objReports.ApplicationConstants.f20y3 + objReports.ApplicationConstants.f20y4 + objReports.ApplicationConstants.f20y5 + objReports.ApplicationConstants.f20y6 + objReports.ApplicationConstants.f20y7 + objReports.ApplicationConstants.f20y8 + objReports.ApplicationConstants.f20y9 + objReports.ApplicationConstants.f20y10) * (objReports.CalculativeFields.yr20dep);
                                break;
                            case 11:
                                objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y1 + objReports.ApplicationConstants.f20y2 + objReports.ApplicationConstants.f20y3 + objReports.ApplicationConstants.f20y4 + objReports.ApplicationConstants.f20y5 + objReports.ApplicationConstants.f20y6 + objReports.ApplicationConstants.f20y7 + objReports.ApplicationConstants.f20y8 + objReports.ApplicationConstants.f20y9 + objReports.ApplicationConstants.f20y10 + objReports.ApplicationConstants.f20y11) * (objReports.CalculativeFields.yr20dep);
                                break;
                            case 12:
                                objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y1 + objReports.ApplicationConstants.f20y2 + objReports.ApplicationConstants.f20y3 + objReports.ApplicationConstants.f20y4 + objReports.ApplicationConstants.f20y5 + objReports.ApplicationConstants.f20y6 + objReports.ApplicationConstants.f20y7 + objReports.ApplicationConstants.f20y8 + objReports.ApplicationConstants.f20y9 + objReports.ApplicationConstants.f20y10 + objReports.ApplicationConstants.f20y11 + objReports.ApplicationConstants.f20y12) * (objReports.CalculativeFields.yr20dep);
                                break;
                            case 13:
                                objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y1 + objReports.ApplicationConstants.f20y2 + objReports.ApplicationConstants.f20y3 + objReports.ApplicationConstants.f20y4 + objReports.ApplicationConstants.f20y5 + objReports.ApplicationConstants.f20y6 + objReports.ApplicationConstants.f20y7 + objReports.ApplicationConstants.f20y8 + objReports.ApplicationConstants.f20y9 + objReports.ApplicationConstants.f20y10 + objReports.ApplicationConstants.f20y11 + objReports.ApplicationConstants.f20y12 + objReports.ApplicationConstants.f20y13) * (objReports.CalculativeFields.yr20dep);
                                break;
                            case 14:
                                objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y1 + objReports.ApplicationConstants.f20y2 + objReports.ApplicationConstants.f20y3 + objReports.ApplicationConstants.f20y4 + objReports.ApplicationConstants.f20y5 + objReports.ApplicationConstants.f20y6 + objReports.ApplicationConstants.f20y7 + objReports.ApplicationConstants.f20y8 + objReports.ApplicationConstants.f20y9 + objReports.ApplicationConstants.f20y10 + objReports.ApplicationConstants.f20y11 + objReports.ApplicationConstants.f20y12 + objReports.ApplicationConstants.f20y13 + objReports.ApplicationConstants.f20y14) * (objReports.CalculativeFields.yr20dep);
                                break;
                            case 15:
                                objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f15y1 + objReports.ApplicationConstants.f20y2 + objReports.ApplicationConstants.f20y3 + objReports.ApplicationConstants.f20y4 + objReports.ApplicationConstants.f20y5 + objReports.ApplicationConstants.f20y6 + objReports.ApplicationConstants.f20y7 + objReports.ApplicationConstants.f20y8 + objReports.ApplicationConstants.f20y9 + objReports.ApplicationConstants.f20y10 + objReports.ApplicationConstants.f20y11 + objReports.ApplicationConstants.f20y12 + objReports.ApplicationConstants.f20y13 + objReports.ApplicationConstants.f20y14 + objReports.ApplicationConstants.f20y15) * (objReports.CalculativeFields.yr20dep);
                                break;
                            case 16:
                                objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f15y1 + objReports.ApplicationConstants.f20y2 + objReports.ApplicationConstants.f20y3 + objReports.ApplicationConstants.f20y4 + objReports.ApplicationConstants.f20y5 + objReports.ApplicationConstants.f20y6 + objReports.ApplicationConstants.f20y7 + objReports.ApplicationConstants.f20y8 + objReports.ApplicationConstants.f20y9 + objReports.ApplicationConstants.f20y10 + objReports.ApplicationConstants.f20y11 + objReports.ApplicationConstants.f20y12 + objReports.ApplicationConstants.f20y13 + objReports.ApplicationConstants.f20y14 + objReports.ApplicationConstants.f20y15 + objReports.ApplicationConstants.f20y16) * (objReports.CalculativeFields.yr20dep);
                                break;
                            case 17:
                                objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f15y1 + objReports.ApplicationConstants.f20y2 + objReports.ApplicationConstants.f20y3 + objReports.ApplicationConstants.f20y4 + objReports.ApplicationConstants.f20y5 + objReports.ApplicationConstants.f20y6 + objReports.ApplicationConstants.f20y7 + objReports.ApplicationConstants.f20y8 + objReports.ApplicationConstants.f20y9 + objReports.ApplicationConstants.f20y10 + objReports.ApplicationConstants.f20y11 + objReports.ApplicationConstants.f20y12 + objReports.ApplicationConstants.f20y13 + objReports.ApplicationConstants.f20y14 + objReports.ApplicationConstants.f20y15 + objReports.ApplicationConstants.f20y16 + objReports.ApplicationConstants.f20y17) * (objReports.CalculativeFields.yr20dep);
                                break;
                            case 18:
                                objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f15y1 + objReports.ApplicationConstants.f20y2 + objReports.ApplicationConstants.f20y3 + objReports.ApplicationConstants.f20y4 + objReports.ApplicationConstants.f20y5 + objReports.ApplicationConstants.f20y6 + objReports.ApplicationConstants.f20y7 + objReports.ApplicationConstants.f20y8 + objReports.ApplicationConstants.f20y9 + objReports.ApplicationConstants.f20y10 + objReports.ApplicationConstants.f20y11 + objReports.ApplicationConstants.f20y12 + objReports.ApplicationConstants.f20y13 + objReports.ApplicationConstants.f20y14 + objReports.ApplicationConstants.f20y15 + objReports.ApplicationConstants.f20y16 + objReports.ApplicationConstants.f20y17 + objReports.ApplicationConstants.f20y18) * (objReports.CalculativeFields.yr20dep);
                                break;
                            case 19:
                                objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f15y1 + objReports.ApplicationConstants.f20y2 + objReports.ApplicationConstants.f20y3 + objReports.ApplicationConstants.f20y4 + objReports.ApplicationConstants.f20y5 + objReports.ApplicationConstants.f20y6 + objReports.ApplicationConstants.f20y7 + objReports.ApplicationConstants.f20y8 + objReports.ApplicationConstants.f20y9 + objReports.ApplicationConstants.f20y10 + objReports.ApplicationConstants.f20y11 + objReports.ApplicationConstants.f20y12 + objReports.ApplicationConstants.f20y13 + objReports.ApplicationConstants.f20y14 + objReports.ApplicationConstants.f20y15 + objReports.ApplicationConstants.f20y16 + objReports.ApplicationConstants.f20y17 + objReports.ApplicationConstants.f20y18 + objReports.ApplicationConstants.f20y19) * (objReports.CalculativeFields.yr20dep);
                                break;
                            case 20:
                                objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f15y1 + objReports.ApplicationConstants.f20y2 + objReports.ApplicationConstants.f20y3 + objReports.ApplicationConstants.f20y4 + objReports.ApplicationConstants.f20y5 + objReports.ApplicationConstants.f20y6 + objReports.ApplicationConstants.f20y7 + objReports.ApplicationConstants.f20y8 + objReports.ApplicationConstants.f20y9 + objReports.ApplicationConstants.f20y10 + objReports.ApplicationConstants.f20y11 + objReports.ApplicationConstants.f20y12 + objReports.ApplicationConstants.f20y13 + objReports.ApplicationConstants.f20y14 + objReports.ApplicationConstants.f20y15 + objReports.ApplicationConstants.f20y16 + objReports.ApplicationConstants.f20y17 + objReports.ApplicationConstants.f20y18 + objReports.ApplicationConstants.f20y19 + objReports.ApplicationConstants.f20y20) * (objReports.CalculativeFields.yr20dep);
                                break;
                            default:
                                objNPVList.CostSeg_20Years = undefined;
                                break;
                        }
                        if (CostSegStartYear >= 21) {
                            if (objReports.FormFields.chkBonusDepr == true) {
                                objReports.CalculativeFields.yr20dep = (objReports.CalculativeFields.yr20dep) - objReports.CalculativeFields.yr20dep;
                            }
                            objNPVList.CostSeg_20Years = 1 * objReports.CalculativeFields.yr20dep;
                        }
                        if (objNPVList.CostSeg_20Years !== undefined) {
                            Calc20Remainder = Calc20Remainder - objNPVList.CostSeg_20Years;
                        }

                        if (Cellvalue50_6 > 0) {
                            objNPVList.CostSeg_20Years = Cellvalue50_6;
                            Accum20Remainder = objReports.CalculativeFields.yr20dep - objNPVList.CostSeg_20Years;
                        }
                    }

                    if (Calc20Remainder > 0) {
                        if (CostSegStartYear < i) {
                            switch (i) {
                                case 2:
                                    objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y2) * (objReports.CalculativeFields.yr20dep);
                                    break;
                                case 3:
                                    objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y3) * (objReports.CalculativeFields.yr20dep);
                                    break;
                                case 4:
                                    objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y4) * (objReports.CalculativeFields.yr20dep);
                                    break;
                                case 5:
                                    objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y5) * (objReports.CalculativeFields.yr20dep);
                                    break;
                                case 6:
                                    objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y6) * (objReports.CalculativeFields.yr20dep);
                                    break;
                                case 7:
                                    objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y7) * (objReports.CalculativeFields.yr20dep);
                                    break;
                                case 8:
                                    objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y8) * (objReports.CalculativeFields.yr20dep);
                                    break;
                                case 9:
                                    objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y9) * (objReports.CalculativeFields.yr20dep);
                                    break;
                                case 10:
                                    objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y10) * (objReports.CalculativeFields.yr20dep);
                                    break;
                                case 11:
                                    objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y11) * (objReports.CalculativeFields.yr20dep);
                                    break;
                                case 12:
                                    objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y12) * (objReports.CalculativeFields.yr20dep);
                                    break;
                                case 13:
                                    objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y13) * (objReports.CalculativeFields.yr20dep);
                                    break;
                                case 14:
                                    objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y14) * (objReports.CalculativeFields.yr20dep);
                                    break;
                                case 15:
                                    objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y15) * (objReports.CalculativeFields.yr20dep);
                                    break;
                                case 16:
                                    objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y16) * (objReports.CalculativeFields.yr20dep);
                                    break;
                                case 17:
                                    objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y17) * (objReports.CalculativeFields.yr20dep);
                                    break;
                                case 18:
                                    objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y18) * (objReports.CalculativeFields.yr20dep);
                                    break;
                                case 19:
                                    objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y19) * (objReports.CalculativeFields.yr20dep);
                                    break;
                                case 20:
                                    objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y20) * (objReports.CalculativeFields.yr20dep);
                                    break;
                                case 21:
                                    objNPVList.CostSeg_20Years = (objReports.ApplicationConstants.f20y21) * (objReports.CalculativeFields.yr20dep);
                                    break;
                                default:
                                    objNPVList.CostSeg_20Years = undefined;
                                    break;
                            }

                            if ((Cellvalue50_6 > 0) && (Calc20Remainder > 0) && (objNPVList.CostSeg_20Years !== undefined)) {
                                objNPVList.CostSeg_20Years = objNPVList.CostSeg_20Years * (Accum20Remainder / Calc20Remainder);
                            }
                        }
                    }
                    //#endregion

                    //#region 12years
                    if (CostSegStartYear == i) {
                        switch (Math.round(CostSegStartYear)) {
                            case 1:
                                objNPVList.CostSeg_12Years = (objReports.ApplicationConstants.f12y1) * (objReports.CalculativeFields.yr12dep);
                                break;
                            case 2:
                                objNPVList.CostSeg_12Years = (objReports.ApplicationConstants.f12y1 + objReports.ApplicationConstants.f12y2) * (objReports.CalculativeFields.yr12dep);
                                break;
                            case 3:
                                objNPVList.CostSeg_12Years = (objReports.ApplicationConstants.f12y1 + objReports.ApplicationConstants.f12y2 + objReports.ApplicationConstants.f12y3) * (objReports.CalculativeFields.yr12dep);
                                break;
                            case 4:
                                objNPVList.CostSeg_12Years = (objReports.ApplicationConstants.f12y1 + objReports.ApplicationConstants.f12y2 + objReports.ApplicationConstants.f12y3 + objReports.ApplicationConstants.f12y4) * (objReports.CalculativeFields.yr12dep);
                                break;
                            case 5:
                                objNPVList.CostSeg_12Years = (objReports.ApplicationConstants.f12y1 + objReports.ApplicationConstants.f12y2 + objReports.ApplicationConstants.f12y3 + objReports.ApplicationConstants.f12y4 + (1 * objReports.ApplicationConstants.f12y5)) * (objReports.CalculativeFields.yr12dep);
                                break;
                            case 6:
                                objNPVList.CostSeg_12Years = (objReports.ApplicationConstants.f12y1 + objReports.ApplicationConstants.f12y2 + objReports.ApplicationConstants.f12y3 + objReports.ApplicationConstants.f12y4 + objReports.ApplicationConstants.f12y5 + objReports.ApplicationConstants.f12y6) * (objReports.CalculativeFields.yr12dep);
                                break;
                            case 7:
                                objNPVList.CostSeg_12Years = (objReports.ApplicationConstants.f12y1 + objReports.ApplicationConstants.f12y2 + objReports.ApplicationConstants.f12y3 + objReports.ApplicationConstants.f12y4 + objReports.ApplicationConstants.f12y5 + objReports.ApplicationConstants.f12y6 + objReports.ApplicationConstants.f12y7) * (objReports.CalculativeFields.yr12dep);
                                break;
                            case 8:
                                objNPVList.CostSeg_12Years = (objReports.ApplicationConstants.f12y1 + objReports.ApplicationConstants.f12y2 + objReports.ApplicationConstants.f12y3 + objReports.ApplicationConstants.f12y4 + objReports.ApplicationConstants.f12y5 + objReports.ApplicationConstants.f12y6 + objReports.ApplicationConstants.f12y7 + objReports.ApplicationConstants.f12y8) * (objReports.CalculativeFields.yr12dep);
                                break;
                            case 9:
                                objNPVList.CostSeg_12Years = (objReports.ApplicationConstants.f12y1 + objReports.ApplicationConstants.f12y2 + objReports.ApplicationConstants.f12y3 + objReports.ApplicationConstants.f12y4 + objReports.ApplicationConstants.f12y5 + objReports.ApplicationConstants.f12y6 + objReports.ApplicationConstants.f12y7 + objReports.ApplicationConstants.f12y8 + objReports.ApplicationConstants.f12y9) * (objReports.CalculativeFields.yr12dep);
                                break;
                            case 10:
                                objNPVList.CostSeg_12Years = (objReports.ApplicationConstants.f12y1 + objReports.ApplicationConstants.f12y2 + objReports.ApplicationConstants.f12y3 + objReports.ApplicationConstants.f12y4 + objReports.ApplicationConstants.f12y5 + objReports.ApplicationConstants.f12y6 + objReports.ApplicationConstants.f12y7 + objReports.ApplicationConstants.f12y8 + objReports.ApplicationConstants.f12y9 + objReports.ApplicationConstants.f12y10) * (objReports.CalculativeFields.yr12dep);
                                break;
                            case 11:
                                objNPVList.CostSeg_12Years = (objReports.ApplicationConstants.f12y1 + objReports.ApplicationConstants.f12y2 + objReports.ApplicationConstants.f12y3 + objReports.ApplicationConstants.f12y4 + objReports.ApplicationConstants.f12y5 + objReports.ApplicationConstants.f12y6 + objReports.ApplicationConstants.f12y7 + objReports.ApplicationConstants.f12y8 + objReports.ApplicationConstants.f12y9 + objReports.ApplicationConstants.f12y10 + objReports.ApplicationConstants.f12y11) * (objReports.CalculativeFields.yr12dep);
                                break;
                            case 12:
                                objNPVList.CostSeg_12Years = (objReports.ApplicationConstants.f12y1 + objReports.ApplicationConstants.f12y2 + objReports.ApplicationConstants.f12y3 + objReports.ApplicationConstants.f12y4 + objReports.ApplicationConstants.f12y5 + objReports.ApplicationConstants.f12y6 + objReports.ApplicationConstants.f12y7 + objReports.ApplicationConstants.f12y8 + objReports.ApplicationConstants.f12y9 + objReports.ApplicationConstants.f12y10 + objReports.ApplicationConstants.f12y11 + objReports.ApplicationConstants.f12y12) * (objReports.CalculativeFields.yr12dep);
                                break;
                            default:
                                objNPVList.CostSeg_12Years = undefined;
                                break;
                        }

                        if (CostSegStartYear >= 13) {
                            if (objReports.FormFields.chkBonusDepr == true) {
                                objReports.CalculativeFields.yr12dep = (objReports.CalculativeFields.yr12dep) - objReports.CalculativeFields.yr12dep;
                            }
                            objNPVList.CostSeg_12Years = 1 * objReports.CalculativeFields.yr12dep;
                        }

                        if (objNPVList.CostSeg_12Years !== undefined) {
                            Calc12Remainder = Calc12Remainder - objNPVList.CostSeg_12Years;
                        }

                        if (Cellvalue51_6 > 0) {
                            objNPVList.CostSeg_12Years = Cellvalue51_6;
                            Accum12Remainder = objReports.CalculativeFields.yr12dep - objNPVList.CostSeg_12Years;
                        }
                    }

                    if (Calc12Remainder > 0) {
                        if (CostSegStartYear < i) {
                            switch (Math.round(i)) {
                                case 1:
                                    objNPVList.CostSeg_12Years = (objReports.ApplicationConstants.f12y1) * (objReports.CalculativeFields.yr12dep);
                                    break;
                                case 2:
                                    objNPVList.CostSeg_12Years = (objReports.ApplicationConstants.f12y2) * (objReports.CalculativeFields.yr12dep);
                                    break;
                                case 3:
                                    objNPVList.CostSeg_12Years = (objReports.ApplicationConstants.f12y3) * (objReports.CalculativeFields.yr12dep);
                                    break;
                                case 4:
                                    objNPVList.CostSeg_12Years = (objReports.ApplicationConstants.f12y4) * (objReports.CalculativeFields.yr12dep);
                                    break;
                                case 5:
                                    objNPVList.CostSeg_12Years = (objReports.ApplicationConstants.f12y5) * (objReports.CalculativeFields.yr12dep);
                                    break;
                                case 6:
                                    objNPVList.CostSeg_12Years = (objReports.ApplicationConstants.f12y6) * (objReports.CalculativeFields.yr12dep);
                                    break;
                                case 7:
                                    objNPVList.CostSeg_12Years = (objReports.ApplicationConstants.f12y7) * (objReports.CalculativeFields.yr12dep);
                                    break;
                                case 8:
                                    objNPVList.CostSeg_12Years = (objReports.ApplicationConstants.f12y8) * (objReports.CalculativeFields.yr12dep);
                                    break;
                                case 9:
                                    objNPVList.CostSeg_12Years = (objReports.ApplicationConstants.f12y9) * (objReports.CalculativeFields.yr12dep);
                                    break;
                                case 10:
                                    objNPVList.CostSeg_12Years = (objReports.ApplicationConstants.f12y10) * (objReports.CalculativeFields.yr12dep);
                                    break;
                                case 11:
                                    objNPVList.CostSeg_12Years = (objReports.ApplicationConstants.f12y11) * (objReports.CalculativeFields.yr12dep);
                                    break;
                                case 12:
                                    objNPVList.CostSeg_12Years = (objReports.ApplicationConstants.f12y12) * (objReports.CalculativeFields.yr12dep);
                                    break;
                                case 13:
                                    objNPVList.CostSeg_12Years = (objReports.ApplicationConstants.f12y13) * (objReports.CalculativeFields.yr12dep);
                                    break;
                                default:
                                    objNPVList.CostSeg_12Years = undefined;
                                    break;
                            }

                            if ((Cellvalue51_6 > 0) && (Calc12Remainder > 0) && (objNPVList.CostSeg_12Years !== undefined)) {
                                objNPVList.CostSeg_12Years = objNPVList.CostSeg_12Years * (Accum12Remainder / Calc12Remainder);
                            }
                        }
                    }
                    //#endregion

                    //#region 9 years
                    if (CostSegStartYear == i) {
                        switch (Math.round(CostSegStartYear)) {
                            case 1:
                                objNPVList.CostSeg_9Years = (objReports.ApplicationConstants.f9y1) * (objReports.CalculativeFields.yr9dep);
                                break;
                            case 2:
                                objNPVList.CostSeg_9Years = (objReports.ApplicationConstants.f9y1 + objReports.ApplicationConstants.f9y2) * (objReports.CalculativeFields.yr9dep);
                                break;
                            case 3:
                                objNPVList.CostSeg_9Years = (objReports.ApplicationConstants.f9y1 + objReports.ApplicationConstants.f9y2 + objReports.ApplicationConstants.f9y3) * (objReports.CalculativeFields.yr9dep);
                                break;
                            case 4:
                                objNPVList.CostSeg_9Years = (objReports.ApplicationConstants.f9y1 + objReports.ApplicationConstants.f9y2 + objReports.ApplicationConstants.f9y3 + objReports.ApplicationConstants.f9y4) * (objReports.CalculativeFields.yr9dep);
                                break;
                            case 5:
                                objNPVList.CostSeg_9Years = (objReports.ApplicationConstants.f9y1 + objReports.ApplicationConstants.f9y2 + objReports.ApplicationConstants.f9y3 + objReports.ApplicationConstants.f9y4 + objReports.ApplicationConstants.f9y5) * (objReports.CalculativeFields.yr9dep);
                                break;
                            case 6:
                                objNPVList.CostSeg_9Years = (objReports.ApplicationConstants.f9y1 + objReports.ApplicationConstants.f9y2 + objReports.ApplicationConstants.f9y3 + objReports.ApplicationConstants.f9y4 + objReports.ApplicationConstants.f9y5 + objReports.ApplicationConstants.f9y6) * (objReports.CalculativeFields.yr9dep);
                                break;
                            case 7:
                                objNPVList.CostSeg_9Years = (objReports.ApplicationConstants.f9y1 + objReports.ApplicationConstants.f9y2 + objReports.ApplicationConstants.f9y3 + objReports.ApplicationConstants.f9y4 + objReports.ApplicationConstants.f9y5 + objReports.ApplicationConstants.f9y6 + objReports.ApplicationConstants.f9y7) * (objReports.CalculativeFields.yr9dep);
                                break;
                            case 8:
                                objNPVList.CostSeg_9Years = (objReports.ApplicationConstants.f9y1 + objReports.ApplicationConstants.f9y2 + objReports.ApplicationConstants.f9y3 + objReports.ApplicationConstants.f9y4 + objReports.ApplicationConstants.f9y5 + objReports.ApplicationConstants.f9y6 + objReports.ApplicationConstants.f9y7 + objReports.ApplicationConstants.f9y8) * (objReports.CalculativeFields.yr9dep);
                                break;
                            case 9:
                                objNPVList.CostSeg_9Years = (objReports.ApplicationConstants.f9y1 + objReports.ApplicationConstants.f9y2 + objReports.ApplicationConstants.f9y3 + objReports.ApplicationConstants.f9y4 + objReports.ApplicationConstants.f9y5 + objReports.ApplicationConstants.f9y6 + objReports.ApplicationConstants.f9y7 + objReports.ApplicationConstants.f9y8 + objReports.ApplicationConstants.f9y9) * (objReports.CalculativeFields.yr9dep);
                                break;
                            default:
                                objNPVList.CostSeg_9Years = undefined;
                                break;
                        }

                        if (CostSegStartYear >= 10) {
                            if (objReports.FormFields.chkBonusDepr == true) {
                                objReports.CalculativeFields.yr9dep = (objReports.CalculativeFields.yr9dep) - objReports.CalculativeFields.yr9dep;
                            }
                            objNPVList.CostSeg_9Years = 1 * objReports.CalculativeFields.yr9dep;
                        }

                        if (objNPVList.CostSeg_9Years !== undefined) {
                            Calc9Remainder = Calc9Remainder - objNPVList.CostSeg_9Years;
                        }

                        if (Cellvalue52_6 > 0) {
                            objNPVList.CostSeg_9Years = Cellvalue52_6;
                            Accum9Remainder = objReports.CalculativeFields.yr9dep - objNPVList.CostSeg_9Years;
                        }
                    }

                    if (Calc9Remainder > 0) {
                        if (CostSegStartYear < i) {
                            switch (i) {
                                case 1:
                                    objNPVList.CostSeg_9Years = (objReports.ApplicationConstants.f9y1) * (objReports.CalculativeFields.yr9dep);
                                    break;
                                case 2:
                                    objNPVList.CostSeg_9Years = (objReports.ApplicationConstants.f9y2) * (objReports.CalculativeFields.yr9dep);
                                    break;
                                case 3:
                                    objNPVList.CostSeg_9Years = (objReports.ApplicationConstants.f9y3) * (objReports.CalculativeFields.yr9dep);
                                    break;
                                case 4:
                                    objNPVList.CostSeg_9Years = (objReports.ApplicationConstants.f9y4) * (objReports.CalculativeFields.yr9dep);
                                    break;
                                case 5:
                                    objNPVList.CostSeg_9Years = (objReports.ApplicationConstants.f9y5) * (objReports.CalculativeFields.yr9dep);
                                    break;
                                case 6:
                                    objNPVList.CostSeg_9Years = (objReports.ApplicationConstants.f9y6) * (objReports.CalculativeFields.yr9dep);
                                    break;
                                case 7:
                                    objNPVList.CostSeg_9Years = (objReports.ApplicationConstants.f9y7) * (objReports.CalculativeFields.yr9dep);
                                    break;
                                case 8:
                                    objNPVList.CostSeg_9Years = (objReports.ApplicationConstants.f9y8) * (objReports.CalculativeFields.yr9dep);
                                    break;
                                case 9:
                                    objNPVList.CostSeg_9Years = (objReports.ApplicationConstants.f9y9) * (objReports.CalculativeFields.yr9dep);
                                    break;
                                case 10:
                                    objNPVList.CostSeg_9Years = (objReports.ApplicationConstants.f9y10) * (objReports.CalculativeFields.yr9dep);
                                    break;
                                default:
                                    objNPVList.CostSeg_9Years = undefined;
                                    break;
                            }

                            if ((Cellvalue52_6 > 0) && (Calc9Remainder > 0) && (objNPVList.CostSeg_9Years !== undefined)) {
                                objNPVList.CostSeg_9Years = objNPVList.CostSeg_9Years * (Accum9Remainder / Calc9Remainder);
                            }
                        }
                    }
                    //#endregion

                    //#region Total
                    if (CostSegStartYear <= i) {
                        if (objNPVList.CostSeg_20Years !== undefined) {
                            total20 = objNPVList.CostSeg_20Years;
                        }
                        else {
                            total20 = 0;
                        }

                        if (objNPVList.CostSeg_12Years != undefined) {
                            total12 = objNPVList.CostSeg_12Years;
                        }
                        else {
                            total12 = 0;
                        }

                        if (objNPVList.CostSeg_9Years !== undefined) {
                            total9 = objNPVList.CostSeg_9Years;
                        }
                        else {
                            total9 = 0;
                        }

                        if (objNPVList.CostSeg_30Years !== undefined) {
                            total30 = objNPVList.CostSeg_30Years;
                        }
                        else {
                            total30 = 0;
                        }

                        objNPVList.CostSeg_Total = total20 + total12 + total9 + total30;
                    }

                    //#endregion

                    //#region Difference in Depreciation
                    if (CostSegStartYear <= i) {
                        if (objNPVList.StraightLine_Cumulative !== undefined) {
                            let a: number = objNPVList.StraightLine_Cumulative;
                            if (a > 0) {
                                objNPVList.Difference_In_Depreciation = objNPVList.CostSeg_Total - objNPVList.StraightLine_Cumulative;
                            }
                            else {
                                objNPVList.Difference_In_Depreciation = objNPVList.CostSeg_Total - objNPVList.StraightLine_Annual;
                            }
                        }
                        else {
                            objNPVList.Difference_In_Depreciation = objNPVList.CostSeg_Total - objNPVList.StraightLine_Annual;
                        }
                    }
                    //#endregion

                    //#region Tax savings at specified rate
                    if (objNPVList.Difference_In_Depreciation !== undefined) {
                        let b: number = objNPVList.Difference_In_Depreciation;
                        if (b != 0) {
                            objNPVList.TaxSavingsAtSpecifiedRate = objNPVList.Difference_In_Depreciation * objReports.FormFields.TaxRate / 100;
                        }
                    }

                    if (CostSegStartYear == i) {
                        if ((cellvalueG59 > 0) && (CellvalueG58 > 0)) {
                            CellvalueL59 = objNPVList.TaxSavingsAtSpecifiedRate / CellvalueG58;
                        }
                    }
                    //#endregion

                    //#region Present value of tax savings
                    if (CostSegStartYear <= i) {
                        let years: number = Math.round(i - CostSegStartYear);
                        if (i == 40) {
                            years = years - 0.5;
                        }
                        if (CostSegStartYear < i) {
                            if (objNPVList.TaxSavingsAtSpecifiedRate !== undefined) {
                                let TSAS: number = objNPVList.TaxSavingsAtSpecifiedRate;
                                if (TSAS != 0) {
                                    objNPVList.PresentValueOfTaxSavings = this.PV(objReports.FormFields.DiscountRate, years, 0, TSAS, true);;
                                    objNPVList.PresentValueOfTaxSavings = parseFloat(objNPVList.PresentValueOfTaxSavings.toFixed(2));
                                }
                            }
                        } else {
                            objNPVList.PresentValueOfTaxSavings = parseFloat(((objNPVList.TaxSavingsAtSpecifiedRate === undefined ? 0 : objNPVList.TaxSavingsAtSpecifiedRate) - AfterTaxStudy).toFixed(2));
                        }
                    }
                    //#endregion

                    //#region Cumulative present value of tax savings
                    if (CostSegStartYear <= i) {
                        if (i == 1) {
                            if (objNPVList.PresentValueOfTaxSavings !== undefined) {
                                objNPVList.CumulativePresentValueOfTaxSavings = objNPVList.PresentValueOfTaxSavings;
                            }
                        }
                        else {
                            let pre_cumulative: number = objReports.NPV.NPV_List[i - 2].CumulativePresentValueOfTaxSavings;
                            if (objNPVList.PresentValueOfTaxSavings !== undefined) {
                                if (objReports.NPV.NPV_List[i - 2].CumulativePresentValueOfTaxSavings !== undefined) {
                                    objNPVList.CumulativePresentValueOfTaxSavings = objNPVList.PresentValueOfTaxSavings + pre_cumulative;
                                }
                                else if (objNPVList.PresentValueOfTaxSavings !== undefined) {
                                    objNPVList.CumulativePresentValueOfTaxSavings = objNPVList.PresentValueOfTaxSavings;
                                }
                            } else {
                                objNPVList.CumulativePresentValueOfTaxSavings = (objNPVList.PresentValueOfTaxSavings === undefined ? 0 : objNPVList.PresentValueOfTaxSavings) + (pre_cumulative === undefined ? 0 : pre_cumulative);
                            }
                        }
                    }
                    //#endregion
                } else {
                    objNPVList.YearNo = undefined;
                    objNPVList.StraightLine_Year = undefined;
                    objNPVList.StraightLine_Annual = undefined;
                    objNPVList.CumulativePresentValueOfTaxSavings = undefined;
                    objNPVList.CostSeg_30Years = undefined;
                    objNPVList.CostSeg_20Years = undefined;
                    objNPVList.CostSeg_12Years = undefined;
                    objNPVList.CostSeg_9Years = undefined;
                    objNPVList.CostSeg_Total = undefined;
                    objNPVList.Difference_In_Depreciation = undefined;
                    objNPVList.TaxSavingsAtSpecifiedRate = undefined;
                    objNPVList.PresentValueOfTaxSavings = undefined;
                    objNPVList.CumulativePresentValueOfTaxSavings = undefined;
                }

                if (objNPVList.CostSeg_40Years !== undefined) {
                    objNPVList.CostSeg_MaxYears = objNPVList.CostSeg_40Years;
                } else if (objNPVList.CostSeg_31o5Years !== undefined) {
                    objNPVList.CostSeg_MaxYears = objNPVList.CostSeg_31o5Years;
                } else if (objNPVList.CostSeg_30Years !== undefined) {
                    objNPVList.CostSeg_MaxYears = objNPVList.CostSeg_30Years;
                }

                objReports.NPV.NPV_List.push(objNPVList);
            }
            //#endregion

            //#region  NPV TotalList
            let NPV_TotalLst: NPV_TotalListModel = new NPV_TotalListModel();
            NPV_TotalLst.Index = "Total $";
            objReports.NPV.NPV_List.forEach(x => (NPV_TotalLst.StraightLine_Annual = NPV_TotalLst.StraightLine_Annual + (x.StraightLine_Annual === undefined ? 0 : x.StraightLine_Annual)));
            objReports.NPV.NPV_List.forEach(x => (NPV_TotalLst.CostSeg_MaxYears = NPV_TotalLst.CostSeg_MaxYears + (x.CostSeg_MaxYears === undefined ? 0 : x.CostSeg_MaxYears)));
            objReports.NPV.NPV_List.forEach(x => (NPV_TotalLst.CostSeg_20Years = (NPV_TotalLst.CostSeg_20Years === undefined ? 0 : NPV_TotalLst.CostSeg_20Years) + (x.CostSeg_20Years === undefined ? 0 : x.CostSeg_20Years)));
            objReports.NPV.NPV_List.forEach(x => (NPV_TotalLst.CostSeg_12Years = (NPV_TotalLst.CostSeg_12Years === undefined ? 0 : NPV_TotalLst.CostSeg_12Years) + (x.CostSeg_12Years === undefined ? 0 : x.CostSeg_12Years)));
            objReports.NPV.NPV_List.forEach(x => (NPV_TotalLst.CostSeg_9Years = (NPV_TotalLst.CostSeg_9Years === undefined ? 0 : NPV_TotalLst.CostSeg_9Years) + (x.CostSeg_9Years === undefined ? 0 : x.CostSeg_9Years)));
            objReports.NPV.NPV_List.forEach(x => (NPV_TotalLst.CostSeg_Total = NPV_TotalLst.CostSeg_Total + (x.CostSeg_Total === undefined ? 0 : x.CostSeg_Total)));            
            objReports.NPV.NPV_TotalList.push(NPV_TotalLst);

            NPV_TotalLst = new NPV_TotalListModel();
            NPV_TotalLst.Index = "Total %";
            NPV_TotalLst.StraightLine_Annual = objReports.NPV.NPV_TotalList[0].StraightLine_Annual * 100 / objReports.FormFields.Depreciable_DepreciableBasis;
            NPV_TotalLst.CostSeg_MaxYears = objReports.NPV.NPV_TotalList[0].CostSeg_MaxYears * 100 / objReports.FormFields.Depreciable_DepreciableBasis;
            NPV_TotalLst.CostSeg_20Years = objReports.NPV.NPV_TotalList[0].CostSeg_20Years * 100 / objReports.FormFields.Depreciable_DepreciableBasis;
            NPV_TotalLst.CostSeg_12Years = objReports.NPV.NPV_TotalList[0].CostSeg_12Years * 100 / objReports.FormFields.Depreciable_DepreciableBasis;
            NPV_TotalLst.CostSeg_9Years = objReports.NPV.NPV_TotalList[0].CostSeg_9Years * 100 / objReports.FormFields.Depreciable_DepreciableBasis;
            NPV_TotalLst.CostSeg_Total = objReports.NPV.NPV_TotalList[0].CostSeg_Total * 100 / objReports.FormFields.Depreciable_DepreciableBasis;
            if ((NPV_TotalLst.CostSeg_Total / 100) > 1.002 || (Math.round(NPV_TotalLst.CostSeg_Total) / 100) < 0.999) {
                alert("Warning:  Depreciation does not total 100%");
            }
            objReports.NPV.NPV_TotalList.push(NPV_TotalLst);
            //#endregion

            //#region  Assign Values
            objReports.NPV.NPV_Property.Lt_CompanyName = "";
            objReports.NPV.NPV_Property.Lt_Address = objReports.FormFields.OConnorInfo_Address;
            objReports.NPV.NPV_Property.Lt_City = objReports.FormFields.OConnorInfo_City;
            objReports.NPV.NPV_Property.Lt_State = objReports.FormFields.OConnorInfo_State;
            objReports.NPV.NPV_Property.Lt_Zip = objReports.FormFields.OConnorInfo_Zip;
            objReports.NPV.NPV_Property.Lt_PhoneNo = objReports.FormFields.OConnorInfo_Phone;
            objReports.NPV.NPV_Property.Date = objReports.FormFields.OConnorInfo_ReportDate;
            objReports.NPV.NPV_Property.Rt_PreparedFor_Name = objReports.FormFields.ClientInfo_ContactName;
            objReports.NPV.NPV_Property.Rt_PreparedFor_Company = objReports.FormFields.ClientInfo_Company;
            objReports.NPV.NPV_Property.Rt_Property_Address = objReports.FormFields.PropertyInfo_PropertyAddress;
            objReports.NPV.NPV_Property.Rt_Property_State = objReports.FormFields.PropertyInfo_City + ", " + objReports.FormFields.PropertyInfo_State + " - " + objReports.FormFields.PropertyInfo_Zip;
            objReports.NPV.NPV_Property.Rt_Property_Extra = objReports.FormFields.PropertyInfo_AditionalDescription;
            objReports.NPV.NPV_Property.Rt_PreparedBy_Name = objReports.FormFields.OConnorInfo_PreparedBy;

            objReports.NPV.NPV_Property.Month_Of_Purchase = objReports.FormFields.MonthBuilding;
            objReports.NPV.NPV_Property.Year_Of_Purchase = objReports.FormFields.YearBuilding;
            objReports.NPV.NPV_Property.DiscountRate = objReports.FormFields.DiscountRate * 100;
            objReports.NPV.NPV_Property.Year_Study_Applied = objReports.FormFields.YearStudyApplied;
            objReports.NPV.NPV_Property.TaxRate = objReports.FormFields.TaxRate;
            objReports.NPV.NPV_Property.Depreciable_Basis = objReports.FormFields.Depreciable_DepreciableBasis;
            objReports.NPV.NPV_Property.Cost_Segregation_Study_Fee = objReports.FormFields.CostSegregationStudyFee;
            objReports.NPV.NPV_Property.After_Tax_Cost_Of_Study = AfterTaxStudy;
            objReports.NPV.NPV_Property._9yrs_200Percent_DB_Depreciation = objReports.CalculativeFields.dep9;
            objReports.NPV.NPV_Property._12yrs_200Percent_DB_Depreciation = objReports.CalculativeFields.dep12;
            objReports.NPV.NPV_Property._20yrs_200Percent_DB_Depreciation = objReports.CalculativeFields.dep20;
            objReports.NPV.NPV_Property._Max_yrs_200Percent_DB_Depreciation = objReports.CalculativeFields.dep30;

            objReports.NPV.NPV_Property.AdvisorFlag = AdvisorFlag;
            objReports.NPV.NPV_Property.BonusDepFlag = objReports.FormFields.chkBonusDepr;
            objReports.NPV.NPV_Property.MidQuatFlag = objReports.FormFields.chkMidQuarter;

            objReports.NPV.NPV_Property.Depreciation_Max_Year = 30;

            objReports.NPV.NPV_Property.PropertyType = this.getPropertyTypeTitle(objReports.FormFields.PropertyType);

            //#region Impact of costSegregation
            if (objReports.FormFields.CostSegregationStudyFee > 1000 && AfterTaxStudy > 1000) {
                let Tempflat: number = 0;
                let NumDec: number = 0;
                Tempflat = objReports.NPV.NPV_List[Math.round(CostSegStartYear) - 1].TaxSavingsAtSpecifiedRate / AfterTaxStudy;
                if (Tempflat > 100) {
                    NumDec = 0;
                }
                else {
                    NumDec = 1;
                }
                if (Tempflat > 0 && Tempflat < 100000) {
                    objReports.NPV.NPV_Property.Benefit_CostRatio_1stTaxYear = parseFloat((Tempflat).toFixed(NumDec)) + ":1";
                }
                Tempflat = ((objReports.NPV.NPV_List[Math.round(CostSegStartYear - 1) + 4].CumulativePresentValueOfTaxSavings) + AfterTaxStudy) / AfterTaxStudy;
                if (Tempflat > 100) {
                    NumDec = 0;
                }
                else {
                    NumDec = 1;
                }
                if (Tempflat > 0 && Tempflat < 100000) {
                    objReports.NPV.NPV_Property.Benefit_CostRatio_5TaxYears = parseFloat((Tempflat).toFixed(NumDec)) + ":1";
                }
                else {
                    objReports.NPV.NPV_Property.Benefit_CostRatio_1stTaxYear = undefined;
                    objReports.NPV.NPV_Property.Benefit_CostRatio_5TaxYears = undefined;
                }
                objReports.NPV.NPV_Property.Cumulative_TaxSavings_1stTaxYear = parseFloat((objReports.NPV.NPV_List[Math.round(CostSegStartYear - 1)].CumulativePresentValueOfTaxSavings).toFixed(2));
                if (CostSegStartYear < 23) {
                    objReports.NPV.NPV_Property.Cumulative_TaxSavings_5TaxYears = parseFloat((objReports.NPV.NPV_List[Math.round(CostSegStartYear - 1) + 4].CumulativePresentValueOfTaxSavings).toFixed(2));
                }
            } else {
                objReports.NPV.NPV_Property.Cumulative_TaxSavings_1stTaxYear = parseFloat((objReports.NPV.NPV_List[Math.round(CostSegStartYear - 1)].CumulativePresentValueOfTaxSavings).toFixed(2));
                objReports.NPV.NPV_Property.Cumulative_TaxSavings_5TaxYears = parseFloat((objReports.NPV.NPV_List[Math.round(CostSegStartYear - 1) + 4].CumulativePresentValueOfTaxSavings).toFixed(2));
            }
            //#endregion

            //#endregion      
            return objReports;

        } catch (error) {
            this.ApiClicnt.EventLog("getADS_Apartments_NPVdata", "Error", error);
            alert(error.message);
            return undefined;
        }
    }

    public getADS_Apartments_Depreciationdata(objReports: ReportsModel) {

        let tmpFloat: number = 0;
        let Month: number = 0;
        let WhichQuarter: number = 0;
        let value: number = 0;
        try {
            objReports.CalculativeFields.yr9dep = objReports.CalculativeFields.dep9;
            objReports.CalculativeFields.yr12dep = objReports.CalculativeFields.dep12;
            objReports.CalculativeFields.yr20dep = objReports.CalculativeFields.dep20;
            objReports.CalculativeFields.yr30dep = objReports.CalculativeFields.dep30;

            objReports.ApplicationConstants = this.getADS_Apartments_ApplicationConstants_Data();

            //#region UseMidQuarter
            if (objReports.FormFields.chkMidQuarter == true) {
                if ((objReports.FormFields.MonthBuilding > 0) && (objReports.FormFields.MonthBuilding < 4)) {
                    WhichQuarter = 1;
                }
                else if ((objReports.FormFields.MonthBuilding > 3) && (objReports.FormFields.MonthBuilding < 7)) {
                    WhichQuarter = 2;
                }
                else if ((objReports.FormFields.MonthBuilding > 6) && (objReports.FormFields.MonthBuilding < 10)) {
                    WhichQuarter = 3;
                }
                else if ((objReports.FormFields.MonthBuilding > 9) && (objReports.FormFields.MonthBuilding < 13)) {
                    WhichQuarter = 4;
                }

                objReports.ApplicationConstants = this.UseADS_MidQuarterValues(WhichQuarter, objReports.ApplicationConstants);
            }
            //#endregion

            //#region depreciation Values
            for (let i = 1; i <= 31; i++) {

                let objDepreciationList = new Depreciation_ListModel();

                objDepreciationList.Year = i;

                //#region Calculate 30Years
                if ((Month <= 12) && (Month != 6.5)) {
                    switch (Math.round(Month)) {
                        case 1:
                            tmpFloat = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r1m1;
                            break;
                        case 2:
                            tmpFloat = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r1m2;
                            break;
                        case 3:
                            tmpFloat = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r1m3;
                            break;
                        case 4:
                            tmpFloat = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r1m4;
                            break;
                        case 5:
                            tmpFloat = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r1m5;
                            break;
                        case 6:
                            tmpFloat = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r1m6;
                            break;
                        case 7:
                            tmpFloat = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r1m7;
                            break;
                        case 8:
                            tmpFloat = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r1m8;
                            break;
                        case 9:
                            tmpFloat = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r1m9;
                            break;
                        case 10:
                            tmpFloat = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r1m10;
                            break;
                        case 11:
                            tmpFloat = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r1m11;
                            break;
                        case 12:
                            tmpFloat = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r1m12;
                            break;
                    }
                }
                else if (Month == 6.5) {
                    tmpFloat = objReports.CalculativeFields.yr30dep * (objReports.ApplicationConstants.r1m6 + objReports.ApplicationConstants.r1m7) / 2;
                }

                if (i == 1) {
                    objDepreciationList.YearDepreciation = tmpFloat;
                }

                if ((i > 1) && (i < 30)) {
                    switch (i) {
                        case 2:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.f29y2;
                            break;
                        case 3:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.f29y3;
                            break;
                        case 4:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.f29y4;
                            break;
                        case 5:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.f29y5;
                            break;
                        case 6:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.f29y6;
                            break;
                        case 7:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.f29y7;
                            break;
                        case 8:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.f29y8;
                            break;
                        case 9:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.f29y9;
                            break;
                        case 10:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.f29y10;
                            break;
                        case 11:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.f29y11;
                            break;
                        case 12:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.f29y12;
                            break;
                        case 13:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.f29y13;
                            break;
                        case 14:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.f29y14;
                            break;
                        case 15:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.f29y15;
                            break;
                        case 16:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.f29y16;
                            break;
                        case 17:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.f29y17;
                            break;
                        case 18:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.f29y18;
                            break;
                        case 19:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.f29y19;
                            break;
                        case 20:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.f29y20;
                            break;
                        case 21:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.f29y21;
                            break;
                        case 22:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.f29y22;
                            break;
                        case 23:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.f29y23;
                            break;
                        case 24:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.f29y24;
                            break;
                        case 25:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.f29y25;
                            break;
                        case 26:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.f29y26;
                            break;
                        case 27:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.f29y27;
                            break;
                        case 28:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.f29y28;
                            break;
                        case 29:
                            objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.f29y29;
                            break;
                        default:
                            objDepreciationList.YearDepreciation = undefined;
                            break;
                    }
                }
                if (i == 30) {
                    if ((Month <= 12) && (Month != 6.5)) {
                        switch (Math.round(Month)) {
                            case 1:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r30m1;
                                break;
                            case 2:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r30m2;
                                break;
                            case 3:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r30m3;
                                break;
                            case 4:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r30m4;
                                break;
                            case 5:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r30m5;
                                break;
                            case 6:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r30m6;
                                break;
                            case 7:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r30m7;
                                break;
                            case 8:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r30m8;
                                break;
                            case 9:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r30m9;
                                break;
                            case 10:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r30m10;
                                break;
                            case 11:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r30m11;
                                break;
                            case 12:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r30m12;
                                break;
                            default:
                                objDepreciationList.YearDepreciation = undefined;
                                break;
                        }
                    }
                    else if (Month == 6.5) {
                        objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr30dep * (objReports.ApplicationConstants.r30m7 + objReports.ApplicationConstants.r30m6) / 2;
                    }
                }
                if (i == 31) {
                    if ((Month <= 12) && (Month != 6.5)) {
                        switch (Math.round(Month)) {
                            case 1:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r31m1;
                                break;
                            case 2:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r31m2;
                                break;
                            case 3:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r31m3;
                                break;
                            case 4:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r31m4;
                                break;
                            case 5:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r31m5;
                                break;
                            case 6:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r31m6;
                                break;
                            case 7:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r31m7;
                                break;
                            case 8:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r31m8;
                                break;
                            case 9:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r31m9;
                                break;
                            case 10:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r31m10;
                                break;
                            case 11:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r31m11;
                                break;
                            case 12:
                                objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr30dep * objReports.ApplicationConstants.r31m12;
                                break;
                            default:
                                objDepreciationList.YearDepreciation = undefined;
                                break;
                        }
                    }
                    else if (Month == 6.5) {
                        objDepreciationList.YearDepreciation = objReports.CalculativeFields.yr30dep * (objReports.ApplicationConstants.r31m7 + objReports.ApplicationConstants.r31m6) / 2;
                    }
                }
                objReports.Depreciation._30YearsDepreciation.push(objDepreciationList);
                //#endregion

                //#region Calculate 20Years
                if (i <= 21) {
                    objDepreciationList = new Depreciation_ListModel();
                    objDepreciationList.Year = i;
                    switch (i) {
                        case 1:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f20y1 * objReports.CalculativeFields.yr20dep;
                            break;
                        case 2:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f20y2 * objReports.CalculativeFields.yr20dep;
                            break;
                        case 3:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f20y3 * objReports.CalculativeFields.yr20dep;
                            break;
                        case 4:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f20y4 * objReports.CalculativeFields.yr20dep;
                            break;
                        case 5:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f20y5 * objReports.CalculativeFields.yr20dep;
                            break;
                        case 6:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f20y6 * objReports.CalculativeFields.yr20dep;
                            break;
                        case 7:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f20y7 * objReports.CalculativeFields.yr20dep;
                            break;
                        case 8:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f20y8 * objReports.CalculativeFields.yr20dep;
                            break;
                        case 9:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f20y9 * objReports.CalculativeFields.yr20dep;
                            break;
                        case 10:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f20y10 * objReports.CalculativeFields.yr20dep;
                            break;
                        case 11:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f20y11 * objReports.CalculativeFields.yr20dep;
                            break;
                        case 12:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f20y12 * objReports.CalculativeFields.yr20dep;
                            break;
                        case 13:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f20y13 * objReports.CalculativeFields.yr20dep;
                            break;
                        case 14:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f20y14 * objReports.CalculativeFields.yr20dep;
                            break;
                        case 15:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f20y15 * objReports.CalculativeFields.yr20dep;
                            break;
                        case 16:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f20y16 * objReports.CalculativeFields.yr20dep;
                            break;
                        case 17:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f20y17 * objReports.CalculativeFields.yr20dep;
                            break;
                        case 18:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f20y18 * objReports.CalculativeFields.yr20dep;
                            break;
                        case 19:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f20y19 * objReports.CalculativeFields.yr20dep;
                            break;
                        case 20:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f20y20 * objReports.CalculativeFields.yr20dep;
                            break;
                        case 21:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f20y21 * objReports.CalculativeFields.yr20dep;
                            break;
                        default:
                            objDepreciationList.YearDepreciation = undefined;
                            break;
                    }
                    objReports.Depreciation._20YearsDepreciation.push(objDepreciationList);
                }
                //#endregion

                //#region Calculate 12 Years
                if (i <= 13) {
                    objDepreciationList = new Depreciation_ListModel();
                    objDepreciationList.Year = i;
                    switch (i) {
                        case 1:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f12y1 * objReports.CalculativeFields.yr12dep;
                            break;
                        case 2:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f12y2 * objReports.CalculativeFields.yr12dep;
                            break;
                        case 3:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f12y3 * objReports.CalculativeFields.yr12dep;
                            break;
                        case 4:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f12y4 * objReports.CalculativeFields.yr12dep;
                            break;
                        case 5:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f12y5 * objReports.CalculativeFields.yr12dep;
                            break;
                        case 6:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f12y6 * objReports.CalculativeFields.yr12dep;
                            break;
                        case 7:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f12y7 * objReports.CalculativeFields.yr12dep;
                            break;
                        case 8:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f12y8 * objReports.CalculativeFields.yr12dep;
                            break;
                        case 9:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f12y9 * objReports.CalculativeFields.yr12dep;
                            break;
                        case 10:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f12y10 * objReports.CalculativeFields.yr12dep;
                            break;
                        case 11:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f12y11 * objReports.CalculativeFields.yr12dep;
                            break;
                        case 12:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f12y12 * objReports.CalculativeFields.yr12dep;
                            break;
                        case 13:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f12y13 * objReports.CalculativeFields.yr12dep;
                            break;
                        default:
                            objDepreciationList.YearDepreciation = undefined;
                            break;
                    }
                    objReports.Depreciation._12YearsDepreciation.push(objDepreciationList);
                }
                //#endregion

                //#region Calculate 9Years
                if (i <= 10) {
                    objDepreciationList = new Depreciation_ListModel();
                    objDepreciationList.Year = i;
                    switch (i) {
                        case 1:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f9y1 * objReports.CalculativeFields.yr9dep;
                            break;
                        case 2:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f9y2 * objReports.CalculativeFields.yr9dep;
                            break;
                        case 3:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f9y3 * objReports.CalculativeFields.yr9dep;
                            break;
                        case 4:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f9y4 * objReports.CalculativeFields.yr9dep;
                            break;
                        case 5:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f9y5 * objReports.CalculativeFields.yr9dep;
                            break;
                        case 6:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f9y6 * objReports.CalculativeFields.yr9dep;
                            break;
                        case 7:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f9y7 * objReports.CalculativeFields.yr9dep;
                            break;
                        case 8:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f9y8 * objReports.CalculativeFields.yr9dep;
                            break;
                        case 9:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f9y9 * objReports.CalculativeFields.yr9dep;
                            break;
                        case 10:
                            objDepreciationList.YearDepreciation = objReports.ApplicationConstants.f9y10 * objReports.CalculativeFields.yr9dep;
                            break;
                        default:
                            objDepreciationList.YearDepreciation = undefined;
                            break;
                    }
                    objReports.Depreciation._9YearsDepreciation.push(objDepreciationList);
                }
                //#endregion
            }
            //#endregion

            value = 0;
            objReports.Depreciation._30YearsDepreciation.forEach(x => value = (value + x.YearDepreciation));
            objReports.Depreciation._30YearsBasis = value;
            objReports.Depreciation._MaxYearsBasis = value;
            value = 0;
            objReports.Depreciation._20YearsDepreciation.forEach(x => value = (value + x.YearDepreciation));
            objReports.Depreciation._20YearsBasis = value;
            value = 0;
            objReports.Depreciation._12YearsDepreciation.forEach(x => value = (value + x.YearDepreciation));
            objReports.Depreciation._12YearsBasis = value;
            value = 0;
            objReports.Depreciation._9YearsDepreciation.forEach(x => value = (value + x.YearDepreciation));
            objReports.Depreciation._9YearsBasis = value;
            objReports.Depreciation.Depreciation_Max_Year = 40;
            objReports.Depreciation._MaxYearsBasis = objReports.CalculativeFields.dep30;
            objReports.Depreciation._30YearsBasis = objReports.CalculativeFields.dep30;
            objReports.Depreciation._20YearsBasis = objReports.CalculativeFields.dep20;
            objReports.Depreciation._12YearsBasis = objReports.CalculativeFields.dep12;
            objReports.Depreciation._9YearsBasis = objReports.CalculativeFields.dep9;

            objReports.Depreciation._MaxYearsDepreciation = objReports.Depreciation._30YearsDepreciation;
            return objReports;

        } catch (error) {
            this.ApiClicnt.EventLog("getADS_Apartments_Depreciationdata", "Error", error);
            alert(error.message);
            return undefined;
        }
    }

    public getADS_Apartments_ApplicationConstants_Data() {

        let ApplicationConstants = new ApplicationConstantsModel();

        ApplicationConstants.r1m1 = 0.03204;
        ApplicationConstants.r1m2 = 0.02926;
        ApplicationConstants.r1m3 = 0.02649;
        ApplicationConstants.r1m4 = 0.02371;
        ApplicationConstants.r1m5 = 0.02093;
        ApplicationConstants.r1m6 = 0.01815;
        ApplicationConstants.r1m7 = 0.01528;
        ApplicationConstants.r1m8 = 0.01250;
        ApplicationConstants.r1m9 = 0.00972;
        ApplicationConstants.r1m10 = 0.00694;
        ApplicationConstants.r1m11 = 0.00417;
        ApplicationConstants.r1m12 = 0.00139;

        // ApplicationConstants.f29y1 = 0.01667;
        ApplicationConstants.f29y2 = 0.03333;
        ApplicationConstants.f29y3 = 0.03333;
        ApplicationConstants.f29y4 = 0.03333;
        ApplicationConstants.f29y5 = 0.03333;
        ApplicationConstants.f29y6 = 0.03333;
        ApplicationConstants.f29y7 = 0.03333;
        ApplicationConstants.f29y8 = 0.03333;
        ApplicationConstants.f29y9 = 0.03333;
        ApplicationConstants.f29y10 = 0.03333;
        ApplicationConstants.f29y11 = 0.03333;
        ApplicationConstants.f29y12 = 0.03333;
        ApplicationConstants.f29y13 = 0.03334;
        ApplicationConstants.f29y14 = 0.03333;
        ApplicationConstants.f29y15 = 0.03334;
        ApplicationConstants.f29y16 = 0.03333;
        ApplicationConstants.f29y17 = 0.03334;
        ApplicationConstants.f29y18 = 0.03334;
        ApplicationConstants.f29y19 = 0.03333;
        ApplicationConstants.f29y20 = 0.03334;
        ApplicationConstants.f29y21 = 0.03333;
        ApplicationConstants.f29y22 = 0.03334;
        ApplicationConstants.f29y23 = 0.03333;
        ApplicationConstants.f29y24 = 0.03334;
        ApplicationConstants.f29y25 = 0.03333;
        ApplicationConstants.f29y26 = 0.03334;
        ApplicationConstants.f29y27 = 0.03333;
        ApplicationConstants.f29y28 = 0.03334;
        ApplicationConstants.f29y29 = 0.03333;
        // ApplicationConstants.f29y30 = 0.03334;
        // ApplicationConstants.f29y31 = 0.01667;

        ApplicationConstants.r30m1 = 0.03333;
        ApplicationConstants.r30m2 = 0.03333;
        ApplicationConstants.r30m3 = 0.03333;
        ApplicationConstants.r30m4 = 0.03333;
        ApplicationConstants.r30m5 = 0.03333;
        ApplicationConstants.r30m6 = 0.03333;
        ApplicationConstants.r30m7 = 0.03333;
        ApplicationConstants.r30m8 = 0.03333;
        ApplicationConstants.r30m9 = 0.03333;
        ApplicationConstants.r30m10 = 0.03333;
        ApplicationConstants.r30m11 = 0.03333;
        ApplicationConstants.r30m12 = 0.03333;

        ApplicationConstants.r31m1 = 0.00139;
        ApplicationConstants.r31m2 = 0.00417;
        ApplicationConstants.r31m3 = 0.00694;
        ApplicationConstants.r31m4 = 0.00972;
        ApplicationConstants.r31m5 = 0.01250;
        ApplicationConstants.r31m6 = 0.01528;
        ApplicationConstants.r31m12 = 0.03204;
        ApplicationConstants.r31m11 = 0.02926;
        ApplicationConstants.r31m10 = 0.02649;
        ApplicationConstants.r31m9 = 0.02371;
        ApplicationConstants.r31m8 = 0.02093;
        ApplicationConstants.r31m7 = 0.01815;

        ApplicationConstants.f9y1 = 0.0556;
        ApplicationConstants.f9y2 = 0.1111;
        ApplicationConstants.f9y3 = 0.1111;
        ApplicationConstants.f9y4 = 0.1111;
        ApplicationConstants.f9y5 = 0.1111;
        ApplicationConstants.f9y6 = 0.1111;
        ApplicationConstants.f9y7 = 0.1111;
        ApplicationConstants.f9y8 = 0.1111;
        ApplicationConstants.f9y9 = 0.1111;
        ApplicationConstants.f9y10 = 0.0556;

        ApplicationConstants.f12y1 = 0.0417;
        ApplicationConstants.f12y2 = 0.0833;
        ApplicationConstants.f12y3 = 0.0833;
        ApplicationConstants.f12y4 = 0.0833;
        ApplicationConstants.f12y5 = 0.0833;
        ApplicationConstants.f12y6 = 0.0833;
        ApplicationConstants.f12y7 = 0.0833;
        ApplicationConstants.f12y8 = 0.0833;
        ApplicationConstants.f12y9 = 0.0833;
        ApplicationConstants.f12y10 = 0.0833;
        ApplicationConstants.f12y11 = 0.0833;
        ApplicationConstants.f12y12 = 0.0833;
        ApplicationConstants.f12y13 = 0.0417;

        ApplicationConstants.f20y1 = 0.025;
        ApplicationConstants.f20y2 = 0.05;
        ApplicationConstants.f20y3 = 0.05;
        ApplicationConstants.f20y4 = 0.05;
        ApplicationConstants.f20y5 = 0.05;
        ApplicationConstants.f20y6 = 0.05;
        ApplicationConstants.f20y7 = 0.05;
        ApplicationConstants.f20y8 = 0.05;
        ApplicationConstants.f20y9 = 0.05;
        ApplicationConstants.f20y10 = 0.05;
        ApplicationConstants.f20y11 = 0.05;
        ApplicationConstants.f20y12 = 0.05;
        ApplicationConstants.f20y13 = 0.05;
        ApplicationConstants.f20y14 = 0.05;
        ApplicationConstants.f20y15 = 0.05;
        ApplicationConstants.f20y16 = 0.05;
        ApplicationConstants.f20y17 = 0.05;
        ApplicationConstants.f20y18 = 0.05;
        ApplicationConstants.f20y19 = 0.05;
        ApplicationConstants.f20y20 = 0.05;
        ApplicationConstants.f20y21 = 0.025;

        ApplicationConstants.acc30_3 = 0.07272;
        ApplicationConstants.acc30_4 = 0.10908;
        ApplicationConstants.acc30_5 = 0.14544;
        ApplicationConstants.acc30_6 = 0.1818;
        ApplicationConstants.acc30_7 = 0.21816;
        ApplicationConstants.acc30_8 = 0.25452;
        ApplicationConstants.acc30_9 = 0.29088;
        ApplicationConstants.acc30_10 = 0.32725;
        ApplicationConstants.acc30_11 = 0.36361;
        ApplicationConstants.acc30_12 = 0.39998;
        ApplicationConstants.acc30_13 = 0.43634;
        ApplicationConstants.acc30_14 = 0.47271;
        ApplicationConstants.acc30_15 = 0.50907;
        ApplicationConstants.acc30_16 = 0.54544;
        ApplicationConstants.acc30_17 = 0.5818;
        ApplicationConstants.acc30_18 = 0.61817;
        ApplicationConstants.acc30_19 = 0.65453;
        ApplicationConstants.acc30_20 = 0.6909;
        ApplicationConstants.acc30_21 = 0.72726;
        ApplicationConstants.acc30_22 = 0.76363;
        ApplicationConstants.acc30_23 = 0.79999;
        ApplicationConstants.acc30_24 = 0.83636;
        ApplicationConstants.acc30_25 = 0.87272;
        ApplicationConstants.acc30_26 = 0.90909;
        ApplicationConstants.acc30_27 = 0.94545;
        ApplicationConstants.acc30_28 = 0.94545;
        ApplicationConstants.acc30_29 = 0.94545;
        ApplicationConstants.acc30_30 = 0.94545;
        return ApplicationConstants;
    }
    //#endregion

    //#region ADS Mid-Quarter and BonousDepreciation
    public UseADS_MidQuarterValues(WhichQuarter: number, objApplicationConstants = undefined, propType: string = "") {

        let ApplicationConstants = new ApplicationConstantsModel();
        if (objApplicationConstants !== undefined) {
            ApplicationConstants = objApplicationConstants;
        }

        //#region switch Case
        switch (WhichQuarter) {
            case 1:

                ApplicationConstants.f9y1 = 0.0972;
                ApplicationConstants.f9y2 = 0.1111;
                ApplicationConstants.f9y3 = 0.1111;
                ApplicationConstants.f9y4 = 0.1111;
                ApplicationConstants.f9y5 = 0.1111;
                ApplicationConstants.f9y6 = 0.1111;
                ApplicationConstants.f9y7 = 0.1111;
                ApplicationConstants.f9y8 = 0.1111;
                ApplicationConstants.f9y9 = 0.1111;
                ApplicationConstants.f9y10 = 0.0139;

                ApplicationConstants.f12y1 = 0.0729;
                ApplicationConstants.f12y2 = 0.0833;
                ApplicationConstants.f12y3 = 0.0833;
                ApplicationConstants.f12y4 = 0.0833;
                ApplicationConstants.f12y5 = 0.0833;
                ApplicationConstants.f12y6 = 0.0834;
                ApplicationConstants.f12y7 = 0.0833;
                ApplicationConstants.f12y8 = 0.0834;
                ApplicationConstants.f12y9 = 0.0833;
                ApplicationConstants.f12y10 = 0.0834;
                ApplicationConstants.f12y11 = 0.0833;
                ApplicationConstants.f12y12 = 0.0834;
                ApplicationConstants.f12y13 = 0.0104;

                ApplicationConstants.f20y1 = 0.04375;
                ApplicationConstants.f20y2 = 0.05;
                ApplicationConstants.f20y3 = 0.05;
                ApplicationConstants.f20y4 = 0.05;
                ApplicationConstants.f20y5 = 0.05;
                ApplicationConstants.f20y6 = 0.05;
                ApplicationConstants.f20y7 = 0.05;
                ApplicationConstants.f20y8 = 0.05;
                ApplicationConstants.f20y9 = 0.05;
                ApplicationConstants.f20y10 = 0.05;
                ApplicationConstants.f20y11 = 0.05;
                ApplicationConstants.f20y12 = 0.05;
                ApplicationConstants.f20y13 = 0.05;
                ApplicationConstants.f20y14 = 0.05;
                ApplicationConstants.f20y15 = 0.05;
                ApplicationConstants.f20y16 = 0.05;
                ApplicationConstants.f20y17 = 0.05;
                ApplicationConstants.f20y18 = 0.05;
                ApplicationConstants.f20y19 = 0.05;
                ApplicationConstants.f20y20 = 0.05;
                ApplicationConstants.f20y21 = 0.00625;
                break;
            case 2:
                ApplicationConstants.f9y1 = 0.0694;
                ApplicationConstants.f9y2 = 0.1111;
                ApplicationConstants.f9y3 = 0.1111;
                ApplicationConstants.f9y4 = 0.1111;
                ApplicationConstants.f9y5 = 0.1111;
                ApplicationConstants.f9y6 = 0.1111;
                ApplicationConstants.f9y7 = 0.1111;
                ApplicationConstants.f9y8 = 0.1112;
                ApplicationConstants.f9y9 = 0.1111;
                ApplicationConstants.f9y10 = 0.0417;

                ApplicationConstants.f12y1 = 0.0521;
                ApplicationConstants.f12y2 = 0.0833;
                ApplicationConstants.f12y3 = 0.0833;
                ApplicationConstants.f12y4 = 0.0833;
                ApplicationConstants.f12y5 = 0.0833;
                ApplicationConstants.f12y6 = 0.0833;
                ApplicationConstants.f12y7 = 0.0834;
                ApplicationConstants.f12y8 = 0.0833;
                ApplicationConstants.f12y9 = 0.0834;
                ApplicationConstants.f12y10 = 0.0833;
                ApplicationConstants.f12y11 = 0.0834;
                ApplicationConstants.f12y12 = 0.0833;
                ApplicationConstants.f12y13 = 0.0313;

                ApplicationConstants.f20y1 = 0.03125;
                ApplicationConstants.f20y2 = 0.05;
                ApplicationConstants.f20y3 = 0.05;
                ApplicationConstants.f20y4 = 0.05;
                ApplicationConstants.f20y5 = 0.05;
                ApplicationConstants.f20y6 = 0.05;
                ApplicationConstants.f20y7 = 0.05;
                ApplicationConstants.f20y8 = 0.05;
                ApplicationConstants.f20y9 = 0.05;
                ApplicationConstants.f20y10 = 0.05;
                ApplicationConstants.f20y11 = 0.05;
                ApplicationConstants.f20y12 = 0.05;
                ApplicationConstants.f20y13 = 0.05;
                ApplicationConstants.f20y14 = 0.05;
                ApplicationConstants.f20y15 = 0.05;
                ApplicationConstants.f20y16 = 0.05;
                ApplicationConstants.f20y17 = 0.05;
                ApplicationConstants.f20y18 = 0.05;
                ApplicationConstants.f20y19 = 0.05;
                ApplicationConstants.f20y20 = 0.05;
                ApplicationConstants.f20y21 = 0.01875;
                break;
            case 3:
                ApplicationConstants.f9y1 = 0.0417;
                ApplicationConstants.f9y2 = 0.1111;
                ApplicationConstants.f9y3 = 0.1111;
                ApplicationConstants.f9y4 = 0.1111;
                ApplicationConstants.f9y5 = 0.1111;
                ApplicationConstants.f9y6 = 0.1111;
                ApplicationConstants.f9y7 = 0.1111;
                ApplicationConstants.f9y8 = 0.1111;
                ApplicationConstants.f9y9 = 0.1111;
                ApplicationConstants.f9y10 = 0.0695;

                ApplicationConstants.f12y1 = 0.0313;
                ApplicationConstants.f12y2 = 0.0833;
                ApplicationConstants.f12y3 = 0.0833;
                ApplicationConstants.f12y4 = 0.0833;
                ApplicationConstants.f12y5 = 0.0833;
                ApplicationConstants.f12y6 = 0.0833;
                ApplicationConstants.f12y7 = 0.0834;
                ApplicationConstants.f12y8 = 0.0833;
                ApplicationConstants.f12y9 = 0.0834;
                ApplicationConstants.f12y10 = 0.0833;
                ApplicationConstants.f12y11 = 0.0834;
                ApplicationConstants.f12y12 = 0.0833;
                ApplicationConstants.f12y13 = 0.0521;

                ApplicationConstants.f20y1 = 0.01875;
                ApplicationConstants.f20y2 = 0.05;
                ApplicationConstants.f20y3 = 0.05;
                ApplicationConstants.f20y4 = 0.05;
                ApplicationConstants.f20y5 = 0.05;
                ApplicationConstants.f20y6 = 0.05;
                ApplicationConstants.f20y7 = 0.05;
                ApplicationConstants.f20y8 = 0.05;
                ApplicationConstants.f20y9 = 0.05;
                ApplicationConstants.f20y10 = 0.05;
                ApplicationConstants.f20y11 = 0.05;
                ApplicationConstants.f20y12 = 0.05;
                ApplicationConstants.f20y13 = 0.05;
                ApplicationConstants.f20y14 = 0.05;
                ApplicationConstants.f20y15 = 0.05;
                ApplicationConstants.f20y16 = 0.05;
                ApplicationConstants.f20y17 = 0.05;
                ApplicationConstants.f20y18 = 0.05;
                ApplicationConstants.f20y19 = 0.05;
                ApplicationConstants.f20y20 = 0.05;
                ApplicationConstants.f20y21 = 0.03125;
                break;

            case 4:
                ApplicationConstants.f9y1 = 0.0139;
                ApplicationConstants.f9y2 = 0.1111;
                ApplicationConstants.f9y3 = 0.1111;
                ApplicationConstants.f9y4 = 0.1111;
                ApplicationConstants.f9y5 = 0.1111;
                ApplicationConstants.f9y6 = 0.1111;
                ApplicationConstants.f9y7 = 0.1111;
                ApplicationConstants.f9y8 = 0.1111;
                ApplicationConstants.f9y9 = 0.1111;
                ApplicationConstants.f9y10 = 0.0973;

                ApplicationConstants.f12y1 = 0.0104;
                ApplicationConstants.f12y2 = 0.0833;
                ApplicationConstants.f12y3 = 0.0833;
                ApplicationConstants.f12y4 = 0.0833;
                ApplicationConstants.f12y5 = 0.0833;
                ApplicationConstants.f12y6 = 0.0834;
                ApplicationConstants.f12y7 = 0.0833;
                ApplicationConstants.f12y8 = 0.0834;
                ApplicationConstants.f12y9 = 0.0833;
                ApplicationConstants.f12y10 = 0.0834;
                ApplicationConstants.f12y11 = 0.0833;
                ApplicationConstants.f12y12 = 0.0834;
                ApplicationConstants.f12y13 = 0.0729;

                ApplicationConstants.f20y1 = 0.00625;
                ApplicationConstants.f20y2 = 0.05;
                ApplicationConstants.f20y3 = 0.05;
                ApplicationConstants.f20y4 = 0.05;
                ApplicationConstants.f20y5 = 0.05;
                ApplicationConstants.f20y6 = 0.05;
                ApplicationConstants.f20y7 = 0.05;
                ApplicationConstants.f20y8 = 0.05;
                ApplicationConstants.f20y9 = 0.05;
                ApplicationConstants.f20y10 = 0.05;
                ApplicationConstants.f20y11 = 0.05;
                ApplicationConstants.f20y12 = 0.05;
                ApplicationConstants.f20y13 = 0.05;
                ApplicationConstants.f20y14 = 0.05;
                ApplicationConstants.f20y15 = 0.05;
                ApplicationConstants.f20y16 = 0.05;
                ApplicationConstants.f20y17 = 0.05;
                ApplicationConstants.f20y18 = 0.05;
                ApplicationConstants.f20y19 = 0.05;
                ApplicationConstants.f20y20 = 0.05;
                ApplicationConstants.f20y21 = 0.04375;
                break;
        }
        //#endregion
        ApplicationConstants.pvts_1 = 1.00000;
        ApplicationConstants.pvts_2 = 0.952380944307722;
        ApplicationConstants.pvts_3 = 0.907029473507287;
        ApplicationConstants.pvts_4 = 0.863837536119802;
        ApplicationConstants.pvts_5 = 0.822702423965575;
        ApplicationConstants.pvts_6 = 0.783526247079802;
        ApplicationConstants.pvts_7 = 0.74621536843491;
        ApplicationConstants.pvts_8 = 0.710681302767058;
        ApplicationConstants.pvts_9 = 0.67683920924619;
        ApplicationConstants.pvts_10 = 0.64460889048389;
        ApplicationConstants.pvts_11 = 0.613913114091291;
        ApplicationConstants.pvts_12 = 0.584679264915272;
        ApplicationConstants.pvts_13 = 0.556837290902541;
        ApplicationConstants.pvts_14 = 0.530321327968725;
        ApplicationConstants.pvts_15 = 0.505067836836554;
        ApplicationConstants.pvts_16 = 0.481017375744394;
        ApplicationConstants.pvts_17 = 0.4581115943853;
        ApplicationConstants.pvts_18 = 0.436296756247841;
        ApplicationConstants.pvts_19 = 0.415520719941194;
        ApplicationConstants.pvts_20 = 0.395734018710809;
        ApplicationConstants.pvts_21 = 0.376889541361909;
        ApplicationConstants.pvts_22 = 0.358942420089977;
        ApplicationConstants.pvts_23 = 0.341849923652647;
        ApplicationConstants.pvts_24 = 0.325571355628645;
        ApplicationConstants.pvts_25 = 0.310067957521549;
        ApplicationConstants.pvts_26 = 0.295302816477649;
        ApplicationConstants.pvts_27 = 0.281240777398198;
        ApplicationConstants.pvts_28 = 0.267848359236796;
        ApplicationConstants.pvts_29 = 0.255093675282606;
        ApplicationConstants.pvts_30 = 0.242946357239616;
        ApplicationConstants.pvts_31 = 0.231377482921168;
        ApplicationConstants.pvts_32 = 0.220359507387607;
        ApplicationConstants.pvts_33 = 0.20986619736309;
        ApplicationConstants.pvts_34 = 0.199872568775403;
        ApplicationConstants.pvts_35 = 0.190354827270074;
        ApplicationConstants.pvts_36 = 0.181290311557145;
        ApplicationConstants.pvts_37 = 0.172657439455719;
        ApplicationConstants.pvts_38 = 0.164435656507814;
        ApplicationConstants.pvts_39 = 0.156605387039175;
        ApplicationConstants.pvts_40 = 0.152831168664844;
        ApplicationConstants.pvts_41 = 0.144805142456572;
        return ApplicationConstants;
    }

    public UseADS_BonusDeprValues(UserGivenvalue: number, objReports: ReportsModel) {

        UserGivenvalue = UserGivenvalue / 100;

        //#region  year
        objReports.CalculativeFields.yr12dep = Math.round(objReports.CalculativeFields.yr12dep * UserGivenvalue);
        objReports.CalculativeFields.yr9dep = Math.round(objReports.CalculativeFields.yr9dep * UserGivenvalue);
        objReports.CalculativeFields.yr20dep = Math.round(objReports.CalculativeFields.yr20dep * UserGivenvalue);
        if (UserGivenvalue == 1) {
            objReports.ApplicationConstants.f9y1 = 1;
            objReports.ApplicationConstants.f12y1 = 1;
            objReports.ApplicationConstants.f20y1 = 1;

            objReports.ApplicationConstants.f9y2 = 0;
            objReports.ApplicationConstants.f9y3 = 0;
            objReports.ApplicationConstants.f9y4 = 0;
            objReports.ApplicationConstants.f9y5 = 0;
            objReports.ApplicationConstants.f9y6 = 0;
            objReports.ApplicationConstants.f9y7 = 0;
            objReports.ApplicationConstants.f9y8 = 0;
            objReports.ApplicationConstants.f9y9 = 0;
            objReports.ApplicationConstants.f9y10 = 0;

            objReports.ApplicationConstants.f12y2 = 0;
            objReports.ApplicationConstants.f12y3 = 0;
            objReports.ApplicationConstants.f12y4 = 0;
            objReports.ApplicationConstants.f12y5 = 0;
            objReports.ApplicationConstants.f12y6 = 0;
            objReports.ApplicationConstants.f12y7 = 0;
            objReports.ApplicationConstants.f12y8 = 0;
            objReports.ApplicationConstants.f12y9 = 0;
            objReports.ApplicationConstants.f12y10 = 0;
            objReports.ApplicationConstants.f12y11 = 0;
            objReports.ApplicationConstants.f12y12 = 0;
            objReports.ApplicationConstants.f12y13 = 0;

            objReports.ApplicationConstants.f20y2 = 0;
            objReports.ApplicationConstants.f20y3 = 0;
            objReports.ApplicationConstants.f20y4 = 0;
            objReports.ApplicationConstants.f20y5 = 0;
            objReports.ApplicationConstants.f20y6 = 0;
            objReports.ApplicationConstants.f20y7 = 0;
            objReports.ApplicationConstants.f20y8 = 0;
            objReports.ApplicationConstants.f20y9 = 0;
            objReports.ApplicationConstants.f20y10 = 0;
            objReports.ApplicationConstants.f20y11 = 0;
            objReports.ApplicationConstants.f20y12 = 0;
            objReports.ApplicationConstants.f20y13 = 0;
            objReports.ApplicationConstants.f20y14 = 0;
            objReports.ApplicationConstants.f20y15 = 0;
            objReports.ApplicationConstants.f20y16 = 0;
            objReports.ApplicationConstants.f20y17 = 0;
            objReports.ApplicationConstants.f20y18 = 0;
            objReports.ApplicationConstants.f20y19 = 0;
            objReports.ApplicationConstants.f20y20 = 0;
            objReports.ApplicationConstants.f20y21 = 0;
        }
        else {
            objReports.ApplicationConstants.f9y1 = objReports.ApplicationConstants.f9y1 + (UserGivenvalue * 2);
            objReports.ApplicationConstants.f12y1 = objReports.ApplicationConstants.f12y1 + (UserGivenvalue * 2);
            objReports.ApplicationConstants.f9y1 = objReports.ApplicationConstants.f9y1 + (UserGivenvalue * 2);
        }

        //#endregion
        objReports.ApplicationConstants.pvts_1 = 1.00000;
        objReports.ApplicationConstants.pvts_2 = 0.952380944307722;
        objReports.ApplicationConstants.pvts_3 = 0.907029473507287;
        objReports.ApplicationConstants.pvts_4 = 0.863837536119802;
        objReports.ApplicationConstants.pvts_5 = 0.822702423965575;
        objReports.ApplicationConstants.pvts_6 = 0.783526247079802;
        objReports.ApplicationConstants.pvts_7 = 0.74621536843491;
        objReports.ApplicationConstants.pvts_8 = 0.710681302767058;
        objReports.ApplicationConstants.pvts_9 = 0.67683920924619;
        objReports.ApplicationConstants.pvts_10 = 0.64460889048389;
        objReports.ApplicationConstants.pvts_11 = 0.613913114091291;
        objReports.ApplicationConstants.pvts_12 = 0.584679264915272;
        objReports.ApplicationConstants.pvts_13 = 0.556837290902541;
        objReports.ApplicationConstants.pvts_14 = 0.530321327968725;
        objReports.ApplicationConstants.pvts_15 = 0.505067836836554;
        objReports.ApplicationConstants.pvts_16 = 0.481017375744394;
        objReports.ApplicationConstants.pvts_17 = 0.4581115943853;
        objReports.ApplicationConstants.pvts_18 = 0.436296756247841;
        objReports.ApplicationConstants.pvts_19 = 0.415520719941194;
        objReports.ApplicationConstants.pvts_20 = 0.395734018710809;
        objReports.ApplicationConstants.pvts_21 = 0.376889541361909;
        objReports.ApplicationConstants.pvts_22 = 0.358942420089977;
        objReports.ApplicationConstants.pvts_23 = 0.341849923652647;
        objReports.ApplicationConstants.pvts_24 = 0.325571355628645;
        objReports.ApplicationConstants.pvts_25 = 0.310067957521549;
        objReports.ApplicationConstants.pvts_26 = 0.295302816477649;
        objReports.ApplicationConstants.pvts_27 = 0.281240777398198;
        objReports.ApplicationConstants.pvts_28 = 0.267848359236796;
        objReports.ApplicationConstants.pvts_29 = 0.255093675282606;
        objReports.ApplicationConstants.pvts_30 = 0.242946357239616;
        objReports.ApplicationConstants.pvts_31 = 0.231377482921168;
        objReports.ApplicationConstants.pvts_32 = 0.220359507387607;
        objReports.ApplicationConstants.pvts_33 = 0.20986619736309;
        objReports.ApplicationConstants.pvts_34 = 0.199872568775403;
        objReports.ApplicationConstants.pvts_35 = 0.190354827270074;
        objReports.ApplicationConstants.pvts_36 = 0.181290311557145;
        objReports.ApplicationConstants.pvts_37 = 0.172657439455719;
        objReports.ApplicationConstants.pvts_38 = 0.164435656507814;
        objReports.ApplicationConstants.pvts_39 = 0.156605387039175;
        objReports.ApplicationConstants.pvts_40 = 0.152831168664844;
        objReports.ApplicationConstants.pvts_41 = 0.144805142456572;
        return objReports;
    }
    //#endregion


    //#region ADS Common Reports
    public getADS_Common_Year1SummaryData(objReports: ReportsModel) {

        let NumberofYears: number = 0;
        let Year31o5: number = 0;
        try {
            NumberofYears = (objReports.FormFields.YearStudyApplied - objReports.FormFields.YearBuilding) + 1;

            let cumulativeValue: number = objReports.NPV.NPV_List[NumberofYears - 1].StraightLine_Cumulative;
            let year9costSegregation: number = objReports.NPV.NPV_List[NumberofYears - 1].CostSeg_9Years;
            let year12costSegregation: number = objReports.NPV.NPV_List[NumberofYears - 1].CostSeg_12Years;
            let year20costSegregation: number = objReports.NPV.NPV_List[NumberofYears - 1].CostSeg_20Years;
            let CostSeg_MaxYears: number = objReports.NPV.NPV_List[NumberofYears - 1].CostSeg_MaxYears;
            let NPV_TSR: number = 0;
            let NPV_27Yearvalue: number = 0;

            NPV_TSR = objReports.NPV.NPV_List[NumberofYears - 1].TaxSavingsAtSpecifiedRate;
            NPV_27Yearvalue = objReports.NPV.NPV_List[NumberofYears - 1].CostSeg_MaxYears;

            let YearCalculation: number = 0;
            YearCalculation = (objReports.CalculativeFields.dep9 + objReports.CalculativeFields.dep12 + objReports.CalculativeFields.dep20);

            let Yearcalc27: number = 0;
            Yearcalc27 = objReports.FormFields.Depreciable_DepreciableBasis - YearCalculation;

            let CostSegStartYear9: number = 0;
            let CostSegStartYear12: number = 0;
            let CostSegStartYear20: number = 0;
            if (objReports.FormFields.PropertyType.toLowerCase() == "commercial31.5") {
                for (let i = objReports.NPV.NPV_List.length - 1; i >= 0; i--) {
                    if (objReports.NPV.NPV_List[i].StraightLine_Year !== undefined && objReports.NPV.NPV_List[i].StraightLine_Year.toString() != "") {
                        Year31o5 = objReports.NPV.NPV_List[i].StraightLine_Year;
                        break;
                    }
                }

                if (Year31o5 > 9.9) {
                    CostSegStartYear9 = 10;
                }
                else {
                    CostSegStartYear9 = Year31o5;
                }
                if (Year31o5 > 12.9) {
                    CostSegStartYear12 = 13;
                }
                else {
                    CostSegStartYear12 = Year31o5;
                }
                if (Year31o5 > 20.9) {
                    CostSegStartYear20 = 21;
                }
                else {
                    CostSegStartYear20 = Year31o5;
                }
            } else {
                if (NumberofYears > 9.9) {
                    CostSegStartYear9 = 10;
                }
                else {
                    CostSegStartYear9 = NumberofYears;
                }
                if (NumberofYears > 12.9) {
                    CostSegStartYear12 = 13;
                }
                else {
                    CostSegStartYear12 = NumberofYears;
                }
                if (NumberofYears > 20.9) {
                    CostSegStartYear20 = 21;
                }
                else {
                    CostSegStartYear20 = NumberofYears;
                }
            }

            let TotalCostSegStartYear: number = year9costSegregation + year12costSegregation + year20costSegregation;

            let FirstYearDepreciation: number = year9costSegregation + year12costSegregation + year20costSegregation + CostSeg_MaxYears;

            objReports.CalculativeFields.cumulativeValue = cumulativeValue;
            objReports.CalculativeFields.FirstYearDepreciation = FirstYearDepreciation;

            //#region Year1Summary
            for (let i = 1; i < 10; i++) {

                let Year1SummaryList = new Year1Summary_ListModel();
                Year1SummaryList.SNO = i;
                switch (i) {
                    case 1:
                        Year1SummaryList.Name = "9 Year";
                        Year1SummaryList.TotalBasis = Math.round(objReports.CalculativeFields.dep9);
                        Year1SummaryList.Age = Math.round(CostSegStartYear9);
                        Year1SummaryList.Life = 9;
                        Year1SummaryList.Acc_Depreciation = Math.round(year9costSegregation);
                        break;
                    case 2:
                        Year1SummaryList.Name = "12 Year";
                        Year1SummaryList.TotalBasis = Math.round(objReports.CalculativeFields.dep12);
                        Year1SummaryList.Age = Math.round(CostSegStartYear12);
                        Year1SummaryList.Life = 12;
                        Year1SummaryList.Acc_Depreciation = Math.round(year12costSegregation);
                        break;
                    case 3:
                        Year1SummaryList.Name = "20 Year";
                        Year1SummaryList.TotalBasis = Math.round(objReports.CalculativeFields.dep20);
                        Year1SummaryList.Age = Math.round(CostSegStartYear20);
                        Year1SummaryList.Life = 20;
                        Year1SummaryList.Acc_Depreciation = Math.round(year20costSegregation);
                        break;
                    case 4:
                        Year1SummaryList.Name = "Total 9,12,20";
                        Year1SummaryList.TotalBasis = Math.round(YearCalculation);
                        Year1SummaryList.Age = undefined;
                        Year1SummaryList.Life = "Total Accumulated";
                        Year1SummaryList.Acc_Depreciation = Math.round(TotalCostSegStartYear);
                        break;
                    case 5:
                        Year1SummaryList.Name = objReports.NPV.NPV_Property.Depreciation_Max_Year + " Year Bal (Total Imp - Total 9,12,20)";
                        Year1SummaryList.TotalBasis = Math.round(Yearcalc27);
                        Year1SummaryList.Age = Math.round(NumberofYears);
                        Year1SummaryList.Life = objReports.NPV.NPV_Property.Depreciation_Max_Year;
                        Year1SummaryList.Acc_Depreciation = Math.round(NPV_27Yearvalue);
                        break;
                    case 6:
                        Year1SummaryList.Name = "Total Estimated First Year Depreciation";
                        Year1SummaryList.TotalBasis = undefined;
                        Year1SummaryList.Age = undefined;
                        Year1SummaryList.Life = undefined;
                        Year1SummaryList.Acc_Depreciation = Math.round(FirstYearDepreciation);
                        break;
                    case 7:
                        Year1SummaryList.Name = "";
                        Year1SummaryList.TotalBasis = Math.round(objReports.FormFields.Depreciable_DepreciableBasis);
                        Year1SummaryList.Age = Math.round(NumberofYears);
                        Year1SummaryList.Life = objReports.NPV.NPV_Property.Depreciation_Max_Year;
                        Year1SummaryList.Acc_Depreciation = Math.round(cumulativeValue);
                        break;
                    case 8:
                        Year1SummaryList.Name = "Additional Year 1 Depreciation";
                        Year1SummaryList.TotalBasis = undefined;
                        Year1SummaryList.Age = undefined;
                        Year1SummaryList.Acc_Depreciation = Math.round(FirstYearDepreciation - cumulativeValue);
                        break;
                    case 9:
                        Year1SummaryList.Name = "Year-One (1) Tax Savings @ " + objReports.FormFields.TaxRate + "% Tax Rate";
                        Year1SummaryList.TotalBasis = Math.round(objReports.FormFields.TaxRate * 100);
                        Year1SummaryList.Age = undefined;
                        Year1SummaryList.Acc_Depreciation = NPV_TSR === undefined ? undefined : Math.round(NPV_TSR);
                        break;
                    default:
                        Year1SummaryList.Name = undefined;
                        Year1SummaryList.TotalBasis = undefined;
                        Year1SummaryList.Age = undefined;
                        Year1SummaryList.Acc_Depreciation = undefined;
                        break;
                }
                objReports.Year1Summary.Year1SummaryList.push(Year1SummaryList);
            }
            //#endregion


            //#region  Assign Input Values
            objReports.Year1Summary.Lt_CompanyName = "";
            objReports.Year1Summary.Lt_Address = objReports.FormFields.OConnorInfo_Address;
            objReports.Year1Summary.Lt_City = objReports.FormFields.OConnorInfo_City;
            objReports.Year1Summary.Lt_State = objReports.FormFields.OConnorInfo_State;
            objReports.Year1Summary.Lt_Zip = objReports.FormFields.OConnorInfo_Zip;
            objReports.Year1Summary.Lt_PhoneNo = objReports.FormFields.OConnorInfo_Phone;
            objReports.Year1Summary.Date = objReports.FormFields.OConnorInfo_ReportDate;
            objReports.Year1Summary.Rt_PreparedFor_Name = objReports.FormFields.ClientInfo_ContactName;
            objReports.Year1Summary.Rt_PreparedFor_Company = objReports.FormFields.ClientInfo_Company;
            objReports.Year1Summary.Rt_Property_Address = objReports.FormFields.PropertyInfo_PropertyAddress;
            objReports.Year1Summary.Rt_Property_State = objReports.FormFields.PropertyInfo_City + ", " + objReports.FormFields.PropertyInfo_State + " - " + objReports.FormFields.PropertyInfo_Zip;
            objReports.Year1Summary.Rt_Property_Extra = objReports.FormFields.PropertyInfo_AditionalDescription;
            objReports.Year1Summary.Rt_PreparedBy_Name = objReports.FormFields.OConnorInfo_PreparedBy;

            objReports.Year1Summary.PropertyType = objReports.NPV.NPV_Property.PropertyType;
            objReports.Year1Summary.Total_Improvements = objReports.FormFields.Depreciable_DepreciableBasis;
            objReports.Year1Summary._9YearAssets = objReports.CalculativeFields.dep9;
            objReports.Year1Summary._12YearAssets = objReports.CalculativeFields.dep12;
            objReports.Year1Summary._20YearAssets = objReports.CalculativeFields.dep20;
            objReports.Year1Summary.StartingMonth = objReports.FormFields.MonthBuilding;
            objReports.Year1Summary.StartingYear = objReports.FormFields.YearBuilding;
            objReports.Year1Summary.EndingYear = objReports.FormFields.YearStudyApplied;
            objReports.Year1Summary.NumberOfYears = NumberofYears;

            objReports.Year1Summary.AdvisorFlag = true;
            objReports.Year1Summary.BonusDepFlag = objReports.FormFields.chkBonusDepr;
            objReports.Year1Summary.MidQuatFlag = objReports.FormFields.chkMidQuarter;
            //#endregion

            return objReports;

        } catch (error) {
            this.ApiClicnt.EventLog("getCommon_Year1SummaryData", "Error", error);
            alert(error.message);
            return undefined;
        }
    }

    public getADS_Common_PrelimCoverdata(objReports: ReportsModel) {
        let objPrelimCover = new PrelimCoverModel();
        let NumberofYears: number = 0;
        objReports.CalculativeFields.IsADScalcualtion = true;
        try {
            NumberofYears = (objReports.FormFields.YearStudyApplied - objReports.FormFields.YearBuilding) + 1;

            let Increased_Depreciation: number = objReports.NPV.NPV_List[NumberofYears - 1].Difference_In_Depreciation;
            let ImpactOfCostSegregation: number = objReports.NPV.NPV_List[NumberofYears - 1].CumulativePresentValueOfTaxSavings;

            objPrelimCover.Date = objReports.FormFields.OConnorInfo_ReportDate;
            objPrelimCover.Lt_ContactName = objReports.FormFields.ClientInfo_ContactName;
            objPrelimCover.Lt_CompanyName = objReports.FormFields.ClientInfo_Company;
            objPrelimCover.Lt_Address = objReports.FormFields.ClientInfo_MailingAddress;
            objPrelimCover.Lt_City = objReports.FormFields.ClientInfo_City;
            objPrelimCover.Lt_State = objReports.FormFields.ClientInfo_State;
            objPrelimCover.Lt_Zip = objReports.FormFields.ClientInfo_Zip;
            objPrelimCover.Lt_PhoneNo = objReports.FormFields.OConnorInfo_Phone;
            objPrelimCover.TaxYear = objReports.FormFields.YearStudyApplied;
            objPrelimCover.PreparedBy = objReports.FormFields.OConnorInfo_PreparedBy;
            objPrelimCover.PreparedByTitle = objReports.FormFields.OConnorInfo_PreparedByTitle;

            objPrelimCover.PropertyAddress = objReports.FormFields.PropertyInfo_PropertyAddress;
            objPrelimCover.Original_Deprecialble_Cost = objReports.FormFields.Depreciable_DepreciableBasis;
            objPrelimCover.Reallocation_Deprecialble_Cost_9Year = objReports.CalculativeFields.dep9;
            objPrelimCover.Reallocation_Deprecialble_Cost_12Year = objReports.CalculativeFields.dep12;
            objPrelimCover.Reallocation_Deprecialble_Cost_20Year = objReports.CalculativeFields.dep20;
            objPrelimCover.Reallocation_Deprecialble_Cost_MaxYear = objReports.CalculativeFields.depMax;

            objPrelimCover.Increased_Depreciation = this.IncreasedDepreciation(objReports.NPV.NPV_Property.Cumulative_TaxSavings_1stTaxYear, objReports.NPV.NPV_Property.After_Tax_Cost_Of_Study, objReports.FormFields.TaxRate, 1, objReports.FormFields.PropertyType);
            objPrelimCover.ImpactOfCostSegregation = ImpactOfCostSegregation;

            return objPrelimCover;

        } catch (error) {
            this.ApiClicnt.EventLog("getCommon_PrelimCoverdata", "Error", error);
            alert(error.message);
            return undefined;
        }
    }

    public getADS_Common_CapitalGainsdata(objReports: ReportsModel) {
        let sp9withCS: number = 0;
        let sp12withCS: number = 0;
        let sp20withCS: number = 0;
        let value1: number = 0;
        let value2: number = 0;
        let value3: number = 0;
        let BeforeCS: number = 0;
        let netBeforeCS: number = 0;
        let SellingLand: number = 0;
        let SellingBuild: number = 0;
        let SellingProp: number = 0;
        let SectionLand: number = 0;
        let SectionBuilding: number = 0;
        let LandAccumSL: number = 0;
        let WSUnrecapLand: number = 0;
        let WSOdinaryrecap: number = 0;
        let WSOdinarygain: number = 0;

        let year9Sale: any = objReports.FormFields.SalespriceOf_9YearProperty;
        let year12Sale: any = objReports.FormFields.SalespriceOf_12YearProperty;
        let year20Sale: any = objReports.FormFields.SalespriceOf_20YearProperty;
        try {

            //#region CapitalGains
            //let dep39: number = objReports.FormFields.Depreciable_DepreciableBasis - objReports.CalculativeFields.dep5 - objReports.CalculativeFields.dep7 - objReports.CalculativeFields.dep15;
            let NPV39Val: number = objReports.FormFields.Depreciable_DepreciableBasis - objReports.CalculativeFields.dep20 - objReports.CalculativeFields.dep12 - objReports.CalculativeFields.dep9;

            let BuildingYrs: number = objReports.CalculativeFields._4th_depYearMaxValue;

            //BuildingAccumDepPercent = DprFctrAccum(27.5, "MM", 5, 2004, 6, 2010, (2010 - 2004 + 1));  // Calculate BuildingAccumDepPercent
            let BuildingAccumDepPercent: number = this.DprFctrAccum(BuildingYrs, "MM", Math.round(objReports.FormFields.MonthBuilding), objReports.FormFields.YearBuilding, objReports.FormFields.MonthOfSale, Math.round(objReports.FormFields.YearOfSale), (Math.round(objReports.FormFields.YearOfSale) - objReports.FormFields.YearBuilding + 1), objReports.FormFields.chkBonusDepr,objReports.CalculativeFields.IsADScalcualtion);
            let Total20yrs: number = objReports.CalculativeFields.dep20;
            let Total12yrs: number = objReports.CalculativeFields.dep12;
            let Total9yrs: number = objReports.CalculativeFields.dep9;

            let Build: number = objReports.FormFields.Depreciable_DepreciableBasis - Total20yrs - Total12yrs - Total9yrs;

            let COSTWithoutTotal: number = objReports.FormFields.PurchasePriceOfLand + Total20yrs + Total12yrs + Total9yrs + Build;

            //let yr27dep: number = objReports.FormFields.Depreciable_DepreciableBasis - objReports.CalculativeFields.dep5 - objReports.CalculativeFields.dep7 - objReports.CalculativeFields.dep15;

            BeforeCS = objReports.FormFields.Depreciable_DepreciableBasis * BuildingAccumDepPercent;
            BeforeCS = parseFloat((BeforeCS).toFixed(11));

            netBeforeCS = objReports.FormFields.Depreciable_DepreciableBasis - BeforeCS;
            // netBeforeCS = Math.Round(netBeforeCS, 11);

            let afterCS: number = objReports.CalculativeFields.dep39 * BuildingAccumDepPercent;
            let DepPct20: number = this.DprFctrAccum(20, "HY", Math.round(objReports.FormFields.MonthBuilding), objReports.FormFields.YearBuilding, objReports.FormFields.MonthOfSale, Math.round(objReports.FormFields.YearOfSale), (Math.round(objReports.FormFields.YearOfSale) - objReports.FormFields.YearBuilding + 1), objReports.FormFields.chkBonusDepr,objReports.CalculativeFields.IsADScalcualtion);
            let Aftercs20: number = Total20yrs * DepPct20;

            let DepPct12: number = this.DprFctrAccum(12, "HY", Math.round(objReports.FormFields.MonthBuilding), objReports.FormFields.YearBuilding, objReports.FormFields.MonthOfSale, Math.round(objReports.FormFields.YearOfSale), (Math.round(objReports.FormFields.YearOfSale) - objReports.FormFields.YearBuilding + 1), objReports.FormFields.chkBonusDepr,objReports.CalculativeFields.IsADScalcualtion);
            let Aftercs12: number = Total12yrs * DepPct12;

            let DepPct9: number = this.DprFctrAccum(9, "HY", Math.round(objReports.FormFields.MonthBuilding), objReports.FormFields.YearBuilding, objReports.FormFields.MonthOfSale, Math.round(objReports.FormFields.YearOfSale), (Math.round(objReports.FormFields.YearOfSale) - objReports.FormFields.YearBuilding + 1), objReports.FormFields.chkBonusDepr,objReports.CalculativeFields.IsADScalcualtion);
            let Aftercs9: number = Total9yrs * DepPct9;

            let NetafterCs: number = NPV39Val - afterCS;

            if (!this.IsNumber(year20Sale)) {
                year20Sale = year20Sale.toUpperCase();
            }

            if (!this.IsNumber(year9Sale)) {
                year9Sale = year9Sale.toUpperCase();
            }

            if (!this.IsNumber(year12Sale)) {
                year12Sale = year12Sale.toUpperCase();
            }

            if (!this.IsNumber(year20Sale) && year20Sale == "B") {
                sp20withCS = Total20yrs - Aftercs20;
                value3 = sp20withCS;
            }
            else if (!this.IsNumber(year20Sale) && year20Sale == "C") {
                if (!objReports.FormFields.chkMidQuarter) {
                    sp20withCS = Total20yrs - ((Total20yrs * this.DprFctrAccum(20, "HYSL", Math.round(objReports.FormFields.MonthBuilding), objReports.FormFields.YearBuilding, objReports.FormFields.MonthOfSale, Math.round(objReports.FormFields.YearOfSale), (Math.round(objReports.FormFields.YearOfSale) - objReports.FormFields.YearBuilding + 1), objReports.FormFields.chkBonusDepr,objReports.CalculativeFields.IsADScalcualtion)));
                }
                else {
                    sp20withCS = Total20yrs - ((Total20yrs * this.DprFctrAccum(20, "MQSL", Math.round(objReports.FormFields.MonthBuilding), objReports.FormFields.YearBuilding, objReports.FormFields.MonthOfSale, Math.round(objReports.FormFields.YearOfSale), (Math.round(objReports.FormFields.YearOfSale) - objReports.FormFields.YearBuilding + 1), objReports.FormFields.chkBonusDepr,objReports.CalculativeFields.IsADScalcualtion)));
                }
                value3 = sp20withCS;
            }
            else {
                sp20withCS = parseFloat(year20Sale);
            }

            if (!this.IsNumber(year12Sale) && year12Sale == "B") {
                sp12withCS = Total12yrs - Aftercs12;
                value2 = sp12withCS;
            }
            else if (!this.IsNumber(year12Sale) && year12Sale == "C") {
                if (!objReports.FormFields.chkMidQuarter) {
                    sp12withCS = Total12yrs - ((Total12yrs * this.DprFctrAccum(12, "HYSL", Math.round(objReports.FormFields.MonthBuilding), objReports.FormFields.YearBuilding, objReports.FormFields.MonthOfSale, Math.round(objReports.FormFields.YearOfSale), (Math.round(objReports.FormFields.YearOfSale) - objReports.FormFields.YearBuilding + 1), objReports.FormFields.chkBonusDepr,objReports.CalculativeFields.IsADScalcualtion)));
                }
                else {
                    sp12withCS = Total12yrs - ((Total12yrs * this.DprFctrAccum(12, "MQSL", Math.round(objReports.FormFields.MonthBuilding), objReports.FormFields.YearBuilding, objReports.FormFields.MonthOfSale, Math.round(objReports.FormFields.YearOfSale), (Math.round(objReports.FormFields.YearOfSale) - objReports.FormFields.YearBuilding + 1), objReports.FormFields.chkBonusDepr,objReports.CalculativeFields.IsADScalcualtion)));
                }
                value2 = sp12withCS;
            }
            else {
                sp12withCS = parseFloat(year12Sale);
            }

            if (!this.IsNumber(year9Sale) && year9Sale == "B") {
                sp9withCS = Total9yrs - Aftercs9;
                value1 = sp9withCS;
            }
            else if (!this.IsNumber(year9Sale) && year9Sale == "C") {
                if (!objReports.FormFields.chkMidQuarter) {
                    sp9withCS = Total9yrs - ((Total9yrs * this.DprFctrAccum(9, "HYSL", Math.round(objReports.FormFields.MonthBuilding), objReports.FormFields.YearBuilding, objReports.FormFields.MonthOfSale, Math.round(objReports.FormFields.YearOfSale), (Math.round(objReports.FormFields.YearOfSale) - objReports.FormFields.YearBuilding + 1), objReports.FormFields.chkBonusDepr,objReports.CalculativeFields.IsADScalcualtion)));
                }
                else {
                    sp9withCS = Total9yrs - ((Total9yrs * this.DprFctrAccum(9, "MQSL", Math.round(objReports.FormFields.MonthBuilding), objReports.FormFields.YearBuilding, objReports.FormFields.MonthOfSale, Math.round(objReports.FormFields.YearOfSale), (Math.round(objReports.FormFields.YearOfSale) - objReports.FormFields.YearBuilding + 1), objReports.FormFields.chkBonusDepr,objReports.CalculativeFields.IsADScalcualtion)));
                }
                value1 = sp9withCS;
            }
            else {
                sp9withCS = parseFloat(year9Sale);
            }

            let DEPClac: number = objReports.FormFields.Depreciable_DepreciableBasis * BuildingAccumDepPercent;
            let BuildDep: number = NPV39Val * BuildingAccumDepPercent;
            //BuildDep = Math.Round( BuildDep, 11);
            let LandDep: number = Total20yrs * DepPct20;

            let propDep: number = (Total12yrs * DepPct12) + (Total9yrs * DepPct9);
            let ChangeDep: number = (BuildDep + LandDep + propDep) - DEPClac;
            let Netland: number = objReports.FormFields.Depreciable_DepreciableBasis - (objReports.FormFields.Depreciable_DepreciableBasis * BuildingAccumDepPercent);
            let TotalNet: number = objReports.FormFields.PurchasePriceOfLand + (NPV39Val - BuildDep) + (Total20yrs - LandDep) + ((Total12yrs + Total9yrs) - propDep);

            let ChangeNet: number = TotalNet - (objReports.FormFields.PurchasePriceOfLand + Netland);

            if (year12Sale == "B" || year12Sale == "C") {
                SellingBuild = objReports.FormFields.TotalSalesPrice - objReports.FormFields.SalesPriceOfLand - value1 - value2 - value3;
            }
            else {
                SellingBuild = objReports.FormFields.TotalSalesPrice - objReports.FormFields.SalesPriceOfLand - parseFloat(year9Sale) - parseFloat(year12Sale) - parseFloat(year20Sale);
            }

            if (year12Sale == "B" || year12Sale == "C") {
                SellingLand = value3;
            }
            else {
                SellingLand = parseFloat(year20Sale);
            }

            if (year12Sale == "B" || year12Sale == "C") {
                SellingProp = Math.round(value1 + value2);
            }
            else {
                SellingProp = parseFloat(year9Sale) + parseFloat(year12Sale);
            }

            let GainBuilding: number = (SellingBuild - (NPV39Val - BuildDep));

            let Gainland: number = SellingLand - (Total20yrs - LandDep);

            let GainProp: number = SellingProp - ((Total12yrs + Total9yrs) - propDep);

            let Gainwithstudy: number = (objReports.FormFields.SalesPriceOfLand - objReports.FormFields.PurchasePriceOfLand) + GainBuilding + Gainland + GainProp;

            let TotalGainBuilding: number = (objReports.FormFields.TotalSalesPrice - objReports.FormFields.SalesPriceOfLand) - Netland;

            let Gaintotal: number = (objReports.FormFields.SalesPriceOfLand - objReports.FormFields.PurchasePriceOfLand) + TotalGainBuilding;

            let GainChange: number = Gainwithstudy - Gaintotal;

            if (Gaintotal > 0) {
                SectionLand = 0.15 * (objReports.FormFields.SalesPriceOfLand - objReports.FormFields.PurchasePriceOfLand);
            }
            else {
                SectionLand = 0 * (objReports.FormFields.SalesPriceOfLand - objReports.FormFields.PurchasePriceOfLand);
            }

            if (Gaintotal > 0) {
                if (TotalGainBuilding < 0) {
                    SectionBuilding = TotalGainBuilding * 0.15;
                }
                else {
                    if (TotalGainBuilding > (objReports.FormFields.Depreciable_DepreciableBasis * BuildingAccumDepPercent)) {
                        SectionBuilding = 0.15 * (TotalGainBuilding - (objReports.FormFields.Depreciable_DepreciableBasis * BuildingAccumDepPercent));
                    }
                    else {
                        SectionBuilding = 0;
                    }
                }
            }
            else {
                if (TotalGainBuilding < 0) {
                    SectionBuilding = 0.35 * TotalGainBuilding;
                }
                else {
                    SectionBuilding = 0;
                }
            }

            let WSSectionLand: number = 0;
            if (Gainwithstudy > 0) {
                WSSectionLand = 0.15 * (objReports.FormFields.SalesPriceOfLand - objReports.FormFields.PurchasePriceOfLand);
            }
            else {
                WSSectionLand = 0.35 * (objReports.FormFields.SalesPriceOfLand - objReports.FormFields.PurchasePriceOfLand);
            }

            let WSSectionBuilding: number = 0;
            if (Gainwithstudy > 0) {
                if (GainBuilding < 0) {
                    WSSectionBuilding = 0.15 * GainBuilding;
                }
                else {
                    if ((GainBuilding) > (NPV39Val * BuildingAccumDepPercent)) {
                        WSSectionBuilding = 0.15 * (GainBuilding - (NPV39Val * BuildingAccumDepPercent));
                    }
                    else {
                        WSSectionBuilding = 0;
                    }
                }
            }
            else {
                if (GainBuilding < 0) {
                    WSSectionBuilding = 0.35 * GainBuilding;
                }
                else {
                    if ((GainBuilding) > (NPV39Val * BuildingAccumDepPercent)) {
                        WSSectionBuilding = 0.35 * (GainBuilding - (NPV39Val * BuildingAccumDepPercent));
                    }
                    else {
                        WSSectionBuilding = 0;
                    }
                }
            }

            let WSSectionland: number = 0;
            if (Gainwithstudy > 0) {
                if (Gainland < 0) {
                    WSSectionland = 0.15 * Gainland;
                }
                else {
                    if (Gainland > (Total20yrs * DepPct20)) {
                        WSSectionland = 0.15 * (Gainland - (Total20yrs * DepPct20));
                    }
                    else {
                        WSSectionland = 0;
                    }
                }
            }
            else {
                if (Gainland < 0) {
                    WSSectionland = 0.35 * Gainland;
                }
                else {
                    if (Gainland > (Total20yrs * DepPct20)) {
                        WSSectionland = 0.15 * (Gainland - (Total20yrs * DepPct20));
                    }
                    else {
                        WSSectionland = 0;
                    }
                }
            }

            let WSSectionProp: number = 0;
            if (Gainwithstudy > 0) {
                if (GainProp < 0) {
                    WSSectionProp = 0.15 * GainProp;
                }
                else {
                    if ((GainProp > (Total12yrs * DepPct12) + (Total9yrs * DepPct9))) {
                        WSSectionProp = 0.15 * (GainProp - ((Total12yrs * DepPct12) + (Total9yrs * DepPct9)));
                    }
                    else {
                        WSSectionProp = 0;
                    }
                }
            }
            else {
                if (GainProp < 0) {
                    WSSectionProp = 0.35 * GainProp;
                }
                else {
                    if ((GainProp > (Total12yrs * DepPct12) + (Total9yrs * DepPct9))) {
                        WSSectionProp = 0.15 * (GainProp - ((Total12yrs * DepPct12) + (Total9yrs * DepPct9)));
                    }
                    else {
                        WSSectionProp = 0;
                    }
                }
            }

            let SectionChange: number = ((WSSectionLand + WSSectionBuilding + WSSectionland + WSSectionProp) - (SectionLand + SectionBuilding));

            let UnrecapLand: number = 0;
            if (TotalGainBuilding > 0) {
                if (SectionBuilding > 0) {
                    UnrecapLand = 0.25 * (objReports.FormFields.Depreciable_DepreciableBasis * BuildingAccumDepPercent);
                }
                else {
                    UnrecapLand = 0.25 * TotalGainBuilding;
                }
            }
            else {
                UnrecapLand = 0;
            }

            let WSUnrecapBuild: number = 0;

            if (GainBuilding > 0) {
                if (WSSectionBuilding > 0) {
                    WSUnrecapBuild = 0.25 * (NPV39Val * BuildingAccumDepPercent);
                }
                else {
                    WSUnrecapBuild = 0.25 * GainBuilding;
                }
            }
            else {
                WSUnrecapBuild = 0;
            }

            if (Gainland > 0) {
                if (!objReports.FormFields.chkMidQuarter) {
                    LandAccumSL = Total20yrs * this.DprFctrAccum(20, "HYSL", Math.round(objReports.FormFields.MonthBuilding), objReports.FormFields.YearBuilding, objReports.FormFields.MonthOfSale, Math.round(objReports.FormFields.YearOfSale), (Math.round(objReports.FormFields.YearOfSale) - objReports.FormFields.YearBuilding + 1), objReports.FormFields.chkBonusDepr,objReports.CalculativeFields.IsADScalcualtion);
                }
                else {
                    LandAccumSL = Total20yrs * this.DprFctrAccum(20, "MQSL", Math.round(objReports.FormFields.MonthBuilding), objReports.FormFields.YearBuilding, objReports.FormFields.MonthOfSale, Math.round(objReports.FormFields.YearOfSale), (Math.round(objReports.FormFields.YearOfSale) - objReports.FormFields.YearBuilding + 1), objReports.FormFields.chkBonusDepr,objReports.CalculativeFields.IsADScalcualtion);
                }
                if (Gainland > LandDep) {
                    WSUnrecapLand = 0.25 * LandAccumSL;
                }
                else {
                    if ((Gainland > (LandDep - LandAccumSL))) {
                        WSUnrecapLand = 0.25 * (Gainland - LandDep - LandAccumSL);
                    }
                    else {
                        WSUnrecapLand = 0;
                    }
                }
            }
            else {
                WSUnrecapLand = 0;
            }

            if (Gainland > 0) {
                if (Gainland > LandDep - LandAccumSL) {
                    WSOdinaryrecap = 0.35 * (LandDep - LandAccumSL);
                }
                else {
                    WSOdinaryrecap = 0.35 * Gainland;
                }
            }
            else {
                WSOdinaryrecap = 0;
            }

            if (GainProp > 0) {
                if (WSSectionProp > 0) {
                    WSOdinarygain = 0.35 * propDep;
                }
                else {
                    WSOdinarygain = 0.35 * GainProp;
                }
            }
            else {
                WSOdinarygain = 0;
            }

            let WSTotaltax: number = 0;
            WSTotaltax = WSSectionLand + WSSectionBuilding + WSSectionland + WSSectionProp + WSUnrecapBuild + WSUnrecapLand + WSOdinaryrecap + WSOdinarygain;

            let Taxsavingtotal: number = 0.35 * DEPClac;
            let WSTaxsavingtotal: number = 0.35 * (BuildDep + LandDep + propDep);

            //#endregion

            //#region Assumptions
            for (let i = 1; i < 9; i++) {
                let obj = new AssumptionsCapitalGainsModel();

                switch (i) {
                    case 1:
                        obj.Assumptions = "Cost without CS";
                        obj.Land = objReports.FormFields.PurchasePriceOfLand;
                        obj.Building = objReports.FormFields.Depreciable_DepreciableBasis;
                        obj._20_LandImprov = undefined;
                        obj._12_PersonalProperty = undefined;
                        obj._9_PersonalProperty = undefined;
                        obj.Total = objReports.FormFields.PurchasePriceOfLand + objReports.FormFields.Depreciable_DepreciableBasis;
                        break;
                    case 2:
                        obj.Assumptions = "Cost with CS";
                        obj.Land = objReports.FormFields.PurchasePriceOfLand;
                        obj.Building = Build;
                        obj._20_LandImprov = Total20yrs;
                        obj._12_PersonalProperty = Total12yrs;
                        obj._9_PersonalProperty = Total9yrs;
                        obj.Total = COSTWithoutTotal;

                        break;
                    case 3:
                        obj.Assumptions = "Accum. deprec. before CS";
                        obj.Land = "N/A";
                        obj.Building = BeforeCS;
                        obj._20_LandImprov = "-";
                        obj._12_PersonalProperty = "-";
                        obj._9_PersonalProperty = "-";
                        obj.Total = BeforeCS;
                        break;
                    case 4:
                        obj.Assumptions = "Accum. deprec. after CS";
                        obj.Land = "N/A";
                        obj.Building = afterCS;
                        obj._20_LandImprov = Aftercs20;
                        obj._12_PersonalProperty = Aftercs12;
                        obj._9_PersonalProperty = Aftercs9;
                        obj.Total = afterCS + Aftercs20 + Aftercs12 + Aftercs9;
                        break;
                    case 5:
                        obj.Assumptions = "Net basis before CS";
                        obj.Land = objReports.FormFields.PurchasePriceOfLand;
                        obj.Building = netBeforeCS;
                        obj._20_LandImprov = "-";
                        obj._12_PersonalProperty = "-";
                        obj._9_PersonalProperty = "-";
                        obj.Total = objReports.FormFields.PurchasePriceOfLand + netBeforeCS;
                        break;
                    case 6:
                        obj.Assumptions = "Net basis after CS";
                        obj.Land = objReports.FormFields.PurchasePriceOfLand;
                        obj.Building = NetafterCs;
                        obj._20_LandImprov = Total20yrs - Aftercs20;
                        obj._12_PersonalProperty = Total12yrs - Aftercs12;
                        obj._9_PersonalProperty = Total9yrs - Aftercs9;
                        obj.Total = (objReports.FormFields.PurchasePriceOfLand + NetafterCs + (Total20yrs - Aftercs20) + (Total12yrs - Aftercs12) + (Total9yrs - Aftercs9));
                        break;
                    case 7:
                        obj.Assumptions = "Selling price without CS";
                        obj.Land = objReports.FormFields.SalesPriceOfLand;
                        obj.Building = objReports.FormFields.TotalSalesPrice - objReports.FormFields.SalesPriceOfLand;
                        obj._20_LandImprov = "-";
                        obj._12_PersonalProperty = "-";
                        obj._9_PersonalProperty = "-";
                        obj.Total = objReports.FormFields.TotalSalesPrice;
                        break;
                    case 8:
                        obj.Assumptions = "Selling price with CS";
                        obj.Land = objReports.FormFields.SalesPriceOfLand;
                        obj.Building = objReports.FormFields.TotalSalesPrice - objReports.FormFields.SalesPriceOfLand - value3 - value2 - value1;
                        obj._20_LandImprov = sp20withCS;
                        obj._12_PersonalProperty = sp12withCS;
                        obj._9_PersonalProperty = sp9withCS;
                        obj.Total = objReports.FormFields.TotalSalesPrice;
                        break;
                    default:
                        obj.Land = undefined;
                        obj.Building = undefined;
                        obj._20_LandImprov = undefined;
                        obj._12_PersonalProperty = undefined;
                        obj._9_PersonalProperty = undefined;
                        obj.Total = undefined;
                        break;
                }
                objReports.CapitalGains.Assumptions.push(obj);
            }
            //#endregion

            //#region Tax Consequence
            for (let i = 1; i < 12; i++) {
                let obj = new TaxConsequenceCapitalGainsModel();

                switch (i) {
                    case 1:
                        obj.TaxConsequence = "Cost";
                        obj.WOS_Land = objReports.FormFields.PurchasePriceOfLand;
                        obj.WOS_Building = objReports.FormFields.Depreciable_DepreciableBasis;
                        obj.WOS_LandImp = "-";
                        obj.WOS_PeRProp = "-";
                        obj.WOS_Total = objReports.FormFields.PurchasePriceOfLand + objReports.FormFields.Depreciable_DepreciableBasis;
                        obj.WS_Land = objReports.FormFields.PurchasePriceOfLand;
                        obj.WS_Building = NPV39Val;
                        obj.WS_LandImp = Total20yrs;
                        obj.WS_PerProp = Total12yrs + Total9yrs;
                        obj.WS_Total = objReports.FormFields.PurchasePriceOfLand + NPV39Val + Total20yrs + Total12yrs + Total9yrs;
                        obj.Change = 0;
                        break;
                    case 2:
                        obj.TaxConsequence = "Depreciation";
                        obj.WOS_Land = "-";
                        obj.WOS_Building = DEPClac;
                        obj.WOS_LandImp = "-";
                        obj.WOS_PeRProp = "-";
                        obj.WOS_Total = DEPClac;
                        obj.WS_Land = "-";
                        obj.WS_Building = BuildDep;
                        obj.WS_LandImp = LandDep;
                        obj.WS_PerProp = propDep;
                        obj.WS_Total = BuildDep + LandDep + propDep;
                        obj.Change = ChangeDep;
                        break;
                    case 3:
                        obj.TaxConsequence = "Net basis";
                        obj.WOS_Land = objReports.FormFields.PurchasePriceOfLand;
                        obj.WOS_Building = Netland;
                        obj.WOS_LandImp = "-";
                        obj.WOS_PeRProp = "-";
                        obj.WOS_Total = objReports.FormFields.PurchasePriceOfLand + Netland;
                        obj.WS_Land = objReports.FormFields.PurchasePriceOfLand;
                        obj.WS_Building = NPV39Val - BuildDep;
                        obj.WS_LandImp = Total20yrs - LandDep;
                        obj.WS_PerProp = (Total12yrs + Total9yrs) - propDep;
                        obj.WS_Total = TotalNet;
                        obj.Change = ChangeNet;
                        break;
                    case 4:
                        obj.TaxConsequence = "Selling price";
                        obj.WOS_Land = objReports.FormFields.SalesPriceOfLand;
                        obj.WOS_Building = objReports.FormFields.TotalSalesPrice - objReports.FormFields.SalesPriceOfLand;
                        obj.WOS_LandImp = "-";
                        obj.WOS_PeRProp = "-";
                        obj.WOS_Total = objReports.FormFields.TotalSalesPrice;
                        obj.WS_Land = objReports.FormFields.SalesPriceOfLand;
                        obj.WS_Building = SellingBuild;
                        obj.WS_LandImp = SellingLand;
                        obj.WS_PerProp = SellingProp;
                        obj.WS_Total = objReports.FormFields.TotalSalesPrice;
                        obj.Change = 0;
                        break;
                    case 5:
                        obj.TaxConsequence = "Total gain";
                        obj.WOS_Land = objReports.FormFields.SalesPriceOfLand - objReports.FormFields.PurchasePriceOfLand;
                        obj.WOS_Building = TotalGainBuilding;
                        obj.WOS_LandImp = "-";
                        obj.WOS_PeRProp = "-";
                        obj.WOS_Total = Gaintotal;
                        obj.WS_Land = objReports.FormFields.SalesPriceOfLand - objReports.FormFields.PurchasePriceOfLand;
                        obj.WS_Building = GainBuilding;
                        obj.WS_LandImp = Gainland;
                        obj.WS_PerProp = GainProp;
                        obj.WS_Total = Gainwithstudy;
                        obj.Change = GainChange;
                        break;
                    case 6:
                        obj.TaxConsequence = "Tax Liability:";
                        obj.WOS_Land = undefined;
                        obj.WOS_Building = undefined;
                        obj.WOS_LandImp = "-";
                        obj.WOS_PeRProp = "-";
                        obj.WOS_Total = undefined;
                        obj.WS_Land = undefined;
                        obj.WS_Building = undefined;
                        obj.WS_LandImp = undefined;
                        obj.WS_PerProp = undefined;
                        obj.WS_Total = undefined;
                        obj.Change = undefined;
                        break;
                    case 7:
                        obj.TaxConsequence = "Section 1231 *";
                        obj.WOS_Land = SectionLand;
                        obj.WOS_Building = SectionBuilding;
                        obj.WOS_LandImp = "-";
                        obj.WOS_PeRProp = "-";
                        obj.WOS_Total = SectionLand + SectionBuilding;
                        obj.WS_Land = WSSectionLand;
                        obj.WS_Building = WSSectionBuilding;
                        obj.WS_LandImp = WSSectionland;
                        obj.WS_PerProp = WSSectionProp;
                        obj.WS_Total = WSSectionLand + WSSectionBuilding + WSSectionland + WSSectionProp;
                        obj.Change = SectionChange;
                        break;
                    case 8:
                        obj.TaxConsequence = "Unrecap. 1250-25%";
                        obj.WOS_Land = undefined;
                        obj.WOS_Building = UnrecapLand;
                        obj.WOS_LandImp = "-";
                        obj.WOS_PeRProp = "N/A";
                        obj.WOS_Total = UnrecapLand;
                        obj.WS_Land = "N/A";
                        obj.WS_Building = WSUnrecapBuild;
                        obj.WS_LandImp = WSUnrecapLand;
                        obj.WS_PerProp = "-";
                        obj.WS_Total = WSUnrecapBuild + WSUnrecapLand;
                        obj.Change = (WSUnrecapBuild + WSUnrecapLand) - UnrecapLand;
                        break;
                    case 9:
                        obj.TaxConsequence = "Ordinary recap-35%";
                        obj.WOS_Land = "N/A";
                        obj.WOS_Building = "N/A";
                        obj.WOS_LandImp = "-";
                        obj.WOS_PeRProp = "-";
                        obj.WOS_Total = 0;
                        obj.WS_Land = "N/A";
                        obj.WS_Building = "N/A";
                        obj.WS_LandImp = WSOdinaryrecap;
                        obj.WS_PerProp = WSOdinarygain;
                        obj.WS_Total = WSOdinaryrecap + WSOdinarygain;
                        obj.Change = WSOdinaryrecap + WSOdinarygain;
                        break;
                    case 10:
                        obj.TaxConsequence = "";
                        obj.WOS_Land = undefined;
                        obj.WOS_Building = undefined;
                        obj.WOS_LandImp = undefined;
                        obj.WOS_PeRProp = "Total tax";
                        obj.WOS_Total = SectionLand + SectionBuilding + UnrecapLand;
                        obj.WS_Land = undefined;
                        obj.WS_Building = undefined;
                        obj.WS_LandImp = undefined;
                        obj.WS_PerProp = undefined;
                        obj.WS_Total = WSTotaltax;
                        obj.Change = WSTotaltax - (SectionLand + SectionBuilding + UnrecapLand);
                        break;
                    case 11:
                        obj.TaxConsequence = "";
                        obj.WOS_Land = undefined;
                        obj.WOS_Building = undefined;
                        obj.WOS_LandImp = undefined;
                        obj.WOS_PeRProp = "Tax savings from depreciation";
                        obj.WOS_Total = Taxsavingtotal;
                        obj.WS_Land = undefined;
                        obj.WS_Building = undefined;
                        obj.WS_LandImp = undefined;
                        obj.WS_PerProp = undefined;
                        obj.WS_Total = WSTaxsavingtotal;
                        obj.Change = WSTaxsavingtotal - Taxsavingtotal;
                        break;
                    default:
                        obj.TaxConsequence = "";
                        obj.WOS_Land = undefined;
                        obj.WOS_Building = undefined;
                        obj.WOS_LandImp = undefined;
                        obj.WOS_PeRProp = undefined;
                        obj.WOS_Total = undefined;
                        obj.WS_Land = undefined;
                        obj.WS_Building = undefined;
                        obj.WS_LandImp = undefined;
                        obj.WS_PerProp = undefined;
                        obj.WS_Total = undefined;
                        break;
                }
                objReports.CapitalGains.TaxConsequence.push(obj);
            }
            //#endregion

            objReports.CapitalGains.Lt_PreparedFor = objReports.FormFields.ClientInfo_Company;
            objReports.CapitalGains.Lt_Property = objReports.FormFields.PropertyInfo_AditionalDescription;
            objReports.CapitalGains.Lt_PreparedBy = objReports.FormFields.OConnorInfo_PreparedBy;
            objReports.CapitalGains.Lt_Date = objReports.FormFields.OConnorInfo_ReportDate;
            objReports.CapitalGains.Rt_PurchaseDate = objReports.FormFields.MonthBuilding + "/" + objReports.FormFields.YearBuilding;
            objReports.CapitalGains.Rt_PurchasePrice = objReports.FormFields.PurchasePriceOfLand + objReports.FormFields.Depreciable_DepreciableBasis;
            objReports.CapitalGains.Rt_SaleDate = objReports.FormFields.MonthOfSale + "/" + objReports.FormFields.YearOfSale;
            objReports.CapitalGains.Rt_SalePrice = objReports.FormFields.TotalSalesPrice;

            objReports.CapitalGains.SavingsFromCostSegregation = Math.round((WSTaxsavingtotal - Taxsavingtotal) - (WSTotaltax - (SectionLand + SectionBuilding + UnrecapLand)));

            return objReports;

        } catch (error) {
            this.ApiClicnt.EventLog("getCommon_CapitalGainsdata", "Error", error);
            alert(error.message);
            return undefined;
        }
    }

    public getADS_Common_YieldData(objReports: ReportsModel) {

        let CapRate: number = objReports.FormFields.CapRate;
        let ProjectedNOI: number = objReports.FormFields.Projected_NOI;
        try {
            if (CapRate == undefined) {
                CapRate = (objReports.FormFields.Projected_NOI / (objReports.FormFields.Depreciable_DepreciableBasis + objReports.FormFields.PurchasePriceOfLand)) * 100;
            }
            if (ProjectedNOI == undefined) {
                ProjectedNOI = (objReports.FormFields.Depreciable_DepreciableBasis + objReports.FormFields.PurchasePriceOfLand) * (objReports.FormFields.CapRate / 100);
            }

            let PurchasePrice2: number = 0;
            PurchasePrice2 = objReports.FormFields.Depreciable_DepreciableBasis + objReports.FormFields.PurchasePriceOfLand;

            let TaxableWithoutCost: number = 0;
            TaxableWithoutCost = ProjectedNOI - objReports.CalculativeFields.cumulativeValue;

            let TaxableWithCost: number = 0;
            TaxableWithCost = ProjectedNOI - objReports.CalculativeFields.FirstYearDepreciation;

            let TaxWithoutcost: number = 0;
            TaxWithoutcost = TaxableWithoutCost * (objReports.FormFields.TaxRate / 100);

            let Taxwithcost: number = 0;
            Taxwithcost = TaxableWithCost * (objReports.FormFields.TaxRate / 100);

            let Netwithoutcost: number = 0;
            Netwithoutcost = ProjectedNOI - TaxWithoutcost;

            let Netwithcost: number = 0;
            Netwithcost = ProjectedNOI - Taxwithcost;

            let YeildWithoutcost: number = 0;
            YeildWithoutcost = (Netwithoutcost / PurchasePrice2) * 100;

            let Yeildwithcost: number = 0;
            Yeildwithcost = (Netwithcost / PurchasePrice2) * 100;

            let Perchaseinyield: number = 0;
            Perchaseinyield = ((Yeildwithcost - YeildWithoutcost) / YeildWithoutcost) * 100;

            let Dollerinyield: number = 0;
            Dollerinyield = Netwithcost - Netwithoutcost;

            for (let i = 1; i <= 7; i++) {

                let objYieldList = new Yield_ListModel();

                switch (i) {
                    case 1:
                        objYieldList.Index = "NOI";
                        objYieldList.Without_CostSegregation = Math.round(ProjectedNOI);
                        objYieldList.With_CostSegregation = Math.round(ProjectedNOI);

                        break;
                    case 2:
                        objYieldList.Index = "Depreciation";
                        objYieldList.Without_CostSegregation = Math.round(objReports.CalculativeFields.cumulativeValue);
                        objYieldList.With_CostSegregation = Math.round(objReports.CalculativeFields.FirstYearDepreciation);
                        break;
                    case 3:
                        objYieldList.Index = "Taxable";
                        objYieldList.Without_CostSegregation = Math.round(TaxableWithoutCost);
                        objYieldList.With_CostSegregation = Math.round(TaxableWithCost);
                        break;
                    case 4:
                        objYieldList.Index = "Tax Rate";
                        objYieldList.Without_CostSegregation = Math.round(objReports.FormFields.TaxRate);
                        objYieldList.With_CostSegregation = Math.round(objReports.FormFields.TaxRate);
                        break;
                    case 5:
                        objYieldList.Index = "Tax";
                        objYieldList.Without_CostSegregation = Math.round(TaxWithoutcost);
                        objYieldList.With_CostSegregation = Math.round(Taxwithcost);
                        break;
                    case 6:
                        objYieldList.Index = "Net";
                        objYieldList.Without_CostSegregation = Math.round(Netwithoutcost);
                        objYieldList.With_CostSegregation = Math.round(Netwithcost);
                        break;
                    case 7:
                        objYieldList.Index = "Yield";
                        objYieldList.Without_CostSegregation = YeildWithoutcost.toFixed(2);
                        objYieldList.With_CostSegregation = Yeildwithcost.toFixed(2);
                        break;
                    default:
                        objYieldList.Index = undefined;
                        objYieldList.Without_CostSegregation = undefined;
                        objYieldList.With_CostSegregation = undefined;
                        break;
                }
                objReports.Yield.YieldList.push(objYieldList);
            }

            objReports.Yield.Lt_CompanyName = "";
            objReports.Yield.Lt_Address = objReports.FormFields.OConnorInfo_Address;
            objReports.Yield.Lt_City = objReports.FormFields.OConnorInfo_City;
            objReports.Yield.Lt_State = objReports.FormFields.OConnorInfo_State;
            objReports.Yield.Lt_Zip = objReports.FormFields.OConnorInfo_Zip;
            objReports.Yield.Lt_PhoneNo = objReports.FormFields.OConnorInfo_Phone;
            objReports.Yield.Date = objReports.FormFields.OConnorInfo_ReportDate;
            objReports.Yield.Rt_PreparedFor_Name = objReports.FormFields.ClientInfo_ContactName;
            objReports.Yield.Rt_PreparedFor_Company = objReports.FormFields.ClientInfo_Company;
            objReports.Yield.Rt_Property_Address = objReports.FormFields.PropertyInfo_PropertyAddress;
            objReports.Yield.Rt_Property_State = objReports.FormFields.PropertyInfo_City + objReports.FormFields.PropertyInfo_State + objReports.FormFields.PropertyInfo_Zip;
            objReports.Yield.Rt_Property_Extra = objReports.FormFields.PropertyInfo_AditionalDescription;
            objReports.Yield.Rt_PreparedBy_Name = objReports.FormFields.OConnorInfo_PreparedBy;

            objReports.Yield.PurchasePrice = Math.round(objReports.FormFields.Depreciable_DepreciableBasis + objReports.FormFields.PurchasePriceOfLand);
            objReports.Yield.CapRate = CapRate;
            objReports.Yield.NetOperatingIncome = Math.round(ProjectedNOI);
            objReports.Yield.TaxYear = Math.round(objReports.FormFields.YearStudyApplied);
            objReports.Yield.PercentageIncreaseInYield = Perchaseinyield;
            objReports.Yield.DollarIncreaseInYield = Math.round(Dollerinyield);

            return objReports;
        } catch (error) {
            this.ApiClicnt.EventLog("getCommon_YieldData", "Error", error);
            alert(error.message);
            return undefined;
        }
    }
    //#endregion
    //#endregion



    //#region Common Methods
    public DprFctrAccum(DL: number, Conv1: string, ISM: number, ISY: number, SM: number, SY: number, DY: number, chkBonusDepr: boolean, IsADS: boolean = false) {
        try {
            //#region fctr Caluculation
            //let factor: number = 0;

            let fctr: number = 0;
            let SaleYear: number = 0;

            let Conv: string = "";
            Conv = Conv1.toUpperCase();

            fctr = this.DprParamCheck(DL, Conv, ISM, ISY, 0, 0, DY, IsADS);
            if (fctr < 0) {
                return fctr;
            }
            if (SY > 0) {
                SaleYear = SY - ISY + 1;
            }
            else {
                SaleYear = 0;
            }
            //#endregion


            //#region NOT YEAR OF SALE
            if ((SM == 0) && (SY == 0) || (DY != SaleYear)) {
                //#region 5Years
                if (DL == 5) {
                    if (Conv == "HY") {
                        switch (DY) {
                            case 1:
                                fctr = 0.2;
                                break;

                            case 2:
                                fctr = 0.52;
                                break;

                            case 3:
                                fctr = 0.712;
                                break;
                            case 4:
                                fctr = 0.8272;
                                break;
                            case 5:
                                fctr = 0.9424;
                                break;
                            case 6:
                                fctr = 1;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }

                    if ((Conv == "MQ") && (ISM >= 1) && (ISM <= 3)) {
                        switch (DY) {
                            case 1:
                                fctr = 0.35;
                                break;

                            case 2:
                                fctr = 0.61;
                                break;

                            case 3:
                                fctr = 0.766;
                                break;
                            case 4:
                                fctr = 0.8761;
                                break;
                            case 5:
                                fctr = 0.9862;
                                break;
                            case 6:
                                fctr = 1;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                    if ((Conv == "MQ") && (ISM >= 4) && (ISM <= 6)) {
                        switch (DY) {
                            case 1:
                                fctr = 0.25;
                                break;

                            case 2:
                                fctr = 0.55;
                                break;

                            case 3:
                                fctr = 0.73;
                                break;
                            case 4:
                                fctr = 0.8437;
                                break;
                            case 5:
                                fctr = 0.9574;
                                break;
                            case 6:
                                fctr = 1;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }

                    if ((Conv == "MQ") && (ISM >= 7) && (ISM <= 9)) {
                        switch (DY) {
                            case 1:
                                fctr = 0.15;
                                break;

                            case 2:
                                fctr = 0.49;
                                break;

                            case 3:
                                fctr = 0.694;
                                break;
                            case 4:
                                fctr = 0.8164;
                                break;
                            case 5:
                                fctr = 0.9294;
                                break;
                            case 6:
                                fctr = 1;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }

                    if ((Conv == "MQ") && (ISM >= 10) && (ISM <= 12)) {
                        switch (DY) {
                            case 1:
                                fctr = 0.05;
                                break;

                            case 2:
                                fctr = 0.43;
                                break;

                            case 3:
                                fctr = 0.658;
                                break;
                            case 4:
                                fctr = 0.7948;
                                break;
                            case 5:
                                fctr = 0.9042;
                                break;
                            case 6:
                                fctr = 1;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }

                }
                //#endregion

                //#region 7Years
                if (DL == 7) {
                    if (Conv == "HY") {
                        switch (DY) {
                            case 1:
                                fctr = 0.142857142857143;
                                break;

                            case 2:
                                fctr = 0.387742857143;
                                break;

                            case 3:
                                fctr = 0.562657142857;
                                break;
                            case 4:
                                fctr = 0.6876;
                                break;
                            case 5:
                                fctr = 0.776857142857;
                                break;
                            case 6:
                                fctr = 0.866114285714;
                                break;
                            case 7:
                                fctr = 0.955371428571;
                                break;
                            case 8:
                                fctr = 1;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                    if ((Conv == "MQ") && (ISM >= 1) && (ISM <= 3)) {
                        switch (DY) {
                            case 1:
                                fctr = 0.25;
                                break;

                            case 2:
                                fctr = 0.4643;
                                break;

                            case 3:
                                fctr = 0.6174;
                                break;
                            case 4:
                                fctr = 0.6876;
                                break;
                            case 5:
                                fctr = 0.8142;
                                break;
                            case 6:
                                fctr = 0.9016;
                                break;
                            case 7:
                                fctr = 0.9891;
                                break;
                            case 8:
                                fctr = 1;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }

                    if ((Conv == "MQ") && (ISM >= 4) && (ISM <= 6)) {
                        switch (DY) {
                            case 1:
                                fctr = 0.1785;
                                break;

                            case 2:
                                fctr = 0.4132;
                                break;

                            case 3:
                                fctr = 0.5808;
                                break;
                            case 4:
                                fctr = 0.7005;
                                break;
                            case 5:
                                fctr = 0.7892;
                                break;
                            case 6:
                                fctr = 0.8779;
                                break;
                            case 7:
                                fctr = 0.9666;
                                break;
                            case 8:
                                fctr = 1;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                    if ((Conv == "MQ") && (ISM >= 7) && (ISM <= 9)) {
                        switch (DY) {
                            case 1:
                                fctr = 0.1071;
                                break;

                            case 2:
                                fctr = 0.3622;
                                break;

                            case 3:
                                fctr = 0.5444;
                                break;
                            case 4:
                                fctr = 0.6746;
                                break;
                            case 5:
                                fctr = 0.7676;
                                break;
                            case 6:
                                fctr = 0.8561;
                                break;
                            case 7:
                                fctr = 0.9447;
                                break;
                            case 8:
                                fctr = 1;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                    if ((Conv == "MQ") && (ISM >= 10) && (ISM <= 12)) {
                        switch (DY) {
                            case 1:
                                fctr = 0.0357;
                                break;

                            case 2:
                                fctr = 0.3112;
                                break;

                            case 3:
                                fctr = 0.508;
                                break;
                            case 4:
                                fctr = 0.6486;
                                break;
                            case 5:
                                fctr = 0.749;
                                break;
                            case 6:
                                fctr = 0.8363;
                                break;
                            case 7:
                                fctr = 0.9236;
                                break;
                            case 8:
                                fctr = 1;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                }
                //#endregion

                //#region 15Years
                if (DL == 15) {
                    if (Conv == "HY") {
                        switch (DY) {
                            case 1:
                                fctr = 0.05;
                                break;
                            case 2:
                                fctr = 0.145;
                                break;
                            case 3:
                                fctr = 0.2305;
                                break;
                            case 4:
                                fctr = 0.30745;
                                break;
                            case 5:
                                fctr = 0.376705;
                                break;
                            case 6:
                                fctr = 0.5571325;
                                break;
                            case 7:
                                fctr = 0.4980835;
                                break;
                            case 8:
                                fctr = 0.5571325;
                                break;
                            case 9:
                                fctr = 0.6161815;
                                break;
                            case 10:
                                fctr = 0.6752305;
                                break;
                            case 11:
                                fctr = 0.7342795;
                                break;
                            case 12:
                                fctr = 0.7933285;
                                break;
                            case 13:
                                fctr = 0.8523775;
                                break;
                            case 14:
                                fctr = 0.9114265;
                                break;
                            case 15:
                                fctr = 0.9704755;
                                break;
                            case 16:
                                fctr = 1;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }

                    if ((Conv == "MQ") && (ISM >= 4) && (ISM <= 6)) {
                        switch (DY) {
                            case 1:
                                fctr = 6.25000009313226E-02;
                                break;
                            case 2:
                                fctr = 0.156250002235174;
                                break;
                            case 3:
                                fctr = 0.240625003268942;
                                break;
                            case 4:
                                fctr = 0.316562504073605;
                                break;
                            case 5:
                                fctr = 0.384906254684646;
                                break;
                            case 6:
                                fctr = 0.446415630132742;
                                break;
                            case 7:
                                fctr = 0.50546462958525;
                                break;
                            case 8:
                                fctr = 0.564513629037757;
                                break;
                            case 9:
                                fctr = 0.623562628490265;
                                break;
                            case 10:
                                fctr = 0.682611627942772;
                                break;
                            case 11:
                                fctr = 0.74166062739528;
                                break;
                            case 12:
                                fctr = 0.800709626847787;
                                break;
                            case 13:
                                fctr = 0.859758626300295;
                                break;
                            case 14:
                                fctr = 0.918807625752802;
                                break;
                            case 15:
                                fctr = 0.97785662520531;
                                break;
                            case 16:
                                fctr = 1;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                    if ((Conv == "MQ") && (ISM >= 7) && (ISM <= 9)) {
                        switch (DY) {
                            case 1:
                                fctr = 3.75000005587935E-02;
                                break;
                            case 2:
                                fctr = 0.133750001937151;
                                break;
                            case 3:
                                fctr = 0.220375003034249;
                                break;
                            case 4:
                                fctr = 0.298337503892556;
                                break;
                            case 5:
                                fctr = 0.368503754548859;
                                break;
                            case 6:
                                fctr = 0.431653380034976;
                                break;
                            case 7:
                                fctr = 0.490702379511861;
                                break;
                            case 8:
                                fctr = 0.549751378988747;
                                break;
                            case 9:
                                fctr = 0.608800378465633;
                                break;
                            case 10:
                                fctr = 0.667849377942518;
                                break;
                            case 11:
                                fctr = 0.726898377419404;
                                break;
                            case 12:
                                fctr = 0.78594737689629;
                                break;
                            case 13:
                                fctr = 0.844996376373175;
                                break;
                            case 14:
                                fctr = 0.904045375850061;
                                break;
                            case 15:
                                fctr = 0.963094375326947;
                                break;
                            case 16:
                                fctr = 1;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                    if ((Conv == "MQ") && (ISM >= 10) && (ISM <= 12)) {
                        switch (DY) {
                            case 1:
                                fctr = 1.25000001862645E-02;
                                break;
                            case 2:
                                fctr = 0.111250001639128;
                                break;
                            case 3:
                                fctr = 0.200125002799556;
                                break;
                            case 4:
                                fctr = 0.280112503711507;
                                break;
                            case 5:
                                fctr = 0.352101254413072;
                                break;
                            case 6:
                                fctr = 0.416891129937209;
                                break;
                            case 7:
                                fctr = 0.475940129437239;
                                break;
                            case 8:
                                fctr = 0.534989128937268;
                                break;
                            case 9:
                                fctr = 0.594038128437298;
                                break;
                            case 10:
                                fctr = 0.653087127937327;
                                break;
                            case 11:
                                fctr = 0.712136127437356;
                                break;
                            case 12:
                                fctr = 0.771185126937386;
                                break;
                            case 13:
                                fctr = 0.830234126437415;
                                break;
                            case 14:
                                fctr = 0.889283125937445;
                                break;
                            case 15:
                                fctr = 0.948332125437474;
                                break;
                            case 16:
                                fctr = 1;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                }
                //#endregion

                //#region 27.5 years
                if (DL == 27.5) {
                    fctr = this.DprFctrAnnual(27.5, "MM", ISM, ISY, 1, chkBonusDepr, IsADS);

                    if ((DY >= 2) && (DY <= 27)) {
                        fctr = fctr + (DY - 1) * (1 / 27.5);
                    }
                    if (DY == 28) {
                        fctr = fctr + 26 / 27.5;

                        switch (ISM) {
                            case 1:
                                fctr = fctr + 1.96969696969697E-02;
                                break;
                            case 2:
                                fctr = fctr + 2.27272727272727E-02;
                                break;
                            case 3:
                                fctr = fctr + 2.57575757575758E-02;
                                break;
                            case 4:
                                fctr = fctr + 2.87878787878788E-02;
                                break;
                            case 5:
                                fctr = fctr + 3.18181818181818E-02;
                                break;
                            case 6:
                                fctr = fctr + 3.48484848484848E-02;
                                break;
                            case 7:
                                fctr = fctr + 3.63636363636364E-02;
                                break;
                            case 8:
                                fctr = fctr + 3.63636363636364E-02;
                                break;
                            case 9:
                                fctr = fctr + 3.63636363636364E-02;
                                break;
                            case 10:
                                fctr = fctr + 3.63636363636364E-02;
                                break;
                            case 11:
                                fctr = fctr + 3.63636363636364E-02;
                                break;
                            case 12:
                                fctr = fctr + 3.63636363636364E-02;
                                break;
                            default:
                                fctr = 0;
                                break;
                        }
                    }
                    if (DY == 29) {
                        fctr = fctr + 27 / 27.5;


                        switch (ISM) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0;
                                break;
                            case 3:
                                fctr = 0;
                                break;
                            case 4:
                                fctr = 0;
                                break;
                            case 5:
                                fctr = 0;
                                break;
                            case 6:
                                fctr = 0;
                                break;
                            case 7:
                                fctr = fctr + 1.51515151515152E-03;
                                break;
                            case 8:
                                fctr = fctr + 4.54545454545455E-03;
                                break;
                            case 9:
                                fctr = fctr + 7.57575757575758E-03;
                                break;
                            case 10:
                                fctr = fctr + 1.06060606060606E-02;
                                break;
                            case 11:
                                fctr = fctr + 1.36363636363636E-02;
                                break;
                            case 12:
                                fctr = fctr + 1.66666666666667E-02;
                                break;
                            default:
                                fctr = 0;
                                break;
                        }
                    }
                }
                //#endregion

                //#region 31.5 years
                if (DL == 31.5) {
                    fctr = this.DprFctrAnnual(31.5, "MM", ISM, ISY, 1, chkBonusDepr, IsADS);
                    if ((DY >= 2) && (DY <= 31)) {
                        fctr = fctr + (DY - 1) * (1 / 31.5);
                    }
                    if ((DY == 32)) {
                        fctr = fctr + 30 / 31.5;
                        switch (ISM) {
                            case 1:
                                fctr = fctr + 1.71957671957672E-02;
                                break;
                            case 2:
                                fctr = fctr + 1.98412698412698E-02;
                                break;
                            case 3:
                                fctr = fctr + 2.24867724867725E-02;
                                break;
                            case 4:
                                fctr = fctr + 2.51322751322751E-02;
                                break;
                            case 5:
                                fctr = fctr + 2.77777777777778E-02;
                                break;
                            case 6:
                                fctr = fctr + 3.04232804232804E-02;
                                break;
                            case 7:
                                fctr = fctr + 3.17460317460317E-02;
                                break;
                            case 8:
                                fctr = fctr + 3.17460317460317E-02;
                                break;
                            case 9:
                                fctr = fctr + 3.17460317460317E-02;
                                break;
                            case 10:
                                fctr = fctr + 3.17460317460317E-02;
                                break;
                            case 11:
                                fctr = fctr + 3.17460317460317E-02;
                                break;
                            case 12:
                                fctr = fctr + 3.17460317460317E-02;
                                break;
                            default:
                                fctr = 0;
                                break;
                        }

                    }
                    if (DY == 33) {
                        fctr = fctr + 31 / 31.5;
                        switch (ISM) {

                            case 7:
                                fctr = fctr + 1.32275132275132E-03;
                                break;
                            case 8:
                                fctr = fctr + 3.96825396825397E-03;
                                break;
                            case 9:
                                fctr = fctr + 6.61375661375661E-03;
                                break;
                            case 10:
                                fctr = fctr + 9.25925925925926E-03;
                                break;
                            case 11:
                                fctr = fctr + 1.19047619047619E-02;
                                break;
                            case 12:
                                fctr = fctr + 1.45502645502645E-02;
                                break;
                            default:
                                fctr = 0;
                                break;
                        }
                    }
                }
                //#endregion

                //#region 39 YEARS
                if (DL == 39) {
                    fctr = this.DprFctrAnnual(39, "MM", ISM, ISY, 1, chkBonusDepr, IsADS);
                    if ((DY >= 2) && (DY <= 39)) {
                        fctr = fctr + (DY - 1) * (1 / 39);
                    }
                    if (DY == 40) {
                        fctr = fctr + 38 / 39;
                        fctr = fctr + 1 / 39 * ((ISM - 0.5) / 12);
                    }
                }
                //#endregion

                //#region UseBonusDepr
                if (chkBonusDepr == true) {
                    if (DL < 20) {
                        fctr = fctr * 1 + 0.5;
                    }
                }
                //#endregion
            }
            //#endregion


            //#region YEAR OF SALE
            if (((SM > 0) && (SY > 0)) && (DY == SaleYear)) {
                //#region 5 year
                if (DL == 5) {
                    if (Conv == "HY") {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;

                            case 2:
                                fctr = 0.36;
                                break;

                            case 3:
                                fctr = 0.616;
                                break;
                            case 4:
                                fctr = 0.7696;
                                break;
                            case 5:
                                fctr = 0.8848;
                                break;
                            case 6:
                                fctr = 0.9712;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }


                    if ((Conv == "MQ") && (ISM >= 1) && (ISM <= 3) && (SM >= 1) && (SM <= 3)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;

                            case 2:
                                fctr = 0.3825;
                                break;

                            case 3:
                                fctr = 0.6295;
                                break;
                            case 4:
                                fctr = 0.7797625;
                                break;
                            case 5:
                                fctr = 0.8898625;
                                break;
                            case 6:
                                fctr = 0.987925;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                    if ((Conv == "MQ") && (ISM >= 1) && (ISM <= 3) && (SM >= 4) && (SM <= 6)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;

                            case 2:
                                fctr = 0.4475;
                                break;

                            case 3:
                                fctr = 0.6685;
                                break;
                            case 4:
                                fctr = 0.8072875;
                                break;
                            case 5:
                                fctr = 0.9173875;
                                break;
                            case 6:
                                fctr = 0.991375;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                    if ((Conv == "MQ") && (ISM >= 1) && (ISM <= 3) && (SM >= 7) && (SM <= 9)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;

                            case 2:
                                fctr = 0.5125;
                                break;

                            case 3:
                                fctr = 0.7075;
                                break;
                            case 4:
                                fctr = 0.8348125;
                                break;
                            case 5:
                                fctr = 0.9449125;
                                break;
                            case 6:
                                fctr = 0.994825;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                    if ((Conv == "MQ") && (ISM >= 1) && (ISM <= 3) && (SM >= 10) && (SM <= 12)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.5775;
                                break;
                            case 3:
                                fctr = 0.7465;
                                break;
                            case 4:
                                fctr = 0.8623375;
                                break;
                            case 5:
                                fctr = 0.9724375;
                                break;
                            case 6:
                                fctr = 0.998275;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                    if ((Conv == "MQ") && (ISM >= 4) && (ISM <= 6) && (SM >= 1) && (SM <= 3)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.2875;
                                break;
                            case 3:
                                fctr = 0.5725;
                                break;
                            case 4:
                                fctr = 0.7442125;
                                break;
                            case 5:
                                fctr = 0.8579125;
                                break;
                            case 6:
                                fctr = 0.962725;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                    if ((Conv == "MQ") && (ISM >= 4) && (ISM <= 6) && (SM >= 4) && (SM <= 6)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.3625;
                                break;
                            case 3:
                                fctr = 0.6175;
                                break;
                            case 4:
                                fctr = 0.7726375;
                                break;
                            case 5:
                                fctr = 0.8863375;
                                break;
                            case 6:
                                fctr = 0.973375;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                    if ((Conv == "MQ") && (ISM >= 4) && (ISM <= 6) && (SM >= 7) && (SM <= 9)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.4375;
                                break;
                            case 3:
                                fctr = 0.6625;
                                break;
                            case 4:
                                fctr = 0.8010625;
                                break;
                            case 5:
                                fctr = 0.9147625;
                                break;
                            case 6:
                                fctr = 0.984025;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                    if ((Conv == "MQ") && (ISM >= 4) && (ISM <= 6) && (SM >= 10) && (SM <= 12)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.5125;
                                break;
                            case 3:
                                fctr = 0.7075;
                                break;
                            case 4:
                                fctr = 0.8294875;
                                break;
                            case 5:
                                fctr = 0.9431875;
                                break;
                            case 6:
                                fctr = 0.994675;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                    if ((Conv == "MQ") && (ISM >= 7) && (ISM <= 9) && (SM >= 1) && (SM <= 3)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.1925;
                                break;
                            case 3:
                                fctr = 0.5155;
                                break;
                            case 4:
                                fctr = 0.7093;
                                break;
                            case 5:
                                fctr = 0.830525;
                                break;
                            case 6:
                                fctr = 0.938225;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                    if ((Conv == "MQ") && (ISM >= 7) && (ISM <= 9) && (SM >= 4) && (SM <= 6)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.2775;
                                break;
                            case 3:
                                fctr = 0.5665;
                                break;
                            case 4:
                                fctr = 0.7399;
                                break;
                            case 5:
                                fctr = 0.858775;
                                break;
                            case 6:
                                fctr = 0.955875;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                    if ((Conv == "MQ") && (ISM >= 7) && (ISM <= 9) && (SM >= 7) && (SM <= 9)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.3625;
                                break;
                            case 3:
                                fctr = 0.6175;
                                break;
                            case 4:
                                fctr = 0.7705;
                                break;
                            case 5:
                                fctr = 0.887025;
                                break;
                            case 6:
                                fctr = 0.973525;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                    if ((Conv == "MQ") && (ISM >= 7) && (ISM <= 9) && (SM >= 10) && (SM <= 12)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.4475;
                                break;
                            case 3:
                                fctr = 0.6685;
                                break;
                            case 4:
                                fctr = 0.8011;
                                break;
                            case 5:
                                fctr = 0.915275;
                                break;
                            case 6:
                                fctr = 0.991175;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                    if ((Conv == "MQ") && (ISM >= 10) && (ISM <= 12) && (SM >= 1) && (SM <= 3)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.0975;
                                break;
                            case 3:
                                fctr = 0.4585;
                                break;
                            case 4:
                                fctr = 0.6751;
                                break;
                            case 5:
                                fctr = 0.808475;
                                break;
                            case 6:
                                fctr = 0.916175;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                    if ((Conv == "MQ") && (ISM >= 10) && (ISM <= 12) && (SM >= 4) && (SM <= 6)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.1925;
                                break;
                            case 3:
                                fctr = 0.5155;
                                break;
                            case 4:
                                fctr = 0.7093;
                                break;
                            case 5:
                                fctr = 0.835825;
                                break;
                            case 6:
                                fctr = 0.940125;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                    if ((Conv == "MQ") && (ISM >= 10) && (ISM <= 12) && (SM >= 10) && (SM <= 12)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.3825;
                                break;
                            case 3:
                                fctr = 0.6295;
                                break;
                            case 4:
                                fctr = 0.7777;
                                break;
                            case 5:
                                fctr = 0.890525;
                                break;
                            case 6:
                                fctr = 0.988025;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }


                    //#region STRAIGHT LINE 5 YR FOR CAP GAINS
                    if (Conv == "HYSL") {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.2;
                                break;
                            case 3:
                                fctr = 0.4;
                                break;
                            case 4:
                                fctr = 0.6;
                                break;
                            case 5:
                                fctr = 0.8;
                                break;
                            case 6:
                                fctr = 0.95;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                    if ((Conv == "MQSL") && (ISM >= 1) && (ISM <= 3) && (SM >= 1) && (SM <= 3)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.2;
                                break;
                            case 3:
                                fctr = 0.4;
                                break;
                            case 4:
                                fctr = 0.6;
                                break;
                            case 5:
                                fctr = 0.8;
                                break;
                            case 6:
                                fctr = 0.978125;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                    if ((Conv == "MQSL") && (ISM >= 1) && (ISM <= 3) && (SM >= 4) && (SM <= 6)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.25;
                                break;
                            case 3:
                                fctr = 0.45;
                                break;
                            case 4:
                                fctr = 0.65;
                                break;
                            case 5:
                                fctr = 0.85;
                                break;
                            case 6:
                                fctr = 0.984375;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                    if ((Conv == "MQSL") && (ISM >= 1) && (ISM <= 3) && (SM >= 7) && (SM <= 9)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.3;
                                break;
                            case 3:
                                fctr = 0.5;
                                break;
                            case 4:
                                fctr = 0.7;
                                break;
                            case 5:
                                fctr = 0.9;
                                break;
                            case 6:
                                fctr = 0.990625;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                    if ((Conv == "MQSL") && (ISM >= 1) && (ISM <= 3) && (SM >= 10) && (SM <= 12)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.35;
                                break;
                            case 3:
                                fctr = 0.55;
                                break;
                            case 4:
                                fctr = 0.75;
                                break;
                            case 5:
                                fctr = 0.95;
                                break;
                            case 6:
                                fctr = 0.996875;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }

                    if ((Conv == "MQSL") && (ISM >= 4) && (ISM <= 6) && (SM >= 1) && (SM <= 3)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.15;
                                break;
                            case 3:
                                fctr = 0.35;
                                break;
                            case 4:
                                fctr = 0.55;
                                break;
                            case 5:
                                fctr = 0.75;
                                break;
                            case 6:
                                fctr = 0.934375;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                    if ((Conv == "MQSL") && (ISM >= 4) && (ISM <= 6) && (SM >= 4) && (SM <= 6)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.2;
                                break;
                            case 3:
                                fctr = 0.4;
                                break;
                            case 4:
                                fctr = 0.6;
                                break;
                            case 5:
                                fctr = 0.8;
                                break;
                            case 6:
                                fctr = 0.953125;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                    if ((Conv == "MQSL") && (ISM >= 4) && (ISM <= 6) && (SM >= 7) && (SM <= 9)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.25;
                                break;
                            case 3:
                                fctr = 0.45;
                                break;
                            case 4:
                                fctr = 0.65;
                                break;
                            case 5:
                                fctr = 0.85;
                                break;
                            case 6:
                                fctr = 0.971875;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                    if ((Conv == "MQSL") && (ISM >= 4) && (ISM <= 6) && (SM >= 10) && (SM <= 12)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.3;
                                break;
                            case 3:
                                fctr = 0.5;
                                break;
                            case 4:
                                fctr = 0.7;
                                break;
                            case 5:
                                fctr = 0.9;
                                break;
                            case 6:
                                fctr = 0.990625;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                    if ((Conv == "MQSL") && (ISM >= 7) && (ISM <= 9) && (SM >= 1) && (SM <= 3)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.1;
                                break;
                            case 3:
                                fctr = 0.3;
                                break;
                            case 4:
                                fctr = 0.5;
                                break;
                            case 5:
                                fctr = 0.7;
                                break;
                            case 6:
                                fctr = 0.890625;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                    if ((Conv == "MQSL") && (ISM >= 7) && (ISM <= 9) && (SM >= 4) && (SM <= 6)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.15;
                                break;
                            case 3:
                                fctr = 0.35;
                                break;
                            case 4:
                                fctr = 0.55;
                                break;
                            case 5:
                                fctr = 0.75;
                                break;
                            case 6:
                                fctr = 0.921875;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                    if ((Conv == "MQSL") && (ISM >= 7) && (ISM <= 9) && (SM >= 7) && (SM <= 9)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.2;
                                break;
                            case 3:
                                fctr = 0.4;
                                break;
                            case 4:
                                fctr = 0.6;
                                break;
                            case 5:
                                fctr = 0.8;
                                break;
                            case 6:
                                fctr = 0.953125;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                    if ((Conv == "MQSL") && (ISM >= 7) && (ISM <= 9) && (SM >= 10) && (SM <= 12)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.25;
                                break;
                            case 3:
                                fctr = 0.45;
                                break;
                            case 4:
                                fctr = 0.65;
                                break;
                            case 5:
                                fctr = 0.85;
                                break;
                            case 6:
                                fctr = 0.984375;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                    if ((Conv == "MQSL") && (ISM >= 10) && (ISM <= 12) && (SM >= 1) && (SM <= 3)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.05;
                                break;
                            case 3:
                                fctr = 0.45;
                                break;
                            case 4:
                                fctr = 0.65;
                                break;
                            case 5:
                                fctr = 0.85;
                                break;
                            case 6:
                                fctr = 0.846875;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                    if ((Conv == "MQSL") && (ISM >= 10) && (ISM <= 12) && (SM >= 4) && (SM <= 6)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.1;
                                break;
                            case 3:
                                fctr = 0.3;
                                break;
                            case 4:
                                fctr = 0.5;
                                break;
                            case 5:
                                fctr = 0.7;
                                break;
                            case 6:
                                fctr = 0.890625;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                    if ((Conv == "MQSL") && (ISM >= 10) && (ISM <= 12) && (SM >= 7) && (SM <= 9)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.15;
                                break;
                            case 3:
                                fctr = 0.35;
                                break;
                            case 4:
                                fctr = 0.55;
                                break;
                            case 5:
                                fctr = 0.75;
                                break;
                            case 6:
                                fctr = 0.934375;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                    if ((Conv == "MQSL") && (ISM >= 10) && (ISM <= 12) && (SM >= 10) && (SM <= 12)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.2;
                                break;
                            case 3:
                                fctr = 0.4;
                                break;
                            case 4:
                                fctr = 0.6;
                                break;
                            case 5:
                                fctr = 0.8;
                                break;
                            case 6:
                                fctr = 0.978125;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                    if ((Conv == "MQSL") && (ISM >= 10) && (ISM <= 12) && (SM >= 10) && (SM <= 12)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.2;
                                break;
                            case 3:
                                fctr = 0.4;
                                break;
                            case 4:
                                fctr = 0.6;
                                break;
                            case 5:
                                fctr = 0.8;
                                break;
                            case 6:
                                fctr = 0.978125;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                    //#endregion
                }
                //#endregion

                //#region 7 YEAR
                if (DL == 7) {
                    if (Conv == "HY") {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.2653;
                                break;
                            case 3:
                                fctr = 0.4652;
                                break;
                            case 4:
                                fctr = 0.625128571429;
                                break;
                            case 5:
                                fctr = 0.732228571429;
                                break;
                            case 6:
                                fctr = 0.821485714286;
                                break;
                            case 7:
                                fctr = 0.910742857143;
                                break;
                            case 8:
                                fctr = 0.977685714286;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                    if ((Conv == "MQ") && (ISM >= 1) && (ISM <= 3) && (SM >= 1) && (SM <= 3)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.2767875;
                                break;
                            case 3:
                                fctr = 0.4834375;
                                break;
                            case 4:
                                fctr = 0.6310625;
                                break;
                            case 5:
                                fctr = 0.7376375;
                                break;
                            case 6:
                                fctr = 0.825125;
                                break;
                            case 7:
                                fctr = 0.9125375;
                                break;
                            case 8:
                                fctr = 0.9904625;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                    if ((Conv == "MQ") && (ISM >= 1) && (ISM <= 3) && (SM >= 4) && (SM <= 6)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.3303625;
                                break;
                            case 3:
                                fctr = 0.5217125;
                                break;
                            case 4:
                                fctr = 0.6583875;
                                break;
                            case 5:
                                fctr = 0.7595125;
                                break;
                            case 6:
                                fctr = 0.846975;
                                break;
                            case 7:
                                fctr = 0.9344125;
                                break;
                            case 8:
                                fctr = 0.9931875;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                    if ((Conv == "MQ") && (ISM >= 1) && (ISM <= 3) && (SM >= 7) && (SM <= 9)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.3839375;
                                break;
                            case 3:
                                fctr = 0.5599875;
                                break;
                            case 4:
                                fctr = 0.6857125;
                                break;
                            case 5:
                                fctr = 0.7813875;
                                break;
                            case 6:
                                fctr = 0.868825;
                                break;
                            case 7:
                                fctr = 0.9562875;
                                break;
                            case 8:
                                fctr = 0.9959125;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                    if ((Conv == "MQ") && (ISM >= 1) && (ISM <= 3) && (SM >= 10) && (SM <= 12)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.4375125;
                                break;
                            case 3:
                                fctr = 0.5982625;
                                break;
                            case 4:
                                fctr = 0.7130375;
                                break;
                            case 5:
                                fctr = 0.8032625;
                                break;
                            case 6:
                                fctr = 0.890675;
                                break;
                            case 7:
                                fctr = 0.9781625;
                                break;
                            case 8:
                                fctr = 0.9986375;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                    if ((Conv == "MQ") && (ISM >= 4) && (ISM <= 6) && (SM >= 1) && (SM <= 3)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.2078375;
                                break;
                            case 3:
                                fctr = 0.43415;
                                break;
                            case 4:
                                fctr = 0.5957625;
                                break;
                            case 5:
                                fctr = 0.7115875;
                                break;
                            case 6:
                                fctr = 0.8002875;
                                break;
                            case 7:
                                fctr = 0.8889875;
                                break;
                            case 8:
                                fctr = 0.970775;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                    if ((Conv == "MQ") && (ISM >= 4) && (ISM <= 6) && (SM >= 4) && (SM <= 6)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.2665125;
                                break;
                            case 3:
                                fctr = 0.47605;
                                break;
                            case 4:
                                fctr = 0.6256875;
                                break;
                            case 5:
                                fctr = 0.7337625;
                                break;
                            case 6:
                                fctr = 0.8224625;
                                break;
                            case 7:
                                fctr = 0.9111625;
                                break;
                            case 8:
                                fctr = 0.979125;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                    if ((Conv == "MQ") && (ISM >= 4) && (ISM <= 6) && (SM >= 7) && (SM <= 9)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.3251875;
                                break;
                            case 3:
                                fctr = 0.51795;
                                break;
                            case 4:
                                fctr = 0.6556125;
                                break;
                            case 5:
                                fctr = 0.7559375;
                                break;
                            case 6:
                                fctr = 0.8446375;
                                break;
                            case 7:
                                fctr = 0.9333375;
                                break;
                            case 8:
                                fctr = 0.987475;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                    if ((Conv == "MQ") && (ISM >= 4) && (ISM <= 6) && (SM >= 10) && (SM <= 12)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.3838625;
                                break;
                            case 3:
                                fctr = 0.55985;
                                break;
                            case 4:
                                fctr = 0.6855375;
                                break;
                            case 5:
                                fctr = 0.7781125;
                                break;
                            case 6:
                                fctr = 0.8668125;
                                break;
                            case 7:
                                fctr = 0.9555125;
                                break;
                            case 8:
                                fctr = 0.995825;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                    if ((Conv == "MQ") && (ISM >= 7) && (ISM <= 9) && (SM >= 1) && (SM <= 3)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.1389875;
                                break;
                            case 3:
                                fctr = 0.384975;
                                break;
                            case 4:
                                fctr = 0.560675;
                                break;
                            case 5:
                                fctr = 0.686225;
                                break;
                            case 6:
                                fctr = 0.7786625;
                                break;
                            case 7:
                                fctr = 0.867175;
                                break;
                            case 8:
                                fctr = 0.9516125;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                    if ((Conv == "MQ") && (ISM >= 7) && (ISM <= 9) && (SM >= 4) && (SM <= 6)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.2027625;
                                break;
                            case 3:
                                fctr = 0.430525;
                                break;
                            case 4:
                                fctr = 0.593225;
                                break;
                            case 5:
                                fctr = 0.709475;
                                break;
                            case 6:
                                fctr = 0.8007875;
                                break;
                            case 7:
                                fctr = 0.889325;
                                break;
                            case 8:
                                fctr = 0.9654375;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                    if ((Conv == "MQ") && (ISM >= 7) && (ISM <= 9) && (SM >= 7) && (SM <= 9)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.2665375;
                                break;
                            case 3:
                                fctr = 0.476075;
                                break;
                            case 4:
                                fctr = 0.625775;
                                break;
                            case 5:
                                fctr = 0.732725;
                                break;
                            case 6:
                                fctr = 0.8229125;
                                break;
                            case 7:
                                fctr = 0.911475;
                                break;
                            case 8:
                                fctr = 0.9792625;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                    if ((Conv == "MQ") && (ISM >= 7) && (ISM <= 9) && (SM >= 10) && (SM <= 12)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.3303125;
                                break;
                            case 3:
                                fctr = 0.521625;
                                break;
                            case 4:
                                fctr = 0.658325;
                                break;
                            case 5:
                                fctr = 0.755975;
                                break;
                            case 6:
                                fctr = 0.8450375;
                                break;
                            case 7:
                                fctr = 0.933625;
                                break;
                            case 8:
                                fctr = 0.9930875;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                    if ((Conv == "MQ") && (ISM >= 10) && (ISM <= 12) && (SM >= 1) && (SM <= 3)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.0701375;
                                break;
                            case 3:
                                fctr = 0.3358;
                                break;
                            case 4:
                                fctr = 0.525575;
                                break;
                            case 5:
                                fctr = 0.66115;
                                break;
                            case 6:
                                fctr = 0.7599125;
                                break;
                            case 7:
                                fctr = 0.8472125;
                                break;
                            case 8:
                                fctr = 0.93315;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                    if ((Conv == "MQ") && (ISM >= 10) && (ISM <= 12) && (SM >= 4) && (SM <= 6)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.1390125;
                                break;
                            case 3:
                                fctr = 0.385;
                                break;
                            case 4:
                                fctr = 0.560725;
                                break;
                            case 5:
                                fctr = 0.68625;
                                break;
                            case 6:
                                fctr = 0.7817375;
                                break;
                            case 7:
                                fctr = 0.8690375;
                                break;
                            case 8:
                                fctr = 0.95225;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                    if ((Conv == "MQ") && (ISM >= 10) && (ISM <= 12) && (SM >= 7) && (SM <= 9)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.2078875;
                                break;
                            case 3:
                                fctr = 0.4342;
                                break;
                            case 4:
                                fctr = 0.595875;
                                break;
                            case 5:
                                fctr = 0.71135;
                                break;
                            case 6:
                                fctr = 0.8035625;
                                break;
                            case 7:
                                fctr = 0.8908625;
                                break;
                            case 8:
                                fctr = 0.97135;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                    if ((Conv == "MQ") && (ISM >= 10) && (ISM <= 12) && (SM >= 10) && (SM <= 12)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.2767625;
                                break;
                            case 3:
                                fctr = 0.4834;
                                break;
                            case 4:
                                fctr = 0.631025;
                                break;
                            case 5:
                                fctr = 0.73645;
                                break;
                            case 6:
                                fctr = 0.8253875;
                                break;
                            case 7:
                                fctr = 0.9126875;
                                break;
                            case 8:
                                fctr = 0.99045;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                    //#region STRAIGHT LINE 7 YR FOR CAP GAINS

                    if (Conv == "HYSL") {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.142857142857143;
                                break;
                            case 3:
                                fctr = 0.285714285714286;
                                break;
                            case 4:
                                fctr = 0.428571428571428;
                                break;
                            case 5:
                                fctr = 0.571428571428571;
                                break;
                            case 6:
                                fctr = 0.714285714285714;
                                break;
                            case 7:
                                fctr = 0.857142857142857;
                                break;
                            case 8:
                                fctr = 0.964285714285714;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                    if ((Conv == "MQSL") && (ISM >= 1) && (ISM <= 3) && (SM >= 1) && (SM <= 3)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.142857142857143;
                                break;
                            case 3:
                                fctr = 0.285714285714286;
                                break;
                            case 4:
                                fctr = 0.428571428571429;
                                break;
                            case 5:
                                fctr = 0.571428571428572;
                                break;
                            case 6:
                                fctr = 0.714285714285714;
                                break;
                            case 7:
                                fctr = 0.857142857142857;
                                break;
                            case 8:
                                fctr = 0.984375;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                    if ((Conv == "MQSL") && (ISM >= 1) && (ISM <= 3) && (SM >= 4) && (SM <= 6)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.178571428571429;
                                break;
                            case 3:
                                fctr = 0.321428571428571;
                                break;
                            case 4:
                                fctr = 0.464285714285714;
                                break;
                            case 5:
                                fctr = 0.607142857142857;
                                break;
                            case 6:
                                fctr = 0.75;
                                break;
                            case 7:
                                fctr = 0.892857142857143;
                                break;
                            case 8:
                                fctr = 0.988839285714286;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                    if ((Conv == "MQSL") && (ISM >= 1) && (ISM <= 3) && (SM >= 7) && (SM <= 9)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.214285714285714;
                                break;
                            case 3:
                                fctr = 0.357142857142857;
                                break;
                            case 4:
                                fctr = 0.5;
                                break;
                            case 5:
                                fctr = 0.642857142857143;
                                break;
                            case 6:
                                fctr = 0.785714285714286;
                                break;
                            case 7:
                                fctr = 0.928571428571428;
                                break;
                            case 8:
                                fctr = 0.993303571428571;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                    if ((Conv == "MQSL") && (ISM >= 1) && (ISM <= 3) && (SM >= 10) && (SM <= 12)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.25;
                                break;
                            case 3:
                                fctr = 0.392857142857143;
                                break;
                            case 4:
                                fctr = 0.535714285714286;
                                break;
                            case 5:
                                fctr = 0.678571428571429;
                                break;
                            case 6:
                                fctr = 0.821428571428571;
                                break;
                            case 7:
                                fctr = 0.964285714285714;
                                break;
                            case 8:
                                fctr = 0.997767857142857;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                    if ((Conv == "MQSL") && (ISM >= 4) && (ISM <= 6) && (SM >= 1) && (SM <= 3)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.107142857142857;
                                break;
                            case 3:
                                fctr = 0.25;
                                break;
                            case 4:
                                fctr = 0.392857142857143;
                                break;
                            case 5:
                                fctr = 0.535714285714286;
                                break;
                            case 6:
                                fctr = 0.678571428571428;
                                break;
                            case 7:
                                fctr = 0.821428571428571;
                                break;
                            case 8:
                                fctr = 0.953125;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                    if ((Conv == "MQSL") && (ISM >= 4) && (ISM <= 6) && (SM >= 4) && (SM <= 6)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.142857142857143;
                                break;
                            case 3:
                                fctr = 0.285714285714286;
                                break;
                            case 4:
                                fctr = 0.428571428571429;
                                break;
                            case 5:
                                fctr = 0.571428571428571;
                                break;
                            case 6:
                                fctr = 0.714285714285714;
                                break;
                            case 7:
                                fctr = 0.857142857142857;
                                break;
                            case 8:
                                fctr = 0.966517857142857;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                    if ((Conv == "MQSL") && (ISM >= 4) && (ISM <= 6) && (SM >= 7) && (SM <= 9)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.178571428571429;
                                break;
                            case 3:
                                fctr = 0.321428571428571;
                                break;
                            case 4:
                                fctr = 0.464285714285714;
                                break;
                            case 5:
                                fctr = 0.607142857142857;
                                break;
                            case 6:
                                fctr = 0.75;
                                break;
                            case 7:
                                fctr = 0.892857142857143;
                                break;
                            case 8:
                                fctr = 0.979910714285714;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                    if ((Conv == "MQSL") && (ISM >= 4) && (ISM <= 6) && (SM >= 10) && (SM <= 12)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.214285714285714;
                                break;
                            case 3:
                                fctr = 0.357142857142857;
                                break;
                            case 4:
                                fctr = 0.5;
                                break;
                            case 5:
                                fctr = 0.642857142857143;
                                break;
                            case 6:
                                fctr = 0.785714285714286;
                                break;
                            case 7:
                                fctr = 0.928571428571428;
                                break;
                            case 8:
                                fctr = 0.993303571428571;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                    if ((Conv == "MQSL") && (ISM >= 7) && (ISM <= 9) && (SM >= 1) && (SM <= 3)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 7.14285714285714E-02;
                                break;
                            case 3:
                                fctr = 0.214285714285714;
                                break;
                            case 4:
                                fctr = 0.357142857142857;
                                break;
                            case 5:
                                fctr = 0.5;
                                break;
                            case 6:
                                fctr = 0.642857142857143;
                                break;
                            case 7:
                                fctr = 0.785714285714286;
                                break;
                            case 8:
                                fctr = 0.921875;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                    if ((Conv == "MQSL") && (ISM >= 7) && (ISM <= 9) && (SM >= 4) && (SM <= 6)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.107142857142857;
                                break;
                            case 3:
                                fctr = 0.25;
                                break;
                            case 4:
                                fctr = 0.392857142857143;
                                break;
                            case 5:
                                fctr = 0.535714285714286;
                                break;
                            case 6:
                                fctr = 0.678571428571429;
                                break;
                            case 7:
                                fctr = 0.821428571428571;
                                break;
                            case 8:
                                fctr = 0.944196428571428;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                    if ((Conv == "MQSL") && (ISM >= 7) && (ISM <= 9) && (SM >= 7) && (SM <= 9)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.142857142857143;
                                break;
                            case 3:
                                fctr = 0.285714285714286;
                                break;
                            case 4:
                                fctr = 0.428571428571429;
                                break;
                            case 5:
                                fctr = 0.571428571428571;
                                break;
                            case 6:
                                fctr = 0.714285714285714;
                                break;
                            case 7:
                                fctr = 0.857142857142857;
                                break;
                            case 8:
                                fctr = 0.966517857142857;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                    if ((Conv == "MQSL") && (ISM >= 7) && (ISM <= 9) && (SM >= 10) && (SM <= 12)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.178571428571429;
                                break;
                            case 3:
                                fctr = 0.321428571428571;
                                break;
                            case 4:
                                fctr = 0.464285714285714;
                                break;
                            case 5:
                                fctr = 0.607142857142857;
                                break;
                            case 6:
                                fctr = 0.75;
                                break;
                            case 7:
                                fctr = 0.892857142857143;
                                break;
                            case 8:
                                fctr = 0.988839285714286;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                    if ((Conv == "MQSL") && (ISM >= 10) && (ISM <= 12) && (SM >= 1) && (SM <= 3)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 3.57142857142857E-02;
                                break;
                            case 3:
                                fctr = 0.178571428571429;
                                break;
                            case 4:
                                fctr = 0.321428571428571;
                                break;
                            case 5:
                                fctr = 0.464285714285714;
                                break;
                            case 6:
                                fctr = 0.607142857142857;
                                break;
                            case 7:
                                fctr = 0.75;
                                break;
                            case 8:
                                fctr = 0.890625;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                    if ((Conv == "MQSL") && (ISM >= 10) && (ISM <= 12) && (SM >= 4) && (SM <= 6)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 7.14285714285714E-02;
                                break;
                            case 3:
                                fctr = 0.214285714285714;
                                break;
                            case 4:
                                fctr = 0.357142857142857;
                                break;
                            case 5:
                                fctr = 0.5;
                                break;
                            case 6:
                                fctr = 0.642857142857143;
                                break;
                            case 7:
                                fctr = 0.785714285714286;
                                break;
                            case 8:
                                fctr = 0.921875;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                    if ((Conv == "MQSL") && (ISM >= 10) && (ISM <= 12) && (SM >= 7) && (SM <= 9)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.107142857142857;
                                break;
                            case 3:
                                fctr = 0.25;
                                break;
                            case 4:
                                fctr = 0.392857142857143;
                                break;
                            case 5:
                                fctr = 0.535714285714286;
                                break;
                            case 6:
                                fctr = 0.678571428571428;
                                break;
                            case 7:
                                fctr = 0.821428571428571;
                                break;
                            case 8:
                                fctr = 0.953125;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                    if ((Conv == "MQSL") && (ISM >= 10) && (ISM <= 12) && (SM >= 10) && (SM <= 12)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.142857142857143;
                                break;
                            case 3:
                                fctr = 0.285714285714286;
                                break;
                            case 4:
                                fctr = 0.428571428571429;
                                break;
                            case 5:
                                fctr = 0.571428571428571;
                                break;
                            case 6:
                                fctr = 0.714285714285714;
                                break;
                            case 7:
                                fctr = 0.857142857142857;
                                break;
                            case 8:
                                fctr = 0.984375;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }
                    //#endregion


                }

                //#endregion

                //#region 15 years
                if (DL == 15) {
                    if (Conv == "HY") {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.0975;
                                break;
                            case 3:
                                fctr = 0.187750000953674;
                                break;
                            case 4:
                                fctr = 0.26897500500083;
                                break;
                            case 5:
                                fctr = 0.342077509015799;
                                break;
                            case 6:
                                fctr = 0.407869760394096;
                                break;
                            case 7:
                                fctr = 0.468559012852217;
                                break;
                            case 8:
                                fctr = 0.527608016854838;
                                break;
                            case 9:
                                fctr = 0.58665702085746;
                                break;
                            case 10:
                                fctr = 0.645706024860081;
                                break;
                            case 11:
                                fctr = 0.704755028862702;
                                break;
                            case 12:
                                fctr = 0.763804032865324;
                                break;
                            case 13:
                                fctr = 0.822853036867945;
                                break;
                            case 14:
                                fctr = 0.881902040870566;
                                break;
                            case 15:
                                fctr = 0.940951044873187;
                                break;
                            case 16:
                                fctr = 0.985237773437249;
                                break;

                            default:
                                fctr = 1;
                                break;

                        }
                    }

                    if ((Conv == "MQ") && (ISM >= 1) && (ISM <= 3) && (SM >= 1) && (SM <= 3)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;

                            case 2:
                                fctr = 9.89062514575198E-02;
                                break;
                            case 3:
                                fctr = 0.189015627654502;
                                break;
                            case 4:
                                fctr = 0.270114066097513;
                                break;
                            case 5:
                                fctr = 0.343102660575376;
                                break;
                            case 6:
                                fctr = 0.408792395496692;
                                break;
                            case 7:
                                fctr = 0.468559005158858;
                                break;
                            case 8:
                                fctr = 0.527608004585651;
                                break;
                            case 9:
                                fctr = 0.586657004012445;
                                break;
                            case 10:
                                fctr = 0.645706003439239;
                                break;
                            case 11:
                                fctr = 0.704755002866032;
                                break;
                            case 12:
                                fctr = 0.763804002292826;
                                break;
                            case 13:
                                fctr = 0.822853001719619;
                                break;
                            case 14:
                                fctr = 0.881902001146413;
                                break;
                            case 15:
                                fctr = 0.940951000573206;
                                break;
                            case 16:
                                fctr = 0.993541515687694;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }

                    }



                    if ((Conv == "MQ") && (ISM >= 1) && (ISM <= 3) && (SM >= 4) && (SM <= 6)) {
                        switch (DY) {
                            case 1:

                                fctr = 0;
                                break;
                            case 2:
                                fctr = 9.89062514575198E-02;
                                break;
                            case 3:
                                fctr = 0.189015627654502;
                                break;
                            case 4:
                                fctr = 0.270114066097513;
                                break;
                            case 5:
                                fctr = 0.343102660575376;
                                break;
                            case 6:
                                fctr = 0.408792395496692;
                                break;
                            case 7:
                                fctr = 0.468559005158858;
                                break;
                            case 8:
                                fctr = 0.527608004585651;
                                break;
                            case 9:
                                fctr = 0.586657004012445;
                                break;
                            case 10:
                                fctr = 0.645706003439239;
                                break;
                            case 11:
                                fctr = 0.704755002866032;
                                break;
                            case 12:
                                fctr = 0.763804002292826;
                                break;
                            case 13:
                                fctr = 0.822853001719619;
                                break;
                            case 14:
                                fctr = 0.881902001146413;
                                break;
                            case 15:
                                fctr = 0.940951000573206;
                                break;
                            case 16:
                                fctr = 0.993541515687694;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }


                    if ((Conv == "MQ") && (ISM >= 1) && (ISM <= 3) && (SM >= 7) && (SM <= 9)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.144531252072193;
                                break;
                            case 3:
                                fctr = 0.230078128139721;
                                break;
                            case 4:
                                fctr = 0.307070316473022;
                                break;
                            case 5:
                                fctr = 0.376363285858266;
                                break;
                            case 6:
                                fctr = 0.43872695820173;
                                break;
                            case 7:
                                fctr = 0.498083504872255;
                                break;
                            case 8:
                                fctr = 0.557132504299048;
                                break;
                            case 9:
                                fctr = 0.616181503725842;
                                break;
                            case 10:
                                fctr = 0.675230503152635;
                                break;
                            case 11:
                                fctr = 0.734279502579429;
                                break;
                            case 12:
                                fctr = 0.793328502006222;
                                break;
                            case 13:
                                fctr = 0.852377501433016;
                                break;
                            case 14:
                                fctr = 0.911426500859809;
                                break;
                            case 15:
                                fctr = 0.970475500286603;
                                break;
                            case 16:
                                fctr = 0.997232078151869;
                                break;
                            default:
                                fctr = 1;
                                break;

                        }

                    }



                    if ((Conv == "MQ") && (ISM >= 1) && (ISM <= 3) && (SM >= 10) && (SM <= 12)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.167343752379529;
                                break;
                            case 3:
                                fctr = 0.250609378382331;
                                break;
                            case 4:
                                fctr = 0.325548441660777;
                                break;
                            case 5:
                                fctr = 0.39299359849971;
                                break;
                            case 6:
                                fctr = 0.453694239554249;
                                break;
                            case 7:
                                fctr = 0.512845754728953;
                                break;
                            case 8:
                                fctr = 0.571894754155747;
                                break;
                            case 9:
                                fctr = 0.63094375358254;
                                break;
                            case 10:
                                fctr = 0.689992753009334;
                                break;
                            case 11:
                                fctr = 0.749041752436127;
                                break;
                            case 12:
                                fctr = 0.808090751862921;
                                break;
                            case 13:
                                fctr = 0.867139751289714;
                                break;
                            case 14:
                                fctr = 0.926188750716508;
                                break;
                            case 15:
                                fctr = 0.985237750143301;
                                break;
                            case 16:
                                fctr = 0.999077359383956;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }

                    }

                    if ((Conv == "MQ") && (ISM >= 4) && (ISM <= 6) && (SM >= 1) && (SM <= 3)) {
                        switch (DY) {


                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.074218751094304;
                                break;
                            case 3:
                                fctr = 0.166796877364395;
                                break;
                            case 4:
                                fctr = 0.250117190869525;
                                break;
                            case 5:
                                fctr = 0.325105472899985;
                                break;
                            case 6:
                                fctr = 0.392594926615658;
                                break;
                            case 7:
                                fctr = 0.453796755064306;
                                break;
                            case 8:
                                fctr = 0.512845754516813;
                                break;
                            case 9:
                                fctr = 0.571894753969321;
                                break;
                            case 10:
                                fctr = 0.630943753421828;
                                break;
                            case 11:
                                fctr = 0.689992752874336;
                                break;
                            case 12:
                                fctr = 0.749041752326843;
                                break;
                            case 13:
                                fctr = 0.808090751779351;
                                break;
                            case 14:
                                fctr = 0.867139751231858;
                                break;
                            case 15:
                                fctr = 0.926188750684366;
                                break;
                            case 16:
                                fctr = 0.980624547054646;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }



                    if ((Conv == "MQ") && (ISM >= 4) && (ISM <= 6) && (SM >= 4) && (SM <= 6)) {
                        switch (DY) {

                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 9.76562514202669E-02;
                                break;
                            case 3:
                                fctr = 0.187890627622837;
                                break;
                            case 4:
                                fctr = 0.269101566070691;
                                break;
                            case 5:
                                fctr = 0.342191410552745;
                                break;
                            case 6:
                                fctr = 0.407972270477682;
                                break;
                            case 7:
                                fctr = 0.468559004927433;
                                break;
                            case 8:
                                fctr = 0.52760800437994;
                                break;
                            case 9:
                                fctr = 0.586657003832448;
                                break;
                            case 10:
                                fctr = 0.645706003284955;
                                break;
                            case 11:
                                fctr = 0.704755002737463;
                                break;
                            case 12:
                                fctr = 0.76380400218997;
                                break;
                            case 13:
                                fctr = 0.822853001642478;
                                break;
                            case 14:
                                fctr = 0.881902001094985;
                                break;
                            case 15:
                                fctr = 0.940951000547493;
                                break;
                            case 16:
                                fctr = 0.986160390753319;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }

                    if ((Conv == "MQ") && (ISM >= 4) && (ISM <= 6) && (SM >= 7) && (SM <= 9)) {

                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.12109375174623;
                                break;
                            case 3:
                                fctr = 0.208984377881279;
                                break;
                            case 4:
                                fctr = 0.288085941271856;
                                break;
                            case 5:
                                fctr = 0.359277348205505;
                                break;
                            case 6:
                                fctr = 0.423349614339706;
                                break;
                            case 7:
                                fctr = 0.483321254790559;
                                break;
                            case 8:
                                fctr = 0.542370254243067;
                                break;
                            case 9:
                                fctr = 0.601419253695574;
                                break;
                            case 10:
                                fctr = 0.660468253148082;
                                break;
                            case 11:
                                fctr = 0.71951725260059;
                                break;
                            case 12:
                                fctr = 0.778566252053097;
                                break;
                            case 13:
                                fctr = 0.837615251505605;
                                break;
                            case 14:
                                fctr = 0.896664250958112;
                                break;
                            case 15:
                                fctr = 0.95571325041062;
                                break;
                            case 16:
                                fctr = 0.991696234451991;
                                break;
                            default:
                                fctr = 1;
                                break;

                        }
                    }


                    if ((Conv == "MQ") && (ISM >= 4) && (ISM <= 6) && (SM >= 10) && (SM <= 12)) {
                        switch (DY) {

                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.144531252072193;
                                break;
                            case 3:
                                fctr = 0.230078128139721;
                                break;
                            case 4:
                                fctr = 0.307070316473022;
                                break;
                            case 5:
                                fctr = 0.376363285858266;
                                break;
                            case 6:
                                fctr = 0.43872695820173;
                                break;
                            case 7:
                                fctr = 0.498083504653686;
                                break;
                            case 8:
                                fctr = 0.557132504106194;
                                break;
                            case 9:
                                fctr = 0.616181503558701;
                                break;
                            case 10:
                                fctr = 0.675230503011209;
                                break;
                            case 11:
                                fctr = 0.734279502463716;
                                break;
                            case 12:
                                fctr = 0.793328501916224;
                                break;
                            case 13:
                                fctr = 0.852377501368731;
                                break;
                            case 14:
                                fctr = 0.911426500821239;
                                break;
                            case 15:
                                fctr = 0.970475500273746;
                                break;
                            case 16:
                                fctr = 0.997232078150664;
                                break;
                            default:
                                fctr = 1;
                                break;

                        }
                    }

                    if ((Conv == "MQ") && (ISM >= 7) && (ISM <= 9) && (SM >= 1) && (SM <= 3)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 4.95312507310882E-02;
                                break;
                            case 3:
                                fctr = 0.144578127074288;
                                break;
                            case 4:
                                fctr = 0.230120315641537;
                                break;
                            case 5:
                                fctr = 0.307108285224594;
                                break;
                            case 6:
                                fctr = 0.376397457734623;
                                break;
                            case 7:
                                fctr = 0.439034504969586;
                                break;
                            case 8:
                                fctr = 0.498083504446472;
                                break;
                            case 9:
                                fctr = 0.557132503923358;
                                break;
                            case 10:
                                fctr = 0.616181503400243;
                                break;
                            case 11:
                                fctr = 0.675230502877129;
                                break;
                            case 12:
                                fctr = 0.734279502354015;
                                break;
                            case 13:
                                fctr = 0.7933285018309;
                                break;
                            case 14:
                                fctr = 0.852377501307786;
                                break;
                            case 15:
                                fctr = 0.911426500784672;
                                break;
                            case 16:
                                fctr = 0.967707578411078;
                                break;
                            default:
                                fctr = 1;
                                break;

                        }
                    }


                    if ((Conv == "MQ") && (ISM >= 7) && (ISM <= 9) && (SM >= 4) && (SM <= 6)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 7.35937510756776E-02;
                                break;
                            case 3:
                                fctr = 0.166234377348563;
                                break;
                            case 4:
                                fctr = 0.249610940856114;
                                break;
                            case 5:
                                fctr = 0.324649847888669;
                                break;
                            case 6:
                                fctr = 0.392184864106153;
                                break;
                            case 7:
                                fctr = 0.453796754838808;
                                break;
                            case 8:
                                fctr = 0.512845754315693;
                                break;
                            case 9:
                                fctr = 0.571894753792579;
                                break;
                            case 10:
                                fctr = 0.630943753269465;
                                break;
                            case 11:
                                fctr = 0.68999275274635;
                                break;
                            case 12:
                                fctr = 0.749041752223236;
                                break;
                            case 13:
                                fctr = 0.808090751700122;
                                break;
                            case 14:
                                fctr = 0.867139751177007;
                                break;
                            case 15:
                                fctr = 0.926188750653893;
                                break;
                            case 16:
                                fctr = 0.976933984579342;
                                break;

                            default:
                                fctr = 1;
                                break;
                        }
                    }

                    if ((Conv == "MQ") && (ISM >= 7) && (ISM <= 9) && (SM >= 7) && (SM <= 9)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 9.76562514202669E-02;
                                break;
                            case 3:
                                fctr = 0.187890627622837;
                                break;
                            case 4:
                                fctr = 0.269101566070691;
                                break;
                            case 5:
                                fctr = 0.342191410552745;
                                break;
                            case 6:
                                fctr = 0.407972270477682;
                                break;
                            case 7:
                                fctr = 0.468559004708029;
                                break;
                            case 8:
                                fctr = 0.527608004184915;
                                break;
                            case 9:
                                fctr = 0.5866570036618;
                                break;
                            case 10:
                                fctr = 0.645706003138686;
                                break;
                            case 11:
                                fctr = 0.704755002615572;
                                break;
                            case 12:
                                fctr = 0.763804002092457;
                                break;
                            case 13:
                                fctr = 0.822853001569343;
                                break;
                            case 14:
                                fctr = 0.881902001046229;
                                break;
                            case 15:
                                fctr = 0.940951000523115;
                                break;
                            case 16:
                                fctr = 0.986160390747605;
                                break;
                            default:
                                fctr = 1;
                                break;


                        }

                    }

                    if ((Conv == "MQ") && (ISM >= 7) && (ISM <= 9) && (SM >= 10) && (SM <= 12)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.121718751764856;
                                break;
                            case 3:
                                fctr = 0.209546877897112;
                                break;
                            case 4:
                                fctr = 0.288592191285267;
                                break;
                            case 5:
                                fctr = 0.359732973216821;
                                break;
                            case 6:
                                fctr = 0.423759676849211;
                                break;
                            case 7:
                                fctr = 0.483321254577251;
                                break;
                            case 8:
                                fctr = 0.542370254054136;
                                break;
                            case 9:
                                fctr = 0.601419253531022;
                                break;
                            case 10:
                                fctr = 0.660468253007908;
                                break;
                            case 11:
                                fctr = 0.719517252484793;
                                break;
                            case 12:
                                fctr = 0.778566251961679;
                                break;
                            case 13:
                                fctr = 0.837615251438565;
                                break;
                            case 14:
                                fctr = 0.89666425091545;
                                break;
                            case 15:
                                fctr = 0.955713250392336;
                                break;
                            case 16:
                                fctr = 0.995386796915869;
                                break;
                            default:
                                fctr = 1;
                                break;

                        }
                    }


                    if ((Conv == "MQ") && (ISM >= 10) && (ISM <= 12) && (SM >= 1) && (SM <= 3)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 2.48437503678724E-02;
                                break;
                            case 3:
                                fctr = 0.122359376784181;
                                break;
                            case 4:
                                fctr = 0.21012344041355;
                                break;
                            case 5:
                                fctr = 0.289111097549202;
                                break;
                            case 6:
                                fctr = 0.360199988853589;
                                break;
                            case 7:
                                fctr = 0.424272254874713;
                                break;
                            case 8:
                                fctr = 0.483321254374742;
                                break;
                            case 9:
                                fctr = 0.542370253874772;
                                break;
                            case 10:
                                fctr = 0.601419253374801;
                                break;
                            case 11:
                                fctr = 0.660468252874831;
                                break;
                            case 12:
                                fctr = 0.71951725237486;
                                break;
                            case 13:
                                fctr = 0.778566251874889;
                                break;
                            case 14:
                                fctr = 0.837615251374919;
                                break;
                            case 15:
                                fctr = 0.896664250874948;
                                break;
                            case 16:
                                fctr = 0.95479060975779;
                                break;

                            default:
                                fctr = 1;
                                break;

                        }
                    }


                    if ((Conv == "MQ") && (ISM >= 10) && (ISM <= 12) && (SM >= 4) && (SM <= 6)) {
                        switch (DY) {

                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 4.95312507310882E-02;
                                break;
                            case 3:
                                fctr = 0.144578127074288;
                                break;
                            case 4:
                                fctr = 0.230120315641537;
                                break;
                            case 5:
                                fctr = 0.307108285224594;
                                break;
                            case 6:
                                fctr = 0.376397457734623;
                                break;
                            case 7:
                                fctr = 0.43903450474972;
                                break;
                            case 8:
                                fctr = 0.49808350424975;
                                break;
                            case 9:
                                fctr = 0.557132503749779;
                                break;
                            case 10:
                                fctr = 0.616181503249809;
                                break;
                            case 11:
                                fctr = 0.675230502749838;
                                break;
                            case 12:
                                fctr = 0.734279502249867;
                                break;
                            case 13:
                                fctr = 0.793328501749897;
                                break;
                            case 14:
                                fctr = 0.852377501249926;
                                break;
                            case 15:
                                fctr = 0.911426500749956;
                                break;
                            case 16:
                                fctr = 0.967707578398421;
                                break;
                            default:
                                fctr = 1;
                                break;

                        }
                    }

                    if ((Conv == "MQ") && (ISM >= 10) && (ISM <= 12) && (SM >= 7) && (SM <= 9)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.074218751094304;
                                break;
                            case 3:
                                fctr = 0.166796877364395;
                                break;
                            case 4:
                                fctr = 0.250117190869525;
                                break;
                            case 5:
                                fctr = 0.325105472899985;
                                break;
                            case 6:
                                fctr = 0.392594926615658;
                                break;
                            case 7:
                                fctr = 0.453796754624728;
                                break;
                            case 8:
                                fctr = 0.512845754124757;
                                break;
                            case 9:
                                fctr = 0.571894753624786;
                                break;
                            case 10:
                                fctr = 0.630943753124816;
                                break;
                            case 11:
                                fctr = 0.689992752624845;
                                break;
                            case 12:
                                fctr = 0.749041752124875;
                                break;
                            case 13:
                                fctr = 0.808090751624904;
                                break;
                            case 14:
                                fctr = 0.867139751124933;
                                break;
                            case 15:
                                fctr = 0.926188750624963;
                                break;
                            case 16:
                                fctr = 0.980624547039053;
                                break;
                            default:
                                fctr = 1;
                                break;


                        }
                    }


                    if ((Conv == "MQ") && (ISM >= 10) && (ISM <= 12) && (SM >= 10) && (SM <= 12)) {
                        switch (DY) {

                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 9.89062514575198E-02;
                                break;
                            case 3:
                                fctr = 0.189015627654502;
                                break;
                            case 4:
                                fctr = 0.270114066097513;
                                break;
                            case 5:
                                fctr = 0.343102660575376;
                                break;
                            case 6:
                                fctr = 0.408792395496692;
                                break;
                            case 7:
                                fctr = 0.468559004499735;
                                break;
                            case 8:
                                fctr = 0.527608003999764;
                                break;
                            case 9:
                                fctr = 0.586657003499794;
                                break;
                            case 10:
                                fctr = 0.645706002999823;
                                break;
                            case 11:
                                fctr = 0.704755002499853;
                                break;
                            case 12:
                                fctr = 0.763804001999882;
                                break;
                            case 13:
                                fctr = 0.822853001499911;
                                break;
                            case 14:
                                fctr = 0.881902000999941;
                                break;
                            case 15:
                                fctr = 0.94095100049997;
                                break;
                            case 16:
                                fctr = 0.993541515679684;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }

                    //  STRAIGHT LINE 15 YR FOR CAP GAINS
                    if (Conv == "HYSL") {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 6.66666666666667E-02;
                                break;
                            case 3:
                                fctr = 0.133333333333333;
                                break;
                            case 4:
                                fctr = 0.2;
                                break;
                            case 5:
                                fctr = 0.266666666666667;
                                break;
                            case 6:
                                fctr = 0.333333333333333;
                                break;
                            case 7:
                                fctr = 0.4;
                                break;
                            case 8:
                                fctr = 0.466666666666667;
                                break;
                            case 9:
                                fctr = 0.533333333333333;
                                break;
                            case 10:
                                fctr = 0.6;
                                break;
                            case 11:
                                fctr = 0.666666666666667;
                                break;
                            case 12:
                                fctr = 0.733333333333333;
                                break;
                            case 13:
                                fctr = 0.8;
                                break;
                            case 14:
                                fctr = 0.866666666666667;
                                break;
                            case 15:
                                fctr = 0.933333333333333;
                                break;
                            case 16:
                                fctr = 0.983333333333333;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }

                    if ((Conv == "MQSL") && (ISM >= 1) && (ISM <= 3) && (SM >= 1) && (SM <= 3)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 6.66666666666667E-02;
                                break;
                            case 3:
                                fctr = 0.133333333333333;
                                break;
                            case 4:
                                fctr = 0.2;
                                break;
                            case 5:
                                fctr = 0.266666666666667;
                                break;
                            case 6:
                                fctr = 0.333333333333333;
                                break;
                            case 7:
                                fctr = 0.4;
                                break;
                            case 8:
                                fctr = 0.466666666666667;
                                break;
                            case 9:
                                fctr = 0.533333333333333;
                                break;
                            case 10:
                                fctr = 0.6;
                                break;
                            case 11:
                                fctr = 0.666666666666667;
                                break;
                            case 12:
                                fctr = 0.733333333333333;
                                break;
                            case 13:
                                fctr = 0.8;
                                break;
                            case 14:
                                fctr = 0.866666666666666;
                                break;
                            case 15:
                                fctr = 0.933333333333333;
                                break;
                            case 16:
                                fctr = 0.992708333333333;
                                break;
                            default:
                                fctr = 1;
                                break;

                        }
                    }

                    if ((Conv == "MQSL") && (ISM >= 1) && (ISM <= 3) && (SM >= 4) && (SM <= 6)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 8.33333333333333E-02;
                                break;
                            case 3:
                                fctr = 0.15;
                                break;
                            case 4:
                                fctr = 0.216666666666667;
                                break;
                            case 5:
                                fctr = 0.283333333333333;
                                break;
                            case 6:
                                fctr = 0.35;
                                break;
                            case 7:
                                fctr = 0.416666666666667;
                                break;
                            case 8:
                                fctr = 0.483333333333333;
                                break;
                            case 9:
                                fctr = 0.55;
                                break;
                            case 10:
                                fctr = 0.616666666666667;
                                break;
                            case 11:
                                fctr = 0.683333333333333;
                                break;
                            case 12:
                                fctr = 0.75;
                                break;
                            case 13:
                                fctr = 0.816666666666667;
                                break;
                            case 14:
                                fctr = 0.883333333333333;
                                break;
                            case 15:
                                fctr = 0.95;
                                break;
                            case 16:
                                fctr = 0.994791666666667;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }


                    if ((Conv == "MQSL") && (ISM >= 1) && (ISM <= 3) && (SM >= 7) && (SM <= 9)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.1;
                                break;
                            case 3:
                                fctr = 0.166666666666667;
                                break;
                            case 4:
                                fctr = 0.233333333333333;
                                break;
                            case 5:
                                fctr = 0.3;
                                break;
                            case 6:
                                fctr = 0.366666666666667;
                                break;
                            case 7:
                                fctr = 0.433333333333333;
                                break;
                            case 8:
                                fctr = 0.5;
                                break;
                            case 9:
                                fctr = 0.566666666666667;
                                break;
                            case 10:
                                fctr = 0.633333333333333;
                                break;
                            case 11:
                                fctr = 0.7;
                                break;
                            case 12:
                                fctr = 0.766666666666666;
                                break;
                            case 13:
                                fctr = 0.833333333333333;
                                break;
                            case 14:
                                fctr = 0.9;
                                break;
                            case 15:
                                fctr = 0.966666666666666;
                                break;
                            case 16:
                                fctr = 0.996875;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }

                    if ((Conv == "MQSL") && (ISM >= 1) && (ISM <= 3) && (SM >= 10) && (SM <= 12)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.116666666666667;
                                break;
                            case 3:
                                fctr = 0.183333333333333;
                                break;
                            case 4:
                                fctr = 0.25;
                                break;
                            case 5:
                                fctr = 0.316666666666667;
                                break;
                            case 6:
                                fctr = 0.383333333333333;
                                break;
                            case 7:
                                fctr = 0.45;
                                break;
                            case 8:
                                fctr = 0.516666666666667;
                                break;
                            case 9:
                                fctr = 0.583333333333333;
                                break;
                            case 10:
                                fctr = 0.65;
                                break;
                            case 11:
                                fctr = 0.716666666666667;
                                break;
                            case 12:
                                fctr = 0.783333333333333;
                                break;
                            case 13:
                                fctr = 0.85;
                                break;
                            case 14:
                                fctr = 0.916666666666667;
                                break;
                            case 15:
                                fctr = 0.983333333333333;
                                break;
                            case 16:
                                fctr = 0.998958333333333;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }

                    if ((Conv == "MQSL") && (ISM >= 4) && (ISM <= 6) && (SM >= 1) && (SM <= 3)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.05;
                                break;
                            case 3:
                                fctr = 0.116666666666667;
                                break;
                            case 4:
                                fctr = 0.183333333333333;
                                break;
                            case 5:
                                fctr = 0.25;
                                break;
                            case 6:
                                fctr = 0.316666666666667;
                                break;
                            case 7:
                                fctr = 0.383333333333333;
                                break;
                            case 8:
                                fctr = 0.45;
                                break;
                            case 9:
                                fctr = 0.516666666666667;
                                break;
                            case 10:
                                fctr = 0.583333333333333;
                                break;
                            case 11:
                                fctr = 0.65;
                                break;
                            case 12:
                                fctr = 0.716666666666667;
                                break;
                            case 13:
                                fctr = 0.783333333333333;
                                break;
                            case 14:
                                fctr = 0.85;
                                break;
                            case 15:
                                fctr = 0.916666666666667;
                                break;
                            case 16:
                                fctr = 0.978125;
                                break;

                            default:
                                fctr = 1;
                                break;
                        }
                    }


                    if ((Conv == "MQSL") && (ISM >= 4) && (ISM <= 6) && (SM >= 4) && (SM <= 6)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 6.66666666666667E-02;
                                break;
                            case 3:
                                fctr = 0.133333333333333;
                                break;
                            case 4:
                                fctr = 0.2;
                                break;
                            case 5:
                                fctr = 0.266666666666667;
                                break;
                            case 6:
                                fctr = 0.333333333333333;
                                break;
                            case 7:
                                fctr = 0.4;
                                break;
                            case 8:
                                fctr = 0.466666666666667;
                                break;
                            case 9:
                                fctr = 0.533333333333333;
                                break;
                            case 10:
                                fctr = 0.6;
                                break;
                            case 11:
                                fctr = 0.666666666666667;
                                break;
                            case 12:
                                fctr = 0.733333333333333;
                                break;
                            case 13:
                                fctr = 0.8;
                                break;
                            case 14:
                                fctr = 0.866666666666667;
                                break;
                            case 15:
                                fctr = 0.933333333333333;
                                break;
                            case 16:
                                fctr = 0.984375;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }




                    if ((Conv == "MQSL") && (ISM >= 4) && (ISM <= 6) && (SM >= 7) && (SM <= 9)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 8.33333333333333E-02;
                                break;
                            case 3:
                                fctr = 0.15;
                                break;
                            case 4:
                                fctr = 0.216666666666667;
                                break;
                            case 5:
                                fctr = 0.283333333333333;
                                break;
                            case 6:
                                fctr = 0.35;
                                break;
                            case 7:
                                fctr = 0.416666666666667;
                                break;
                            case 8:
                                fctr = 0.483333333333333;
                                break;
                            case 9:
                                fctr = 0.55;
                                break;
                            case 10:
                                fctr = 0.616666666666667;
                                break;
                            case 11:
                                fctr = 0.683333333333333;
                                break;
                            case 12:
                                fctr = 0.75;
                                break;
                            case 13:
                                fctr = 0.816666666666667;
                                break;
                            case 14:
                                fctr = 0.883333333333333;
                                break;
                            case 15:
                                fctr = 0.95;
                                break;
                            case 16:
                                fctr = 0.990625;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }

                    if ((Conv == "MQSL") && (ISM >= 4) && (ISM <= 6) && (SM >= 10) && (SM <= 12)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.1;
                                break;
                            case 3:
                                fctr = 0.166666666666667;
                                break;
                            case 4:
                                fctr = 0.233333333333333;
                                break;
                            case 5:
                                fctr = 0.3;
                                break;
                            case 6:
                                fctr = 0.366666666666667;
                                break;
                            case 7:
                                fctr = 0.433333333333333;
                                break;
                            case 8:
                                fctr = 0.5;
                                break;
                            case 9:
                                fctr = 0.566666666666667;
                                break;
                            case 10:
                                fctr = 0.633333333333333;
                                break;
                            case 11:
                                fctr = 0.7;
                                break;
                            case 12:
                                fctr = 0.766666666666667;
                                break;
                            case 13:
                                fctr = 0.833333333333333;
                                break;
                            case 14:
                                fctr = 0.9;
                                break;
                            case 15:
                                fctr = 0.966666666666667;
                                break;
                            case 16:
                                fctr = 0.996875;
                                break;

                            default:
                                fctr = 1;
                                break;

                        }
                    }

                    if ((Conv == "MQSL") && (ISM >= 7) && (ISM <= 9) && (SM >= 1) && (SM <= 3)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 3.33333333333333E-02;
                                break;
                            case 3:
                                fctr = 0.1;
                                break;
                            case 4:
                                fctr = 0.166666666666667;
                                break;
                            case 5:
                                fctr = 0.233333333333333;
                                break;
                            case 6:
                                fctr = 0.3;
                                break;
                            case 7:
                                fctr = 0.366666666666667;
                                break;
                            case 8:
                                fctr = 0.433333333333333;
                                break;
                            case 9:
                                fctr = 0.5;
                                break;
                            case 10:
                                fctr = 0.566666666666667;
                                break;
                            case 11:
                                fctr = 0.633333333333333;
                                break;
                            case 12:
                                fctr = 0.7;
                                break;
                            case 13:
                                fctr = 0.766666666666666;
                                break;
                            case 14:
                                fctr = 0.833333333333333;
                                break;
                            case 15:
                                fctr = 0.9;
                                break;
                            case 16:
                                fctr = 0.963541666666667;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }

                    if ((Conv == "MQSL") && (ISM >= 7) && (ISM <= 9) && (SM >= 4) && (SM <= 6)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.05;
                                break;
                            case 3:
                                fctr = 0.116666666666667;
                                break;
                            case 4:
                                fctr = 0.183333333333333;
                                break;
                            case 5:
                                fctr = 0.25;
                                break;
                            case 6:
                                fctr = 0.316666666666667;
                                break;
                            case 7:
                                fctr = 0.383333333333333;
                                break;
                            case 8:
                                fctr = 0.45;
                                break;
                            case 9:
                                fctr = 0.516666666666667;
                                break;
                            case 10:
                                fctr = 0.583333333333333;
                                break;
                            case 11:
                                fctr = 0.65;
                                break;
                            case 12:
                                fctr = 0.716666666666667;
                                break;
                            case 13:
                                fctr = 0.783333333333333;
                                break;
                            case 14:
                                fctr = 0.85;
                                break;
                            case 15:
                                fctr = 0.916666666666667;
                                break;
                            case 16:
                                fctr = 0.973958333333333;
                                break;
                            default:
                                fctr = 1;
                                break;

                        }
                    }


                    if ((Conv == "MQSL") && (ISM >= 7) && (ISM <= 9) && (SM >= 7) && (SM <= 9)) {
                        switch (DY) {


                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 6.66666666666667E-02;
                                break;
                            case 3:
                                fctr = 0.133333333333333;
                                break;
                            case 4:
                                fctr = 0.2;
                                break;
                            case 5:
                                fctr = 0.266666666666667;
                                break;
                            case 6:
                                fctr = 0.333333333333333;
                                break;
                            case 7:
                                fctr = 0.4;
                                break;
                            case 8:
                                fctr = 0.466666666666667;
                                break;
                            case 9:
                                fctr = 0.533333333333333;
                                break;
                            case 10:
                                fctr = 0.6;
                                break;
                            case 11:
                                fctr = 0.666666666666667;
                                break;
                            case 12:
                                fctr = 0.733333333333333;
                                break;
                            case 13:
                                fctr = 0.8;
                                break;
                            case 14:
                                fctr = 0.866666666666666;
                                break;
                            case 15:
                                fctr = 0.933333333333333;
                                break;
                            case 16:
                                fctr = 0.984375;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }


                    if ((Conv == "MQSL") && (ISM >= 7) && (ISM <= 9) && (SM >= 10) && (SM <= 12)) {
                        switch (DY) {


                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 8.33333333333333E-02;
                                break;
                            case 3:
                                fctr = 0.15;
                                break;
                            case 4:
                                fctr = 0.216666666666667;
                                break;
                            case 5:
                                fctr = 0.283333333333333;
                                break;
                            case 6:
                                fctr = 0.35;
                                break;
                            case 7:
                                fctr = 0.416666666666667;
                                break;
                            case 8:
                                fctr = 0.483333333333333;
                                break;
                            case 9:
                                fctr = 0.55;
                                break;
                            case 10:
                                fctr = 0.616666666666667;
                                break;
                            case 11:
                                fctr = 0.683333333333333;
                                break;
                            case 12:
                                fctr = 0.75;
                                break;
                            case 13:
                                fctr = 0.816666666666667;
                                break;
                            case 14:
                                fctr = 0.883333333333333;
                                break;
                            case 15:
                                fctr = 0.95;
                                break;
                            case 16:
                                fctr = 0.994791666666667;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }

                    if ((Conv == "MQSL") && (ISM >= 10) && (ISM <= 12) && (SM >= 1) && (SM <= 3)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 1.66666666666667E-02;
                                break;
                            case 3:
                                fctr = 8.33333333333333E-02;
                                break;
                            case 4:
                                fctr = 0.15;
                                break;
                            case 5:
                                fctr = 0.216666666666667;
                                break;
                            case 6:
                                fctr = 0.283333333333333;
                                break;
                            case 7:
                                fctr = 0.35;
                                break;
                            case 8:
                                fctr = 0.416666666666667;
                                break;
                            case 9:
                                fctr = 0.483333333333333;
                                break;
                            case 10:
                                fctr = 0.55;
                                break;
                            case 11:
                                fctr = 0.616666666666667;
                                break;
                            case 12:
                                fctr = 0.683333333333333;
                                break;
                            case 13:
                                fctr = 0.75;
                                break;
                            case 14:
                                fctr = 0.816666666666667;
                                break;
                            case 15:
                                fctr = 0.883333333333333;
                                break;
                            case 16:
                                fctr = 0.948958333333333;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }

                    if ((Conv == "MQSL") && (ISM >= 10) && (ISM <= 12) && (SM >= 4) && (SM <= 6)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 3.33333333333333E-02;
                                break;
                            case 3:
                                fctr = 0.1;
                                break;
                            case 4:
                                fctr = 0.166666666666667;
                                break;
                            case 5:
                                fctr = 0.233333333333333;
                                break;
                            case 6:
                                fctr = 0.3;
                                break;
                            case 7:
                                fctr = 0.366666666666667;
                                break;
                            case 8:
                                fctr = 0.433333333333333;
                                break;
                            case 9:
                                fctr = 0.5;
                                break;
                            case 10:
                                fctr = 0.566666666666667;
                                break;
                            case 11:
                                fctr = 0.633333333333333;
                                break;
                            case 12:
                                fctr = 0.7;
                                break;
                            case 13:
                                fctr = 0.766666666666667;
                                break;
                            case 14:
                                fctr = 0.833333333333333;
                                break;
                            case 15:
                                fctr = 0.9;
                                break;
                            case 16:
                                fctr = 0.963541666666667;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }


                    if ((Conv == "MQSL") && (ISM >= 10) && (ISM <= 12) && (SM >= 7) && (SM <= 9)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0.05;
                                break;
                            case 3:
                                fctr = 0.116666666666667;
                                break;
                            case 4:
                                fctr = 0.183333333333333;
                                break;
                            case 5:
                                fctr = 0.25;
                                break;
                            case 6:
                                fctr = 0.316666666666667;
                                break;
                            case 7:
                                fctr = 0.383333333333333;
                                break;
                            case 8:
                                fctr = 0.45;
                                break;
                            case 9:
                                fctr = 0.516666666666667;
                                break;
                            case 10:
                                fctr = 0.583333333333333;
                                break;
                            case 11:
                                fctr = 0.65;
                                break;
                            case 12:
                                fctr = 0.716666666666667;
                                break;
                            case 13:
                                fctr = 0.783333333333333;
                                break;
                            case 14:
                                fctr = 0.85;
                                break;
                            case 15:
                                fctr = 0.916666666666667;
                                break;
                            case 16:
                                fctr = 0.978125;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }


                    if ((Conv == "MQSL") && (ISM >= 10) && (ISM <= 12) && (SM >= 10) && (SM <= 12)) {
                        switch (DY) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 6.66666666666667E-02;
                                break;
                            case 3:
                                fctr = 0.133333333333333;
                                break;
                            case 4:
                                fctr = 0.2;
                                break;
                            case 5:
                                fctr = 0.266666666666667;
                                break;
                            case 6:
                                fctr = 0.333333333333333;
                                break;
                            case 7:
                                fctr = 0.4;
                                break;
                            case 8:
                                fctr = 0.466666666666667;
                                break;
                            case 9:
                                fctr = 0.533333333333333;
                                break;
                            case 10:
                                fctr = 0.6;
                                break;
                            case 11:
                                fctr = 0.666666666666667;
                                break;
                            case 12:
                                fctr = 0.733333333333333;
                                break;
                            case 13:
                                fctr = 0.8;
                                break;
                            case 14:
                                fctr = 0.866666666666667;
                                break;
                            case 15:
                                fctr = 0.933333333333333;
                                break;
                            case 16:
                                fctr = 0.992708333333333;
                                break;
                            default:
                                fctr = 1;
                                break;
                        }
                    }

                }
                //#endregion

                //#region 27.5 years

                if (DL == 27.5) {
                    fctr = this.DprFctrAnnual(27.5, "MM", ISM, ISY, 1, chkBonusDepr, IsADS);
                    if ((DY >= 2) && (DY <= 27)) {
                        fctr = fctr + (DY - 1) * (1 / 27.5);
                    }

                    if (DY == 28) {
                        fctr = fctr + 26 / 27.5;

                        switch (ISM) {
                            case 1:
                                fctr = fctr + 1.96969696969697E-02;
                                break;
                            case 2:
                                fctr = fctr + 2.27272727272727E-02;
                                break;
                            case 3:
                                fctr = fctr + 2.57575757575758E-02;
                                break;
                            case 4:
                                fctr = fctr + 2.87878787878788E-02;
                                break;
                            case 5:
                                fctr = fctr + 3.18181818181818E-02;
                                break;
                            case 6:
                                fctr = fctr + 3.48484848484848E-02;
                                break;
                            case 7:
                                fctr = fctr + 3.63636363636364E-02;
                                break;
                            case 8:
                                fctr = fctr + 3.63636363636364E-02;
                                break;
                            case 9:
                                fctr = fctr + 3.63636363636364E-02;
                                break;
                            case 10:
                                fctr = fctr + 3.63636363636364E-02;
                                break;
                            case 11:
                                fctr = fctr + 3.63636363636364E-02;
                                break;
                            case 12:
                                fctr = fctr + 3.63636363636364E-02;
                                break;
                            default:
                                fctr = 0;
                                break;
                        }
                    }
                    if (DY == 29) {
                        fctr = fctr + 27 / 27.5;
                        switch (ISM) {
                            case 1:
                                fctr = 0;
                                break;
                            case 2:
                                fctr = 0;
                                break;
                            case 3:
                                fctr = 0;
                                break;
                            case 4:
                                fctr = 0;
                                break;
                            case 5:
                                fctr = 0;
                                break;
                            case 6:
                                fctr = 0;
                                break;
                            case 7:
                                fctr = fctr + 1.51515151515152E-03;
                                break;
                            case 8:
                                fctr = fctr + 4.54545454545455E-03;
                                break;
                            case 9:
                                fctr = fctr + 7.57575757575758E-03;
                                break;
                            case 10:
                                fctr = fctr + 1.06060606060606E-02;
                                break;
                            case 11:
                                fctr = fctr + 1.36363636363636E-02;
                                break;
                            case 12:
                                fctr = fctr + 1.66666666666667E-02;
                                break;
                            default:
                                fctr = 0;
                                break;

                        }
                    }
                    fctr = fctr - (12 - SM + 0.5) * 1 / 27.5 / 12;
                }
                //#endregion

                //#region 31.5 years
                if (DL == 31.5) {
                    fctr = this.DprFctrAnnual(31.5, "MM", ISM, ISY, 1, chkBonusDepr, IsADS);
                    if ((DY >= 2) && (DY <= 31)) {
                        fctr = fctr + (DY - 1) * (1 / 31.5);
                    }

                    if (DY == 32) {
                        fctr = fctr + 30 / 31.5;

                        switch (ISM) {
                            case 1:
                                fctr = fctr + 1.71957671957672E-02;
                                break;
                            case 2:
                                fctr = fctr + 1.98412698412698E-02;
                                break;
                            case 3:
                                fctr = fctr + 2.24867724867725E-02;
                                break;
                            case 4:
                                fctr = fctr + 2.51322751322751E-02;
                                break;
                            case 5:
                                fctr = fctr + 2.77777777777778E-02;
                                break;
                            case 6:
                                fctr = fctr + 3.04232804232804E-02;
                                break;
                            case 7:
                                fctr = fctr + 3.17460317460317E-02;
                                break;
                            case 8:
                                fctr = fctr + 3.17460317460317E-02;
                                break;
                            case 9:
                                fctr = fctr + 3.17460317460317E-02;
                                break;
                            case 10:
                                fctr = fctr + 3.17460317460317E-02;
                                break;
                            case 11:
                                fctr = fctr + 3.17460317460317E-02;
                                break;
                            case 12:
                                fctr = fctr + 3.17460317460317E-02;
                                break;
                            default:
                                fctr = 0;
                                break;
                        }
                    }
                    if (DY == 33) {
                        fctr = fctr + 31 / 31.5;

                        switch (ISM) {
                            case 7:
                                fctr = fctr + 1.32275132275132E-03;
                                break;
                            case 8:
                                fctr = fctr + 3.96825396825397E-03;
                                break;
                            case 9:
                                fctr = fctr + 6.61375661375661E-03;
                                break;
                            case 10:
                                fctr = fctr + 9.25925925925926E-03;
                                break;
                            case 11:
                                fctr = fctr + 1.19047619047619E-02;
                                break;
                            case 12:
                                fctr = fctr + 1.45502645502645E-02;
                                break;
                            default:
                                fctr = 0;
                                break;
                        }
                    }
                    fctr = fctr - (12 - SM + 0.5) * 1 / 31.5 / 12;
                }
                //#endregion

                //#region 39 - years
                if (DL == 39) {
                    fctr = this.DprFctrAnnual(39, "MM", ISM, ISY, 1, chkBonusDepr, IsADS);
                    if ((DY >= 2) && (DY <= 39)) {
                        fctr = fctr + (DY - 1) * (1 / 39);
                    }

                    if (DY == 40) {
                        fctr = fctr + 38 / 39;
                        fctr = fctr + 1 / 39 * ((ISM - 0.5) / 12);
                    }
                    fctr = fctr - (12 - SM + 0.5) * 1 / 39 / 12;
                }
                //#endregion


                //#region UseBonusDepr
                if (chkBonusDepr == true) {
                    if ((DL < 20) && (fctr != 0)) {
                        fctr = (fctr * 1) + 0.5;
                    }
                }
                //#endregion
            }
            //#endregion

            fctr = Number(fctr.toFixed(4));
            return fctr;

        } catch (error) {
            this.ApiClicnt.EventLog("DprFctrAccum", "Error", error);
            alert(error.message);
            return undefined;
        }
    }

    public DprParamCheck(DL: number, Conv: string, ISM: number, ISY: number, SM: number, SY: number, DY: number, IsADS: boolean) {
        try {
            let Result: number = 0;

            if (((DL != 5) && (DL != 7) && (DL != 15) && (DL != 27.5) && (DL != 31.5) && (DL != 39) && !IsADS) || ((DL != 9) && (DL != 12) && (DL != 20) && (DL != 30) && (DL != 31.5) && (DL != 40)  && IsADS)) {
                Result = -1;
            }
            else if ((Conv != "MM") && (Conv != "HY") && (Conv != "MQ") && (Conv != "HYSL") && (Conv != "MQSL")) {
                Result = -2;
            }
            else if ((ISM < 1) || (ISM > 12)) {
                Result = -3;
            }
            else if ((ISY < 1987) || (ISY > 2050)) {
                Result = -4;
            }
            else if ((SM != 0)) {
                if ((SM < 0) || (SM > 12) || (SY == 0)) {
                    Result = -5;
                }
            }

            if ((SY > 0)) {
                if ((SY < 1987) || (SY > 2050) || (SM == 0)) {
                    Result = -6;
                }
            }
            else if ((DY < 1) || (DY > (DL + 1.5))) {
                if ((DY < 1) || (DY > 40)) {
                    Result = -7;
                }
            }
            else if ((((DL >= 27.5 && !IsADS) || (DL >= 30 && IsADS)) && (Conv != "MM"))) {
                Result = -8;
            }
            else if ((DL <= 15 && !IsADS) || (DL <= 20 && IsADS)) {
                if ((Conv != "HY") && (Conv != "MQ") && (Conv != "HYSL") && (Conv != "MQSL")) {
                    Result = -9;
                }
            }
            return Result;

        } catch (error) {
            this.ApiClicnt.EventLog("DprParamCheck", "Error", error);
            alert(error.message);
            return undefined;
        }
    }

    public DprFctrAnnual(DL: number, Conv: string, ISM: number, ISY: number, DY: number, chkBonusDepr: boolean, IsADS: boolean) {
        try {
            let factor: number = 0;

            let fctr: number = 0.0;
            fctr = this.DprParamCheck(DL, Conv, ISM, ISY, 0, 0, DY, IsADS);
            if (fctr < 0) {
                factor = fctr;
                return factor;
            }

            //#region  5 year
            if (DL == 5) {
                if (Conv == "HY") {
                    switch (DY) {
                        case 1:
                            fctr = 0.2;
                            break;
                        case 2:
                            fctr = 0.32;
                            break;
                        case 3:
                            fctr = 0.192;
                            break;
                        case 4:
                            fctr = 0.1152;
                            break;
                        case 5:
                            fctr = 0.1152;
                            break;
                        case 6:
                            fctr = 0.0576;
                            break;
                        default:
                            fctr = 0;
                            break;

                    }
                }
                if ((Conv == "MQ") && (ISM >= 1) && (ISM <= 3)) {
                    switch (DY) {
                        case 1:
                            fctr = 0.35;
                            break;
                        case 2:
                            fctr = 0.26;
                            break;
                        case 3:
                            fctr = 0.156;
                            break;
                        case 4:
                            fctr = 0.1101;
                            break;
                        case 5:
                            fctr = 0.1101;
                            break;
                        case 6:
                            fctr = 0.0138;
                            break;
                        default:
                            fctr = 0;
                            break;

                    }
                }
                if ((Conv == "MQ") && (ISM >= 4) && (ISM <= 6)) {
                    switch (DY) {
                        case 1:
                            fctr = 0.25;
                            break;
                        case 2:
                            fctr = 0.3;
                            break;
                        case 3:
                            fctr = 0.18;
                            break;
                        case 4:
                            fctr = 0.1137;
                            break;
                        case 5:
                            fctr = 0.1137;
                            break;
                        case 6:
                            fctr = 0.0426;
                            break;
                        default:
                            fctr = 0;
                            break;

                    }
                }
                if ((Conv == "MQ") && (ISM >= 7) && (ISM <= 9)) {
                    switch (DY) {
                        case 1:
                            fctr = 0.15;
                            break;
                        case 2:
                            fctr = 0.34;
                            break;
                        case 3:
                            fctr = 0.204;
                            break;
                        case 4:
                            fctr = 0.1224;
                            break;
                        case 5:
                            fctr = 0.113;
                            break;
                        case 6:
                            fctr = 0.0706;
                            break;
                        default:
                            fctr = 0;
                            break;

                    }
                }
                if ((Conv == "MQ") && (ISM >= 10) && (ISM <= 12)) {
                    switch (DY) {
                        case 1:
                            fctr = 0.05;
                            break;
                        case 2:
                            fctr = 0.38;
                            break;
                        case 3:
                            fctr = 0.228;
                            break;
                        case 4:
                            fctr = 0.1368;
                            break;
                        case 5:
                            fctr = 0.1094;
                            break;
                        case 6:
                            fctr = 0.0958;
                            break;
                        default:
                            fctr = 0;
                            break;

                    }
                }
            }
            //#endregion

            //#region 7 year
            if (DL == 7) {
                if (Conv == "HY") {
                    switch (DY) {
                        case 1:
                            fctr = 0.142857142857143;
                            break;
                        case 2:
                            fctr = 0.244885714285714;
                            break;
                        case 3:
                            fctr = 0.174914285714286;
                            break;
                        case 4:
                            fctr = 0.124942857142857;
                            break;
                        case 5:
                            fctr = 0.089257142857143;
                            break;
                        case 6:
                            fctr = 0.089257142857143;
                            break;
                        case 7:
                            fctr = 0.089257142857143;
                            break;
                        case 8:
                            fctr = 0.044628571428572;
                            break;
                        default:
                            fctr = 0;
                            break;

                    }
                }

                if ((Conv == "MQ") && (ISM >= 1) && (ISM <= 3)) {
                    switch (DY) {
                        case 1:
                            fctr = 0.25;
                            break;
                        case 2:
                            fctr = 0.2143;
                            break;
                        case 3:
                            fctr = 0.1531;
                            break;
                        case 4:
                            fctr = 0.1093;
                            break;
                        case 5:
                            fctr = 0.0875;
                            break;
                        case 6:
                            fctr = 0.0874;
                            break;
                        case 7:
                            fctr = 0.0875;
                            break;
                        case 8:
                            fctr = 0.0109;
                            break;
                        default:
                            fctr = 0;
                            break;
                    }
                }

                if ((Conv == "MQ") && (ISM >= 4) && (ISM <= 6)) {
                    switch (DY) {
                        case 1:
                            fctr = 0.1785;
                            break;
                        case 2:
                            fctr = 0.2347;
                            break;
                        case 3:
                            fctr = 0.1676;
                            break;
                        case 4:
                            fctr = 0.1197;
                            break;
                        case 5:
                            fctr = 0.0887;
                            break;
                        case 6:
                            fctr = 0.0887;
                            break;
                        case 7:
                            fctr = 0.0887;
                            break;
                        case 8:
                            fctr = 0.0334;
                            break;
                        default:
                            fctr = 0;
                            break;
                    }
                }
                if ((Conv == "MQ") && (ISM >= 7) && (ISM <= 9)) {
                    switch (DY) {
                        case 1:
                            fctr = 0.1071;
                            break;
                        case 2:
                            fctr = 0.2551;
                            break;
                        case 3:
                            fctr = 0.1822;
                            break;
                        case 4:
                            fctr = 0.1302;
                            break;
                        case 5:
                            fctr = 0.093;
                            break;
                        case 6:
                            fctr = 0.0885;
                            break;
                        case 7:
                            fctr = 0.0886;
                            break;
                        case 8:
                            fctr = 0.0553;
                            break;
                        default:
                            fctr = 0;
                            break;
                    }
                }


                if ((Conv == "MQ") && (ISM >= 10) && (ISM <= 12)) {
                    switch (DY) {
                        case 1:
                            fctr = 0.0357;
                            break;
                        case 2:
                            fctr = 0.2755;
                            break;
                        case 3:
                            fctr = 0.1968;
                            break;
                        case 4:
                            fctr = 0.1406;
                            break;
                        case 5:
                            fctr = 0.1004;
                            break;
                        case 6:
                            fctr = 0.0873;
                            break;
                        case 7:
                            fctr = 0.0873;
                            break;
                        case 8:
                            fctr = 0.0764;
                            break;
                        default:
                            fctr = 0;
                            break;
                    }
                }
            }
            //#endregion

            //#region 15 year
            if (DL == 15) {
                if (Conv == "HY") {
                    switch (DY) {
                        case 1:
                            fctr = 0.05;
                            break;
                        case 2:
                            fctr = 0.095;
                            break;
                        case 3:
                            fctr = 0.0855;
                            break;
                        case 4:
                            fctr = 0.077;
                            break;
                        case 5:
                            fctr = 0.0693;
                            break;
                        case 6:
                            fctr = 0.0623;
                            break;
                        case 7:
                            fctr = 0.059;
                            break;
                        case 8:
                            fctr = 0.059;
                            break;
                        case 9:
                            fctr = 0.0591;
                            break;
                        case 10:
                            fctr = 0.059;
                            break;
                        case 11:
                            fctr = 0.0591;
                            break;
                        case 12:
                            fctr = 0.059;
                            break;

                        case 13:
                            fctr = 0.0591;
                            break;
                        case 14:
                            fctr = 0.059;
                            break;
                        case 15:
                            fctr = 0.0591;
                            break;
                        case 16:
                            fctr = 0.0295;
                            break;
                        default:
                            fctr = 0;
                            break;

                    }
                }



                if ((Conv == "MQ") && (ISM >= 1) && (ISM <= 3)) {
                    switch (DY) {
                        case 1:
                            fctr = 0.0875;
                            break;
                        case 2:
                            fctr = 0.0913;
                            break;
                        case 3:
                            fctr = 0.0821;
                            break;
                        case 4:
                            fctr = 0.0739;
                            break;
                        case 5:
                            fctr = 0.0665;
                            break;
                        case 6:
                            fctr = 0.0599;
                            break;
                        case 7:
                            fctr = 0.059;
                            break;
                        case 8:
                            fctr = 0.0591;
                            break;
                        case 9:
                            fctr = 0.059;
                            break;
                        case 10:
                            fctr = 0.0591;
                            break;
                        case 11:
                            fctr = 0.059;
                            break;
                        case 12:
                            fctr = 0.0591;
                            break;

                        case 13:
                            fctr = 0.059;
                            break;
                        case 14:
                            fctr = 0.0591;
                            break;
                        case 15:
                            fctr = 0.059;
                            break;
                        case 16:
                            fctr = 0.0074;
                            break;
                        default:
                            fctr = 0;
                            break;

                    }
                }

                if ((Conv == "MQ") && (ISM >= 4) && (ISM <= 6)) {
                    switch (DY) {
                        case 1:
                            fctr = 0.0625;
                            break;
                        case 2:
                            fctr = 0.0938;
                            break;
                        case 3:
                            fctr = 0.0844;
                            break;
                        case 4:
                            fctr = 0.0759;
                            break;
                        case 5:
                            fctr = 0.0683;
                            break;
                        case 6:
                            fctr = 0.0615;
                            break;
                        case 7:
                            fctr = 0.0591;
                            break;
                        case 8:
                            fctr = 0.059;
                            break;
                        case 9:
                            fctr = 0.0591;
                            break;
                        case 10:
                            fctr = 0.059;
                            break;
                        case 11:
                            fctr = 0.0591;
                            break;
                        case 12:
                            fctr = 0.059;
                            break;

                        case 13:
                            fctr = 0.0591;
                            break;
                        case 14:
                            fctr = 0.059;
                            break;
                        case 15:
                            fctr = 0.0591;
                            break;
                        case 16:
                            fctr = 0.0221;
                            break;
                        default:
                            fctr = 0;
                            break;

                    }
                }

                if ((Conv == "MQ") && (ISM >= 7) && (ISM <= 9)) {
                    switch (DY) {
                        case 1:
                            fctr = 0.0375;
                            break;
                        case 2:
                            fctr = 0.0963;
                            break;
                        case 3:
                            fctr = 0.0866;
                            break;
                        case 4:
                            fctr = 0.078;
                            break;
                        case 5:
                            fctr = 0.0702;
                            break;
                        case 6:
                            fctr = 0.0631;
                            break;
                        case 7:
                            fctr = 0.059;
                            break;
                        case 8:
                            fctr = 0.059;
                            break;
                        case 9:
                            fctr = 0.0591;
                            break;
                        case 10:
                            fctr = 0.059;
                            break;
                        case 11:
                            fctr = 0.0591;
                            break;
                        case 12:
                            fctr = 0.059;
                            break;

                        case 13:
                            fctr = 0.0591;
                            break;
                        case 14:
                            fctr = 0.059;
                            break;
                        case 15:
                            fctr = 0.0591;
                            break;
                        case 16:
                            fctr = 0.0369;
                            break;
                        default:
                            fctr = 0;
                            break;

                    }
                }

                if ((Conv == "MQ") && (ISM >= 10) && (ISM <= 12)) {
                    switch (DY) {
                        case 1:
                            fctr = 0.0125;
                            break;
                        case 2:
                            fctr = 0.0988;
                            break;
                        case 3:
                            fctr = 0.0889;
                            break;
                        case 4:
                            fctr = 0.08;
                            break;
                        case 5:
                            fctr = 0.072;
                            break;
                        case 6:
                            fctr = 0.0648;
                            break;
                        case 7:
                            fctr = 0.059;
                            break;
                        case 8:
                            fctr = 0.059;
                            break;
                        case 9:
                            fctr = 0.059;
                            break;
                        case 10:
                            fctr = 0.0591;
                            break;
                        case 11:
                            fctr = 0.059;
                            break;
                        case 12:
                            fctr = 0.0591;
                            break;

                        case 13:
                            fctr = 0.059;
                            break;
                        case 14:
                            fctr = 0.0591;
                            break;
                        case 15:
                            fctr = 0.059;
                            break;
                        case 16:
                            fctr = 0.0517;
                            break;
                        default:
                            fctr = 0;
                            break;

                    }
                }
            }
            //#endregion

            //#region 27.5
            if (DL == 27.5) {
                if (DY == 1) {
                    switch (ISM) {
                        case 1:
                            fctr = 3.48484848484848E-02;
                            break;
                        case 2:
                            fctr = 3.18181818181818E-02;
                            break;
                        case 3:
                            fctr = 2.87878787878788E-02;
                            break;
                        case 4:
                            fctr = 2.57575757575758E-02;
                            break;
                        case 5:
                            fctr = 2.27272727272727E-02;
                            break;
                        case 6:
                            fctr = 1.96969696969697E-02;
                            break;
                        case 7:
                            fctr = 1.66666666666667E-02;
                            break;
                        case 8:
                            fctr = 1.36363636363636E-02;
                            break;
                        case 9:
                            fctr = 1.06060606060606E-02;
                            break;
                        case 10:
                            fctr = 7.57575757575758E-03;
                            break;
                        case 11:
                            fctr = 4.54545454545455E-03;
                            break;
                        case 12:
                            fctr = 1.51515151515152E-03;
                            break;
                        default:
                            fctr = -3;
                            break;
                    }
                }
                if ((DY >= 2) && (DY <= 27)) {
                    fctr = 0.03636363636364;
                }
                if (DY == 28) {
                    switch (ISM) {
                        case 1:
                            fctr = 1.96969696969697E-02;
                            break;
                        case 2:
                            fctr = 2.27272727272727E-02;
                            break;
                        case 3:
                            fctr = 2.57575757575758E-02;
                            break;
                        case 4:
                            fctr = 2.87878787878788E-02;
                            break;
                        case 5:
                            fctr = 3.18181818181818E-02;
                            break;
                        case 6:
                            fctr = 3.48484848484848E-02;
                            break;
                        case 7:
                            fctr = 3.63636363636364E-02;
                            break;
                        case 8:
                            fctr = 3.63636363636364E-02;
                            break;
                        case 9:
                            fctr = 3.63636363636364E-02;
                            break;
                        case 10:
                            fctr = 3.63636363636364E-02;
                            break;
                        case 11:
                            fctr = 3.63636363636364E-02;
                            break;
                        case 12:
                            fctr = 3.63636363636364E-02;
                            break;
                        default:
                            fctr = -3;
                            break;
                    }
                }
                if (DY == 29) {
                    switch (ISM) {
                        case 1:
                            fctr = 0;
                            break;
                        case 2:
                            fctr = 0;
                            break;
                        case 3:
                            fctr = 0;
                            break;
                        case 4:
                            fctr = 0;
                            break;
                        case 5:
                            fctr = 0;
                            break;
                        case 6:
                            fctr = 0;
                            break;
                        case 7:
                            fctr = 1.51515151515152E-03;
                            break;
                        case 8:
                            fctr = 4.54545454545455E-03;
                            break;
                        case 9:
                            fctr = 7.57575757575758E-03;
                            break;
                        case 10:
                            fctr = 1.06060606060606E-02;
                            break;
                        case 11:
                            fctr = 1.36363636363636E-02;
                            break;
                        case 12:
                            fctr = 1.66666666666667E-02;
                            break;
                        default:
                            fctr = -3;
                            break;
                    }
                }
            }
            //#endregion

            //#region 31.5 year
            if (DL == 31.5) {
                if (DY == 1) {
                    switch (ISM) {
                        case 1:
                            fctr = 3.04232804232804E-02;
                            break;
                        case 2:
                            fctr = 2.77777777777778E-02;
                            break;
                        case 3:
                            fctr = 2.51322751322751E-02;
                            break;
                        case 4:
                            fctr = 2.24867724867725E-02;
                            break;
                        case 5:
                            fctr = 1.98412698412698E-02;
                            break;
                        case 6:
                            fctr = 1.71957671957672E-02;
                            break;
                        case 7:
                            fctr = 1.45502645502645E-02;
                            break;
                        case 8:
                            fctr = 1.19047619047619E-02;
                            break;
                        case 9:
                            fctr = 9.25925925925926E-03;
                            break;
                        case 10:
                            fctr = 6.61375661375661E-03;
                            break;
                        case 11:
                            fctr = 3.96825396825397E-03;
                            break;
                        case 12:
                            fctr = 1.32275132275132E-03;
                            break;
                        default:
                            fctr = -3;
                            break;
                    }
                }
                if ((DY >= 2) && (DY <= 31)) {
                    fctr = 0.031746031746;
                }
                if (DY == 32) {
                    switch (ISM) {
                        case 1:
                            fctr = 1.71957671957672E-02;
                            break;
                        case 2:
                            fctr = 1.98412698412698E-02;
                            break;
                        case 3:
                            fctr = 2.24867724867725E-02;
                            break;
                        case 4:
                            fctr = 2.51322751322751E-02;
                            break;
                        case 5:
                            fctr = 2.77777777777778E-02;
                            break;
                        case 6:
                            fctr = 3.04232804232804E-02;
                            break;
                        case 7:
                            fctr = 3.17460317460317E-02;
                            break;
                        case 8:
                            fctr = 3.17460317460317E-02;
                            break;
                        case 9:
                            fctr = 3.17460317460317E-02;
                            break;
                        case 10:
                            fctr = 3.17460317460317E-02;
                            break;
                        case 11:
                            fctr = 3.17460317460317E-02;
                            break;
                        case 12:
                            fctr = 3.17460317460317E-02;
                            break;
                        default:
                            fctr = -3;
                            break;
                    }
                }
                if (DY == 33) {
                    switch (ISM) {
                        case 1:
                            fctr = 0;
                            break;
                        case 2:
                            fctr = 0;
                            break;
                        case 3:
                            fctr = 0;
                            break;
                        case 4:
                            fctr = 0;
                            break;
                        case 5:
                            fctr = 0;
                            break;
                        case 6:
                            fctr = 0;
                            break;
                        case 7:
                            fctr = 1.32275132275132E-03;
                            break;
                        case 8:
                            fctr = 3.96825396825397E-03;
                            break;
                        case 9:
                            fctr = 6.61375661375661E-03;
                            break;
                        case 10:
                            fctr = 9.25925925925926E-03;
                            break;
                        case 11:
                            fctr = 1.19047619047619E-02;
                            break;
                        case 12:
                            fctr = 1.45502645502645E-02;
                            break;
                        default:
                            fctr = -3;
                            break;
                    }
                }
            }
            //#endregion

            //#region  39 year
            if (DL == 39) {
                if (DY == 1) {
                    fctr = 1 / 39 * ((12 - ISM + 0.5) / 12);
                }
                if ((DY >= 2) && (DY <= 39)) {
                    fctr = (1 / 39);
                }
                if (DY == 40) {
                    fctr = 1 / 39 * ((ISM - 0.5) / 12);
                }
            }
            //#endregion

            //#region UseBonusDepr
            if (chkBonusDepr == true) {
                if (DL < 20) {
                    fctr = fctr * 1;
                    if (DY == 1) {
                        fctr = fctr + 0.5;
                    }
                }
            }
            //#endregion

            factor = fctr;
            return factor;

        } catch (error) {
            this.ApiClicnt.EventLog("DprFctrAnnual", "Error", error);
            alert(error.message);
            return undefined;
        }
    }

    public PV(Rate: number, nPer: number, Pmt: number, FV: number, Type: boolean) {     //Present Value
        let ann: number = Math.pow(1 + Rate, nPer);
        return (FV + Pmt * (1 + (Type ? Rate : 0)) * ((ann - 1) / Rate)) / ann;
    }

    public IncreasedDepreciation(Cumulative_TaxSavings_1stTaxYear: number, After_Tax_Cost_Of_Study: number, TaxRate: number, factor: number = 1, PropType: string) {
        if (PropType.toLowerCase() == "commercial31.5") {
            Cumulative_TaxSavings_1stTaxYear = 0;
        }
        let Divanswer: number = (Cumulative_TaxSavings_1stTaxYear + After_Tax_Cost_Of_Study) / (TaxRate / 100);
        return (Math.round(Divanswer / factor) - (Divanswer / factor - Math.round(Divanswer / factor) > 0 ? -1 : 0) * factor);
    }

    public IsNumber(val) {
        if (!isNaN(Number(val)))
            return true;
        else
            return false;
    }

    public getPropertyTypeTitle(propType: string) {
        if (propType.toLowerCase() == "commercial" || propType.toLowerCase() == "selfstorage") {
            return "Commercial Property";
        } else if (propType.toLowerCase() == "apartments") {
            return "Multi-family";
        } else if (propType.toLowerCase() == "commercial31.5") {
            return "31.5 Year Commercial Property";
        }
        return undefined;
    }
    //#endregion
}