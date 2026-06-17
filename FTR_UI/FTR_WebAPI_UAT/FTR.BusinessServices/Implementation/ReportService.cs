using FTR.Ado.DataAccess;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using FTR.BusinessObjects;
using System.Data;
using CrystalDecisions.CrystalReports.Engine;
using System.IO;
using System.Web;
using iTextSharp.text.pdf;
using iTextSharp.text;
using Newtonsoft.Json;
using OfficeOpenXml;
using OfficeOpenXml.Drawing.Chart;
using System.Drawing;
using OfficeOpenXml.Drawing;
using OfficeOpenXml.Style;

namespace FTR.BusinessServices
{
    public class ReportService : IReportService
    {
        public readonly UnitOfWork _UnitOfWork;
        public ReportService()
        {
            _UnitOfWork = new UnitOfWork();
        }

        public ReportStreamBO GenerateReports(ReportsBO objReports)
        {
            string path = System.Configuration.ConfigurationSettings.AppSettings["rptPath"];
            string ReportsPath = "";
            if (Convert.ToBoolean(System.Configuration.ConfigurationSettings.AppSettings["IsServerPath"]))
            {
                ReportsPath = HttpContext.Current.Server.MapPath("~/");
            }
            ReportsPath = ReportsPath + path;

            ReportStreamBO objReportStream = new ReportStreamBO();
            dsFTR ds = new dsFTR();
            try
            {
                //Save to DB
                SaveUserGeneratedReportsData(objReports.UserID, objReports.FormFields, new byte[0], "Genereated");

                ds = LoadDataSet(objReports);

                objReportStream.PrelimCover = GetReportAsStream(ReportsPath + "PrelimCover.rpt", ds);
                objReportStream.Year1Summary = GetReportAsStream(ReportsPath + "Year1Summary.rpt", ds);
                objReportStream.NPV = GetReportAsStream(ReportsPath + "NPV.rpt", ds);
                objReportStream.Depreciation = GetReportAsStream(ReportsPath + "Depreciation.rpt", ds);
                if (objReports.FormFields.chkCapitalGains)
                {
                    objReportStream.CapitalGains = GetReportAsStream(ReportsPath + "Capital Gains.rpt", ds);
                }
                if (objReports.FormFields.chkYield)
                {
                    objReportStream.Yield = GetReportAsStream(ReportsPath + "Yield.rpt", ds);
                }
                //objReportStream.UserNotes = GetReportAsStream(ReportsPath + "UserNotes.rpt", ds, false);

                return objReportStream;
            }
            catch (Exception ex)
            {
                return null;
                //throw;
            }
        }

        private dsFTR LoadDataSet(ReportsBO objReports)
        {
            dsFTR ds = new dsFTR();
            try
            {
                ds.Tables["Assumptions"].Merge(CommonService.ToDataTable(objReports.CapitalGains.Assumptions));
                ds.Tables["TaxConsequence"].Merge(CommonService.ToDataTable(objReports.CapitalGains.TaxConsequence));
                ds.Tables["CapitalGains"].Merge(CommonService.ToDataTable(objReports.CapitalGains));
                ds.Tables["PrelimCover"].Merge(CommonService.ToDataTable(objReports.PrelimCover));
                DataTable dt_Year1Summary = CommonService.ToDataTable(objReports.Year1Summary.Year1SummaryList);
                DataView dv = new DataView(dt_Year1Summary);
                dv.RowFilter = "SNO<=4";
                dt_Year1Summary = dv.ToTable();
                ds.Tables["Year1SummaryList"].Merge(dt_Year1Summary);
                ds.Tables["Year1Summary"].Merge(CommonService.ToDataTable(objReports.Year1Summary));
                ds.Tables["Yield"].Merge(CommonService.ToDataTable(objReports.Yield));
                ds.Tables["Yield_List"].Merge(CommonService.ToDataTable(objReports.Yield.YieldList));
                ds.Tables["NPV_List"].Merge(CommonService.ToDataTable(objReports.NPV.NPV_List));
                ds.Tables["NPV_Property"].Merge(CommonService.ToDataTable(objReports.NPV.NPV_Property));
                ds.Tables["NPV_TotalList"].Merge(CommonService.ToDataTable(objReports.NPV.NPV_TotalList));
                ds.Tables["Depreciation"].Merge(CommonService.ToDataTable(objReports.Depreciation));
                ds.Tables["Depreciation_MaxList"].Merge(CommonService.ToDataTable(objReports.Depreciation._MaxYearsDepreciation));
                ds.Tables["Depreciation_15List"].Merge(CommonService.ToDataTable(objReports.Depreciation._15YearsDepreciation));
                ds.Tables["Depreciation_7List"].Merge(CommonService.ToDataTable(objReports.Depreciation._7YearsDepreciation));
                ds.Tables["Depreciation_5List"].Merge(CommonService.ToDataTable(objReports.Depreciation._5YearsDepreciation));
                ds.Tables["Depreciation_20List"].Merge(CommonService.ToDataTable(objReports.Depreciation._20YearsDepreciation));
                ds.Tables["Depreciation_12List"].Merge(CommonService.ToDataTable(objReports.Depreciation._12YearsDepreciation));
                ds.Tables["Depreciation_9List"].Merge(CommonService.ToDataTable(objReports.Depreciation._9YearsDepreciation));
                ds.Tables["Year1Summary_tblProperty"].Merge(GetYear1Summary_tblProperty(objReports.Year1Summary.Year1SummaryList, objReports.FormFields.TaxRate.Value, objReports.NPV.NPV_Property.Depreciation_Max_Year.ToString()));
                ds.Tables["Year1Summary_Chart"].Merge(GetYear1Summary_ChartData(objReports.Year1Summary.Year1SummaryList));
                ds.Tables["CalculativeFields"].Merge(CommonService.ToDataTable(objReports.CalculativeFields));

                var Depreciation_Max_Year = (ds.NPV_Property.Rows[0]["Depreciation_Max_Year"]).ToString();

                ds.Tables["Year1Summary_tblProperty"].Rows[0]["Notes1"] = Year1Summary_Notes(objReports.FormFields.chkBonusDepr, true, objReports.FormFields.chkMidQuarter, objReports.CalculativeFields.IsADScalcualtion);

                ds.Tables["NPV_Property"].Rows[0]["Notes1"] = NPV_Property_Notes(Depreciation_Max_Year, objReports.FormFields.chkBonusDepr, true, objReports.FormFields.chkMidQuarter);
                ds.Tables["NPV_Property"].Rows[0]["Rt_Property_State"] = Address(objReports.FormFields.PropertyInfo_City, objReports.FormFields.PropertyInfo_State, objReports.FormFields.PropertyInfo_Zip);
                ds.Tables["Year1Summary"].Rows[0]["Rt_Property_State"] = Address(objReports.FormFields.PropertyInfo_City, objReports.FormFields.PropertyInfo_State, objReports.FormFields.PropertyInfo_Zip);

                return ds;
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }

        private DataTable GetYear1Summary_tblProperty(List<Year1Summary_ListBO> Year1SummaryList, int TaxRate, string MaxYear)
        {
            DataTable dt = new DataTable();
            dt.Columns.Add("Yearbal_Totalbasis", typeof(decimal));
            dt.Columns.Add("Yearbal_Age", typeof(int));
            dt.Columns.Add("Yearbal_Life", typeof(decimal));
            dt.Columns.Add("Yearbal_AccDeperciation", typeof(int));
            dt.Columns.Add("TotalEstimatedFirstYearDepreciation", typeof(decimal));
            dt.Columns.Add("DepreciationBasis", typeof(decimal));
            dt.Columns.Add("NumberOfYear", typeof(int));
            dt.Columns.Add("Life", typeof(decimal));
            dt.Columns.Add("AccDepreciation", typeof(decimal));
            dt.Columns.Add("AdditionalYear1Depreciation", typeof(decimal));
            dt.Columns.Add("Year1Taxsaving_Accdepreciation", typeof(decimal));
            dt.Columns.Add("Year1Taxsaving_Taxrate", typeof(int));
            dt.Columns.Add("MaxYear", typeof(string));
            try
            {
                int SNO = 4;
                DataRow dr = dt.NewRow();
                dr["Yearbal_Totalbasis"] = Year1SummaryList[SNO].TotalBasis;
                dr["Yearbal_Age"] = Year1SummaryList[SNO].Age;
                dr["Yearbal_Life"] = Year1SummaryList[SNO].Life;
                if (Year1SummaryList[SNO].Acc_Depreciation != null)
                    dr["Yearbal_AccDeperciation"] = Year1SummaryList[SNO].Acc_Depreciation;
                SNO = 5;
                if (Year1SummaryList[SNO].Acc_Depreciation != null)
                    dr["TotalEstimatedFirstYearDepreciation"] = Year1SummaryList[SNO].Acc_Depreciation;
                SNO = 6;
                dr["DepreciationBasis"] = Year1SummaryList[SNO].TotalBasis;
                dr["NumberOfYear"] = Year1SummaryList[SNO].Age;
                dr["Life"] = Year1SummaryList[SNO].Life;
                if (Year1SummaryList[SNO].Acc_Depreciation != null)
                    dr["AccDepreciation"] = Year1SummaryList[SNO].Acc_Depreciation;
                SNO = 7;
                if (Year1SummaryList[SNO].Acc_Depreciation != null)
                    dr["AdditionalYear1Depreciation"] = Year1SummaryList[SNO].Acc_Depreciation;
                SNO = 8;
                if (Year1SummaryList[SNO].Acc_Depreciation != null)
                    dr["Year1Taxsaving_Accdepreciation"] = Year1SummaryList[SNO].Acc_Depreciation;
                dr["Year1Taxsaving_Taxrate"] = TaxRate;
                dr["MaxYear"] = MaxYear;
                dt.Rows.Add(dr);
                return dt;
            }
            catch (Exception ex)
            {

                throw;
            }
        }

        private DataTable GetYear1Summary_ChartData(List<Year1Summary_ListBO> Year1SummaryList)
        {
            decimal value = 0;
            try
            {
                var data = Clone<List<Year1Summary_ListBO>>(Year1SummaryList);

                data.FindAll(x => (x.SNO == 1 || x.SNO == 2 || x.SNO == 3 || x.SNO == 5)).ForEach(x => value = value + x.TotalBasis.Value);
                value = value / 100;
                data.FindAll(x => (x.SNO == 1 || x.SNO == 2 || x.SNO == 3 || x.SNO == 5)).ForEach(x => x.TotalBasis = Math.Round((x.TotalBasis.Value / value), 0, MidpointRounding.AwayFromZero));
                value = 0;
                data.FindAll(x => (x.SNO == 1 || x.SNO == 2 || x.SNO == 3 || x.SNO == 5)).ForEach(x => value = value + x.TotalBasis.Value);
                for (int i = 1; value > 100; i++)
                {
                    if (i != 4)
                    {
                        data.FindAll(x => x.SNO == i).ForEach(x => x.TotalBasis = x.TotalBasis - 1);
                        value = 0;
                        data.FindAll(x => (x.SNO == 1 || x.SNO == 2 || x.SNO == 3 || x.SNO == 5)).ForEach(x => value = value + x.TotalBasis.Value);
                    }
                }

                DataTable dt = new DataTable();
                dt.Columns.Add("Name", typeof(string));
                dt.Columns.Add("Value", typeof(int));
                for (int i = 0; i < 5; i++)
                {
                    if (i < 3)
                    {
                        if (data[i].TotalBasis > 0)
                        {
                            dt.Rows.Add(data[i].Name + " Property", data[i].TotalBasis);
                        }
                        else
                        {
                            dt.Rows.Add(data[i].Name + " Property", 0);
                        }
                    }
                    else if (i == 4)
                    {
                        if (data[i].TotalBasis > 0)
                        {
                            dt.Rows.Add(data[i].Name.Split(new string[] { "Bal" }, StringSplitOptions.None)[0].Trim() + " Property", data[i].TotalBasis);
                        }
                        else
                        {
                            dt.Rows.Add(data[i].Name.Split(new string[] { "Bal" }, StringSplitOptions.None)[0].Trim() + " Property", 0);
                        }
                    }
                }
                return dt;
            }
            catch (Exception ex)
            {

                throw;
            }
        }

        private string GetReportAsStream(string ReportsPath, dsFTR ds, bool IsUseDataSet = true)
        {
            ReportDocument rpt = new ReportDocument();
            Stream stream = null;
            try
            {
                rpt.Load(ReportsPath);
                if (IsUseDataSet)
                {
                    rpt.SetDataSource(ds);
                }
                stream = rpt.ExportToStream(CrystalDecisions.Shared.ExportFormatType.PortableDocFormat);
                byte[] bytes = new byte[stream.Length];
                stream.Read(bytes, 0, Convert.ToInt32(stream.Length));
                return Convert.ToBase64String(bytes);
            }
            catch (Exception ex)
            {
                throw;
            }
            finally
            {
                rpt.Close();
                rpt.Dispose();
                stream.Close();
                stream.Dispose();
            }
        }

        private byte[] GetReportAsBytes(string ReportsPath, dsFTR ds, bool IsUseDataSet = true)
        {
            ReportDocument rpt = new ReportDocument();
            Stream stream = null;
            try
            {
                rpt.Load(ReportsPath);
                if (IsUseDataSet)
                {
                    rpt.SetDataSource(ds);
                }
                stream = rpt.ExportToStream(CrystalDecisions.Shared.ExportFormatType.PortableDocFormat);
                byte[] bytes = new byte[stream.Length];
                stream.Read(bytes, 0, Convert.ToInt32(stream.Length));
                return bytes;
            }
            catch (Exception ex)
            {
                throw;
            }
            finally
            {
                rpt.Close();
                rpt.Dispose();
                stream.Close();
                stream.Dispose();
            }
        }

        public string SaveUserGeneratedReports(ReportsBO objReports)
        {
            string path = System.Configuration.ConfigurationSettings.AppSettings["rptPath"];
            string ReportsPath = "";
            if (Convert.ToBoolean(System.Configuration.ConfigurationSettings.AppSettings["IsServerPath"]))
            {
                ReportsPath = HttpContext.Current.Server.MapPath("~/");
            }
            ReportsPath = ReportsPath + path;

            ReportStreamBO objReportStream = new ReportStreamBO();
            List<byte[]> files = new List<byte[]>();
            List<byte[]> files_Y1SandNPV = new List<byte[]>();
            byte[] pdfBytes = null;
            dsFTR ds = new dsFTR();
            try
            {
                ds = LoadDataSet(objReports);

                files.Add(GetReportAsBytes(ReportsPath + "PrelimCover.rpt", ds));
                files_Y1SandNPV.Add(GetReportAsBytes(ReportsPath + "Year1Summary.rpt", ds));
                files_Y1SandNPV.Add(GetReportAsBytes(ReportsPath + "NPV.rpt", ds));
                files.Add(files_Y1SandNPV[0]);
                files.Add(files_Y1SandNPV[1]);
                files.Add(GetReportAsBytes(ReportsPath + "Depreciation.rpt", ds));
                if (objReports.FormFields.chkCapitalGains)
                {
                    files.Add(GetReportAsBytes(ReportsPath + "Capital Gains.rpt", ds));
                }
                if (objReports.FormFields.chkYield)
                {
                    files.Add(GetReportAsBytes(ReportsPath + "Yield.rpt", ds));
                }
                //files.Add(GetReportAsBytes(ReportsPath + "UserNotes.rpt", ds, false));

                MergePdfStreamsToFile(files, ReportsPath + "/CombinedPDF.pdf");

                pdfBytes = File.ReadAllBytes(ReportsPath + "/CombinedPDF.pdf");

                //Save to DB
                SaveUserGeneratedReportsData(objReports.UserID, objReports.FormFields, pdfBytes, "Downloaded");

                if (objReports.IsDownloadOnlyY1SandNPV)
                {
                    MergePdfStreamsToFile(files_Y1SandNPV, ReportsPath + "/CombinedPDF.pdf");

                    pdfBytes = File.ReadAllBytes(ReportsPath + "/CombinedPDF.pdf");
                }

                return Convert.ToBase64String(pdfBytes);
            }
            catch (Exception ex)
            {
                return null;
                //throw;
            }
            finally
            {
                files = null;
                files_Y1SandNPV = null;
                pdfBytes = null;
                ds.Dispose();
            }
        }

        private void SaveUserGeneratedReportsData(int UserID, FormFieldsBO FormFields, byte[] pdfBytes, string ReportStatus)
        {
            try
            {
                string InputData = JsonConvert.SerializeObject(FormFields);
                string PropertyAddress = FormFields.PropertyInfo_PropertyAddress;
                _UnitOfWork.ReportRepocitory.SaveUserGeneratedReports(UserID, InputData, pdfBytes, ReportStatus, PropertyAddress);
            }
            catch (Exception ex)
            {
            }
        }

        public string NPV_Property_Notes(string Depreciation_Max_Year, bool chkBonusDepFlag, bool AdvisorFlag, bool chkMidQuart)
        {
            StringBuilder sb = new StringBuilder();
            sb.AppendLine("1) First year present value of tax savings includes the expense of the cost segregation study.");
            sb.AppendLine("2) " + (Depreciation_Max_Year) + " year property depreciated using mid - month convention, other categories use " + (chkMidQuart ? "mid-quarter" : "half-year") + ".");
            if (AdvisorFlag)
            {
                sb.AppendLine("3) Estimate based on available information. Site survey and in-depth study may yield a different conclusion.");
                if (chkBonusDepFlag)
                {
                    sb.AppendLine("4) Includes Bonus Depreciation as defined by the Economic Stimulus Act of 2017 Tax Cuts and Jobs Act (2017 TCJA).");
                }
            }
            else if (!AdvisorFlag && chkBonusDepFlag)
            {
                sb.AppendLine("3) Includes Bonus Depreciation as defined by the Economic Stimulus Act of 2017 Tax Cuts and Jobs Act (2017 TCJA).");
            }
            return sb.ToString();
        }

        public string Year1Summary_Notes(bool chkBonusDepFlag, bool AdvisorFlag, bool chkMidQuart, bool chkADSFlag)
        {
            StringBuilder sb = new StringBuilder();
            if (chkADSFlag == true)
            {
                if (AdvisorFlag)
                {
                    sb.AppendLine("- The 9, 12 & 20 year asset values are estimates.");
                    sb.AppendLine("- Accumulated depreciation is an estimate only. " + (chkMidQuart ? "Mid-quarter" : "Half-year") + " convention and standard declining balance depreciation conventions are");
                    sb.AppendLine("applied to 9, 12 & 20 year categories, and mid-month convention is used for 30 & 40 year straight-line depreciation.");
                    if ((!chkMidQuart && chkBonusDepFlag) || (chkMidQuart && chkBonusDepFlag))
                    {
                        sb.AppendLine("- Includes Bonus Depreciation as defined by The Economic Stimulus Act of 2017 Tax Cuts and Jobs Act (2017 TCJA).");
                    }
                }
                else
                {
                    sb.AppendLine(" - The 9, 12, & 20 year asset conclusions are actual findings.");
                    sb.AppendLine(" - Accumulated depreciation is an estimate only." + (chkMidQuart ? "Mid-quarter" : "Half-year") + " conventionand standard declining balance depreciation conventions are");
                    sb.AppendLine("applied to 9, 12, and 20 year categories, and mid-month convention is used for 30 & 40 year straight-line depreciation");
                    if ((!chkMidQuart && chkBonusDepFlag) && (chkMidQuart && chkBonusDepFlag))
                    {
                        sb.AppendLine("- Includes Bonus Depreciation as defined by The Economic Stimulus Act of 2017 Tax Cuts and Jobs Act (2017 TCJA).");
                    }
                }
            }
            else
            {
                if (AdvisorFlag)
                {
                    sb.AppendLine("- The 5, 7 & 15 year asset values are estimates.");
                    sb.AppendLine("- Accumulated depreciation is an estimate only. " + (chkMidQuart ? "Mid-quarter" : "Half-year") + " convention and standard declining balance depreciation conventions are");
                    sb.AppendLine("applied to 5, 7 & 15 year categories, and mid-month convention is used for 27.5, 31.5 & 39 year straight-line depreciation.");
                    if ((!chkMidQuart && chkBonusDepFlag) || (chkMidQuart && chkBonusDepFlag))
                    {
                        sb.AppendLine("- Includes Bonus Depreciation as defined by The Economic Stimulus Act of 2017 Tax Cuts and Jobs Act (2017 TCJA).");
                    }
                }
                else
                {
                    sb.AppendLine(" - The 5, 7, & 15 year asset conclusions are actual findings.");
                    sb.AppendLine(" - Accumulated depreciation is an estimate only." + (chkMidQuart ? "Mid-quarter" : "Half-year") + " conventionand standard declining balance depreciation conventions are");
                    sb.AppendLine("applied to 5, 7, and 15 year categories, and mid-month convention is used for 27.5, 31.5 & 39year straight-line depreciation");
                    if ((!chkMidQuart && chkBonusDepFlag) && (chkMidQuart && chkBonusDepFlag))
                    {
                        sb.AppendLine("- Includes Bonus Depreciation as defined by The Economic Stimulus Act of 2017 Tax Cuts and Jobs Act (2017 TCJA).");
                    }
                }

            }

            return sb.ToString();
        }

        public bool MergePdfStreamsToFile(List<byte[]> files, string OutputPath)
        {
            if (files.Count > 0)
            {
                PdfReader pdfFile;
                Document doc;
                PdfWriter pCopy;
                using (FileStream newFileStream = new FileStream(OutputPath, FileMode.Create))
                {

                    pdfFile = new PdfReader(files[0]);

                    doc = new Document();
                    pCopy = new PdfSmartCopy(doc, newFileStream);

                    doc.Open();

                    for (int k = 0; k < files.Count; k++)
                    {
                        pdfFile = new PdfReader(files[k]);
                        for (int i = 1; i < pdfFile.NumberOfPages + 1; i++)
                        {
                            ((PdfSmartCopy)pCopy).AddPage(pCopy.GetImportedPage(pdfFile, i));
                        }
                        pCopy.FreeReader(pdfFile);
                    }

                    pdfFile.Close();
                    pCopy.Close();
                    doc.Close();
                }
                return true;
            }
            return false;
        }

        public string GenerateExcelReport(ReportsBO objReports)
        {
            string path = System.Configuration.ConfigurationSettings.AppSettings["rptPath"];
            string ReportsPath = "";
            if (Convert.ToBoolean(System.Configuration.ConfigurationSettings.AppSettings["IsServerPath"]))
            {
                ReportsPath = HttpContext.Current.Server.MapPath("~/");
            }
            ReportsPath = ReportsPath + path + "FTR_Reports.xlsx";
            byte[] Bytes = null;
            MemoryStream stream = new MemoryStream();
            try
            {
                if (File.Exists(ReportsPath))
                {
                    var file = new FileInfo(ReportsPath);
                    ExcelPackage excelPackage = new ExcelPackage(file);
                    ExcelWorkbook excelWorkBook = excelPackage.Workbook;
                    ExcelWorksheet excelWorksheet = excelWorkBook.Worksheets.First();

                    #region PrelimCover
                    if (objReports.PrelimCover != null)
                    {
                        excelWorksheet.Cells[7, 3].Value = objReports.PrelimCover.Date;
                        excelWorksheet.Cells[9, 2].Value = objReports.PrelimCover.Lt_ContactName;
                        excelWorksheet.Cells[10, 2].Value = objReports.PrelimCover.Lt_CompanyName;
                        excelWorksheet.Cells[11, 2].Value = objReports.PrelimCover.Lt_Address;
                        excelWorksheet.Cells[12, 2].Value = objReports.PrelimCover.Lt_City + "," + objReports.PrelimCover.Lt_State + "," + objReports.PrelimCover.Lt_Zip;
                        excelWorksheet.Cells[14, 3].Value = objReports.PrelimCover.Lt_ContactName;
                        excelWorksheet.Cells[15, 3].Value = objReports.PrelimCover.PropertyAddress;
                        excelWorksheet.Cells[27, 7].Value = objReports.PrelimCover.Original_Deprecialble_Cost;
                        excelWorksheet.Cells[29, 7].Value = objReports.PrelimCover.Reallocation_Deprecialble_Cost_5Year ?? objReports.PrelimCover.Reallocation_Deprecialble_Cost_9Year;
                        excelWorksheet.Cells[30, 7].Value = objReports.PrelimCover.Reallocation_Deprecialble_Cost_7Year ?? objReports.PrelimCover.Reallocation_Deprecialble_Cost_12Year;
                        excelWorksheet.Cells[31, 7].Value = objReports.PrelimCover.Reallocation_Deprecialble_Cost_15Year ?? objReports.PrelimCover.Reallocation_Deprecialble_Cost_20Year;
                        excelWorksheet.Cells[32, 7].Value = objReports.PrelimCover.Reallocation_Deprecialble_Cost_MaxYear;
                        excelWorksheet.Cells[34, 4].Value = objReports.PrelimCover.TaxYear;
                        excelWorksheet.Cells[35, 7].Value = objReports.PrelimCover.Increased_Depreciation;
                        excelWorksheet.Cells[36, 7].Value = objReports.PrelimCover.ImpactOfCostSegregation;
                        excelWorksheet.Cells[49, 2].Value = objReports.PrelimCover.PreparedBy;
                        excelWorksheet.Cells[50, 2].Value = objReports.PrelimCover.PreparedByTitle;
                        excelWorksheet.Cells[27, 2].Value = Convert.ToString(objReports.CalculativeFields._4th_depYearMaxValue);
                        excelWorksheet.Cells[29, 2].Value = objReports.CalculativeFields._1st_depYearMaxValue;
                        excelWorksheet.Cells[30, 2].Value = objReports.CalculativeFields._2nd_depYearMaxValue;
                        excelWorksheet.Cells[31, 2].Value = objReports.CalculativeFields._3rd_depYearMaxValue;
                        excelWorksheet.Cells[32, 2].Value = Convert.ToString(objReports.CalculativeFields._4th_depYearMaxValue);

                        //Sheet Protection
                        excelWorksheet.Protection.IsProtected = true;
                    }
                    #endregion

                    #region Year1Summary
                    if (objReports.Year1Summary != null)
                    {
                        excelWorksheet = excelWorkBook.Worksheets[2];
                        excelWorksheet.Cells[7, 2].Value = objReports.Year1Summary.Lt_Address;
                        excelWorksheet.Cells[8, 2].Value = objReports.Year1Summary.Lt_City + "," + objReports.Year1Summary.Lt_State + "," + objReports.Year1Summary.Lt_Zip;
                        excelWorksheet.Cells[9, 2].Value = objReports.Year1Summary.Lt_PhoneNo;
                        excelWorksheet.Cells[11, 3].Value = objReports.Year1Summary.Date;
                        excelWorksheet.Cells[6, 11].Value = objReports.Year1Summary.Rt_PreparedFor_Name;
                        excelWorksheet.Cells[7, 11].Value = objReports.Year1Summary.Rt_PreparedFor_Company;
                        excelWorksheet.Cells[8, 11].Value = objReports.Year1Summary.Rt_Property_Address;
                        excelWorksheet.Cells[9, 11].Value = objReports.Year1Summary.Rt_Property_State;
                        excelWorksheet.Cells[10, 11].Value = objReports.Year1Summary.Rt_Property_Extra;
                        excelWorksheet.Cells[11, 11].Value = objReports.Year1Summary.Rt_PreparedBy_Name;
                        excelWorksheet.Cells[13, 2].Value = objReports.Year1Summary.PropertyType;
                        excelWorksheet.Cells[15, 2].Value = objReports.CalculativeFields._1st_depYearMaxValue + "" + " Year Assets";
                        excelWorksheet.Cells[16, 2].Value = objReports.CalculativeFields._2nd_depYearMaxValue + "" + " Year Assets";
                        excelWorksheet.Cells[17, 2].Value = objReports.CalculativeFields._3rd_depYearMaxValue + "" + " Year Assets";
                        excelWorksheet.Cells[14, 5].Value = objReports.Year1Summary.Total_Improvements;
                        excelWorksheet.Cells[15, 5].Value = objReports.Year1Summary._5YearAssets ?? objReports.Year1Summary._9YearAssets;
                        excelWorksheet.Cells[16, 5].Value = objReports.Year1Summary._7YearAssets ?? objReports.Year1Summary._12YearAssets;
                        excelWorksheet.Cells[17, 5].Value = objReports.Year1Summary._15YearAssets ?? objReports.Year1Summary._20YearAssets;
                        excelWorksheet.Cells[18, 5].Value = objReports.Year1Summary.StartingMonth;
                        excelWorksheet.Cells[19, 5].Value = objReports.Year1Summary.StartingYear;
                        excelWorksheet.Cells[20, 5].Value = objReports.Year1Summary.EndingYear;
                        excelWorksheet.Cells[21, 5].Value = objReports.Year1Summary.NumberOfYears;
                        excelWorksheet.Cells[50, 2].Value = Year1Summary_Notes(objReports.FormFields.chkBonusDepr, true, objReports.FormFields.chkMidQuarter, objReports.CalculativeFields.IsADScalcualtion);
                        excelWorksheet.Cells[57, 11].Value = "© O'Connor & Associates" + "" + DateTime.Now.Year;

                        int RowNo = 0;
                        for (int i = 0; i < objReports.Year1Summary.Year1SummaryList.Count; i++)
                        {
                            RowNo = 26 + i;
                            var row = objReports.Year1Summary.Year1SummaryList[i];
                            excelWorksheet.Cells[RowNo, 2].Value = row.Name;
                            if (i != 5 && i != 7 && i != 8)
                            {
                                excelWorksheet.Cells[RowNo, 5].Value = row.TotalBasis;
                                excelWorksheet.Cells[RowNo, 7].Value = row.Age;
                                excelWorksheet.Cells[RowNo, 9].Value = row.Life;
                            }
                            excelWorksheet.Cells[RowNo, 11].Value = row.Acc_Depreciation;
                        }

                        #region chart
                        //for Chart Data text
                        excelWorksheet.Cells[38, 5].Value = excelWorksheet.Cells[26, 2].Value;
                        excelWorksheet.Cells[39, 5].Value = excelWorksheet.Cells[27, 2].Value;
                        excelWorksheet.Cells[40, 5].Value = excelWorksheet.Cells[28, 2].Value;
                        excelWorksheet.Cells[41, 5].Value = excelWorksheet.Cells[30, 2].Value.ToString().Split('(')[0].Replace("Bal", "").Trim();
                        //for Chart Data Value
                        excelWorksheet.Cells[38, 6].Value = excelWorksheet.Cells[26, 5].Value;
                        excelWorksheet.Cells[39, 6].Value = excelWorksheet.Cells[27, 5].Value;
                        excelWorksheet.Cells[40, 6].Value = excelWorksheet.Cells[28, 5].Value;
                        excelWorksheet.Cells[41, 6].Value = excelWorksheet.Cells[30, 5].Value;

                        //create a new piechart of type Pie3D
                        ExcelPieChart pieChart = excelWorksheet.Drawings.AddChart("pieChart", eChartType.Pie3D) as ExcelPieChart;

                        //set the title
                        pieChart.Title.Text = "Cost Segregation Analysis";

                        //select the ranges for the pie. First the values, then the header range
                        pieChart.Series.Add(ExcelRange.GetAddress(38, 6, 41, 6), ExcelRange.GetAddress(38, 5, 41, 5));

                        //Show values in Label
                        pieChart.Legend.Border.Fill.Color = Color.Green;
                        pieChart.Legend.Border.LineStyle = eLineStyle.Solid;
                        pieChart.Legend.Border.Fill.Style = eFillStyle.SolidFill;


                        //position of the legend
                        pieChart.Legend.Position = eLegendPosition.Right;

                        //show the percentages in the pie
                        pieChart.DataLabel.ShowPercent = true;

                        //size of the chart
                        pieChart.SetSize(400, 200);

                        //add the chart at cell C5
                        pieChart.SetPosition(36, 0, 4, 0);
                        #endregion

                        //Sheet Protection
                        excelWorksheet.Protection.IsProtected = true;
                    }
                    #endregion

                    #region CapitalGains
                    if (objReports.FormFields.chkCapitalGains && objReports.CapitalGains != null)
                    {
                        excelWorksheet = excelWorkBook.Worksheets[5];
                        excelWorksheet.Cells[6, 4].Value = objReports.CapitalGains.Lt_PreparedFor;
                        excelWorksheet.Cells[7, 4].Value = objReports.CapitalGains.Lt_Property;
                        excelWorksheet.Cells[8, 4].Value = objReports.CapitalGains.Lt_PreparedBy;
                        excelWorksheet.Cells[9, 4].Value = objReports.CapitalGains.Lt_Date;
                        excelWorksheet.Cells[6, 11].Value = objReports.CapitalGains.Rt_PurchaseDate;
                        excelWorksheet.Cells[7, 11].Value = Convert.ToDecimal(objReports.CapitalGains.Rt_PurchasePrice);
                        excelWorksheet.Cells[8, 11].Value = objReports.CapitalGains.Rt_SaleDate;
                        excelWorksheet.Cells[9, 11].Value = Convert.ToDecimal(objReports.CapitalGains.Rt_SalePrice);
                        excelWorksheet.Cells[11, 7].Value = objReports.CalculativeFields._3rd_depYearMaxValue + " year Land Improv.";
                        excelWorksheet.Cells[11, 9].Value = objReports.CalculativeFields._2nd_depYearMaxValue + " year Personal Property";
                        excelWorksheet.Cells[11, 11].Value = objReports.CalculativeFields._1st_depYearMaxValue + " year Personal Property";
                        int Rowno = 0;
                        for (int i = 0; i < objReports.CapitalGains.Assumptions.Count; i++)
                        {
                            Rowno = 12 + i;
                            var row = objReports.CapitalGains.Assumptions[i];
                            excelWorksheet.Cells[Rowno, 2].Value = row.Assumptions;
                            if (string.IsNullOrWhiteSpace(row.Land) || row.Land == "N/A" || row.Land == "-")
                                excelWorksheet.Cells[Rowno, 5].Value = row.Land;
                            else
                                excelWorksheet.Cells[Rowno, 5].Value = Convert.ToDecimal(row.Land);
                            if (string.IsNullOrWhiteSpace(row.Building) || row.Building == "N/A" || row.Building == "-")
                                excelWorksheet.Cells[Rowno, 6].Value = row.Building;
                            else
                                excelWorksheet.Cells[Rowno, 6].Value = Convert.ToDecimal(row.Building);

                            if (objReports.CalculativeFields.IsADScalcualtion)
                            {
                                if (string.IsNullOrWhiteSpace(row._20_LandImprov) || row._20_LandImprov == "N/A" || row._20_LandImprov == "-")
                                    excelWorksheet.Cells[Rowno, 7].Value = row._20_LandImprov;
                                else
                                    excelWorksheet.Cells[Rowno, 7].Value = Convert.ToDecimal(row._20_LandImprov);

                                if (string.IsNullOrWhiteSpace(row._12_PersonalProperty) || row._12_PersonalProperty == "N/A" || row._12_PersonalProperty == "-")
                                    excelWorksheet.Cells[Rowno, 9].Value = row._12_PersonalProperty;
                                else
                                    excelWorksheet.Cells[Rowno, 9].Value = Convert.ToDecimal(row._12_PersonalProperty);

                                if (string.IsNullOrWhiteSpace(row._9_PersonalProperty) || row._9_PersonalProperty == "N/A" || row._9_PersonalProperty == "-")
                                    excelWorksheet.Cells[Rowno, 11].Value = row._9_PersonalProperty;
                                else
                                    excelWorksheet.Cells[Rowno, 11].Value = Convert.ToDecimal(row._9_PersonalProperty);
                            }
                            else
                            {
                                if (string.IsNullOrWhiteSpace(row._15_LandImprov) || row._15_LandImprov == "N/A" || row._15_LandImprov == "-")
                                    excelWorksheet.Cells[Rowno, 7].Value = row._15_LandImprov;
                                else
                                    excelWorksheet.Cells[Rowno, 7].Value = Convert.ToDecimal(row._15_LandImprov);

                                if (string.IsNullOrWhiteSpace(row._7_PersonalProperty) || row._7_PersonalProperty == "N/A" || row._7_PersonalProperty == "-")
                                    excelWorksheet.Cells[Rowno, 9].Value = row._7_PersonalProperty;
                                else
                                    excelWorksheet.Cells[Rowno, 9].Value = Convert.ToDecimal(row._7_PersonalProperty);

                                if (string.IsNullOrWhiteSpace(row._5_PersonalProperty) || row._5_PersonalProperty == "N/A" || row._5_PersonalProperty == "-")
                                    excelWorksheet.Cells[Rowno, 11].Value = row._5_PersonalProperty;
                                else
                                    excelWorksheet.Cells[Rowno, 11].Value = Convert.ToDecimal(row._5_PersonalProperty);
                            }
                            excelWorksheet.Cells[Rowno, 13].Value = Convert.ToDecimal(row.Total);
                        }

                        for (int j = 0; j < objReports.CapitalGains.TaxConsequence.Count; j++)
                        {
                            Rowno = 25 + j;
                            var row = objReports.CapitalGains.TaxConsequence[j];
                            excelWorksheet.Cells[Rowno, 2].Value = row.TaxConsequence;
                            if (string.IsNullOrWhiteSpace(row.WOS_Land) || row.WOS_Land == "N/A" || row.WOS_Land == "-")
                                excelWorksheet.Cells[Rowno, 4].Value = row.WOS_Land;
                            else
                                excelWorksheet.Cells[Rowno, 4].Value = Convert.ToDecimal(row.WOS_Land);

                            if (string.IsNullOrWhiteSpace(row.WOS_Building) || row.WOS_Building == "N/A" || row.WOS_Building == "-")
                                excelWorksheet.Cells[Rowno, 5].Value = row.WOS_Building;
                            else
                                excelWorksheet.Cells[Rowno, 5].Value = Convert.ToDecimal(row.WOS_Building);

                            if (string.IsNullOrWhiteSpace(row.WOS_LandImp) || row.WOS_LandImp == "N/A" || row.WOS_LandImp == "-")
                                excelWorksheet.Cells[Rowno, 6].Value = row.WOS_LandImp;
                            else
                                excelWorksheet.Cells[Rowno, 6].Value = Convert.ToDecimal(row.WOS_LandImp);

                            if (string.IsNullOrWhiteSpace(row.WOS_PeRProp) || row.WOS_PeRProp == "N/A" || row.WOS_PeRProp == "-" || row.WOS_PeRProp == "Total tax" || row.WOS_PeRProp == "Tax savings from depreciation")
                                excelWorksheet.Cells[Rowno, 7].Value = row.WOS_PeRProp;
                            else
                                excelWorksheet.Cells[Rowno, 7].Value = Convert.ToDecimal(row.WOS_PeRProp);

                            excelWorksheet.Cells[Rowno, 8].Value = row.WOS_Total;

                            if (string.IsNullOrWhiteSpace(row.WS_Land) || row.WS_Land == "N/A" || row.WS_Land == "-")
                                excelWorksheet.Cells[Rowno, 9].Value = row.WS_Land;
                            else
                                excelWorksheet.Cells[Rowno, 9].Value = Convert.ToDecimal(row.WS_Land);

                            if (string.IsNullOrWhiteSpace(row.WS_Building) || row.WS_Building == "N/A" || row.WS_Building == "-")
                                excelWorksheet.Cells[Rowno, 10].Value = row.WS_Building;
                            else
                                excelWorksheet.Cells[Rowno, 10].Value = Convert.ToDecimal(row.WS_Building);

                            excelWorksheet.Cells[Rowno, 11].Value = row.WS_LandImp;

                            if (string.IsNullOrWhiteSpace(row.WS_PerProp) || row.WS_PerProp == "N/A" || row.WS_PerProp == "-")
                                excelWorksheet.Cells[Rowno, 12].Value = row.WS_PerProp;
                            else
                                excelWorksheet.Cells[Rowno, 12].Value = Convert.ToDecimal(row.WS_PerProp);

                            excelWorksheet.Cells[Rowno, 13].Value = row.WS_Total;

                            excelWorksheet.Cells[Rowno, 14].Value = row.Change;
                        }
                        excelWorksheet.Cells[36, 14].Value = objReports.CapitalGains.SavingsFromCostSegregation;

                        //Sheet Protection
                        excelWorksheet.Protection.IsProtected = true;
                    }
                    #endregion

                    #region Yeild
                    if (objReports.FormFields.chkYield && objReports.Yield != null)
                    {
                        excelWorksheet = excelWorkBook.Worksheets[6];
                        excelWorksheet.Cells[7, 2].Value = objReports.Yield.Lt_Address;
                        excelWorksheet.Cells[8, 2].Value = objReports.Yield.Lt_City + "," + objReports.Yield.Lt_State + "," + objReports.Yield.Lt_Zip;
                        excelWorksheet.Cells[9, 2].Value = objReports.Yield.Lt_PhoneNo;
                        excelWorksheet.Cells[10, 3].Value = objReports.Yield.Date;
                        excelWorksheet.Cells[6, 11].Value = objReports.Yield.Rt_PreparedFor_Name;
                        excelWorksheet.Cells[7, 11].Value = objReports.Yield.Rt_PreparedFor_Company;
                        excelWorksheet.Cells[8, 11].Value = objReports.Yield.Rt_Property_Address;
                        excelWorksheet.Cells[9, 11].Value = objReports.Yield.Rt_Property_Extra;
                        excelWorksheet.Cells[10, 11].Value = objReports.Yield.Rt_PreparedBy_Name;
                        excelWorksheet.Cells[38, 5].Value = objReports.Yield.PercentageIncreaseInYield / 100;
                        excelWorksheet.Cells[40, 5].Value = objReports.Yield.DollarIncreaseInYield;
                        excelWorksheet.Cells[16, 8].Value = objReports.Yield.PurchasePrice;
                        excelWorksheet.Cells[18, 8].Value = objReports.Yield.CapRate / 100;
                        excelWorksheet.Cells[20, 8].Value = objReports.Yield.NetOperatingIncome;
                        excelWorksheet.Cells[22, 8].Value = objReports.Yield.TaxYear;
                        int Rowno = 0;
                        for (int i = 0; i < objReports.Yield.YieldList.Count; i++)
                        {
                            Rowno = 28 + i;
                            var row = objReports.Yield.YieldList[i];
                            excelWorksheet.Cells[Rowno, 4].Value = row.Index;
                            if (i == 3 || i == 6)
                            {
                                excelWorksheet.Cells[Rowno, 6].Value = (Convert.ToDecimal(row.Without_CostSegregation) / 100);
                                excelWorksheet.Cells[Rowno, 9].Value = (Convert.ToDecimal(row.With_CostSegregation) / 100);
                            }
                            else
                            {
                                excelWorksheet.Cells[Rowno, 6].Value = Convert.ToDecimal(row.Without_CostSegregation);
                                excelWorksheet.Cells[Rowno, 9].Value = Convert.ToDecimal(row.With_CostSegregation);
                            }
                        }

                        //Sheet Protection
                        excelWorksheet.Protection.IsProtected = true;
                    }
                    #endregion

                    #region Depreciation
                    if (objReports.Depreciation != null)
                    {
                        excelWorksheet = excelWorkBook.Worksheets[4];
                        excelWorksheet.Cells[8, 3].Value = objReports.CalculativeFields._4th_depYearMaxValue;
                        excelWorksheet.Cells[8, 6].Value = objReports.CalculativeFields._3rd_depYearMaxValue;
                        excelWorksheet.Cells[8, 9].Value = objReports.CalculativeFields._2nd_depYearMaxValue;
                        excelWorksheet.Cells[8, 12].Value = objReports.CalculativeFields._1st_depYearMaxValue;
                        excelWorksheet.Cells[9, 4].Value = objReports.Depreciation._MaxYearsBasis;
                        if (objReports.CalculativeFields.IsADScalcualtion)
                        {
                            excelWorksheet.Cells[9, 7].Value = objReports.Depreciation._20YearsBasis;
                            excelWorksheet.Cells[9, 10].Value = objReports.Depreciation._12YearsBasis;
                            excelWorksheet.Cells[9, 13].Value = objReports.Depreciation._9YearsBasis;
                        }
                        else
                        {
                            excelWorksheet.Cells[9, 7].Value = objReports.Depreciation._15YearsBasis;
                            excelWorksheet.Cells[9, 10].Value = objReports.Depreciation._7YearsBasis;
                            excelWorksheet.Cells[9, 13].Value = objReports.Depreciation._5YearsBasis;
                        }
                        int Rowno = 0;
                        for (int i = 0; i < objReports.Depreciation._MaxYearsDepreciation.Count; i++)
                        {
                            Rowno = 10 + i;

                            //1st Table
                            var row = objReports.Depreciation._MaxYearsDepreciation[i];
                            excelWorksheet.Cells[Rowno, 3].Value = row.Year;
                            SetBorder(excelWorksheet, Rowno, 3);
                            excelWorksheet.Cells[Rowno, 4].Value = row.YearDepreciation;
                            SetBorder(excelWorksheet, Rowno, 4);

                            if (!objReports.CalculativeFields.IsADScalcualtion)
                            {
                                //2nd Table
                                if (objReports.Depreciation._15YearsDepreciation.Count > i)
                                {
                                    row = objReports.Depreciation._15YearsDepreciation[i];
                                    excelWorksheet.Cells[Rowno, 6].Value = row.Year;
                                    SetBorder(excelWorksheet, Rowno, 6);
                                    excelWorksheet.Cells[Rowno, 7].Value = row.YearDepreciation;
                                    SetBorder(excelWorksheet, Rowno, 7);
                                }

                                //3rd Table
                                if (objReports.Depreciation._7YearsDepreciation.Count > i)
                                {
                                    row = objReports.Depreciation._7YearsDepreciation[i];
                                    excelWorksheet.Cells[Rowno, 9].Value = row.Year;
                                    SetBorder(excelWorksheet, Rowno, 9);
                                    excelWorksheet.Cells[Rowno, 10].Value = row.YearDepreciation;
                                    SetBorder(excelWorksheet, Rowno, 10);
                                }

                                //4th Table
                                if (objReports.Depreciation._5YearsDepreciation.Count > i)
                                {
                                    row = objReports.Depreciation._5YearsDepreciation[i];
                                    excelWorksheet.Cells[Rowno, 12].Value = row.Year;
                                    SetBorder(excelWorksheet, Rowno, 12);
                                    excelWorksheet.Cells[Rowno, 13].Value = row.YearDepreciation;
                                    SetBorder(excelWorksheet, Rowno, 13);
                                }
                            }
                            else
                            {
                                //2nd Table
                                if (objReports.Depreciation._20YearsDepreciation.Count > i)
                                {
                                    row = objReports.Depreciation._20YearsDepreciation[i];
                                    excelWorksheet.Cells[Rowno, 6].Value = row.Year;
                                    SetBorder(excelWorksheet, Rowno, 6);
                                    excelWorksheet.Cells[Rowno, 7].Value = row.YearDepreciation;
                                    SetBorder(excelWorksheet, Rowno, 7);
                                }

                                //3rd Table
                                if (objReports.Depreciation._12YearsDepreciation.Count > i)
                                {
                                    row = objReports.Depreciation._12YearsDepreciation[i];
                                    excelWorksheet.Cells[Rowno, 9].Value = row.Year;
                                    SetBorder(excelWorksheet, Rowno, 9);
                                    excelWorksheet.Cells[Rowno, 10].Value = row.YearDepreciation;
                                    SetBorder(excelWorksheet, Rowno, 10);
                                }

                                //4th Table
                                if (objReports.Depreciation._9YearsDepreciation.Count > i)
                                {
                                    row = objReports.Depreciation._9YearsDepreciation[i];
                                    excelWorksheet.Cells[Rowno, 12].Value = row.Year;
                                    SetBorder(excelWorksheet, Rowno, 12);
                                    excelWorksheet.Cells[Rowno, 13].Value = row.YearDepreciation;
                                    SetBorder(excelWorksheet, Rowno, 13);
                                }
                            }
                        }

                        //Sheet Protection
                        excelWorksheet.Protection.IsProtected = true;
                    }
                    #endregion

                    #region NPV
                    if (objReports.NPV.NPV_List.Count > 0)
                    {
                        excelWorksheet = excelWorkBook.Worksheets[3];
                        excelWorksheet.Cells[7, 2].Value = objReports.NPV.NPV_Property.Lt_Address;
                        excelWorksheet.Cells[8, 2].Value = objReports.NPV.NPV_Property.Lt_City + "," + objReports.NPV.NPV_Property.Lt_State + "," + objReports.NPV.NPV_Property.Lt_Zip;
                        excelWorksheet.Cells[9, 2].Value = objReports.NPV.NPV_Property.Lt_PhoneNo;
                        excelWorksheet.Cells[11, 3].Value = objReports.NPV.NPV_Property.Date;
                        excelWorksheet.Cells[6, 12].Value = objReports.NPV.NPV_Property.Rt_PreparedFor_Name;
                        excelWorksheet.Cells[7, 12].Value = objReports.NPV.NPV_Property.Rt_PreparedFor_Company;
                        excelWorksheet.Cells[8, 12].Value = objReports.NPV.NPV_Property.Rt_Property_Address;
                        excelWorksheet.Cells[9, 12].Value = objReports.NPV.NPV_Property.Rt_Property_State;
                        excelWorksheet.Cells[10, 12].Value = objReports.NPV.NPV_Property.Rt_Property_Extra;
                        excelWorksheet.Cells[13, 2].Value = objReports.NPV.NPV_Property.PropertyType;
                        excelWorksheet.Cells[11, 12].Value = objReports.NPV.NPV_Property.Rt_PreparedBy_Name;
                        excelWorksheet.Cells[15, 6].Value = objReports.CalculativeFields._4th_depYearMaxValue + " yrs.";
                        excelWorksheet.Cells[15, 7].Value = objReports.CalculativeFields._3rd_depYearMaxValue + " yrs.";
                        excelWorksheet.Cells[15, 8].Value = objReports.CalculativeFields._2nd_depYearMaxValue + " yrs.";
                        excelWorksheet.Cells[15, 9].Value = objReports.CalculativeFields._1st_depYearMaxValue + " yrs.";
                        excelWorksheet.Cells[60, 8].Value = objReports.NPV.NPV_Property.Month_Of_Purchase;
                        excelWorksheet.Cells[61, 8].Value = objReports.NPV.NPV_Property.Year_Of_Purchase;
                        excelWorksheet.Cells[62, 8].Value = objReports.NPV.NPV_Property.Year_Study_Applied;
                        excelWorksheet.Cells[63, 8].Value = objReports.NPV.NPV_Property.Cost_Segregation_Study_Fee;
                        excelWorksheet.Cells[64, 8].Value = objReports.NPV.NPV_Property.After_Tax_Cost_Of_Study;
                        excelWorksheet.Cells[70, 8].Value = objReports.NPV.NPV_Property.Depreciable_Basis;
                        excelWorksheet.Cells[60, 12].Value = (Convert.ToDecimal(objReports.NPV.NPV_Property.DiscountRate) / 100);
                        excelWorksheet.Cells[61, 12].Value = (Convert.ToDecimal(objReports.NPV.NPV_Property.TaxRate) / 100);
                        excelWorksheet.Cells[67, 12].Value = objReports.NPV.NPV_Property.Cumulative_TaxSavings_1stTaxYear;
                        excelWorksheet.Cells[69, 12].Value = objReports.NPV.NPV_Property.Cumulative_TaxSavings_5TaxYears;
                        excelWorksheet.Cells[67, 13].Value = objReports.NPV.NPV_Property.Benefit_CostRatio_1stTaxYear;
                        excelWorksheet.Cells[69, 13].Value = objReports.NPV.NPV_Property.Benefit_CostRatio_5TaxYears;
                        excelWorksheet.Cells[73, 2].Value = NPV_Property_Notes(Convert.ToString(objReports.NPV.NPV_Property.Depreciation_Max_Year), objReports.FormFields.chkBonusDepr, true, objReports.FormFields.chkMidQuarter);
                        excelWorksheet.Cells[79, 12].Value = "© O'Connor & Associates" + "" + DateTime.Now.Year;
                        if (!objReports.CalculativeFields.IsADScalcualtion)
                        {
                            excelWorksheet.Cells[65, 8].Value = objReports.NPV.NPV_Property._5yrs_200Percent_DB_Depreciation;
                            excelWorksheet.Cells[66, 8].Value = objReports.NPV.NPV_Property._7yrs_200Percent_DB_Depreciation;
                            excelWorksheet.Cells[67, 8].Value = objReports.NPV.NPV_Property._15yrs_200Percent_DB_Depreciation;
                            excelWorksheet.Cells[68, 8].Value = objReports.NPV.NPV_Property._Max_yrs_200Percent_DB_Depreciation;
                            excelWorksheet.Cells[65, 3].Value = objReports.CalculativeFields._1st_depYearMaxValue + " yrs @ 200% DB depreciation";
                            excelWorksheet.Cells[66, 3].Value = objReports.CalculativeFields._2nd_depYearMaxValue + " yrs @ 200% DB depreciation";
                            excelWorksheet.Cells[67, 3].Value = objReports.CalculativeFields._3rd_depYearMaxValue + " yrs @ 150% DB depreciation";
                            excelWorksheet.Cells[68, 3].Value = objReports.CalculativeFields._4th_depYearMaxValue + " yrs @ straight-line depreciation";
                        }
                        else
                        {
                            excelWorksheet.Cells[65, 8].Value = objReports.NPV.NPV_Property._9yrs_200Percent_DB_Depreciation;
                            excelWorksheet.Cells[66, 8].Value = objReports.NPV.NPV_Property._12yrs_200Percent_DB_Depreciation;
                            excelWorksheet.Cells[67, 8].Value = objReports.NPV.NPV_Property._20yrs_200Percent_DB_Depreciation;
                            excelWorksheet.Cells[68, 8].Value = objReports.NPV.NPV_Property._Max_yrs_200Percent_DB_Depreciation;
                            excelWorksheet.Cells[65, 3].Value = objReports.CalculativeFields._1st_depYearMaxValue + " yrs @ straight-line depreciation";
                            excelWorksheet.Cells[66, 3].Value = objReports.CalculativeFields._2nd_depYearMaxValue + " yrs @ straight-line depreciation";
                            excelWorksheet.Cells[67, 3].Value = objReports.CalculativeFields._3rd_depYearMaxValue + " yrs @ straight-line depreciation";
                            excelWorksheet.Cells[68, 3].Value = objReports.CalculativeFields._4th_depYearMaxValue + " yrs @ straight-line depreciation";
                        }


                        int Rowno = 0;
                        for (int i = 0; i < objReports.NPV.NPV_List.Count; i++)
                        {
                            Rowno = 16 + i;
                            var row = objReports.NPV.NPV_List[i];
                            excelWorksheet.Cells[Rowno, 2].Value = row.YearNo;
                            excelWorksheet.Cells[Rowno, 3].Value = row.StraightLine_Year;
                            excelWorksheet.Cells[Rowno, 4].Value = row.StraightLine_Annual;
                            excelWorksheet.Cells[Rowno, 5].Value = row.StraightLine_Cumulative;
                            excelWorksheet.Cells[Rowno, 6].Value = row.CostSeg_MaxYears;
                            excelWorksheet.Cells[Rowno, 10].Value = row.CostSeg_Total;
                            excelWorksheet.Cells[Rowno, 11].Value = row.Difference_In_Depreciation;
                            excelWorksheet.Cells[Rowno, 12].Value = row.TaxSavingsAtSpecifiedRate;
                            excelWorksheet.Cells[Rowno, 13].Value = row.PresentValueOfTaxSavings;
                            excelWorksheet.Cells[Rowno, 14].Value = row.CumulativePresentValueOfTaxSavings;
                            if (objReports.CalculativeFields.IsADScalcualtion)
                            {
                                excelWorksheet.Cells[Rowno, 7].Value = row.CostSeg_20Years;
                                excelWorksheet.Cells[Rowno, 8].Value = row.CostSeg_12Years;
                                excelWorksheet.Cells[Rowno, 9].Value = row.CostSeg_9Years;
                            }
                            else
                            {
                                excelWorksheet.Cells[Rowno, 7].Value = row.CostSeg_15Years;
                                excelWorksheet.Cells[Rowno, 8].Value = row.CostSeg_7Years;
                                excelWorksheet.Cells[Rowno, 9].Value = row.CostSeg_5Years;
                            }
                        }
                        if ((56 - Rowno) > 0)
                        {
                            excelWorksheet.DeleteRow(Rowno + 1, (56 - Rowno), true);
                        }
                        Rowno++;
                        for (int j = 0; j < objReports.NPV.NPV_TotalList.Count; j++)
                        {
                            Rowno = Rowno + j;
                            var row = objReports.NPV.NPV_TotalList[j];
                            if (j == 0)
                            {
                                excelWorksheet.Cells[Rowno, 4].Value = Convert.ToDecimal(row.StraightLine_Annual);
                                excelWorksheet.Cells[Rowno, 6].Value = Convert.ToDecimal(row.CostSeg_MaxYears);
                                if (objReports.CalculativeFields.IsADScalcualtion)
                                {
                                    excelWorksheet.Cells[Rowno, 7].Value = Convert.ToDecimal(row.CostSeg_20Years);
                                    excelWorksheet.Cells[Rowno, 8].Value = Convert.ToDecimal(row.CostSeg_12Years);
                                    excelWorksheet.Cells[Rowno, 9].Value = Convert.ToDecimal(row.CostSeg_9Years);
                                }
                                else
                                {
                                    excelWorksheet.Cells[Rowno, 7].Value = Convert.ToDecimal(row.CostSeg_15Years);
                                    excelWorksheet.Cells[Rowno, 8].Value = Convert.ToDecimal(row.CostSeg_7Years);
                                    excelWorksheet.Cells[Rowno, 9].Value = Convert.ToDecimal(row.CostSeg_5Years);
                                }
                                excelWorksheet.Cells[Rowno, 10].Value = Convert.ToDecimal(row.CostSeg_Total);
                            }
                            else
                            {
                                excelWorksheet.Cells[Rowno, 4].Value = (Convert.ToDecimal(row.StraightLine_Annual) / 100);
                                excelWorksheet.Cells[Rowno, 6].Value = (Convert.ToDecimal(row.CostSeg_MaxYears) / 100);
                                if (objReports.CalculativeFields.IsADScalcualtion)
                                {
                                    excelWorksheet.Cells[Rowno, 7].Value = (Convert.ToDecimal(row.CostSeg_20Years) / 100);
                                    excelWorksheet.Cells[Rowno, 8].Value = (Convert.ToDecimal(row.CostSeg_12Years) / 100);
                                    excelWorksheet.Cells[Rowno, 9].Value = (Convert.ToDecimal(row.CostSeg_9Years) / 100);
                                }
                                else
                                {
                                    excelWorksheet.Cells[Rowno, 7].Value = (Convert.ToDecimal(row.CostSeg_15Years) / 100);
                                    excelWorksheet.Cells[Rowno, 8].Value = (Convert.ToDecimal(row.CostSeg_7Years) / 100);
                                    excelWorksheet.Cells[Rowno, 9].Value = (Convert.ToDecimal(row.CostSeg_5Years) / 100);
                                }
                                excelWorksheet.Cells[Rowno, 10].Value = (Convert.ToDecimal(row.CostSeg_Total) / 100);
                            }
                        }

                        //Set Color
                        if (objReports.NPV.NPV_Property.Depreciation_Max_Year == 31.5M && Convert.ToDecimal(objReports.NPV.NPV_TotalList.FirstOrDefault().CostSeg_MaxYears) < 0)
                            excelWorksheet.Cells[(Rowno - 1), 6].Style.Font.Color.SetColor(System.Drawing.Color.Red);
                        if (objReports.NPV.NPV_Property.Depreciation_Max_Year == 31.5M && Convert.ToDecimal(objReports.NPV.NPV_TotalList.FirstOrDefault().CostSeg_15Years) < 0)
                            excelWorksheet.Cells[(Rowno - 1), 7].Style.Font.Color.SetColor(System.Drawing.Color.Red);
                        if (objReports.NPV.NPV_Property.Depreciation_Max_Year == 31.5M && Convert.ToDecimal(objReports.NPV.NPV_TotalList.FirstOrDefault().CostSeg_7Years) < 0)
                            excelWorksheet.Cells[(Rowno - 1), 8].Style.Font.Color.SetColor(System.Drawing.Color.Red);
                        if (objReports.NPV.NPV_Property.Depreciation_Max_Year == 31.5M && Convert.ToDecimal(objReports.NPV.NPV_TotalList.FirstOrDefault().CostSeg_5Years) < 0)
                            excelWorksheet.Cells[(Rowno - 1), 9].Style.Font.Color.SetColor(System.Drawing.Color.Red);
                        if (objReports.NPV.NPV_Property.Depreciation_Max_Year == 31.5M && Convert.ToDecimal(objReports.NPV.NPV_TotalList.FirstOrDefault().CostSeg_Total) < 0)
                            excelWorksheet.Cells[(Rowno - 1), 10].Style.Font.Color.SetColor(System.Drawing.Color.Red);
                        if (objReports.NPV.NPV_Property._Max_yrs_200Percent_DB_Depreciation != null && objReports.NPV.NPV_Property._Max_yrs_200Percent_DB_Depreciation < 0)
                            excelWorksheet.Cells[(Rowno + 10), 8].Style.Font.Color.SetColor(System.Drawing.Color.Red);


                        //Sheet Protection
                        excelWorksheet.Protection.IsProtected = true;
                    }
                    #endregion

                    //Delete not used Worksheets
                    if (!objReports.FormFields.chkYield)
                    {
                        excelWorkBook.Worksheets.Delete(6);
                    }
                    if (!objReports.FormFields.chkCapitalGains)
                    {
                        excelWorkBook.Worksheets.Delete(5);
                    }

                    excelPackage.SaveAs(stream);

                    Bytes = stream.ToArray();
                    stream.Read(Bytes, 0, Bytes.Length);

                    return Convert.ToBase64String(Bytes);
                }
                return null;
            }
            catch (Exception ex)
            {
                return null;
                //throw;
            }
            finally
            {
                stream.Close();
                stream.Dispose();
                Bytes = null;
            }
        }

        private void SetBorder(ExcelWorksheet excelWorksheet, int Row, int Col)
        {
            excelWorksheet.Cells[Row, Col].Style.Border.Top.Style = ExcelBorderStyle.Thin;
            excelWorksheet.Cells[Row, Col].Style.Border.Left.Style = ExcelBorderStyle.Thin;
            excelWorksheet.Cells[Row, Col].Style.Border.Right.Style = ExcelBorderStyle.Thin;
            excelWorksheet.Cells[Row, Col].Style.Border.Bottom.Style = ExcelBorderStyle.Thin;
        }

        public string Address(string City, string State, int? Zip)
        {
            string PropertyAddress = null;
            if (!string.IsNullOrEmpty(City) && !string.IsNullOrEmpty(State) && !string.IsNullOrEmpty(Convert.ToString(Zip)))
            {
                PropertyAddress = City + "," + State + "-" + Zip;
            }
            else
            {
                if (!string.IsNullOrEmpty(City) && !string.IsNullOrEmpty(State))
                {
                    PropertyAddress = City + "," + State;
                }
                else if (!string.IsNullOrEmpty(City) && !string.IsNullOrEmpty(Convert.ToString(Zip)))
                {
                    PropertyAddress = City + "-" + Zip;
                }
                else if (!string.IsNullOrEmpty(State) && !string.IsNullOrEmpty(Convert.ToString(Zip)))
                {
                    PropertyAddress = State + "-" + Zip;
                }
                else if ((!string.IsNullOrEmpty(City)))
                {
                    PropertyAddress = City;
                }
                else if ((!string.IsNullOrEmpty(State)))
                {
                    PropertyAddress = State;
                }
                else if ((!string.IsNullOrEmpty(Convert.ToString(Zip))))
                {
                    PropertyAddress = Convert.ToString(Zip);
                }
                else
                {
                    PropertyAddress = "";
                }

            }

            return PropertyAddress;
        }

        private static T Clone<T>(T source)
        {
            if (!typeof(T).IsSerializable)
            {
                throw new ArgumentException("The type must be serializable.", "source");
            }

            if (Object.ReferenceEquals(source, null))
            {
                return default(T);
            }

            System.Runtime.Serialization.IFormatter formatter = new System.Runtime.Serialization.Formatters.Binary.BinaryFormatter();
            Stream stream = new MemoryStream();
            using (stream)
            {
                formatter.Serialize(stream, source);
                stream.Seek(0, SeekOrigin.Begin);
                return (T)formatter.Deserialize(stream);
            }
        }

        public byte[] UserGeneratedReport(string PropAddress)
        {
            try
            {
                byte[] RepeortsData = { };

                RepeortsData = _UnitOfWork.ReportRepocitory.GetUserSavedReports(PropAddress);

                return RepeortsData;
            }
            catch (Exception ex)
            {
                return null;
            }
        }
    }
}
