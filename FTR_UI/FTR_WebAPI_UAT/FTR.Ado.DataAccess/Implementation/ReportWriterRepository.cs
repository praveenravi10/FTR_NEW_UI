using FTR.BusinessObjects;
using System;
using System.Collections;
using System.Collections.Generic;
using System.Data;
using System.Linq;
using CrystalDecisions.CrystalReports.Engine;
using System.Reflection;
using FTR.Ado.DataAccess.Reports;
using Newtonsoft.Json;
using log4net;
using System.Configuration;
using System.IO;
using System.Text.RegularExpressions;
using FTR.BusinessObjects.ReportWriter;
using Excel = Microsoft.Office.Interop.Excel;
using OfficeOpenXml;
using OfficeOpenXml.Style;
using PdfSharp.Pdf;
using PdfSharp.Pdf.IO;
using PdfSharp.Drawing;
using System.Runtime.InteropServices;
using System.Web;
using System.Net;
using iTextSharpPdf = iTextSharp.text.pdf;
using System.Diagnostics;
using System.Security;
using System.IO.Compression;
using System.Dynamic;
using System.Text;
using System.Globalization;

namespace FTR.Ado.DataAccess
{
    public class ReportWriterRepository : IReportWriterRepository
    {
        private readonly ILog _logger;
        private readonly AdoConnections _AdoConn;

        string FilesUploadedPath = ConfigurationManager.AppSettings["FilesUploadedPath"];
        string ExcelUtilPath = ConfigurationManager.AppSettings["GeneratedExcelFilesPath"];
        string AcquisitionTemplatePath = ConfigurationManager.AppSettings["AcquisitionTemplate"];
        string NewConstructionTemplatePath = ConfigurationManager.AppSettings["NewConstructionTemplate"];
        string TenantImprovementTemplatePath = ConfigurationManager.AppSettings["TenantImprovementTemplate"];
        string finalReportPath = ConfigurationManager.AppSettings["FinalReportPath"];
        string finalReportFolder = ConfigurationManager.AppSettings["FinalReportPath2"];
        string photoPagesFinalPath = ConfigurationManager.AppSettings["FinalPhotoPagesPath"];
        string AppraisalReportPath = ConfigurationManager.AppSettings["AppraisalReportFilePath"];
        string PhotoPagesPath = ConfigurationManager.AppSettings["PhotoPagesFilePath"];
        string NonAppraisalReportPath = ConfigurationManager.AppSettings["NonAppraisalReportFilePath"];
        string AddendaSectionPath = ConfigurationManager.AppSettings["AddendaSection"];
        string MapAndSubjectSectionPath = ConfigurationManager.AppSettings["MapAndSubjectSection"];
        string AppraisalCredentialsSectionPath = ConfigurationManager.AppSettings["AppraisalCredentialsSection"];
        string IRSAddendaSectionPath = ConfigurationManager.AppSettings["IRSRetailAddenda"];
        string IRSAutoDealerAddendaPath = ConfigurationManager.AppSettings["IRSAutoDealerAddenda"];
        string IRSRestaurantAddendaPath = ConfigurationManager.AppSettings["IRSRestaurantAddenda"];
        string IRSAutoManufacturingAddendaPath = ConfigurationManager.AppSettings["IRSAutoManufacturingAddenda"];
        string IRSCasinosAddendaPath = ConfigurationManager.AppSettings["IRSCasinosAddenda"];
        string IRSPharmaceuticalsAndBiotechnologyAddendaPath = ConfigurationManager.AppSettings["IRSPharmaceuticalsAndBiotechnologyAddenda"];
        string IRSResidentialRentalPropertiesAddendaPath = ConfigurationManager.AppSettings["IRSResidentialRentalPropertiesAddenda"];
        string ExcelSavePath1 = ConfigurationManager.AppSettings["GeneratedExcelFilesPath"];
        string ShortLifeItemsPdfPath = ConfigurationManager.AppSettings["ShortLifeItemsPdfPath"];
        string ExcelToPdfAPI = ConfigurationManager.AppSettings["ExcelToPdfAPI"];
        string ExcelToPdfAPIEndPoint = ConfigurationManager.AppSettings["ExcelToPdfAPIEndPoint"];
        string GeneratePhotoPagesEndPoint = ConfigurationManager.AppSettings["GeneratePhotoPagesEndPoint"];
        string GenerateHtmlToPdf = ConfigurationManager.AppSettings["GenerateHtmlToPdf"];
        string AppraisalTemplatePath = ConfigurationManager.AppSettings["AppraisalTemplatePath"];
        string AppraisalTemplateEditedPath = ConfigurationManager.AppSettings["AppraisalTemplateEditedPath"];
        string NonAppraisalTemplateEditedPath = ConfigurationManager.AppSettings["NonAppraisalTemplateEditedPath"];
        string AppraisalTemplateHTMLPath = ConfigurationManager.AppSettings["AppraisalTemplateHTMLPath"];
        string NonAppraisalTemplateHTMLPath = ConfigurationManager.AppSettings["NonAppraisalTemplateHTMLPath"];
        string DocumentAndImagesHTMLPath = ConfigurationManager.AppSettings["DocumentAndImagesHTMLPath"];
        string MapCoverPagePath = ConfigurationManager.AppSettings["MapCoverPagePath"];
        string NonAppraisalTemplatePath = ConfigurationManager.AppSettings["NonAppraisalTemplatePath"];
        string MainPath = ConfigurationManager.AppSettings["MainPath"].ToString();
        string UploadedFilesPath = ConfigurationManager.AppSettings["UploadedFilesPath"].ToString();
        string UploadedFilesAPILink = ConfigurationManager.AppSettings["UploadedFilesAPILink"].ToString();
        string URLLink = ConfigurationManager.AppSettings["URLLink"].ToString();
        string FTRAPILink = ConfigurationManager.AppSettings["FTRAPILink"].ToString();
        string CoverPageTop = ConfigurationManager.AppSettings["CoverPageTop"].ToString();
        string _Path = ConfigurationManager.AppSettings["UploadedFilesPath"].ToString();
        string _APILink = ConfigurationManager.AppSettings["UploadedFilesAPILink"].ToString();

        private string GSPdfCompression = ConfigurationManager.AppSettings["GSPdfCompression"].ToString();
        private string GSPdfToImg = ConfigurationManager.AppSettings["GSPdfToImg"].ToString();
        private string ServerUsername = ConfigurationManager.AppSettings["ServerUsername"].ToString();

        // Word report template (.docx) path — for Word Online preview
        private static readonly string _wordTemplatePath = ConfigurationManager.AppSettings["WordTemplateHTMLPath"] ?? "";

        // Word SharePoint upload cache — key: "{addressId}_{yyyyMMddHH}"
        private class WordSharePointCache
        {
            public string EmbedUrl      { get; set; }
            public string EditUrl       { get; set; }
            public string ItemId        { get; set; }
            public string LastModified  { get; set; }  // ISO datetime for change detection
        }
        private static readonly System.Collections.Concurrent.ConcurrentDictionary<string, WordSharePointCache>
            _wordSpCache = new System.Collections.Concurrent.ConcurrentDictionary<string, WordSharePointCache>();

        // SharePoint / Microsoft 365 integration
        private static readonly string _spTenantId     = ConfigurationManager.AppSettings["SharePointTenantId"]     ?? "";
        private static readonly string _spClientId     = ConfigurationManager.AppSettings["SharePointClientId"]     ?? "";
        private static readonly string _spClientSecret = ConfigurationManager.AppSettings["SharePointClientSecret"] ?? "";
        private static readonly string _spSiteId       = ConfigurationManager.AppSettings["SharePointSiteId"]       ?? "";

        private class ExcelSharePointEntry
        {
            public string WebUrl         { get; set; }
            public string ItemId         { get; set; }
            public string LocalPath      { get; set; }
            public string SharePointPath { get; set; }  // e.g. "2026/TEST_0306/file.xlsx"
        }
        // Key: "{addressId}_{excelFileName}" — cleared on app restart
        private static readonly System.Collections.Concurrent.ConcurrentDictionary<string, ExcelSharePointEntry>
            _excelSpCache = new System.Collections.Concurrent.ConcurrentDictionary<string, ExcelSharePointEntry>();

        // SharePoint edit store — key: addressId; cleared when Angular picks it up
        private static readonly System.Collections.Concurrent.ConcurrentDictionary<int, string>
            _spEditCache = new System.Collections.Concurrent.ConcurrentDictionary<int, string>();

        public void SaveSharePointEditHtml(int addressId, string html)
        {
            _spEditCache[addressId] = html;
            _logger.Info(string.Format("SaveSharePointEditHtml: stored {0} bytes for addressId={1}", html?.Length ?? 0, addressId));
        }

        public string GetSharePointEditHtml(int addressId)
        {
            string html;
            _spEditCache.TryRemove(addressId, out html);
            return html; // null if nothing pending
        }

        // Report SharePoint cache — key: addressId
        private class ReportSharePointEntry
        {
            public string ItemId         { get; set; }
            public string WebUrl         { get; set; }
            public string SharePointPath { get; set; }
        }
        private static readonly System.Collections.Concurrent.ConcurrentDictionary<int, ReportSharePointEntry>
            _reportSpCache = new System.Collections.Concurrent.ConcurrentDictionary<int, ReportSharePointEntry>();
        private string ServerPassword = ConfigurationManager.AppSettings["ServerPassword"].ToString();
        private string ServerDomain = ConfigurationManager.AppSettings["ServerDomain"].ToString();

        private string FTRRW_API = ConfigurationManager.AppSettings["FTRRW_API"].ToString();
        private string FTR_WebAPI = ConfigurationManager.AppSettings["FTR_WebAPI"].ToString();
        private string FTRRW_API_UAT = ConfigurationManager.AppSettings["FTRRW_API_UAT"].ToString();
        private string ColumnsToHide = ConfigurationManager.AppSettings["ColumnsToHide"].ToString();
        private string SpreadsheetsToRemove = ConfigurationManager.AppSettings["SpreadsheetsToRemove"].ToString();

        List<string> ErrorMessages = new List<string>();

        public ReportWriterRepository(AdoConnections AdoConn)
        {
            _AdoConn = AdoConn;
            _logger = LogManager.GetLogger("ReportWriterRepository");

            string ReportsPath = "";
            if (Convert.ToBoolean(ConfigurationSettings.AppSettings["IsServerPath"]))
            {
                ReportsPath = HttpContext.Current.Server.MapPath("~/");
                FilesUploadedPath = ReportsPath + FilesUploadedPath;
                ExcelUtilPath = ReportsPath + ExcelUtilPath;
                //ExcelTemplatePath = ReportsPath + ExcelTemplatePath;
                photoPagesFinalPath = ReportsPath + photoPagesFinalPath;
                AppraisalReportPath = ReportsPath + AppraisalReportPath;
                PhotoPagesPath = ReportsPath + PhotoPagesPath;
                NonAppraisalReportPath = ReportsPath + NonAppraisalReportPath;
                MapAndSubjectSectionPath = ReportsPath + MapAndSubjectSectionPath;
                AddendaSectionPath = ReportsPath + AddendaSectionPath;
                IRSAddendaSectionPath = ReportsPath + IRSAddendaSectionPath;
                IRSAutoDealerAddendaPath = ReportsPath + IRSAutoDealerAddendaPath;
                IRSRestaurantAddendaPath = ReportsPath + IRSRestaurantAddendaPath;
                IRSAutoManufacturingAddendaPath = ReportsPath + IRSAutoManufacturingAddendaPath;
                IRSCasinosAddendaPath = ReportsPath + IRSCasinosAddendaPath;
                IRSPharmaceuticalsAndBiotechnologyAddendaPath = ReportsPath + IRSPharmaceuticalsAndBiotechnologyAddendaPath;
                ExcelSavePath1 = ReportsPath + ExcelSavePath1;
                AppraisalCredentialsSectionPath = ReportsPath + AppraisalCredentialsSectionPath;
            }
        }

        public UserDetails AuthenticateUser(UserDetails objUser)
        {
            _logger.Info("---------AuthenticateUser()-- Starts ------------");

            var objUserDetails = new UserDetails();

            try
            {
                Hashtable hashtable = new Hashtable();
                hashtable.Add("@EmailId", objUser.EmailId);
                hashtable.Add("@Password", objUser.Password);
                var dt = _AdoConn.GetDataTableResults("FTRRW_AuthenticateUser", CommandType.StoredProcedure, hashtable, "testspartaxxdb");
                if (dt.Rows.Count > 0)
                {
                    var myEnumerable = dt.AsEnumerable();
                    objUserDetails = (from items in myEnumerable
                                      select new UserDetails()
                                      {
                                          UserID = items.Field<int>("ID"),
                                          FirstName = items.Field<string>("FirstName"),
                                          LastName = items.Field<string>("LastName"),
                                          EmailId = items.Field<string>("EmailId"),
                                          Designation = items.Field<string>("Designation"),
                                          ProfilePic = items.Field<string>("ProfilePic"),
                                          ProfilePicName = items.Field<string>("ProfilePicName"),
                                          SignatureCopy = items.Field<string>("SignatureCopy"),
                                          SignatureCopyName = items.Field<string>("SignatureCopyName"),
                                          UserType = items.Field<string>("UserType"),
                                          Result = Status.Success
                                      }).FirstOrDefault();
                }
                else
                {
                    objUserDetails.Result = Status.InvalidEmail;
                }

                _logger.Info("---------AuthenticateUser()-- Ends ------------");

                return objUserDetails;
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------AuthenticateUser()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                return null;
            }
        }

        public int SaveDetailedReportWriter(DetailedReportWriter reportInfo)
        {
            _logger.Info("---------SaveDetailedReportWriter()-- Starts ------------");

            try
            {
                string usrDir = FilesUploadedPath + reportInfo.FTR_AddressID;

                #region ReportInformationSave

                SaveReportInformation(reportInfo);

                #endregion

                #region ClientInformationSave

                SaveClientInformation(reportInfo);

                #endregion

                #region AppraiserInformationSave

                SaveAppraiserInformation(reportInfo);

                #endregion

                #region ReviewerInformationSave

                //SaveReviewerInformation(reportInfo);

                #endregion

                #region PropertyInformationSave

                SavePropertyInformation(reportInfo);

                #endregion

                #region FloodInformationSave

                SaveFloodInformation(reportInfo);

                #endregion

                #region OwnershipHistoryAndDetailsSave

                SaveOwnershipHistoryAndDetails(reportInfo);

                #endregion

                #region PropertyInformationDocumentsSave

                SavePropertyInformationDocuments(reportInfo);

                #endregion

                #region ExcelUtility

                //reportInfo.CreateFile = true;
                SaveExcelUtility(reportInfo, false);

                //if (reportInfo.FTR_ReportType != (int)ReportType.AcquisitionPlusTI)
                //{
                //    string _tiExcelPath = GetExcelPath(0, reportInfo.FTR_AddressID, reportInfo.FTR_JobNumber, true);
                //    if (File.Exists(_tiExcelPath))
                //        File.Delete(_tiExcelPath);
                //}
                #endregion

                #region PhotoPagesSave

                SavePhotoPages(reportInfo);

                #endregion

                _logger.Info("---------SaveDetailedReportWriter()-- Ends ------------");
                return 1;
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------SaveDetailedReportWriter()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                return 0;
            }
        }

        public int SavePhotoPages(DetailedReportWriter reportInfo)
        {
            try
            {
                _logger.Info("---------SavePhotoPages()-- Starts ------------");

                string usrDir = FilesUploadedPath + reportInfo.FTR_AddressID;

                _logger.Info("---------reportInfo.FTR_MainPhotos ------------" + JsonConvert.SerializeObject(reportInfo.FTR_MainPhotos));

                List<PhotoInfo> mainPhotos = JsonConvert.DeserializeObject<List<PhotoInfo>>(reportInfo.FTR_MainPhotos);

                mainPhotos = mainPhotos.Where(s => !string.IsNullOrEmpty(s.Photo)).ToList();

                mainPhotos.ForEach(s => s.Photo = GetAbsolutePath(s.Photo));

                string[] _fileNms = mainPhotos.Select(s => Path.GetFileName(s.Photo)).ToArray();

                string _PhtoPath = string.Format("{0}{1}/PhotoPages/"
                                                , UploadedFilesPath
                                                , reportInfo.FTR_AddressID);

                DirectoryInfo di = new DirectoryInfo(_PhtoPath);
                foreach (FileInfo file in di.GetFiles())
                {
                    if (!_fileNms.Contains(file.Name))
                        file.Delete();
                }

                Hashtable photoPagesHashtable = new Hashtable();

                photoPagesHashtable.Add("@UserID", reportInfo.FTR_UserID);
                photoPagesHashtable.Add("@AddressId", reportInfo.FTR_AddressID);
                photoPagesHashtable.Add("@OtherPhotoDetails", JsonConvert.SerializeObject(mainPhotos));

                var photoPagesCount = _AdoConn.ExecuteNonQuery("FTRRW_PhotoPages_IU", CommandType.StoredProcedure, photoPagesHashtable, "testspartaxxdb");

                _logger.Info("---------SavePhotoPages()-- Ends ------------");

                return photoPagesCount;
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------SavePhotoPages()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                return 0;
            }
        }

        public void DeleteUnusedExcelFiles(string path)
        {
            try
            {
                if (!string.IsNullOrEmpty(path))
                {
                    List<ExcelInfo> taxRecords = JsonConvert.DeserializeObject<List<ExcelInfo>>(path);
                    if (taxRecords.Count > 0)
                    {
                        string _Path = taxRecords.First().ExcelSrc;
                        string _PhyPath = "";
                        GetPhysicalPath(_Path, ref _PhyPath);
                        string _dir = Path.GetDirectoryName(_PhyPath);
                        DirectoryInfo di = new DirectoryInfo(_dir);

                        string[] _files = taxRecords.Select(a => Path.GetFileName(a.ExcelSrc)).ToArray();

                        foreach (FileInfo file in di.GetFiles())
                        {
                            if (!_files.Contains(file.Name))
                                file.Delete();
                        }
                    }
                }
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------DeleteUnusedTaxRecordFiles()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
            }
        }

        public void DeleteUnusedTaxRecordFiles(string path)
        {
            try
            {
                if (!string.IsNullOrEmpty(path))
                {
                    List<TaxRecordInfo> taxRecords = JsonConvert.DeserializeObject<List<TaxRecordInfo>>(path);
                    if (taxRecords.Count > 0)
                    {
                        string _Path = taxRecords.First().TaxRecordSrc;
                        string _PhyPath = "";
                        GetPhysicalPath(_Path, ref _PhyPath);
                        string _dir = Path.GetDirectoryName(_PhyPath);
                        DirectoryInfo di = new DirectoryInfo(_dir);

                        string[] _files = taxRecords.Select(a => Path.GetFileName(a.TaxRecordSrc)).ToArray();

                        foreach (FileInfo file in di.GetFiles())
                        {
                            if (!_files.Contains(file.Name))
                                file.Delete();
                        }
                    }
                }
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------DeleteUnusedTaxRecordFiles()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
            }
        }

        public void DeleteUnusedGISMapFiles(string path)
        {
            try
            {
                if (!string.IsNullOrEmpty(path))
                {
                    List<GISMapInfo> gisMaps = JsonConvert.DeserializeObject<List<GISMapInfo>>(path);
                    if (gisMaps.Count > 0)
                    {
                        string _Path = gisMaps.First().GISMapSrc;
                        string _PhyPath = "";
                        GetPhysicalPath(_Path, ref _PhyPath);
                        string _dir = Path.GetDirectoryName(_PhyPath);
                        DirectoryInfo di = new DirectoryInfo(_dir);

                        string[] _files = gisMaps.Select(a => Path.GetFileName(a.GISMapSrc)).ToArray();

                        foreach (FileInfo file in di.GetFiles())
                        {
                            if (!_files.Contains(file.Name))
                                file.Delete();
                        }
                    }
                }
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------DeleteUnusedGISMapFiles()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
            }
        }

        public void DeleteUnusedFloodMapFiles(string path)
        {
            try
            {
                if (!string.IsNullOrEmpty(path))
                {
                    List<FloodMapInfo> floodMaps = JsonConvert.DeserializeObject<List<FloodMapInfo>>(path);
                    if (floodMaps.Count > 0)
                    {
                        string _Path = floodMaps.First().FloodMapSrc;
                        string _PhyPath = "";
                        GetPhysicalPath(_Path, ref _PhyPath);
                        string _dir = Path.GetDirectoryName(_PhyPath);
                        DirectoryInfo di = new DirectoryInfo(_dir);

                        string[] _files = floodMaps.Select(a => Path.GetFileName(a.FloodMapSrc)).ToArray();

                        foreach (FileInfo file in di.GetFiles())
                        {
                            if (!_files.Contains(file.Name))
                                file.Delete();
                        }
                    }
                }
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------DeleteUnusedFloodMapFiles()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
            }
        }

        public void DeleteUnusedFiles(string path)
        {
            try
            {
                if (!string.IsNullOrEmpty(path))
                {
                    string _PhyPath = "";
                    GetPhysicalPath(path, ref _PhyPath);
                    string _dir = Path.GetDirectoryName(_PhyPath);
                    string _invFlName = Path.GetFileName(_PhyPath);
                    DirectoryInfo di = new DirectoryInfo(_dir);
                    foreach (FileInfo file in di.GetFiles())
                    {
                        if (file.Name != _invFlName)
                            file.Delete();
                    }
                }
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------DeleteUnusedFiles()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
            }
        }

        public int SaveReportInformation(DetailedReportWriter reportInfo)
        {
            try
            {
                _logger.Info("---------SaveReportInformation()-- Starts ------------");

                reportInfo.FTR_InvoiceEngagementLetter = GetAbsolutePath(reportInfo.FTR_InvoiceEngagementLetter);

                DeleteUnusedFiles(reportInfo.FTR_InvoiceEngagementLetter);

                Hashtable Hashtable = new Hashtable();
                Hashtable.Add("@UserID", reportInfo.FTR_UserID);
                Hashtable.Add("@AddressId", reportInfo.FTR_AddressID);
                Hashtable.Add("@JobNumber", reportInfo.FTR_JobNumber);
                Hashtable.Add("@DateOfReport", reportInfo.FTR_DateOfReport);
                Hashtable.Add("@DateOfSitevisit", reportInfo.FTR_DateofSiteVisit);
                Hashtable.Add("@PrimaryEffectiveDate", reportInfo.FTR_PrimaryEffectiveDate);
                Hashtable.Add("@EffectiveDates", reportInfo.FTR_EffectiveDates);
                Hashtable.Add("@InvoiceEngagementLetterName", reportInfo.FTR_InvoiceEngagementLetterName);
                Hashtable.Add("@InvoiceEngagementLetter", reportInfo.FTR_InvoiceEngagementLetter);
                Hashtable.Add("@ReportFormat", reportInfo.FTR_ReportFormat);
                Hashtable.Add("@ReportType", reportInfo.FTR_ReportType);
                Hashtable.Add("@TIYear", reportInfo.FTR_TIYear);

                var rptInfoCount = _AdoConn.ExecuteNonQuery("FTRRW_ReportInformation_IU", CommandType.StoredProcedure, Hashtable, "testspartaxxdb");

                _logger.Info("---------SaveReportInformation()-- Ends ------------");

                return rptInfoCount;
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------SaveReportInformation()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                return 0;
            }
        }

        public int SaveClientInformation(DetailedReportWriter reportInfo)
        {
            try
            {
                _logger.Info("---------SaveClientInformation()-- Starts ------------");

                Hashtable Hashtable = new Hashtable();
                Hashtable.Add("@UserID", reportInfo.FTR_UserID);
                Hashtable.Add("@AddressId", reportInfo.FTR_AddressID);
                Hashtable.Add("@FirstName1", reportInfo.FTR_FirstName01);
                Hashtable.Add("@LastName1", reportInfo.FTR_LastName01);
                Hashtable.Add("@Salutation1", reportInfo.FTR_Salution01);
                Hashtable.Add("@FirstName2", reportInfo.FTR_FirstName02);
                Hashtable.Add("@LastName2", reportInfo.FTR_LastName02);
                Hashtable.Add("@Salutation2", reportInfo.FTR_Salution02);
                Hashtable.Add("@Company", reportInfo.FTR_Company);
                Hashtable.Add("@PointOfContact", reportInfo.FTR_PointofContact);
                Hashtable.Add("@PointOfContactAccompaniedAppraiser", reportInfo.FTR_PointofContactAccompanied);
                Hashtable.Add("@ClientAddress", reportInfo.FTR_Address);
                Hashtable.Add("@ClientCity", reportInfo.FTR_City);
                Hashtable.Add("@ClientState", reportInfo.FTR_State);
                Hashtable.Add("@ClientZipCode", reportInfo.FTR_Zip);
                Hashtable.Add("@SalesPerson", reportInfo.FTR_SalesPerson);
                Hashtable.Add("@ProposalID", reportInfo.FTR_ProposalID);
                Hashtable.Add("@NewProposalID", reportInfo.FTR_NewProposalID);

                var clntInfoCount = _AdoConn.ExecuteNonQuery("FTRRW_ClientInformation_IU", CommandType.StoredProcedure, Hashtable, "testspartaxxdb");

                _logger.Info("---------SaveClientInformation()-- Ends ------------");

                return clntInfoCount;
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------SaveClientInformation()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                return 0;
            }
        }

        public int SaveAppraiserInformation(DetailedReportWriter reportInfo)
        {
            try
            {
                _logger.Info("---------SaveAppraiserInformation()-- Starts ------------");

                string usrDir = FilesUploadedPath + reportInfo.FTR_AddressID;

                if (!string.IsNullOrEmpty(reportInfo.FTR_AppraiserLicenseCopy))
                {
                    reportInfo.FTR_AppraiserLicenseCopy = GetAbsolutePath(reportInfo.FTR_AppraiserLicenseCopy);
                    DeleteUnusedFiles(reportInfo.FTR_AppraiserLicenseCopy);
                }

                if (!string.IsNullOrEmpty(reportInfo.FTR_AppraiserCredentials))
                {
                    reportInfo.FTR_AppraiserCredentials = GetAbsolutePath(reportInfo.FTR_AppraiserCredentials);
                    DeleteUnusedFiles(reportInfo.FTR_AppraiserCredentials);
                }

                string filePath = string.Empty;

                Hashtable Hashtable = new Hashtable();
                Hashtable.Add("@UserID", reportInfo.FTR_UserID);
                Hashtable.Add("@AddressId", reportInfo.FTR_AddressID);
                Hashtable.Add("@Appraiser", reportInfo.FTR_AppraiserName);
                Hashtable.Add("@AppraiserName", reportInfo.FTR_Appraiser);//Dropdown
                Hashtable.Add("@AppraiserState", reportInfo.FTR_AppraiserState);//Dropdown
                Hashtable.Add("@AppraiserTitle", reportInfo.FTR_AppraiserTitle);
                Hashtable.Add("@AppraiserVisitedSite", reportInfo.FTR_AppraiserVistedthesite);
                Hashtable.Add("@AppraiserLicenceNumber", reportInfo.FTR_AppraiserLicenseNumber);
                Hashtable.Add("@AppraiserLicenceCopyName", reportInfo.FTR_AppraiserLicenseCopyName);
                Hashtable.Add("@AppraiserCredentialsName", reportInfo.FTR_AppraiserCredentialsName);
                Hashtable.Add("@CostSegregationSpecialist", reportInfo.FTR_CostSegregationSpecialist);
                Hashtable.Add("@OtherCostSegregationSpecialist", reportInfo.FTR_OtherCostSegregationSpecialist);

                Hashtable.Add("@AppraiserLicenseCopy", reportInfo.FTR_AppraiserLicenseCopy);
                //DeleteUnusedFiles(reportInfo.FTR_AppraiserLicenseCopy);

                Hashtable.Add("@AppraiserCredentials", reportInfo.FTR_AppraiserCredentials);
                //DeleteUnusedFiles(reportInfo.FTR_AppraiserCredentials);

                var apprInfoCount = _AdoConn.ExecuteNonQuery("FTRRW_AppraiserInformation_IU", CommandType.StoredProcedure, Hashtable, "testspartaxxdb");

                _logger.Info("---------SaveAppraiserInformation()-- Ends ------------");

                return apprInfoCount;
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------SaveAppraiserInformation()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                return 0;
            }
        }

        public int SaveReviewerInformation(DetailedReportWriter reportInfo)
        {
            try
            {
                _logger.Info("---------SaveReviewerInformation()-- Starts ------------");

                Hashtable Hashtable = new Hashtable();
                Hashtable.Add("@UserID", reportInfo.FTR_UserID);
                Hashtable.Add("@AddressId", reportInfo.FTR_AddressID);
                Hashtable.Add("@Reviewer", reportInfo.FTR_Reviewer);
                Hashtable.Add("@ReviewerTitle", reportInfo.FTR_ReviewerTitle);
                Hashtable.Add("@ReviewerLicenceNumber", reportInfo.FTR_ReviewerLicenseNumber);
                Hashtable.Add("@SiteVisitedPersonName", reportInfo.FTR_SiteVisitedPersonName);
                Hashtable.Add("@AppraiserProvidedAssistance", reportInfo.FTR_AppraiserProvidedAssistance);

                var reviewInfoCount = _AdoConn.ExecuteNonQuery("FTRRW_ReviewerInformation_IU", CommandType.StoredProcedure, Hashtable, "testspartaxxdb");

                _logger.Info("---------SaveReviewerInformation()-- Ends ------------");

                return reviewInfoCount;
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------SaveReviewerInformation()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                return 0;
            }
        }

        public int SavePropertyInformation(DetailedReportWriter reportInfo)
        {
            try
            {
                _logger.Info("---------SavePropertyInformation()-- Starts ------------");

                Hashtable Hashtable = new Hashtable();
                Hashtable.Add("@UserID", reportInfo.FTR_UserID);
                Hashtable.Add("@AddressId", reportInfo.FTR_AddressID);
                Hashtable.Add("@PropertyName", reportInfo.FTR_PropertyName);
                Hashtable.Add("@PropertyAddress", reportInfo.FTR_PhysicalAddress);
                Hashtable.Add("@PropertyCity", reportInfo.FTR_CityPropInfo);
                Hashtable.Add("@PropertyState", reportInfo.FTR_StatePropInfo);
                Hashtable.Add("@PropertyZipCode", reportInfo.FTR_ZipPropInfo);
                Hashtable.Add("@propertyType", reportInfo.FTR_PropertyType);
                Hashtable.Add("@OtherPropertyType", reportInfo.FTR_OtherPropertyType);
                Hashtable.Add("@IRSIndustryType", reportInfo.FTR_IRSIndustryType);
                Hashtable.Add("@NoOfUnits", reportInfo.FTR_NoOfUnits);
                Hashtable.Add("@BuildingDescription", reportInfo.FTR_BuildingDescription);
                Hashtable.Add("@ParkingDescription", reportInfo.FTR_ParkingDescription);
                Hashtable.Add("@SiteLocation", reportInfo.FTR_SiteLocation);
                Hashtable.Add("@SiteDescription", reportInfo.FTR_SiteDescription);
                Hashtable.Add("@CountyParish", reportInfo.FTR_CountryorParish);
                Hashtable.Add("@Tracks", reportInfo.FTR_Tracks);
                Hashtable.Add("@Source", reportInfo.FTR_Source);
                Hashtable.Add("@AccountNumberPID", reportInfo.FTR_AccountNumber);
                Hashtable.Add("@LandAreaInSqFt", reportInfo.FTR_LandAreaSqft);
                Hashtable.Add("@LandAreaInAcres", reportInfo.FTR_LandAreaAcres);
                Hashtable.Add("@BuildingAreaInSqFt", reportInfo.FTR_BuildingAreaSqft);
                Hashtable.Add("@YearBuilt", reportInfo.FTR_YearBuilt);

                var propInfoCount = _AdoConn.ExecuteNonQuery("FTRRW_PropertyInformation_IU", CommandType.StoredProcedure, Hashtable, "testspartaxxdb");

                _logger.Info("---------SavePropertyInformation()-- Ends ------------");

                return propInfoCount;
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------SavePropertyInformation()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                return 0;
            }
        }

        public int SaveFloodInformation(DetailedReportWriter reportInfo)
        {
            try
            {
                _logger.Info("---------SaveFloodInformation()-- Starts ------------");

                Hashtable Hashtable = new Hashtable();
                Hashtable.Add("@UserID", reportInfo.FTR_UserID);
                Hashtable.Add("@AddressId", reportInfo.FTR_AddressID);
                Hashtable.Add("@FloodMapPanel", reportInfo.FTR_FloodMapPanel);
                Hashtable.Add("@FloodMapDate", reportInfo.FTR_FloodMapdate);
                Hashtable.Add("@FloodMapZone", reportInfo.FTR_FloodMapZone);
                Hashtable.Add("@FloodZoneDescription", reportInfo.FTR_FloodZoneDescription);

                var floodInfoCount = _AdoConn.ExecuteNonQuery("FTRRW_FloodInformation_IU", CommandType.StoredProcedure, Hashtable, "testspartaxxdb");

                _logger.Info("---------SaveFloodInformation()-- Ends ------------");

                return floodInfoCount;
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------SaveFloodInformation()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                return 0;
            }
        }

        public int SaveOwnershipHistoryAndDetails(DetailedReportWriter reportInfo)
        {
            try
            {
                _logger.Info("---------SaveOwnershipHistoryAndDetails()-- Starts ------------");

                Hashtable Hashtable = new Hashtable();
                Hashtable.Add("@UserID", reportInfo.FTR_UserID);
                Hashtable.Add("@AddressId", reportInfo.FTR_AddressID);
                Hashtable.Add("@PriorOwner", reportInfo.FTR_PriorOwner);
                Hashtable.Add("@OwnerofRecord", reportInfo.FTR_OwnerofRecord);
                Hashtable.Add("@PurchasePrice", reportInfo.FTR_PurchasePrice);
                Hashtable.Add("@LandBasics", reportInfo.FTR_LandBasics);
                Hashtable.Add("@Estate", reportInfo.FTR_Estate);
                Hashtable.Add("@CurrentOwnerInformationProvidedBy", reportInfo.FTR_WhoprovidedCurrentOwnerInformation);

                var ownershipCount = _AdoConn.ExecuteNonQuery("FTRRW_OwnershipHistoryDetails_IU", CommandType.StoredProcedure, Hashtable, "testspartaxxdb");

                _logger.Info("---------SaveOwnershipHistoryAndDetails()-- End ------------");

                return ownershipCount;
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------SaveOwnershipHistoryAndDetails()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                return 0;
            }
        }

        public int SavePropertyInformationDocuments(DetailedReportWriter reportInfo)
        {
            try
            {
                _logger.Info("---------SavePropertyInformationDocuments()-- Starts ------------");

                string usrDir = FilesUploadedPath + reportInfo.FTR_AddressID;

                string filePath = string.Empty;

                reportInfo.FTR_AreaMap = GetAbsolutePath(reportInfo.FTR_AreaMap);
                DeleteUnusedFiles(reportInfo.FTR_AreaMap);

                //reportInfo.FTR_FloodMap = GetAbsolutePath(reportInfo.FTR_FloodMap);
                //DeleteUnusedFiles(reportInfo.FTR_FloodMap);

                //reportInfo.FTR_GISMap = GetAbsolutePath(reportInfo.FTR_GISMap);
                //DeleteUnusedFiles(reportInfo.FTR_GISMap);

                //reportInfo.FTR_TaxRecord = GetAbsolutePath(reportInfo.FTR_TaxRecord);
                //DeleteUnusedFiles(reportInfo.FTR_TaxRecord);

                Hashtable Hashtable = new Hashtable();
                Hashtable.Add("@UserID", reportInfo.FTR_UserID);
                Hashtable.Add("@AddressId", reportInfo.FTR_AddressID);

                Hashtable.Add("@AreaMapName", reportInfo.FTR_AreaMapName);
                Hashtable.Add("@AreaMap", reportInfo.FTR_AreaMap);

                //Hashtable.Add("@FloodMapName", reportInfo.FTR_FloodMapName);
                //Hashtable.Add("@FloodMap", reportInfo.FTR_FloodMap);

                //Hashtable.Add("@GISMapName", reportInfo.FTR_GISMapName);
                //Hashtable.Add("@GISMap", reportInfo.FTR_GISMap);

                //Hashtable.Add("@TaxRecordName", reportInfo.FTR_TaxRecordName);
                //Hashtable.Add("@TaxRecord", reportInfo.FTR_MultiTaxRecord);

                if (!string.IsNullOrEmpty(reportInfo.FTR_MultiTaxRecord))
                {
                    List<TaxRecordInfo> taxRecords = JsonConvert.DeserializeObject<List<TaxRecordInfo>>(reportInfo.FTR_MultiTaxRecord);
                    taxRecords.ForEach(s => s.TaxRecordSrc = GetAbsolutePath(s.TaxRecordSrc));
                    reportInfo.FTR_MultiTaxRecord = JsonConvert.SerializeObject(taxRecords);
                    DeleteUnusedTaxRecordFiles(reportInfo.FTR_MultiTaxRecord);
                }

                Hashtable.Add("@MultiTaxRecord", reportInfo.FTR_MultiTaxRecord);

                if (!string.IsNullOrEmpty(reportInfo.FTR_MultiGISMap))
                {
                    List<GISMapInfo> gisMaps = JsonConvert.DeserializeObject<List<GISMapInfo>>(reportInfo.FTR_MultiGISMap);
                    gisMaps.ForEach(s => s.GISMapSrc = GetAbsolutePath(s.GISMapSrc));
                    reportInfo.FTR_MultiGISMap = JsonConvert.SerializeObject(gisMaps);
                    DeleteUnusedGISMapFiles(reportInfo.FTR_MultiGISMap);
                }

                Hashtable.Add("@MultiGISMap", reportInfo.FTR_MultiGISMap);

                if (!string.IsNullOrEmpty(reportInfo.FTR_MultiFloodMap))
                {
                    List<FloodMapInfo> floodMaps = JsonConvert.DeserializeObject<List<FloodMapInfo>>(reportInfo.FTR_MultiFloodMap);
                    floodMaps.ForEach(s => s.FloodMapSrc = GetAbsolutePath(s.FloodMapSrc));
                    reportInfo.FTR_MultiFloodMap = JsonConvert.SerializeObject(floodMaps);
                    DeleteUnusedFloodMapFiles(reportInfo.FTR_MultiFloodMap);
                }

                Hashtable.Add("@MultiFloodMap", reportInfo.FTR_MultiFloodMap);

                if (!string.IsNullOrEmpty(reportInfo.FTR_MultipleExcel))
                {
                    List<ExcelInfo> excels = JsonConvert.DeserializeObject<List<ExcelInfo>>(reportInfo.FTR_MultipleExcel);
                    excels.ForEach(s => s.ExcelSrc = GetAbsolutePath(s.ExcelSrc));
                    reportInfo.FTR_MultipleExcel = JsonConvert.SerializeObject(excels);
                    DeleteUnusedExcelFiles(reportInfo.FTR_MultipleExcel);
                }

                Hashtable.Add("@MultipleExcel", reportInfo.FTR_MultipleExcel);

                var propInfoDocCount = _AdoConn.ExecuteNonQuery("FTRRW_PropertyInformationDocuments_IU", CommandType.StoredProcedure, Hashtable, "testspartaxxdb");

                _logger.Info("---------SavePropertyInformationDocuments()-- Ends ------------");

                return propInfoDocCount;
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------SavePropertyInformationDocuments()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                return 0;
            }
        }

        private string GetAbsolutePath(string path)
        {
            try
            {
                if (!string.IsNullOrEmpty(path))
                    return new Uri(path).AbsolutePath;
                else
                    return string.Empty;
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------GetAbsolutePath()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                throw ex;
            }
        }

        public void SaveDocuments(ref string filePath, string base64Str)
        {
            try
            {
                _logger.Info("---------SaveDocuments()-- Starts ------------");

                if (base64Str != null && base64Str != "")
                {
                    string addrIDPath = Directory.GetParent(Path.GetDirectoryName(filePath)).FullName;

                    if (!Directory.Exists(addrIDPath))
                    {
                        Directory.CreateDirectory(addrIDPath);
                    }

                    string FileTypePath = Path.GetDirectoryName(filePath);

                    if (!Directory.Exists(FileTypePath))
                    {
                        Directory.CreateDirectory(FileTypePath);
                    }

                    DirectoryInfo dir = new DirectoryInfo(FileTypePath);
                    foreach (FileInfo file in dir.GetFiles()) file.Delete();

                    string FileType = Path.GetFileName(Path.GetDirectoryName(filePath));

                    string extn = Path.GetExtension(filePath);

                    string fileName = string.Format("{0}_{1}{2}"
                        , Path.GetFileNameWithoutExtension(filePath)
                        , DateTime.Now.ToString("yyyymmddhhmmssfff")
                        , extn);

                    string fullFilePath = string.Format("{0}\\{1}", FileTypePath, fileName);

                    byte[] byteArr = GetBytesFromBase64String(base64Str);

                    filePath = "";

                    if (byteArr != null)
                    {
                        File.WriteAllBytes(fullFilePath, byteArr);
                        filePath = fullFilePath;
                    }
                }

                _logger.Info("---------SaveDocuments()-- Ends ------------");
            }
            catch (Exception ex)
            {
                filePath = "";
                _logger.Error("Error:------SaveDocuments()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
            }
        }

        public DetailedReportWriter GetDetailedReportWriter(DetailedReportWriter reportInfo)
        {
            _logger.Info("---------GetDetailedReportWriter()-- Starts ------------");

            DetailedReportWriter reportInfoOutput = new DetailedReportWriter();

            try
            {
                Hashtable reportInfoHashtable = new Hashtable();
                reportInfoHashtable.Add("@UserID", reportInfo.FTR_UserID);
                reportInfoHashtable.Add("@AddressId", reportInfo.FTR_AddressID);

                DataSet dt = _AdoConn.GetDataSetResults("FTRRW_GetDetailedReportWriter", CommandType.StoredProcedure, reportInfoHashtable, "testspartaxxdb");

                string base64Str = "";

                if (dt != null && dt.Tables.Count == 11)
                {
                    #region DetailedReport
                    if (dt.Tables[0].Rows.Count > 0)
                    {
                        var items = dt.Tables[0].AsEnumerable().FirstOrDefault();

                        if (items != null)
                        {
                            #region GetReportInformation
                            reportInfoOutput.FTR_UserID = items.Field<int>("UserID");
                            reportInfoOutput.FTR_AddressID = items.Field<int>("AddressId");
                            reportInfoOutput.FTR_JobNumber = items.Field<string>("JobNumber");
                            reportInfoOutput.FTR_DateOfReport = items.Field<DateTime?>("DateOfReport") == null ? null :
                                items.Field<DateTime?>("DateOfReport").Value.ToString("MM-dd-yyyy");
                            reportInfoOutput.FTR_DateofSiteVisit = items.Field<DateTime?>("DateOfSitevisit") == null ? null :
                                items.Field<DateTime?>("DateOfSitevisit").Value.ToString("MM-dd-yyyy");
                            reportInfoOutput.FTR_PrimaryEffectiveDate = items.Field<DateTime?>("PrimaryEffectiveDate") == null ? null :
                                items.Field<DateTime?>("PrimaryEffectiveDate").Value.ToString("MM-dd-yyyy");
                            reportInfoOutput.FTR_EffectiveDates = items.Field<string>("EffectiveDates");

                            reportInfoOutput.InvoiceEngagementLetterPath = items.Field<string>("InvoiceEngagementLetter");
                            reportInfoOutput.FTR_InvoiceEngagementLetter = items.Field<string>("InvoiceEngagementLetter");
                            //fileprepapps01:9001
                            if (URLLink.Contains("ftr.poconnor.com"))
                            {
                                reportInfoOutput.FTR_InvoiceEngagementLetter = !string.IsNullOrEmpty(reportInfoOutput.FTR_InvoiceEngagementLetter)
                                                                               ? GetHostPath(reportInfoOutput.FTR_InvoiceEngagementLetter)
                                                                               : "";
                            }
                            else
                            {
                                reportInfoOutput.FTR_InvoiceEngagementLetter = !string.IsNullOrEmpty(reportInfoOutput.FTR_InvoiceEngagementLetter)
                                                                           ? string.Format("{0}{1}", URLLink, reportInfoOutput.FTR_InvoiceEngagementLetter)
                                                                           : "";
                            }
                            reportInfoOutput.FTR_InvoiceEngagementLetterName = items.Field<string>("InvoiceEngagementLetterName");

                            reportInfoOutput.FTR_ReportFormat = items.Field<int?>("ReportFormat");
                            reportInfoOutput.FTR_ReportType = items.Field<int?>("ReportType");
                            reportInfoOutput.FTR_TIYear = items.Field<int?>("TIYear");

                            #endregion

                            #region GetClientInformation
                            reportInfoOutput.FTR_FirstName01 = items.Field<string>("FirstName1");
                            reportInfoOutput.FTR_LastName01 = items.Field<string>("LastName1");
                            reportInfoOutput.FTR_Salution01 = items.Field<int?>("Salutation01");
                            reportInfoOutput.FTR_SalutationName01 = items.Field<string>("SalutationName01");
                            reportInfoOutput.FTR_FirstName02 = items.Field<string>("FirstName2");
                            reportInfoOutput.FTR_LastName02 = items.Field<string>("LastName2");
                            reportInfoOutput.FTR_Salution02 = items.Field<int?>("Salutation02");
                            reportInfoOutput.FTR_SalutationName02 = items.Field<string>("SalutationName02");
                            reportInfoOutput.FTR_Company = items.Field<string>("Company");
                            reportInfoOutput.FTR_PointofContact = items.Field<string>("PointOfContact");
                            reportInfoOutput.FTR_PointofContactAccompanied = items.Field<string>("PointOfContactAccompaniedAppraiser");
                            reportInfoOutput.FTR_Address = items.Field<string>("Address");
                            reportInfoOutput.FTR_City = items.Field<int?>("ClientInfoCity");
                            reportInfoOutput.FTR_ClientCityName = items.Field<string>("ClientCityName");
                            reportInfoOutput.FTR_State = items.Field<int?>("ClientInfoState") == null ? 0 :
                                                    items.Field<int?>("ClientInfoState").Value;
                            reportInfoOutput.FTR_ClientStateName = items.Field<string>("ClientStateName");
                            reportInfoOutput.FTR_Zip = items.Field<int?>("ClientInfoZipCode");
                            reportInfoOutput.FTR_SalesPerson = items.Field<string>("SalesPerson");
                            reportInfoOutput.FTR_ProposalID = items.Field<string>("ProposalID");
                            reportInfoOutput.FTR_NewProposalID = items.Field<string>("NewProposalId");
                            #endregion

                            #region GetAppraiserInformation
                            reportInfoOutput.FTR_AppraiserName = items.Field<string>("Appraiser");
                            reportInfoOutput.FTR_Appraiser = items.Field<string>("AppraiserName");//Dropdown
                            reportInfoOutput.FTR_AppraiserState = items.Field<string>("AppraiserState");//Dropdown
                            reportInfoOutput.FTR_AppraiserTitle = items.Field<string>("AppraiserTitle");
                            reportInfoOutput.FTR_AppraiserVistedthesite = items.Field<int?>("AppraiserVisitedSite") == null ? 0 :
                                                                    items.Field<int?>("AppraiserVisitedSite").Value;
                            reportInfoOutput.FTR_AppraiserLicenseNumber = items.Field<string>("AppraiserLicenseNumber");

                            reportInfoOutput.FTR_AppraiserLicenseCopy = items.Field<string>("AppraiserLicenceCopy");
                            reportInfoOutput.FTR_AppraiserLicenseCopy = !string.IsNullOrEmpty(reportInfoOutput.FTR_AppraiserLicenseCopy)
                                                                        ? GetHostPath(reportInfoOutput.FTR_AppraiserLicenseCopy)
                                                                        : "";
                            reportInfoOutput.FTR_AppraiserLicenseCopyPath = items.Field<string>("AppraiserLicenceCopy");
                            reportInfoOutput.FTR_AppraiserLicenseCopyName = items.Field<string>("AppraiserLicenceCopyName");

                            reportInfoOutput.FTR_AppraiserCredentials = items.Field<string>("AppraiserCredentials");
                            reportInfoOutput.FTR_AppraiserCredentials = !string.IsNullOrEmpty(reportInfoOutput.FTR_AppraiserCredentials)
                                                                        ? GetHostPath(reportInfoOutput.FTR_AppraiserCredentials)
                                                                        : "";
                            reportInfoOutput.FTR_AppraiserCredentialsPath = items.Field<string>("AppraiserCredentials");
                            reportInfoOutput.FTR_AppraiserCredentialsName = items.Field<string>("AppraiserCredentialsName");

                            reportInfoOutput.FTR_CostSegregationSpecialist = items.Field<string>("CostSegregationSpecialist");
                            reportInfoOutput.FTR_OtherCostSegregationSpecialist = items.Field<string>("OtherCostSegregationSpecialist");

                            #endregion

                            #region GetReviewerInformation
                            //reportInfoOutput.FTR_Reviewer = items.Field<string>("Reviewer");
                            //reportInfoOutput.FTR_ReviewerTitle = items.Field<string>("ReviewerTitle");
                            //reportInfoOutput.FTR_ReviewerLicenseNumber = items.Field<string>("ReviewerLicenseNumber");
                            //reportInfoOutput.FTR_SiteVisitedPersonName = items.Field<string>("SiteVisitedPersonName");
                            //reportInfoOutput.FTR_AppraiserProvidedAssistance = items.Field<string>("AppraiserProvidedAssistance");
                            #endregion

                            #region GetPropertyInformation
                            reportInfoOutput.FTR_PropertyName = items.Field<string>("PropertyName");
                            reportInfoOutput.FTR_NoOfUnits = items.Field<int?>("NoOfUnits") == null ? 0 :
                                                        items.Field<int?>("NoOfUnits").Value;
                            reportInfoOutput.FTR_BuildingDescription = items.Field<string>("BuildingDescription");
                            reportInfoOutput.FTR_ParkingDescription = items.Field<string>("ParkingDescription");
                            reportInfoOutput.FTR_SiteLocation = items.Field<string>("SiteLocation");
                            reportInfoOutput.FTR_SiteDescription = items.Field<string>("SiteDescription");
                            reportInfoOutput.FTR_CountryorParish = items.Field<string>("CountyParish");
                            reportInfoOutput.FTR_Tracks = items.Field<string>("Tracks");
                            reportInfoOutput.FTR_Source = items.Field<string>("Source");
                            reportInfoOutput.FTR_AccountNumber = items.Field<string>("AccountNumberPID");
                            reportInfoOutput.FTR_LandAreaSqft = items.Field<double?>("LandAreaInSqFt");
                            reportInfoOutput.FTR_LandAreaAcres = items.Field<double?>("LandAreaInAcres");
                            reportInfoOutput.FTR_BuildingAreaSqft = items.Field<double?>("BuildingAreaInSqFt");
                            reportInfoOutput.FTR_YearBuilt = items.Field<int?>("YearBuilt");
                            reportInfoOutput.FTR_PropertyType = items.Field<int?>("PropertyType") == null ? 0 :
                                                    items.Field<int?>("PropertyType").Value;
                            reportInfoOutput.FTR_IRSIndustryType = items.Field<int?>("IRSIndustryType") == null ? 0 :
                                                    items.Field<int?>("IRSIndustryType").Value;
                            reportInfoOutput.FTR_OtherPropertyType = items.Field<string>("OtherPropertyType");
                            reportInfoOutput.FTR_StatePropInfo = items.Field<int?>("PropInfoState") == null ? 0 :
                                                        items.Field<int?>("PropInfoState").Value;
                            reportInfoOutput.FTR_PropertyTypeName = items.Field<string>("PropertyTypeName");
                            reportInfoOutput.FTR_PropertyTypeNameForReport = items.Field<string>("PropertyTypeNameForReport");
                            reportInfoOutput.FTR_PropStateName = items.Field<string>("PropStateName");
                            reportInfoOutput.FTR_PropertyTaxState = items.Field<string>("PropertyTaxState");
                            reportInfoOutput.FTR_PropCityName = items.Field<string>("PropCityName");
                            reportInfoOutput.FTR_PhysicalAddress = items.Field<string>("PhysicalAddress");
                            reportInfoOutput.FTR_CityPropInfo = items.Field<int?>("PropInfoCity");
                            reportInfoOutput.FTR_ZipPropInfo = items.Field<string>("PropInfoZipCode");
                            #endregion

                            #region GetFloodInformation
                            reportInfoOutput.FTR_FloodMapPanel = items.Field<string>("FloodMapPanel");
                            reportInfoOutput.FTR_FloodMapdate = items.Field<DateTime?>("FloodMapDate") == null ? null :
                                                            items.Field<DateTime?>("FloodMapDate").Value.ToString("MM-dd-yyyy");
                            reportInfoOutput.FTR_FloodMapZone = items.Field<int?>("FloodMapZone") == null ? 0 :
                                                            items.Field<int?>("FloodMapZone").Value;
                            reportInfoOutput.FTR_FloodMapZoneName = items.Field<string>("FloodMapZoneName");
                            reportInfoOutput.FTR_FloodZoneDescription = items.Field<string>("FloodZoneDescription");
                            reportInfoOutput.FTR_FloodZoneDescriptionName = items.Field<string>("FloodZoneDescriptionName");
                            #endregion

                            #region GetOwnershipHistoryDetails
                            reportInfoOutput.FTR_PriorOwner = items.Field<string>("PriorOwner");
                            reportInfoOutput.FTR_OwnerofRecord = items.Field<string>("OwnerofRecord");
                            reportInfoOutput.FTR_PurchasePrice = items.Field<double?>("PurchasePrice");
                            reportInfoOutput.FTR_LandBasics = items.Field<double?>("LandBasics");
                            reportInfoOutput.FTR_Estate = items.Field<int?>("Estate");
                            reportInfoOutput.FTR_EstateName = items.Field<string>("EstateName");
                            var _cOI = items.Field<string>("CurrentOwnerInformationProvidedBy");
                            reportInfoOutput.FTR_WhoprovidedCurrentOwnerInformation = string.IsNullOrEmpty(_cOI) ? "client" : _cOI;
                            #endregion

                            #region GetPropertyInformationDocuments
                            reportInfoOutput.FTR_AreaMap = items.Field<string>("AreaMap");
                            reportInfoOutput.FTR_AreaMap = GetHostPath(reportInfoOutput.FTR_AreaMap);

                            reportInfoOutput.FTR_AreaMapPath = items.Field<string>("AreaMap");
                            reportInfoOutput.FTR_AreaMapName = items.Field<string>("AreaMapName");

                            //reportInfoOutput.FTR_FloodMap = items.Field<string>("FloodMap");
                            //reportInfoOutput.FTR_FloodMap = GetHostPath(reportInfoOutput.FTR_FloodMap);

                            //reportInfoOutput.FTR_FloodMapPath = items.Field<string>("FloodMap");
                            //reportInfoOutput.FTR_FloodMapName = items.Field<string>("FloodMapName");

                            //reportInfoOutput.FTR_GISMap = items.Field<string>("GISMap");
                            //reportInfoOutput.FTR_GISMap = GetHostPath(reportInfoOutput.FTR_GISMap);

                            //reportInfoOutput.FTR_GISMapPath = items.Field<string>("GISMap");
                            //reportInfoOutput.FTR_GISMapName = items.Field<string>("GISMapName");

                            //reportInfoOutput.FTR_TaxRecord = items.Field<string>("TaxRecord");
                            //reportInfoOutput.FTR_TaxRecord = GetHostPath(reportInfoOutput.FTR_TaxRecord);

                            //reportInfoOutput.FTR_TaxRecordPath = items.Field<string>("TaxRecord");
                            //reportInfoOutput.FTR_TaxRecordName = items.Field<string>("TaxRecordName");

                            reportInfoOutput.FTR_TaxRecordPath = items.Field<string>("MultiTaxRecord");
                            reportInfoOutput.FTR_MultiTaxRecord = items.Field<string>("MultiTaxRecord");
                            _logger.Info("reportInfoOutput.FTR_MultiTaxRecord : " + reportInfoOutput.FTR_MultiTaxRecord);
                            if (!string.IsNullOrEmpty(reportInfoOutput.FTR_MultiTaxRecord))
                            {
                                List<TaxRecordInfo> taxRecords = JsonConvert.DeserializeObject<List<TaxRecordInfo>>(reportInfoOutput.FTR_MultiTaxRecord);
                                taxRecords.ForEach(s => s.TaxRecordSrc = GetHostPath(s.TaxRecordSrc));
                                reportInfoOutput.FTR_MultiTaxRecord = JsonConvert.SerializeObject(taxRecords);
                            }

                            reportInfoOutput.FTR_GISMapsPath = items.Field<string>("MultiGISMap");
                            reportInfoOutput.FTR_MultiGISMap = items.Field<string>("MultiGISMap");
                            _logger.Info("reportInfoOutput.FTR_MultiGISMap : " + reportInfoOutput.FTR_MultiGISMap);
                            if (!string.IsNullOrEmpty(reportInfoOutput.FTR_MultiGISMap))
                            {
                                List<GISMapInfo> gisMaps = JsonConvert.DeserializeObject<List<GISMapInfo>>(reportInfoOutput.FTR_MultiGISMap);
                                gisMaps.ForEach(s => s.GISMapSrc = GetHostPath(s.GISMapSrc));
                                reportInfoOutput.FTR_MultiGISMap = JsonConvert.SerializeObject(gisMaps);
                            }

                            reportInfoOutput.FTR_FloodMapsPath = items.Field<string>("MultiFloodMap");
                            reportInfoOutput.FTR_MultiFloodMap = items.Field<string>("MultiFloodMap");
                            _logger.Info("reportInfoOutput.FTR_MultiFloodMap : " + reportInfoOutput.FTR_MultiFloodMap);
                            if (!string.IsNullOrEmpty(reportInfoOutput.FTR_MultiFloodMap))
                            {
                                List<FloodMapInfo> floodMaps = JsonConvert.DeserializeObject<List<FloodMapInfo>>(reportInfoOutput.FTR_MultiFloodMap);
                                floodMaps.ForEach(s => s.FloodMapSrc = GetHostPath(s.FloodMapSrc));
                                reportInfoOutput.FTR_MultiFloodMap = JsonConvert.SerializeObject(floodMaps);
                            }

                            reportInfoOutput.FTR_MultipleExcelPath = items.Field<string>("MultipleExcel");
                            reportInfoOutput.FTR_MultipleExcel = items.Field<string>("MultipleExcel");
                            _logger.Info("reportInfoOutput.FTR_MultipleExcel : " + reportInfoOutput.FTR_MultipleExcel);
                            if (!string.IsNullOrEmpty(reportInfoOutput.FTR_MultipleExcel))
                            {
                                List<ExcelInfo> excel = JsonConvert.DeserializeObject<List<ExcelInfo>>(reportInfoOutput.FTR_MultipleExcel);
                                excel.ForEach(s => s.ExcelSrc = GetHostPath(s.ExcelSrc));
                                reportInfoOutput.FTR_MultipleExcel = JsonConvert.SerializeObject(excel);
                            }

                            #endregion

                            #region GetPhotos
                            reportInfoOutput.FTR_MainPhotos = items.Field<string>("OtherPhotoDetails");

                            if (reportInfoOutput.FTR_MainPhotos != null)
                            {
                                List<PhotoInfo> mainPhotos = JsonConvert.DeserializeObject<List<PhotoInfo>>(reportInfoOutput.FTR_MainPhotos);

                                for (var i = 0; i < mainPhotos.Count; i++)
                                {
                                    if (mainPhotos[i].Photo != null && mainPhotos[i].Photo != "")
                                    {
                                        _logger.Info("mainPhotos[i].Photo : " + mainPhotos[i].Photo);

                                        string _filePath = URLLink + mainPhotos[i].Photo;
                                        string _photoPath = mainPhotos[i].Photo;

                                        _logger.Info("_filePath : " + _filePath);
                                        _logger.Info("_photoPath : " + _photoPath);

                                        //fileprepapps01:9001
                                        if (!URLLink.Contains("ftr.poconnor.com"))
                                        {
                                            if (mainPhotos[i].Photo.Contains(FTRRW_API))
                                            {
                                                _photoPath = mainPhotos[i].Photo.Replace(FTRRW_API, "");
                                            }
                                            else if (mainPhotos[i].Photo.Contains(FTR_WebAPI))
                                            {
                                                _photoPath = mainPhotos[i].Photo.Replace(FTR_WebAPI, "");
                                            }
                                            else if (mainPhotos[i].Photo.Contains(FTRRW_API_UAT))
                                            {
                                                _photoPath = mainPhotos[i].Photo.Replace(FTRRW_API_UAT, "");
                                            }
                                        }

                                        mainPhotos[i].PhotoBasePath = _photoPath;
                                        mainPhotos[i].PhotoPath = _filePath;

                                        _logger.Info("mainPhotos[i].PhotoBasePath : " + mainPhotos[i].PhotoBasePath);
                                        _logger.Info("mainPhotos[i].PhotoPath : " + mainPhotos[i].PhotoPath);

                                        if (reportInfo.ToGenerateReport)
                                        {
                                            base64Str = "";
                                            //fileprepapps01:9001
                                            if (_filePath.Contains("ftr.poconnor.com"))
                                            {
                                                if (_filePath.Contains(FTRRW_API))
                                                {
                                                    _photoPath = _photoPath.Replace(FTRRW_API, "");
                                                }
                                                else if (_filePath.Contains(FTR_WebAPI))
                                                {
                                                    _photoPath = _photoPath.Replace(FTR_WebAPI, "");
                                                }
                                                else if (_filePath.Contains(FTRRW_API_UAT))
                                                {
                                                    _photoPath = _photoPath.Replace(FTRRW_API_UAT, "");
                                                }
                                            }

                                            string _PgPath = string.Format("{0}{1}", MainPath, _photoPath);
                                            _logger.Info("ToGenerateReport::_PgPath : " + _PgPath);
                                            GetDocuments(_PgPath, out base64Str);
                                            mainPhotos[i].Photo = base64Str;
                                        }
                                    }
                                }

                                reportInfoOutput.FTR_MainPhotos = JsonConvert.SerializeObject(mainPhotos);
                            }
                            #endregion

                            #region GetExcelData

                            reportInfoOutput.FTR_AssetClassLife = items.Field<double?>("AssetClassLife") == null ? 0 : items.Field<double>("AssetClassLife");
                            //reportInfoOutput.FTR_Exchange = items.Field<string>("IsExchange1031");
                            reportInfoOutput.FTR_Region = items.Field<string>("Region");
                            reportInfoOutput.FTR_LocalMultiplier = items.Field<double?>("LocalMultiplier") == null ? 0 : items.Field<double>("LocalMultiplier");
                            reportInfoOutput.FTR_RCNFactor = items.Field<double?>("RCNFactor") == null ? 0 : items.Field<double>("RCNFactor");
                            reportInfoOutput.FTR_TotalnumberofFloors = items.Field<int?>("TotalNumberOfFloors") == null ? 0 : items.Field<int>("TotalNumberOfFloors");
                            reportInfoOutput.FTR_BuildingFootprint = items.Field<double?>("BuildingFootprint");
                            reportInfoOutput.FTR_Garagefootprint = items.Field<double?>("GarageFootprint");
                            reportInfoOutput.FTR_ClubhouseLeasingOfficeFootprint = items.Field<double?>("ClubhouseLeasingOfficeFootprint");
                            reportInfoOutput.FTR_UndevelopedLand = items.Field<double?>("UndevelopedLand");
                            reportInfoOutput.FiveYearDepreciationItems = items.Field<string>("FiveYearDepreciationItems");
                            reportInfoOutput.SevenYearDepreciationItems = items.Field<string>("SevenYearDepreciationItems");
                            reportInfoOutput.FifteenYearDepreciationItems = items.Field<string>("FifteenYearDepreciationItems");
                            reportInfoOutput.ThirtyNineYearDepreciationItems = items.Field<string>("ThirtyNineYearDepreciationItems");
                            if (dt.Tables[0].Columns.Contains("TI_ExcelData"))
                                reportInfoOutput.TI_ExcelData = items.Field<string>("TI_ExcelData");
                            reportInfoOutput.FTR_UnHideFormatChk = items.Field<bool?>("UnHideFormatChk") == null ? false : items.Field<bool>("UnHideFormatChk");
                            reportInfoOutput.FTR_ReviewFormatChk = items.Field<bool?>("ReviewFormatChk") == null ? false : items.Field<bool>("ReviewFormatChk");
                            reportInfoOutput.FTR_ClientFormatChk = items.Field<bool?>("ClientFormatChk") == null ? false : items.Field<bool>("ClientFormatChk");
                            reportInfoOutput.FTR_ClientCopyChk = items.Field<bool?>("ClientCopyChk") == null ? false : items.Field<bool>("ClientCopyChk");

                            int _rptType = reportInfoOutput.FTR_ReportType == (int)ReportType.AcquisitionPlusTI ? 1 : (int)reportInfoOutput.FTR_ReportType;

                            string ExcelTemplatePath = GetExcelTemplateByReportType(_rptType);

                            string FileName = reportInfoOutput.FTR_JobNumber;
                            string Extension = Path.GetExtension(ExcelTemplatePath);

                            string FileCategory = _rptType == (int)ReportType.TenantImprovement ? "TIExcel" : "excel";

                            string _addrPath = _Path + reportInfoOutput.FTR_AddressID + "\\" + FileCategory;

                            if (!Directory.Exists(_addrPath))
                            {
                                Directory.CreateDirectory(_addrPath);
                            }

                            string _templateName = Path.GetFileNameWithoutExtension(ExcelTemplatePath);

                            string excFileName = FileName + "_" + _templateName + Extension;

                            string _excelPath = _addrPath + "\\" + excFileName;

                            string _urlPath = string.Format("{0}/{1}/{2}/{3}", _APILink, reportInfoOutput.FTR_AddressID, FileCategory, excFileName);

                            reportInfoOutput.FTR_ExcelUpload = File.Exists(_excelPath) ? _urlPath : "";
                            reportInfoOutput.FTR_ExcelUploadName = excFileName;

                            #region TI

                            reportInfoOutput.FTR_TIExcelUpload = "";
                            if (reportInfoOutput.FTR_ReportType == (int)ReportType.AcquisitionPlusTI)
                            {
                                string TIFileCategory = "TIExcel";
                                string ExcelTemplatePathTI = GetExcelTemplateByReportType(0);
                                string _cate = reportInfoOutput.FTR_AddressID + "//" + TIFileCategory;
                                string _addrPathTI = _Path + _cate;

                                if (!Directory.Exists(_addrPathTI))
                                {
                                    Directory.CreateDirectory(_addrPathTI);
                                }

                                string _templateNameTI = Path.GetFileNameWithoutExtension(ExcelTemplatePathTI);

                                string excFileNameTI = FileName + "_" + _templateNameTI + Extension;

                                string _excelPathTI = _addrPathTI + "//" + excFileNameTI;

                                string _urlPathTI = string.Format("{0}/{1}/{2}", _APILink, _cate, excFileNameTI);

                                reportInfoOutput.FTR_TIExcelUpload = File.Exists(_excelPathTI) ? _urlPathTI : "";
                                reportInfoOutput.FTR_TIExcelUploadName = excFileNameTI;
                            }
                            #endregion

                            #endregion

                            #region ForReports
                            reportInfoOutput.FinalReportName = string.Format("{0}, {1}, {2}",
                                reportInfoOutput.FTR_PhysicalAddress, reportInfoOutput.FTR_PropCityName, reportInfoOutput.FTR_PropertyTaxState);

                            reportInfoOutput.PhysicalLocationAddress = string.Format("{0}, {1}, {2} {3}",
                                reportInfoOutput.FTR_PhysicalAddress, reportInfoOutput.FTR_PropCityName, reportInfoOutput.FTR_PropStateName, reportInfoOutput.FTR_ZipPropInfo);

                            reportInfoOutput.PhysicalStateCityZip = string.Format("{0}, {1} {2}",
                                reportInfoOutput.FTR_PropCityName, reportInfoOutput.FTR_PropStateName, reportInfoOutput.FTR_ZipPropInfo);

                            reportInfoOutput.ClientName1 = string.Format("{0} {1} {2}", reportInfoOutput.FTR_SalutationName01, reportInfoOutput.FTR_FirstName01, reportInfoOutput.FTR_LastName01);

                            reportInfoOutput.ClientName2 = string.Format("{0} {1} {2}", reportInfoOutput.FTR_SalutationName02, reportInfoOutput.FTR_FirstName02, reportInfoOutput.FTR_LastName02);

                            reportInfoOutput.ClientFullAddress = string.Format("{0}, {1}, {2} {3}",
                                reportInfoOutput.FTR_Address, reportInfoOutput.FTR_ClientCityName, reportInfoOutput.FTR_ClientStateName, reportInfoOutput.FTR_Zip);

                            reportInfoOutput.ClientNameAddress = string.Format("{0} {1}", reportInfoOutput.ClientName1, reportInfoOutput.ClientFullAddress);

                            reportInfoOutput.FullClientNameAddress = string.Format("{0} {1}", reportInfoOutput.ClientNameAddress, reportInfoOutput.PhysicalLocationAddress);

                            reportInfoOutput.FullAppraiserDetail = string.Format("{0} {1} {2}", reportInfoOutput.FTR_AppraiserName, reportInfoOutput.FTR_AppraiserLicenseNumber, reportInfoOutput.FTR_AppraiserTitle);

                            reportInfoOutput.ClientContactCompany = string.Format("{0} {1} {2}", reportInfoOutput.FTR_SalutationName01, reportInfoOutput.FTR_PointofContact, reportInfoOutput.FTR_Company);
                            #endregion
                        }
                    }
                    #endregion

                    #region Salutations
                    if (dt.Tables[1].Rows.Count > 0)
                    {
                        var myEnumerable = dt.Tables[1].AsEnumerable();

                        reportInfoOutput.AllSalutation = (from items in myEnumerable
                                                          select new Salutation()
                                                          {
                                                              SalutationID = items.Field<int>("ID"),
                                                              SalutationName = items.Field<string>("Salutation")
                                                          }).ToList();
                    }
                    #endregion

                    #region FloodZones
                    if (dt.Tables[2].Rows.Count > 0)
                    {
                        var myEnumerable = dt.Tables[2].AsEnumerable();
                        reportInfoOutput.AllFloodZones = (from items in myEnumerable
                                                          select new FloodZone()
                                                          {
                                                              FloodZoneID = items.Field<int>("ID"),
                                                              FloodZoneName = items.Field<string>("FloodZone")
                                                          }).ToList();

                    }
                    #endregion

                    #region Estates
                    if (dt.Tables[3].Rows.Count > 0)
                    {
                        var myEnumerable = dt.Tables[3].AsEnumerable();
                        reportInfoOutput.AllEstates = (from items in myEnumerable
                                                       select new Estate()
                                                       {
                                                           EstateID = items.Field<int>("ID"),
                                                           EstateName = items.Field<string>("Estate")
                                                       }).ToList();
                    }
                    #endregion

                    #region PropertyTypes
                    if (dt.Tables[4].Rows.Count > 0)
                    {
                        var myEnumerable = dt.Tables[4].AsEnumerable();
                        reportInfoOutput.AllPropertyTypes = (from items in myEnumerable
                                                             select new PropertyType()
                                                             {
                                                                 PropertyTypeID = items.Field<int>("ID"),
                                                                 PropertyTypeName = items.Field<string>("PropertyType")
                                                             }).ToList();
                    }
                    #endregion

                    #region States
                    if (dt.Tables[5].Rows.Count > 0)
                    {
                        var myEnumerable = dt.Tables[5].AsEnumerable();
                        reportInfoOutput.AllStates = (from items in myEnumerable
                                                      select new State()
                                                      {
                                                          StateID = items.Field<int>("ID"),
                                                          StateName = items.Field<string>("State")
                                                      }).ToList();

                    }
                    #endregion                    

                    #region FloodZonesDescription
                    if (dt.Tables[6].Rows.Count > 0)
                    {
                        var myEnumerable = dt.Tables[6].AsEnumerable();
                        reportInfoOutput.AllFloodZoneDescriptions = (from items in myEnumerable
                                                                     select new FloodZoneDescription()
                                                                     {
                                                                         FloodZoneDescriptionID = items.Field<int>("ID"),
                                                                         FloodZoneDescriptionName = items.Field<string>("FloodZoneDescription")
                                                                     }).ToList();
                    }
                    #endregion

                    #region IRSIndustryTypes
                    if (dt.Tables[7].Rows.Count > 0)
                    {
                        var myEnumerable = dt.Tables[7].AsEnumerable();
                        reportInfoOutput.AllIRSIndustryTypes = (from items in myEnumerable
                                                                select new IRSIndustryTypes()
                                                                {
                                                                    IRSIndustryTypeID = items.Field<int>("ID"),
                                                                    IRSIndustryTypeName = items.Field<string>("IRSIndustryType")
                                                                }).ToList();
                    }
                    #endregion

                    #region AppraiserNames
                    if (dt.Tables[8].Rows.Count > 0)
                    {
                        var myEnumerable = dt.Tables[8].AsEnumerable();
                        reportInfoOutput.AllAppraiserNames = (from items in myEnumerable
                                                              select new AppraiserDetails()
                                                              {
                                                                  AppraiserName = items.Field<string>("AppraiserName")
                                                              }).ToList();
                    }
                    #endregion

                    #region ProposalIds
                    if (dt.Tables[9].Rows.Count > 0)
                    {
                        var myEnumerable = dt.Tables[9].AsEnumerable();

                        reportInfoOutput.ProposalIds = myEnumerable.Select(s => s.Field<string>("ProposalId")).ToList();
                    }
                    #endregion

                    #region CostSegregationSpecialists
                    if (dt.Tables[10].Rows.Count > 0)
                    {
                        var myEnumerable = dt.Tables[10].AsEnumerable();

                        reportInfoOutput.AllCostSegregationSpecialist = (from items in myEnumerable
                                                                         select new CostSegregationSpecialists()
                                                                         {
                                                                             CostSegregationSpecialistName = items.Field<string>("CostSegregationSpecialist")
                                                                         }).ToList();
                    }
                    #endregion
                }

                _logger.Info("---------GetDetailedReportWriter()-- Ends ------------");

                return reportInfoOutput;
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------GetDetailedReportWriter()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                return null;
            }
        }

        public string GetExcelTemplateByReportType(int? ReportTy, bool IsTI = false)
        {
            if (IsTI)
            {
                return TenantImprovementTemplatePath;
            }
            else if (ReportTy == (int)ReportType.Acquisition) //|| ReportTy == (int)ReportType.AcquisitionPlusTI)
            {
                return AcquisitionTemplatePath;
            }
            else if (ReportTy == (int)ReportType.NewConstruction)
            {
                return NewConstructionTemplatePath;
            }
            else
            {
                return TenantImprovementTemplatePath;
            }
        }

        private string GetHostPath(string path)
        {
            try
            {
                string _path = !string.IsNullOrEmpty(path)
                               ? string.Format("{0}{1}", URLLink, path)
                               : "";

                return _path;
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------GetHostPath()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                return null;
            }
        }
        public void GetDocuments(string filePath, out string base64Str)
        {
            base64Str = "";

            try
            {
                if (filePath != "" && filePath != null)
                {
                    byte[] resArray = File.ReadAllBytes(filePath);

                    string base64Representation = Convert.ToBase64String(resArray);
                    string extn = GetFileExtensionFromBase64(base64Representation);
                    if (extn != "")
                    {
                        base64Representation = "data:" + extn + ";base64," + base64Representation;

                        base64Str = base64Representation;
                    }
                }
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------GetDocuments()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
            }
        }

        public string GetFileExtensionFromBase64(string base64String)
        {
            try
            {
                var data = base64String.Substring(0, 5);

                switch (data.ToUpper())
                {
                    case "IVBOR":
                        return "image/png";
                    case "/9J/4"://jpeg
                    case "/9J/2":
                    case "UKLGR"://webp
                        return "image/jpeg";
                    case "JVBER":
                        return "application/pdf";
                    //case "AAAAF":
                    //    return "mp4";
                    case "R0lGO":
                        return "image/gif";
                    //case "AAABA":
                    //    return "ico";
                    //case "UMFYI":
                    //    return "rar";
                    //case "E1XYD":
                    //    return "rtf";
                    case "U1PKC":
                        return "text/plain";
                    //case "MQOWM":
                    //case "77U/M":
                    //    return "srt";
                    default:
                        return string.Empty;
                }
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------GetFileExtensionFromBase64()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                return string.Empty;
            }
        }

        public List<BasicInformation> GetAllBasicInformation(string appraiserName, int state)
        {
            _logger.Info("---------GetAllBasicInformation()-- Starts ------------");
            try
            {
                List<BasicInformation> basicInfo = new List<BasicInformation>();

                DataTable dt = new DataTable();
                Hashtable hashtable = new Hashtable();
                hashtable.Add("@type", "SEL");
                hashtable.Add("@AppraiserName", appraiserName);
                hashtable.Add("@State", state);

                dt = _AdoConn.GetDataTableResults("FTRRW_BasicInformation_IDelSel", CommandType.StoredProcedure, hashtable, "testspartaxxdb");
                var myEnumerable = dt.AsEnumerable();
                basicInfo = (from items in myEnumerable
                             select new BasicInformation()
                             {
                                 ID = items.Field<int>("ID"),
                                 AppraiserName = items.Field<string>("AppraiserName"),
                                 LicenseNumber = items.Field<string>("LicenseNumber"),
                                 AppraiserTitle = items.Field<string>("AppraiserTitle"),
                                 ExpiryDate = items.Field<DateTime?>("ExpiryDate") == null ? null : items.Field<DateTime?>("ExpiryDate"),
                                 State = items.Field<int?>("State") == null ? null : items.Field<int?>("State"),
                                 LicenseCopy = items.Field<string>("LicenseCopy"),
                                 LicenseCopyName = items.Field<string>("LicenseCopyName"),
                                 SignatureCopy = items.Field<string>("SignatureCopy"),
                                 SignatureCopyName = items.Field<string>("SignatureCopyName")
                             }).ToList();

                _logger.Info("---------GetAllBasicInformation()-- Ends ------------");
                return basicInfo;
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------GetAllBasicInformation()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                throw ex;
            }
        }

        public List<Salutation> GetAllSalutations()
        {
            _logger.Info("---------GetAllSalutations()-- Starts ------------");
            var obj = new List<Salutation>();
            try
            {
                DataTable dt = new DataTable();
                Hashtable hashtable = new Hashtable();
                dt = _AdoConn.GetDataTableResults("FTRRW_GetAllSalutation", CommandType.StoredProcedure, hashtable, "testspartaxxdb");
                var myEnumerable = dt.AsEnumerable();
                obj = (from items in myEnumerable
                       select new Salutation()
                       {
                           SalutationID = items.Field<int>("ID"),
                           SalutationName = items.Field<string>("Salutation")
                       }).ToList();

                _logger.Info("---------GetAllSalutations()-- Ends ------------");
                return obj;
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------GetAllSalutations()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                return null;
            }
        }

        public List<FloodZone> GetAllFloodZones()
        {
            _logger.Info("---------GetAllFloodZones()-- Starts ------------");
            var obj = new List<FloodZone>();
            try
            {
                DataTable dt = new DataTable();
                Hashtable hashtable = new Hashtable();
                dt = _AdoConn.GetDataTableResults("FTRRW_GetAllFloodZones", CommandType.StoredProcedure, hashtable, "testspartaxxdb");
                var myEnumerable = dt.AsEnumerable();
                obj = (from items in myEnumerable
                       select new FloodZone()
                       {
                           FloodZoneID = items.Field<int>("ID"),
                           FloodZoneName = items.Field<string>("FloodZone")
                       }).ToList();

                _logger.Info("---------GetAllFloodZones()-- Ends ------------");
                return obj;
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------GetAllFloodZones()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                return null;
            }
        }

        public List<Estate> GetAllEstates()
        {
            _logger.Info("---------GetAllEstates()-- Starts ------------");
            var obj = new List<Estate>();
            try
            {
                DataTable dt = new DataTable();
                Hashtable hashtable = new Hashtable();
                dt = _AdoConn.GetDataTableResults("FTRRW_GetAllEstates", CommandType.StoredProcedure, hashtable, "testspartaxxdb");
                var myEnumerable = dt.AsEnumerable();
                obj = (from items in myEnumerable
                       select new Estate()
                       {
                           EstateID = items.Field<int>("ID"),
                           EstateName = items.Field<string>("Estate")
                       }).ToList();

                _logger.Info("---------GetAllEstates()-- Ends ------------");
                return obj;
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------GetAllEstates()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                return null;
            }
        }

        public List<PropertyType> GetAllPropertyTypes()
        {
            _logger.Info("---------GetAllPropertyTypes()-- Starts ------------");

            var obj = new List<PropertyType>();
            try
            {
                DataTable dt = new DataTable();
                Hashtable hashtable = new Hashtable();
                dt = _AdoConn.GetDataTableResults("FTRRW_GetAllPropertyTypes", CommandType.StoredProcedure, hashtable, "testspartaxxdb");
                var myEnumerable = dt.AsEnumerable();
                obj = (from items in myEnumerable
                       select new PropertyType()
                       {
                           PropertyTypeID = items.Field<int>("ID"),
                           PropertyTypeName = items.Field<string>("PropertyType")
                       }).ToList();

                _logger.Info("---------GetAllPropertyTypes()-- Ends ------------");
                return obj;
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------GetAllPropertyTypes()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                return null;
            }
        }

        public List<SalesPerson> GetAllSalesPersons()
        {
            _logger.Info("---------GetAllSalesPersons()-- Starts ------------");

            var obj = new List<SalesPerson>();
            try
            {
                DataTable dt = new DataTable();
                Hashtable hashtable = new Hashtable();
                dt = _AdoConn.GetDataTableResults("FTRRW_GetAllSalesPersons", CommandType.StoredProcedure, hashtable, "testspartaxxdb");
                var myEnumerable = dt.AsEnumerable();
                obj = (from items in myEnumerable
                       select new SalesPerson()
                       {
                           SalesPersonID = items.Field<int>("ID"),
                           SalesPersonName = items.Field<string>("SalesPerson")
                       }).ToList();

                _logger.Info("---------GetAllSalesPersons()-- Ends ------------");
                return obj;
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------GetAllSalesPersons()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                return null;
            }
        }

        public List<State> GetAllStates()
        {
            _logger.Info("---------GetAllStates()-- Starts ------------");

            var obj = new List<State>();
            try
            {
                DataTable dt = new DataTable();
                Hashtable hashtable = new Hashtable();
                dt = _AdoConn.GetDataTableResults("FTRRW_GetAllStates", CommandType.StoredProcedure, hashtable, "testspartaxxdb");
                var myEnumerable = dt.AsEnumerable();
                obj = (from items in myEnumerable
                       select new State()
                       {
                           StateID = items.Field<int>("ID"),
                           StateName = items.Field<string>("State")
                       }).ToList();

                _logger.Info("---------GetAllStates()-- Ends ------------");
                return obj;
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------GetAllStates()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                return null;
            }
        }

        public List<State> GetStatebyCity(int stateId)
        {
            _logger.Info("---------GetStatebyCity()-- Starts ------------");

            var obj = new List<State>();
            try
            {
                DataTable dt = new DataTable();
                Hashtable hashtable = new Hashtable();

                hashtable.Add("@stateId", stateId);

                dt = _AdoConn.GetDataTableResults("FTRRW_GetStateByCityId", CommandType.StoredProcedure, hashtable, "testspartaxxdb");
                var myEnumerable = dt.AsEnumerable();
                obj = (from items in myEnumerable
                       select new State()
                       {
                           StateID = items.Field<int>("ID"),
                           StateName = items.Field<string>("State")
                       }).ToList();

                _logger.Info("---------GetStatebyCity()-- Ends ------------");
                return obj;
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------GetStatebyCity()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                return null;
            }
        }

        public List<Cities> GetAllCity(string cityname)
        {
            _logger.Info("---------GetAllCity()-- Starts ------------");

            try
            {
                List<Cities> obj = new List<Cities>();

                DataTable dt = new DataTable();
                Hashtable hashtable = new Hashtable();
                hashtable.Add("@cityname", cityname);
                dt = _AdoConn.GetDataTableResults("FTRRW_GetAllCity", CommandType.StoredProcedure, hashtable, "testspartaxxdb");

                var myEnumerable = dt.AsEnumerable();

                obj = (from items in myEnumerable
                       select new Cities()
                       {
                           CityID = items.Field<int>("CityID"),
                           CityName = items.Field<string>("CityName"),
                           StateID = items.Field<int>("StateID")
                       }).ToList();

                _logger.Info("---------GetAllCity()-- Ends ------------");

                return obj;
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------GetAllCity()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                return null;
            }
        }

        public List<AppraiserDetails> GetAppraiserState(string appraiserName)
        {
            _logger.Info("---------GetAppraiserState()-- Starts ------------");

            try
            {
                List<AppraiserDetails> obj = new List<AppraiserDetails>();

                DataTable dt = new DataTable();
                Hashtable hashtable = new Hashtable();

                hashtable.Add("@appraiserName", appraiserName);

                dt = _AdoConn.GetDataTableResults("FTRRW_GetAppraiserStates", CommandType.StoredProcedure, hashtable, "testspartaxxdb");

                var myEnumerable = dt.AsEnumerable();

                obj = (from items in myEnumerable
                       select new AppraiserDetails()
                       {
                           AppraiserStateName = items.Field<string>("AppraiserStateName")
                       }).ToList();

                _logger.Info("---------GetAppraiserState()-- Ends ------------");

                return obj;
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------GetAppraiserState()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                return null;
            }
        }

        public AppraiserDetails GetAppraiserDetails(string appraiserName, string appraiserState)
        {
            _logger.Info("---------GetAppraiserDetails()-- Starts ------------");

            try
            {
                AppraiserDetails obj = new AppraiserDetails();

                DataTable dt = new DataTable();
                Hashtable hashtable = new Hashtable();

                hashtable.Add("@appraiserName", appraiserName);
                hashtable.Add("@appraiserState", appraiserState);

                dt = _AdoConn.GetDataTableResults("FTRRW_GetAppraiserDetails", CommandType.StoredProcedure, hashtable, "testspartaxxdb");

                var myEnumerable = dt.AsEnumerable();

                obj = (from items in myEnumerable
                       select new AppraiserDetails()
                       {
                           AppraiserName = items.Field<string>("AppraiserName"),
                           AppraiserStateName = items.Field<string>("AppraiserStateName"),
                           AppraiserLicenseNumber = items.Field<string>("LicenseNumber"),
                           AppraiserTitle = items.Field<string>("AppraiserTitle")
                       }).FirstOrDefault();

                _logger.Info("---------GetAppraiserDetails()-- Ends ------------");

                return obj;
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------GetAppraiserDetails()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                return null;
            }
        }

        public OMSData GetClientInformationFromOMS(string ProposalId)
        {
            _logger.Info("---------GetClientInformationFromOMS()-- Starts ------------");

            try
            {
                OMSData obj = new OMSData();

                DataTable dt = new DataTable();
                Hashtable hashtable = new Hashtable();

                hashtable.Add("@proposalId", ProposalId);

                dt = _AdoConn.GetDataTableResults("FTRRW_FetchClientInformationFromOMS", CommandType.StoredProcedure, hashtable, "testspartaxxdb");

                var myEnumerable = dt.AsEnumerable();

                obj = (from items in myEnumerable
                       select new OMSData()
                       {
                           ProposalId = items.Field<string>("ProposalId"),
                           JobNumber = items.Field<string>("JobNumber"),
                           CompanyName = items.Field<string>("CompanyName"),
                           FirstName = items.Field<string>("FirstName"),
                           LastName = items.Field<string>("LastName"),
                           ClientAddress = items.Field<string>("ClientAddress"),
                           ClientEmail = items.Field<string>("ClientEmail"),
                           ClientPhone = items.Field<string>("ClientPhone"),
                           ClientCityID = items.Field<int?>("ClientCityID"),
                           ClientStateID = items.Field<int?>("ClientStateID"),
                           ClientZip = items.Field<string>("ClientZip"),
                           SalesPerson = items.Field<string>("SalesPerson"),
                           //YearBuilt = items.Field<string>("YearBuilt"),
                           //ClientCity = items.Field<string>("ClientCity"),
                           //ClientState = items.Field<string>("ClientState"),
                           //ClientZip = items.Field<string>("ClientZip"),
                           //ClientFax = items.Field<string>("ClientFax"),
                           //SalesPerson = items.Field<string>("SalesPerson"),
                           //PropertyAddressNumber = items.Field<string>("PropertyAddressNumber"),
                           //PropertyAddress = items.Field<string>("PropertyAddress"),
                           //PropertyCity = items.Field<string>("PropertyCity"),
                           //PropertyState = items.Field<string>("PropertyState"),
                           //PropertyZip = items.Field<string>("PropertyZip"),
                           //Units = items.Field<string>("Units"),
                           //PropertyName = items.Field<string>("PropertyName"),
                           //PropertyType = items.Field<string>("PropertyType")
                       }).FirstOrDefault();

                _logger.Info("---------GetClientInformationFromOMS()-- Ends ------------");

                return obj;
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------GetClientInformationFromOMS()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                return null;
            }
        }

        public int SaveAppraiserInformation(AppraiserInformation apprInfo)
        {
            _logger.Info("---------SaveAppraiserInformation()-- Starts ------------");
            try
            {
                Hashtable apprSaveHashtable = new Hashtable();
                apprSaveHashtable.Add("@UserID", apprInfo.UserID);
                apprSaveHashtable.Add("@AppraiserName", apprInfo.AppraiserName);
                apprSaveHashtable.Add("@LicenseNumber", apprInfo.LicenseNumber);
                apprSaveHashtable.Add("@AppraiserTitle", apprInfo.AppraiserTitle);
                apprSaveHashtable.Add("@ExpiryDate", apprInfo.ExpiryDate);
                apprSaveHashtable.Add("@State", apprInfo.State);
                apprSaveHashtable.Add("@LicenseCopy", apprInfo.AppraiserLicense);
                apprSaveHashtable.Add("@LicenseCopyName", apprInfo.AppraiserLicenseName);
                apprSaveHashtable.Add("@SignatureCopy", apprInfo.AppraiserSignature);
                apprSaveHashtable.Add("@SignatureCopyName", apprInfo.AppraiserSignatureName);
                apprSaveHashtable.Add("@type", "INS");

                var addrSaveCount = _AdoConn.ExecuteNonQuery("FTRRW_BasicInformation_IDelSel", CommandType.StoredProcedure, apprSaveHashtable, "testspartaxxdb");

                _logger.Info("---------SaveAppraiserInformation()-- Ends ------------");
                return addrSaveCount;
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------SaveAppraiserInformation()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                return 0;
            }
        }

        public List<BasicInformation> GetAllAppraiserInformation()
        {
            _logger.Info("---------GetAllAppraiserInformation()-- Starts ------------");
            try
            {
                List<BasicInformation> obj = new List<BasicInformation>();

                DataTable dt = new DataTable();
                Hashtable hashtable = new Hashtable();

                hashtable.Add("@type", "SELALL");

                dt = _AdoConn.GetDataTableResults("FTRRW_BasicInformation_IDelSel", CommandType.StoredProcedure, hashtable, "testspartaxxdb");
                var myEnumerable = dt.AsEnumerable();
                int counter = 0;
                obj = (from items in myEnumerable
                       select new BasicInformation()
                       {
                           SlNo = ++counter,
                           ID = items.Field<int>("ID"),
                           AppraiserName = items.Field<string>("AppraiserName"),
                           LicenseNumber = items.Field<string>("LicenseNumber"),
                           AppraiserTitle = items.Field<string>("AppraiserTitle"),
                           DateofExpiry = items.Field<DateTime?>("ExpiryDate") == null ? null :
                        items.Field<DateTime?>("ExpiryDate").Value.ToString("MM-dd-yyyy"),
                           StateName = items.Field<string>("StateName")
                       }).ToList();

                _logger.Info("---------GetAllAppraiserInformation()-- Ends ------------");
                return obj;
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------GetAllAppraiserInformation()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                return null;
            }
        }

        public int UpdateUserAccess(UserDetails usrDetail)
        {
            _logger.Info("---------UpdateUserAccess()-- Starts ------------");

            try
            {
                Hashtable apprSaveHashtable = new Hashtable();
                apprSaveHashtable.Add("@UserID", usrDetail.UserID);
                apprSaveHashtable.Add("@PageType", usrDetail.PageType);
                apprSaveHashtable.Add("@type", "UPDATE");

                var result = _AdoConn.ExecuteNonQuery("FTRRW_UserAccess_USel", CommandType.StoredProcedure, apprSaveHashtable, "testspartaxxdb");

                _logger.Info("---------UpdateUserAccess()-- Ends ------------");
                return result;
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------UpdateUserAccess()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                return 0;
            }
        }

        public bool UpdateUserDetail(UserDetails usrDetail)
        {
            _logger.Info("---------UpdateUserDetail()-- Starts ------------");

            try
            {
                Hashtable Hashtable = new Hashtable();
                Hashtable.Add("@UserID", usrDetail.UserID);
                Hashtable.Add("@FirstName", usrDetail.FirstName);
                Hashtable.Add("@LastName", usrDetail.LastName);
                Hashtable.Add("@Password", usrDetail.Password);
                Hashtable.Add("@Designation", usrDetail.Designation);
                Hashtable.Add("@ProfilePic", usrDetail.ProfilePic);
                Hashtable.Add("@ProfilePicName", usrDetail.ProfilePicName);
                Hashtable.Add("@SignatureCopy", usrDetail.SignatureCopy);
                Hashtable.Add("@SignatureCopyName", usrDetail.SignatureCopyName);
                Hashtable.Add("@type", "UPDATE");

                var result = _AdoConn.ExecuteNonQuery("FTRRW_UserDetails_IU", CommandType.StoredProcedure, Hashtable, "testspartaxxdb");

                _logger.Info("---------UpdateUserDetail()-- Ends ------------");

                return result == 1 ? true : false;
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------UpdateUserDetail()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                return false;
            }
        }

        public string CreateNewUser(UserDetails usrDetail)
        {
            _logger.Info("---------CreateNewUser()-- Starts ------------");

            try
            {
                Hashtable Hashtable = new Hashtable();
                Hashtable.Add("@UserID", usrDetail.UserID);
                Hashtable.Add("@FirstName", usrDetail.FirstName);
                Hashtable.Add("@LastName", usrDetail.LastName);
                Hashtable.Add("@Password", usrDetail.Password);
                Hashtable.Add("@EmailId", usrDetail.EmailId);
                Hashtable.Add("@Designation", usrDetail.Designation);
                Hashtable.Add("@ProfilePic", usrDetail.ProfilePic);
                Hashtable.Add("@ProfilePicName", usrDetail.ProfilePicName);
                Hashtable.Add("@SignatureCopy", usrDetail.SignatureCopy);
                Hashtable.Add("@SignatureCopyName", usrDetail.SignatureCopyName);
                Hashtable.Add("@IsActive", usrDetail.IsActive);
                Hashtable.Add("@type", "INSERT");

                var result = _AdoConn.ExecuteScalar("FTRRW_UserDetails_IU", CommandType.StoredProcedure, Hashtable, "testspartaxxdb");

                _logger.Info("---------CreateNewUser()-- Ends ------------");

                return result;
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------CreateNewUser()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                return null;
            }
        }

        public UserDetails ValidateUser(UserDetails userDetail)
        {
            _logger.Info("---------ValidateUser()-- Starts ------------");

            var objUserDetails = new UserDetails();
            try
            {
                Hashtable hashtable = new Hashtable();
                hashtable.Add("@UserID", userDetail.UserID);
                hashtable.Add("@EmailID", userDetail.EmailId);
                var dt = _AdoConn.GetDataTableResults("FTRRW_ValidateUser", CommandType.StoredProcedure, hashtable, "testspartaxxdb");
                if (dt.Rows.Count > 0)
                {
                    var myEnumerable = dt.AsEnumerable();
                    objUserDetails = (from items in myEnumerable
                                      select new UserDetails()
                                      {
                                          UserID = items.Field<int>("ID"),
                                          FirstName = items.Field<string>("FirstName"),
                                          LastName = items.Field<string>("LastName"),
                                          EmailId = items.Field<string>("EmailId"),
                                          UserType = items.Field<string>("UserType"),
                                          Designation = items.Field<string>("Designation"),
                                          SignatureCopy = items.Field<string>("SignatureCopy"),
                                          SignatureCopyName = items.Field<string>("SignatureCopyName"),
                                      }).FirstOrDefault();
                    return objUserDetails;
                }

                _logger.Info("---------ValidateUser()-- Ends ------------");
                return null;
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------ValidateUser()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                return null;
            }
        }

        public List<UserDetails> GetUserAccessDetails()
        {
            _logger.Info("---------GetUserAccessDetails()-- Starts ------------");
            try
            {
                List<UserDetails> obj = new List<UserDetails>();

                DataTable dt = new DataTable();
                Hashtable hashtable = new Hashtable();

                hashtable.Add("@type", "SELALL");

                dt = _AdoConn.GetDataTableResults("FTRRW_UserAccess_USel", CommandType.StoredProcedure, hashtable, "testspartaxxdb");
                var myEnumerable = dt.AsEnumerable();

                int counter = 0;
                obj = (from items in myEnumerable
                       select new UserDetails()
                       {
                           SlNo = (++counter).ToString(),
                           UserID = items.Field<int>("UserID"),
                           UserName = string.Format("{0} {1}", items.Field<string>("FirstName"), items.Field<string>("LastName")),
                           FirstName = items.Field<string>("FirstName"),
                           LastName = items.Field<string>("LastName")
                       }).ToList();

                _logger.Info("---------GetUserAccessDetails()-- Ends ------------");
                return obj;
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------GetUserAccessDetails()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                return null;
            }
        }

        public UserDetails ValidateEmailId(string EMailID)
        {
            _logger.Info("---------ValidateEmailId()-- Starts ------------");
            UserDetails objUserDetails = null;
            try
            {
                Hashtable hashtable = new Hashtable();
                hashtable.Add("@EMailID", EMailID);
                var dt = _AdoConn.GetDataTableResults("FTRRW_ValidateEmailId_Sel", CommandType.StoredProcedure, hashtable, "testspartaxxdb");
                if (dt.Rows.Count > 0)
                {
                    objUserDetails = new UserDetails();
                    var myEnumerable = dt.AsEnumerable();
                    objUserDetails = (from items in myEnumerable
                                      select new UserDetails()
                                      {
                                          UserID = items.Field<int>("ID"),
                                          FirstName = items.Field<string>("FirstName"),
                                          LastName = items.Field<string>("LastName"),
                                          EmailId = items.Field<string>("EmailId"),
                                      }).FirstOrDefault();
                }

                _logger.Info("---------ValidateEmailId()-- Ends ------------");
                return objUserDetails;
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------ValidateEmailId()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                throw ex;
            }
        }

        public static DataTable ToDataTable<T>(List<T> items)
        {
            DataTable dataTable = new DataTable(typeof(T).Name);

            //Get all the properties
            PropertyInfo[] Props = typeof(T).GetProperties(BindingFlags.Public | BindingFlags.Instance);
            foreach (PropertyInfo prop in Props)
            {
                //Defining type of data column gives proper data table 
                var type = (prop.PropertyType.IsGenericType && prop.PropertyType.GetGenericTypeDefinition() == typeof(Nullable<>) ? Nullable.GetUnderlyingType(prop.PropertyType) : prop.PropertyType);
                //Setting column names as Property names
                dataTable.Columns.Add(prop.Name, type);
            }
            foreach (T item in items)
            {
                var values = new object[Props.Length];
                for (int i = 0; i < Props.Length; i++)
                {
                    //inserting property values to datatable rows
                    values[i] = Props[i].GetValue(item, null);
                }
                dataTable.Rows.Add(values);
            }
            //put a breakpoint here and check datatable
            return dataTable;
        }

        public byte[] GetBytesFromBase64String(string fileInput)
        {
            if (fileInput != "" && fileInput != null)
            {
                string base64 = fileInput.Split(';').Length > 1
                    ? fileInput.Split(';')[1].Split(',').Length > 1
                    ? fileInput.Split(';')[1].Split(',')[1].Trim()
                    : fileInput : fileInput;
                bool res = ((base64.Length % 4 == 0) && (Regex.IsMatch(base64, @"^[a-zA-Z0-9\+/]*={0,3}$", RegexOptions.None)));

                if (res)
                {
                    byte[] Bytes = Convert.FromBase64String(base64);
                    return Bytes;
                }
            }

            _logger.Info("---------GetFromBase64String()-- Ends ------------");

            return null;
        }

        public int SaveSharedUsers(ReportInput input)
        {
            _logger.Info("---------SaveSharedUsers()-- Starts ------------");

            try
            {
                Hashtable hashtable = new Hashtable();

                hashtable.Add("@addressID", input.AddressID);
                hashtable.Add("@type", "DELETE");

                int result = _AdoConn.ExecuteNonQuery("FTRRW_SharedDetailReportWriter_IUSel", CommandType.StoredProcedure, hashtable, "testspartaxxdb");

                if (input.SharedUserIDs != null)
                {
                    string[] sharedUsers = input.SharedUserIDs.Split(',');

                    foreach (var user in sharedUsers)
                    {
                        hashtable = new Hashtable();
                        hashtable.Add("@addressID", input.AddressID);
                        hashtable.Add("@userid", input.UserID);
                        hashtable.Add("@sharedTo", user);
                        hashtable.Add("@type", "INSERT");
                        result = _AdoConn.ExecuteNonQuery("FTRRW_SharedDetailReportWriter_IUSel", CommandType.StoredProcedure, hashtable, "testspartaxxdb");
                    }
                }

                _logger.Info("---------SaveSharedUsers()-- Ends ------------");

                return 1;
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------SaveSharedUsers()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                return 0;
            }
        }

        public List<UserDetails> GetSharedUsers(ReportInput input)
        {
            _logger.Info("---------GetSharedUsers()-- Starts ------------");

            try
            {
                List<UserDetails> obj = new List<UserDetails>();

                DataTable dt = new DataTable();
                Hashtable hashtable = new Hashtable();

                hashtable.Add("@addressID", input.AddressID);
                hashtable.Add("@userid", input.UserID);
                hashtable.Add("@type", "SELECT");

                dt = _AdoConn.GetDataTableResults("FTRRW_SharedDetailReportWriter_IUSel", CommandType.StoredProcedure, hashtable, "testspartaxxdb");

                var myEnumerable = dt.AsEnumerable();

                obj = (from items in myEnumerable
                       select new UserDetails()
                       {
                           UserID = items.Field<int>("UserID"),
                           EmailId = items.Field<string>("EmailId"),
                           IsShared = items.Field<string>("IsShared")
                       }).ToList();

                _logger.Info("---------GetSharedUsers()-- Ends ------------");

                return obj;
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------GetSharedUsers()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                return null;
            }
        }

        public DetailedReportSummary GetDetailedReportSummary(int UserId)
        {
            _logger.Info("---------GetDetailedReportSummary()-- Starts ------------");

            try
            {
                DetailedReportSummary result = new DetailedReportSummary();
                result.DetailedReport = new List<DetailedReport>();

                Hashtable hashtable = new Hashtable();
                hashtable.Add("@UserId", UserId);
                DataSet dt = _AdoConn.GetDataSetResults("FTRRW_GetDetailedReportSummary", CommandType.StoredProcedure, hashtable, "testspartaxxdb");
                if (dt != null && dt.Tables.Count == 4)
                {
                    #region ReportDetails
                    if (dt.Tables[0].Rows.Count > 0)
                    {
                        var myEnumerable = dt.Tables[0].AsEnumerable();
                        result.DetailedReport = (from items in myEnumerable
                                                 select new DetailedReport()
                                                 {
                                                     AddressId = items.Field<int>("AddressId"),
                                                     Address = items.Field<string>("Address"),
                                                     JobNumber = items.Field<string>("JobNumber"),
                                                     CompanyName = items.Field<string>("CompanyName"),
                                                     PropertyType = items.Field<string>("PropertyType"),
                                                     AdvisorName = items.Field<string>("AdvisorName"),
                                                     CostSegregationSpecialistName = items.Field<string>("CostSegregationSpecialistName"),
                                                     ReviewerName = items.Field<string>("ReviewerName"),
                                                     DueDate = items.Field<string>("DueDate"),
                                                     StatusId = items.Field<int>("StatusId"),
                                                     ReportOwner = items.Field<int>("ReportOwner")
                                                 }).ToList();
                    }
                    #endregion

                    #region States
                    if (dt.Tables[1].Rows.Count > 0)
                    {
                        var myEnumerable = dt.Tables[1].AsEnumerable();
                        result.States = (from items in myEnumerable
                                         select new State()
                                         {
                                             StateID = items.Field<int>("StateID"),
                                             StateName = items.Field<string>("StateName")
                                         }).ToList();
                    }
                    #endregion

                    #region PropertyTypes
                    if (dt.Tables[2].Rows.Count > 0)
                    {
                        var myEnumerable = dt.Tables[2].AsEnumerable();
                        result.PropertyType = (from items in myEnumerable
                                               select new PropertyType()
                                               {
                                                   PropertyTypeID = items.Field<int>("PropertyTypeID"),
                                                   PropertyTypeName = items.Field<string>("PropertyTypeName")
                                               }).ToList();
                    }
                    #endregion

                    #region Status
                    if (dt.Tables[3].Rows.Count > 0)
                    {
                        var myEnumerable = dt.Tables[3].AsEnumerable();
                        result.ReportStatus = (from items in myEnumerable
                                               select new DetailedReportStatus()
                                               {
                                                   Id = items.Field<int>("Id"),
                                                   Name = items.Field<string>("Name")
                                               }).ToList();
                    }
                    #endregion

                }

                _logger.Info("---------GetDetailedReportSummary()-- Ends ------------");

                return result;
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------GetDetailedReportSummary()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);

                return null;
            }
        }

        public List<Cities> GetCities(int stateID)
        {
            try
            {
                List<Cities> obj = new List<Cities>();

                DataTable dt = new DataTable();
                Hashtable hashtable = new Hashtable();

                hashtable.Add("@stateID", stateID);

                dt = _AdoConn.GetDataTableResults("FTRRW_GetCities", CommandType.StoredProcedure, hashtable, "testspartaxxdb");

                var myEnumerable = dt.AsEnumerable();

                obj = (from items in myEnumerable
                       select new Cities()
                       {
                           CityID = items.Field<int>("CityID"),
                           CityName = items.Field<string>("CityName")
                       }).ToList();

                return obj;
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------GetCities()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                return null;
            }
        }

        public int UpdateStatusInAddress(ReportInput input)
        {
            _logger.Info("---------UpdateStatusInAddress()-- Starts ------------");

            try
            {
                Hashtable Hashtable = new Hashtable();
                Hashtable.Add("@addressId", input.AddressID);
                Hashtable.Add("@statusId", input.StatusID);
                Hashtable.Add("@userId", input.UserID);
                Hashtable.Add("@type", "STATUS");

                int result = _AdoConn.ExecuteNonQuery("FTRRW_DetailedReportAddress_IUD", CommandType.StoredProcedure, Hashtable, "testspartaxxdb");
                //int result = _AdoConn.ExecuteNonQuery("FTRRW_DetailedReportWriter_IUD", CommandType.StoredProcedure, Hashtable, "testspartaxxdb");

                _logger.Info("---------UpdateStatusInAddress()-- Ends ------------");

                return result;
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------UpdateStatusInAddress()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                return 0;
            }
        }

        public int UpdateDueDateInAddress(ReportInput input)
        {
            _logger.Info("---------UpdateDueDateInAddress()-- Starts ------------");

            try
            {
                Hashtable Hashtable = new Hashtable();
                Hashtable.Add("@addressId", input.AddressID);
                Hashtable.Add("@dueDate", input.DueDate);
                Hashtable.Add("@userId", input.UserID);
                Hashtable.Add("@type", "DUEDATE");

                int result = _AdoConn.ExecuteNonQuery("FTRRW_DetailedReportAddress_IUD", CommandType.StoredProcedure, Hashtable, "testspartaxxdb");
                //int result = _AdoConn.ExecuteNonQuery("FTRRW_DetailedReportWriter_IUD", CommandType.StoredProcedure, Hashtable, "testspartaxxdb");

                _logger.Info("---------UpdateDueDateInAddress()-- Ends ------------");

                return result;
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------UpdateDueDateInAddress()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                return 0;
            }
        }

        public int CreateDetailedReportAddress(DetailedReportWriter input)
        {
            _logger.Info("---------CreateDetailedReportAddress()-- Starts ------------");

            System.Data.SqlClient.SqlCommand sqlComm = null;
            try
            {
                Hashtable Hashtable = new Hashtable();
                Hashtable.Add("@userId", input.FTR_UserID);
                Hashtable.Add("@type", "INSERT");
                Hashtable.Add("@addrID", "OUTPUT");

                var addrSaveRes = _AdoConn.ExecuteNonQueryOutputParams("FTRRW_DetailedReportAddress_IUD", CommandType.StoredProcedure, out sqlComm, Hashtable, "testspartaxxdb");

                input.FTR_AddressID = Convert.ToInt32(sqlComm.Parameters["@addrID"].Value);

                int propSaveRes = SavePropertyInformation(input);

                _logger.Info("---------CreateDetailedReportAddress()-- Ends ------------");

                return addrSaveRes > 0 && propSaveRes > 0 ? 1 : 0;
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------CreateDetailedReportAddress()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                return 0;
            }
            finally
            {
                sqlComm.Dispose();
            }
        }

        public int DeleteDetailedReport(ReportInput input)
        {
            _logger.Info("---------DeleteDetailedReport()-- Starts ------------");

            try
            {
                Hashtable Hashtable = new Hashtable();
                Hashtable.Add("@userId", input.UserID);
                Hashtable.Add("@addressId", input.AddressID);
                Hashtable.Add("@type", "DELETE");

                int result = _AdoConn.ExecuteNonQuery("FTRRW_DetailedReportAddress_IUD", CommandType.StoredProcedure, Hashtable, "testspartaxxdb");
                //int result = _AdoConn.ExecuteNonQuery("FTRRW_DetailedReportWriter_IUD", CommandType.StoredProcedure, Hashtable, "testspartaxxdb");

                if (result > 0)
                {
                    string phtoPgsDir = FilesUploadedPath + input.AddressID;

                    if (Directory.Exists(phtoPgsDir))
                    {
                        Directory.Delete(phtoPgsDir, true);
                    }
                }

                _logger.Info("---------DeleteDetailedReport()-- Ends ------------");

                return result;
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------DeleteDetailedReport()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                return 0;
            }
        }

        private void FindAndReplace(Microsoft.Office.Interop.Word.Application doc, object findText, object replaceWithText)
        {
            try
            {
                //options
                object matchCase = false;
                object matchWholeWord = true;
                object matchWildCards = false;
                object matchSoundsLike = false;
                object matchAllWordForms = false;
                object forward = true;
                object format = false;
                object matchKashida = false;
                object matchDiacritics = false;
                object matchAlefHamza = false;
                object matchControl = false;
                object read_only = false;
                object visible = true;
                object replace = 2;
                object wrap = 1;

                if (replaceWithText != null && replaceWithText.ToString().Length > 255)
                {
                    Microsoft.Office.Interop.Word.Range _range = doc.Selection.Range;
                    _range.Find.Execute(findText);
                    _range.Text = replaceWithText.ToString();
                }
                else
                {
                    //execute find and replace
                    doc.Selection.Range.Find.Execute(ref findText, ref matchCase, ref matchWholeWord,
                        ref matchWildCards, ref matchSoundsLike, ref matchAllWordForms, ref forward, ref wrap, ref format, ref replaceWithText, ref replace,
                        ref matchKashida, ref matchDiacritics, ref matchAlefHamza, ref matchControl);
                }
            }
            catch (Exception ex)
            {
                _logger.Error("---Error:------FindAndReplace()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
            }
        }

        public string GenerateEditedReport(EditedContent _editedInfo)
        {
            {
                _logger.Info("---------GenerateEditedReport()-- Starts ------------");

                try
                {
                    ReportInput ReportInput = new ReportInput();
                    ReportInput.UserID = _editedInfo.UserID;
                    ReportInput.AddressID = _editedInfo.AddressID;
                    ReportInput.ReportID = _editedInfo.ReportID;
                    ReportInput.EditedContents = _editedInfo;
                    ReportInput.IsEditedReport = true;

                    string _result = GenerateReport(ReportInput);

                    return _result;
                }
                catch (Exception ex)
                {
                    _logger.Error("---Error:------GenerateEditedReport()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                    return "";
                }
            }
        }

        public string DownloadEditedReport(EditedContent _editedInfo)
        {
            _logger.Info("---------DownloadEditedReport()-- Starts ------------");
            try
            {
                string _EditedReportPath = string.Format("{0}\\{1}\\EditedReport\\", UploadedFilesPath, _editedInfo.AddressID);
                if (!Directory.Exists(_EditedReportPath))
                    Directory.CreateDirectory(_EditedReportPath);

                // --- Step 1: prepare processed HTML (CPU-bound, fast) ---
                string _input = EmbedImagesAsBase64(ReplaceHTMLSymbols(_editedInfo.HTMLContent));

                // --- Step 2: load report metadata (DB call) ---
                DetailedReportWriter drrInfo = new DetailedReportWriter();
                drrInfo.FTR_UserID    = _editedInfo.UserID;
                drrInfo.FTR_AddressID = _editedInfo.AddressID;
                drrInfo.ToGenerateReport = false;
                drrInfo = GetDetailedReportWriter(drrInfo);

                string _reportFileName = string.Format("{0} - Final Report - {1}.pdf",
                                                       drrInfo.FTR_JobNumber,
                                                       drrInfo.FinalReportName);
                string finalPdfPath = _EditedReportPath + _reportFileName;

                // --- Step 3: check pre-generated PDF cache (instant if preview was loaded) ---
                string _cacheKey = _editedInfo.AddressID.ToString() + "_" + _editedInfo.UserID.ToString();
                string completedPdfPath = GetCachedPreviewPdf(_input, _cacheKey);

                if (string.IsNullOrEmpty(completedPdfPath))
                {
                    // Cache miss or HTML changed (user made edits) — convert now.
                    // Use Task.Run so the DB call in GenerateReport can overlap with conversion.
                    string _capturedInput = _input;
                    System.Threading.Tasks.Task<string> htmlPdfTask =
                        System.Threading.Tasks.Task.Run(() => ConvertHtmlToPdf(_capturedInput, finalPdfPath));

                    completedPdfPath = htmlPdfTask.Result;   // blocks until done
                }
                else
                {
                    // Pre-generated PDF is ready — rename to expected path if needed
                    if (!string.Equals(completedPdfPath, finalPdfPath,
                                       StringComparison.OrdinalIgnoreCase)
                        && File.Exists(completedPdfPath))
                    {
                        try
                        {
                            if (File.Exists(finalPdfPath)) File.Delete(finalPdfPath);
                            File.Copy(completedPdfPath, finalPdfPath);
                            completedPdfPath = finalPdfPath;
                        }
                        catch { /* use original path */ }
                    }
                }

                // --- Step 5: assemble the full report (photo pages, merge, base64 encode) ---
                ReportInput ReportInput = new ReportInput();
                ReportInput.UserID        = _editedInfo.UserID;
                ReportInput.AddressID     = _editedInfo.AddressID;
                ReportInput.ReportID      = _editedInfo.ReportID;
                ReportInput.EditedContents = _editedInfo;
                ReportInput.IsEditedReport = true;
                ReportInput.ReportPath    = completedPdfPath;

                string _res = GenerateReport(ReportInput);

                _logger.Info("---------DownloadEditedReport()-- Ends ------------");
                return _res;
            }
            catch (Exception ex)
            {
                _logger.Error("---Error:------DownloadEditedReport()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                return "";
            }
        }

        /// <summary>
        /// Replaces HTTP/HTTPS image src attributes with base64 data URIs so that
        /// the external PDF converter service can embed the images without network access.
        /// Uses UploadedFilesAPILink → UploadedFilesPath mapping for uploaded photos
        /// (GetPhysicalPath only handles path-segment API prefixes, not full HTTP URLs).
        /// </summary>
        private string EmbedImagesAsBase64(string htmlContent)
        {
            try
            {
                // Normalise the API base URL and uploaded-files URL for prefix matching.
                string apiBase         = (FTRAPILink ?? "").TrimEnd('/');
                string uploadApiPrefix = (UploadedFilesAPILink ?? "").TrimEnd('/') + "/";

                return Regex.Replace(
                    htmlContent,
                    @"<img\b([^>]*?)\bsrc=[""']([^""']+)[""']([^>]*)>",
                    m =>
                    {
                        string beforeSrc = m.Groups[1].Value;
                        string src       = m.Groups[2].Value;
                        string afterSrc  = m.Groups[3].Value;

                        // Skip images already encoded as data URIs
                        if (src.StartsWith("data:", StringComparison.OrdinalIgnoreCase))
                            return m.Value;

                        // Only process HTTP/HTTPS or root-relative URLs
                        if (!src.StartsWith("http", StringComparison.OrdinalIgnoreCase) && !src.StartsWith("/"))
                            return m.Value;

                        try
                        {
                            string physPath = ResolveImagePhysicalPath(src, apiBase, uploadApiPrefix);

                            if (!string.IsNullOrEmpty(physPath) && File.Exists(physPath))
                            {
                                byte[] bytes  = File.ReadAllBytes(physPath);
                                // Resize to max 800×600 before base64 — reduces payload from ~4 MB to ~150 KB
                                bytes = ResizeImageForReport(bytes, 800, 600);
                                string base64 = Convert.ToBase64String(bytes);
                                string extRaw = Path.GetExtension(physPath).TrimStart('.').ToLowerInvariant();
                                string mime   = (extRaw == "jpg" || extRaw == "jpeg") ? "image/jpeg"
                                             : (extRaw == "png")  ? "image/png"
                                             : (extRaw == "gif")  ? "image/gif"
                                             : "image/" + extRaw;
                                string dataUri = string.Format("data:{0};base64,{1}", mime, base64);
                                return string.Format("<img{0}src=\"{1}\"{2}>", beforeSrc, dataUri, afterSrc);
                            }
                            _logger.Warn("EmbedImagesAsBase64: file not found for src=" + src + " physPath=" + physPath);
                        }
                        catch (Exception ex)
                        {
                            _logger.Warn("EmbedImagesAsBase64: could not embed " + src + " — " + ex.Message);
                        }

                        return m.Value;
                    },
                    RegexOptions.IgnoreCase);
            }
            catch (Exception ex)
            {
                _logger.Error("Error in EmbedImagesAsBase64: " + ex.Message);
                return htmlContent;
            }
        }

        /// <summary>
        /// Converts an image HTTP URL to its physical file-system path.
        /// Priority: UploadedFilesAPILink prefix → FTRAPILink + /UploadedFiles/ → GetPhysicalPath fallback.
        /// </summary>
        private string ResolveImagePhysicalPath(string src, string apiBase, string uploadApiPrefix)
        {
            try
            {
                string uploadedFilesDir = UploadedFilesPath.TrimEnd('\\').TrimEnd('/');

                // Case 1: URL starts with the UploadedFiles API link
                // e.g. "http://localhost:63506/UploadedFiles/6095/PhotoPages/sample1.jpg"
                if (!string.IsNullOrEmpty(uploadApiPrefix) &&
                    src.StartsWith(uploadApiPrefix, StringComparison.OrdinalIgnoreCase))
                {
                    string rel = src.Substring(uploadApiPrefix.Length).Replace('/', '\\');
                    return Path.Combine(uploadedFilesDir, rel);
                }

                // Case 2: URL starts with FTRAPILink followed by /UploadedFiles/
                // e.g. "http://localhost:63506" + "/UploadedFiles/6095/..."
                if (!string.IsNullOrEmpty(apiBase))
                {
                    string uploadSegment = apiBase + "/UploadedFiles/";
                    if (src.StartsWith(uploadSegment, StringComparison.OrdinalIgnoreCase))
                    {
                        string rel = src.Substring(uploadSegment.Length).Replace('/', '\\');
                        return Path.Combine(uploadedFilesDir, rel);
                    }
                }

                // Case 3: root-relative path starting with /UploadedFiles/
                if (src.StartsWith("/UploadedFiles/", StringComparison.OrdinalIgnoreCase))
                {
                    string rel = src.Substring("/UploadedFiles/".Length).Replace('/', '\\');
                    return Path.Combine(uploadedFilesDir, rel);
                }

                // Fallback: original GetPhysicalPath (handles path-segment API prefixes)
                string physPath = "";
                GetPhysicalPath(src, ref physPath);
                return physPath;
            }
            catch
            {
                return "";
            }
        }

        /// <summary>
        /// Resizes a JPEG/PNG image to fit within maxWidth×maxHeight while preserving aspect ratio.
        /// Cover photos are often 4032×3024 (~4 MB); resizing to 800×600 reduces base64 payload
        /// sent to the remote PDF converter from ~5 MB down to ~150 KB (>20× smaller).
        /// </summary>
        private byte[] ResizeImageForReport(byte[] imageBytes, int maxWidth, int maxHeight)
        {
            try
            {
                using (var ms = new System.IO.MemoryStream(imageBytes))
                using (var original = System.Drawing.Image.FromStream(ms))
                {
                    double ratioW = (double)maxWidth  / original.Width;
                    double ratioH = (double)maxHeight / original.Height;
                    double ratio  = Math.Min(1.0, Math.Min(ratioW, ratioH));

                    // Image already fits — return as-is to avoid unnecessary re-compression.
                    if (ratio >= 1.0) return imageBytes;

                    int newW = Math.Max(1, (int)(original.Width  * ratio));
                    int newH = Math.Max(1, (int)(original.Height * ratio));

                    using (var resized = new System.Drawing.Bitmap(newW, newH))
                    using (var g = System.Drawing.Graphics.FromImage(resized))
                    {
                        g.InterpolationMode = System.Drawing.Drawing2D.InterpolationMode.HighQualityBicubic;
                        g.SmoothingMode     = System.Drawing.Drawing2D.SmoothingMode.HighQuality;
                        g.DrawImage(original, 0, 0, newW, newH);

                        var jpegParams = new System.Drawing.Imaging.EncoderParameters(1);
                        jpegParams.Param[0] = new System.Drawing.Imaging.EncoderParameter(
                            System.Drawing.Imaging.Encoder.Quality, 85L);
                        var jpegCodec = System.Drawing.Imaging.ImageCodecInfo
                            .GetImageEncoders()
                            .FirstOrDefault(c => c.FormatID == System.Drawing.Imaging.ImageFormat.Jpeg.Guid);

                        using (var output = new System.IO.MemoryStream())
                        {
                            if (jpegCodec != null)
                                resized.Save(output, jpegCodec, jpegParams);
                            else
                                resized.Save(output, System.Drawing.Imaging.ImageFormat.Jpeg);
                            return output.ToArray();
                        }
                    }
                }
            }
            catch (Exception ex)
            {
                _logger.Warn("ResizeImageForReport failed — using original: " + ex.Message);
                return imageBytes;
            }
        }

        // ─────────────────────────────────────────────────────────────────────────
        // Pre-generation cache — PDF is generated in the background during
        // PreviewReport so that DownloadEditedReport can return it instantly.
        // ─────────────────────────────────────────────────────────────────────────
        private static readonly System.Collections.Concurrent.ConcurrentDictionary<string, PreviewPdfCache>
            _previewPdfCache = new System.Collections.Concurrent.ConcurrentDictionary<string, PreviewPdfCache>();

        private class PreviewPdfCache
        {
            public string   PdfPath          { get; set; }
            public int      ProcessedHtmlLen { get; set; }  // length of processed HTML (with base64 images)
            public DateTime CreatedAt        { get; set; }
        }

        /// <summary>
        /// Called from PreviewReport: starts background PDF generation so the file
        /// is ready by the time the user clicks Download (~30 s head-start).
        /// </summary>
        private void StartBackgroundPdfPreGeneration(string processedHtml, string pdfPath, string cacheKey)
        {
            try
            {
                int htmlLen = processedHtml.Length;

                System.Threading.Tasks.Task.Run(() =>
                {
                    try
                    {
                        _logger.Info("PreGenerate PDF started for key=" + cacheKey);
                        string result = ConvertHtmlToPdf(processedHtml, pdfPath);
                        if (!string.IsNullOrEmpty(result) && File.Exists(result))
                        {
                            _previewPdfCache[cacheKey] = new PreviewPdfCache
                            {
                                PdfPath          = result,
                                ProcessedHtmlLen = htmlLen,
                                CreatedAt        = DateTime.Now
                            };
                            _logger.Info("PreGenerate PDF cached: " + result);
                        }
                    }
                    catch (Exception ex)
                    {
                        _logger.Warn("PreGenerate PDF background task failed: " + ex.Message);
                    }
                });
            }
            catch (Exception ex)
            {
                _logger.Warn("StartBackgroundPdfPreGeneration: " + ex.Message);
            }
        }

        /// <summary>
        /// Returns a cached pre-generated PDF path if it is fresh (< 10 minutes) and
        /// the processed HTML length is within 15% of the cached length.
        /// Length-based comparison is used because browser-serialised iframe HTML and
        /// server-generated HTML differ in whitespace/attributes even without user edits.
        /// If the user made significant text edits the length changes by more than 15%.
        /// </summary>
        private string GetCachedPreviewPdf(string processedHtml, string cacheKey)
        {
            try
            {
                PreviewPdfCache entry;
                if (!_previewPdfCache.TryGetValue(cacheKey, out entry)) return null;
                if ((DateTime.Now - entry.CreatedAt).TotalMinutes > 10)  return null;
                if (!File.Exists(entry.PdfPath))                          return null;

                // Allow 15% length difference — covers DOM whitespace variation while
                // still detecting meaningful text edits made by the user in the iframe.
                int    diff    = Math.Abs(processedHtml.Length - entry.ProcessedHtmlLen);
                double pct     = entry.ProcessedHtmlLen > 0
                                 ? (double)diff / entry.ProcessedHtmlLen : 1.0;
                if (pct > 0.15) return null;

                _logger.Info("Cache hit — using pre-generated PDF: " + entry.PdfPath);
                return entry.PdfPath;
            }
            catch { return null; }
        }

        /// <summary>
        /// Compresses a PDF in-place using iTextSharp full-compression mode.
        /// Removes unused objects, compresses all content streams and cross-reference
        /// tables.  Typically reduces the merged report PDF by 40–70%.
        /// </summary>
        private void CompressPdf(string pdfPath)
        {
            if (string.IsNullOrEmpty(pdfPath) || !File.Exists(pdfPath)) return;
            string tempPath = pdfPath + ".tmp.pdf";
            try
            {
                using (var reader = new iTextSharpPdf.PdfReader(pdfPath))
                {
                    reader.RemoveUnusedObjects();
                    using (var fs = new FileStream(tempPath, FileMode.Create, FileAccess.Write))
                    {
                        var stamper = new iTextSharpPdf.PdfStamper(reader, fs, '\0', true);
                        stamper.SetFullCompression();
                        stamper.Close();
                    }
                }
                File.Delete(pdfPath);
                File.Move(tempPath, pdfPath);
                _logger.Info("CompressPdf: compressed " + Path.GetFileName(pdfPath));
            }
            catch (Exception ex)
            {
                _logger.Warn("CompressPdf failed (using original): " + ex.Message);
                if (File.Exists(tempPath)) try { File.Delete(tempPath); } catch { }
            }
        }

        private string ReplaceHTMLSymbols(string _input)
        {
            _input = _input.Replace("±", "&plusmn;");
            _input = _input.Replace("“", "&ldquo;");
            _input = _input.Replace("”", "&rdquo;");
            _input = _input.Replace("‘", "&lsquo;");
            _input = _input.Replace("’", "&rsquo;");
            //_input = _input.Replace("\"", "&quot;");
            //_input = _input.Replace("❝", "&#10077;");
            //_input = _input.Replace("❞", "&#10078;");
            _input = _input.Replace("\'", "&apos;");

            return _input;
        }

        public string ConvertHtmlToPdf(string _input, string ReportPath)
        {
            _logger.Info("---------ConvertHtmlToPdf()-- Starts ------------");

            try
            {
                using (WebClient webClient = new WebClient())
                {
                    _logger.Info("---------Generate Html to PDF inside web client------------");

                    EditedContent Content = new EditedContent();
                    _input = _input.Replace("<hr>", "");
                    Content.HTMLContent = _input;

                    webClient.BaseAddress = ExcelToPdfAPI;
                    webClient.Headers[HttpRequestHeader.ContentType] = "application/json";
                    string data = JsonConvert.SerializeObject(Content);
                    var response = webClient.UploadString(GenerateHtmlToPdf, data);
                    Response result = JsonConvert.DeserializeObject<Response>(response);

                    if (!string.IsNullOrEmpty(result.Data))
                    {
                        using (System.IO.FileStream stream = System.IO.File.Create(ReportPath))
                        {
                            System.Byte[] byteArray = System.Convert.FromBase64String(result.Data);
                            stream.Write(byteArray, 0, byteArray.Length);
                        }
                    }
                }

                _logger.Info("---------ConvertHtmlToPdf()-- Starts ------------");

                return ReportPath;
            }
            catch (Exception ex)
            {
                _logger.Error("---Error:------ConvertHtmlToPdf()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                ReportPath = "";
                return ReportPath;
            }
        }

        public string PreviewReport(ReportInput ReportInput)
        {
            _logger.Info("---------PreviewReport()-- Starts ------------");

            try
            {
                string _EditedReportPath = string.Format("{0}\\{1}\\EditedReport\\", UploadedFilesPath, ReportInput.AddressID);

                if (!Directory.Exists(_EditedReportPath))
                {
                    Directory.CreateDirectory(_EditedReportPath);
                }

                string FlName = ReportInput.AddressID + ".html";

                string FullPath = string.Format("{0}\\{1}", _EditedReportPath, FlName);

                string _htmlAppraisalReportContent = "";

                DetailedReportWriter drr = new DetailedReportWriter();
                drr.FTR_UserID = ReportInput.UserID;
                drr.FTR_AddressID = ReportInput.AddressID;
                drr.ToGenerateReport = true;
                drr = GetDetailedReportWriter(drr);

                //if (File.Exists(FullPath))
                //{
                //    //string EditedReportLink = string.Format("{0}\\{1}\\EditedReport\\", UploadedFilesAPILink, ReportInput.AddressID);
                //    //string FullFileLink = string.Format("{0}\\{1}", EditedReportLink, FlName);
                //    string HTMLContent = File.ReadAllText(FullPath);
                //    _htmlAppraisalReportContent = HTMLContent;
                //}
                //else
                //{
                drr.ReportFormat = ReportInput.ReportID;

                string ExcelSavePath = ExcelUtilPath;

                double Yr5Val, Yr7Val, Yr15Val;
                string ExcelPage1 = string.Empty, ExcelPage2 = string.Empty;

                string ExcelTemplatePath = GetExcelTemplateByReportType(drr.FTR_ReportType);

                string _templateName = Path.GetFileNameWithoutExtension(ExcelTemplatePath);

                string FileName = drr.FTR_JobNumber + "_" + _templateName;

                string Extension = Path.GetExtension(ExcelTemplatePath);

                string FileCategory = "excel";

                string _addrPath = _Path + drr.FTR_AddressID + "\\" + FileCategory;

                if (!Directory.Exists(_addrPath))
                {
                    Directory.CreateDirectory(_addrPath);
                }

                FileName = FileName + Extension;

                string _excelPath = _addrPath + "\\" + FileName;



                if (drr.FTR_ReportType == (int)ReportType.AcquisitionPlusTI)
                    GetDepreciationValuesThiru(drr, out Yr5Val, out Yr7Val, out Yr15Val);
                else
                    GetDepreciationValues(drr, out Yr5Val, out Yr7Val, out Yr15Val);

                drr.Year5DepreValue = Yr5Val;
                drr.Year7DepreValue = Yr7Val;
                drr.Year15DepreValue = Yr15Val;

                _logger.Info("Fetched Depreciation Values");

                if (drr.FTR_ReportType == (int)ReportType.Acquisition || drr.FTR_ReportType == (int)ReportType.AcquisitionPlusTI)
                {
                    drr.EffectiveDate = drr.FTR_PrimaryEffectiveDate;
                }
                else
                {
                    if (drr.FTR_EffectiveDates != null && drr.FTR_EffectiveDates.Trim() != "")
                    {
                        string _effDt = drr.FTR_EffectiveDates.Split(',')[0].Replace("[", "").Replace("]", "").Replace("\"", "");
                        _effDt = _effDt.Split('|')[0];
                        drr.EffectiveDate = _effDt;
                    }
                }

                // Derive TIEffectiveDate from FTR_EffectiveDates (not stored in DB, must be computed)
                if (drr.FTR_ReportType != (int)ReportType.Acquisition && !string.IsNullOrEmpty(drr.FTR_EffectiveDates))
                {
                    string _tiEffDts = drr.FTR_EffectiveDates.Replace("[", "").Replace("]", "").Replace("\"", "");
                    string _firstTiDt = _tiEffDts.Split(',')[0].Split('|')[0].Trim();
                    if (!string.IsNullOrEmpty(_firstTiDt))
                        drr.TIEffectiveDate = _firstTiDt;
                }

                drr.FTR_LastName01 = string.Format("{0} {1}", drr.FTR_SalutationName01, drr.FTR_LastName01);

                #region PhotoPages
                List<ImageTest> imgTst = new List<ImageTest>();

                if (drr.FTR_MainPhotos != null)
                {
                    List<PhotoInfo> mainPhotos = JsonConvert.DeserializeObject<List<PhotoInfo>>(drr.FTR_MainPhotos);

                    var _othPhtos = mainPhotos.Where(X => X.PhotoType != "COVER").ToList();

                    for (int i = 0; i < _othPhtos.Count; i++)
                    {
                        if (_othPhtos[i].Photo != "" && _othPhtos[i].Photo != null)
                        {
                            byte[] imgBytes = GetBytesFromBase64String(_othPhtos[i].Photo);
                            imgTst.Add(new ImageTest
                            {
                                Image = imgBytes,
                                PhotoDescription = _othPhtos[i].PhotoDescription
                            });
                        }
                    }

                    var CoverPage = mainPhotos.Where(X => X.PhotoType == "COVER").ToList();

                    drr.CoverPagePhotoPath = CoverPage.Count == 1 ? CoverPage.FirstOrDefault().PhotoBasePath : "";
                }
                _logger.Info("Photo pages values fetched");

                #endregion

                _htmlAppraisalReportContent = AssignValuesToHTMLPage(drr);

                // ── Pre-generate the download PDF in the background so it is ready
                //    when the user clicks "Download" (~30 s head-start before they review) ──
                try
                {
                    // _EditedReportPath already declared in outer scope — reuse it
                    if (!Directory.Exists(_EditedReportPath))
                        Directory.CreateDirectory(_EditedReportPath);

                    string _preGenFileName = string.Format("{0} - Final Report - {1}.pdf",
                                                          drr.FTR_JobNumber, drr.FinalReportName);
                    string _preGenPdfPath  = _EditedReportPath + _preGenFileName;

                    // Process HTML the same way DownloadEditedReport will
                    string _processedHtml = EmbedImagesAsBase64(
                                               ReplaceHTMLSymbols(_htmlAppraisalReportContent));

                    string _cacheKey = ReportInput.AddressID.ToString() + "_" + ReportInput.UserID.ToString();
                    StartBackgroundPdfPreGeneration(_processedHtml, _preGenPdfPath, _cacheKey);
                }
                catch (Exception preEx)
                {
                    _logger.Warn("PreviewReport: pre-generation start failed — " + preEx.Message);
                }

                return _htmlAppraisalReportContent;
            }
            catch (Exception ex)
            {
                _logger.Error("---Error:------PreviewReport()--------------Message: " + ex.Message +
                              " /r/n InnerException: " + ex.InnerException);
                throw ex;
            }
        }

        public string GetExcelPath(int? ReportType, int AddressID, string JobNumber, bool IsTIExcel = false)
        {
            string ExcelTemplatePath = GetExcelTemplateByReportType(ReportType, IsTIExcel);

            string _templateName = Path.GetFileNameWithoutExtension(ExcelTemplatePath);

            string _jbNum = !string.IsNullOrEmpty(JobNumber) ? JobNumber + "_" : "";

            string FileName = _jbNum + _templateName;

            string Extension = Path.GetExtension(ExcelTemplatePath);

            string FileCategory = IsTIExcel ? "TIExcel" : "excel";

            string _addrPath = _Path + AddressID + "\\" + FileCategory;

            if (!Directory.Exists(_addrPath))
            {
                Directory.CreateDirectory(_addrPath);
            }

            FileName = FileName + Extension;

            string _excelPath = _addrPath + "\\" + FileName;

            return _excelPath;
        }

        public string CreateTIExcel(string FilePath, string EffectiveDate, string DepreciableBasis, int AddressID)
        {
            _logger.Info("---------CreateTIExcel()-- Starts ------------");

            try
            {
                string FileName = Path.GetFileNameWithoutExtension(FilePath);
                string extn = Path.GetExtension(FilePath);

                FileName = FileName + "_" + Guid.NewGuid() + extn;

                string MultipleTIExcelDir = _Path + AddressID + "\\MultipleTIExcel";

                if (!Directory.Exists(MultipleTIExcelDir))
                    Directory.CreateDirectory(MultipleTIExcelDir);

                string SavedPath = MultipleTIExcelDir + "\\" + FileName;

                var file = new FileInfo(FilePath);
                ExcelPackage excelPackage = new ExcelPackage(file);
                ExcelWorkbook excelWorkBook = excelPackage.Workbook;
                ExcelWorksheet excelWorksheet = excelWorkBook.Worksheets.First();

                excelWorksheet.Cells[10, 3].Value = EffectiveDate;

                excelWorksheet.Cells[28, 3].Value = DepreciableBasis;

                excelPackage.SaveAs(new FileInfo(SavedPath));

                _logger.Info("---------CreateTIExcel()-- Ends ------------");

                return SavedPath;
            }
            catch (Exception ex)
            {
                _logger.Error("---Error:------CreateTIExcel()--------------Message: " + ex.Message +
                              " /r/n InnerException: " + ex.InnerException);
                return "";
            }
        }

        public string GenerateReportDhivakar(ReportInput ReportInput)
        {
            _logger.Info("---------GenerateReport()-- Starts ------------");

            try
            {
                DetailedReportWriter drr = new DetailedReportWriter();
                drr.FTR_UserID = ReportInput.UserID;
                drr.FTR_AddressID = ReportInput.AddressID;
                drr.ToGenerateReport = true;
                drr = GetDetailedReportWriter(drr);
                drr.ReportFormat = ReportInput.ReportID;
                drr.IsEditedReport = ReportInput.IsEditedReport;
                drr.EditedContents = ReportInput.EditedContents;

                string ExcelSavePath = ExcelUtilPath;

                double Yr5Val, Yr7Val, Yr15Val;
                string ExcelPage1 = string.Empty, ExcelPage2 = string.Empty;

                if (drr.FTR_ReportType == (int)ReportType.AcquisitionPlusTI)
                    GetDepreciationValuesThiru(drr, out Yr5Val, out Yr7Val, out Yr15Val);
                else
                    GetDepreciationValues(drr, out Yr5Val, out Yr7Val, out Yr15Val);

                drr.Year5DepreValue = Yr5Val;
                drr.Year7DepreValue = Yr7Val;
                drr.Year15DepreValue = Yr15Val;

                _logger.Info("Fetched Depreciation Values");

                if (drr.FTR_ReportType == (int)ReportType.Acquisition || drr.FTR_ReportType == (int)ReportType.AcquisitionPlusTI)
                {
                    drr.EffectiveDate = drr.FTR_PrimaryEffectiveDate;
                }
                else
                {
                    if (drr.FTR_EffectiveDates != null && drr.FTR_EffectiveDates.Trim() != "")
                    {
                        string _effDt = drr.FTR_EffectiveDates.Split(',')[0].Replace("[", "").Replace("]", "").Replace("\"", "");
                        _effDt = _effDt.Split('|')[0];
                        drr.EffectiveDate = _effDt;
                    }
                }

                // Derive TIEffectiveDate from FTR_EffectiveDates (not stored in DB, must be computed)
                if (drr.FTR_ReportType != (int)ReportType.Acquisition && !string.IsNullOrEmpty(drr.FTR_EffectiveDates))
                {
                    string _tiEffDts = drr.FTR_EffectiveDates.Replace("[", "").Replace("]", "").Replace("\"", "");
                    string _firstTiDt = _tiEffDts.Split(',')[0].Split('|')[0].Trim();
                    if (!string.IsNullOrEmpty(_firstTiDt))
                        drr.TIEffectiveDate = _firstTiDt;
                }

                drr.FTR_LastName01 = string.Format("{0} {1}", drr.FTR_SalutationName01, drr.FTR_LastName01);

                #region PhotoPages

                DataTable dt = new DataTable();
                DataSet1 ds = new DataSet1();
                List<ImageTest> imgTst = new List<ImageTest>();

                if (drr.FTR_MainPhotos != null)
                {
                    List<PhotoInfo> mainPhotos = JsonConvert.DeserializeObject<List<PhotoInfo>>(drr.FTR_MainPhotos);

                    var _othPhtos = mainPhotos.Where(X => X.PhotoType != "COVER").ToList();

                    for (int i = 0; i < _othPhtos.Count; i++)
                    {
                        DataRow dr = ds.PhotoPages.NewRow();

                        if (_othPhtos[i].Photo != "" && _othPhtos[i].Photo != null)
                        {
                            byte[] imgBytes = GetBytesFromBase64String(_othPhtos[i].Photo);
                            imgTst.Add(new ImageTest
                            {
                                Image = imgBytes,
                                PhotoDescription = _othPhtos[i].PhotoDescription,
                                PhotoPath = _othPhtos[i].PhotoPath,
                                JobNumber = drr.FTR_JobNumber
                            });
                        }
                    }

                    var CoverPage = mainPhotos.Where(X => X.PhotoType == "COVER").ToList();

                    drr.CoverPagePhotoPath = CoverPage.Count == 1 ? CoverPage.FirstOrDefault().PhotoBasePath : "";
                }
                _logger.Info("Photo pages values fetched");

                #endregion

                string AppraisalReportBase = "";

                if (drr.IsEditedReport)
                {
                    //string _EditedReportPath = string.Format("{0}\\{1}\\EditedReport\\", UploadedFilesPath, drr.FTR_AddressID);

                    //if (!Directory.Exists(_EditedReportPath))
                    //{
                    //    Directory.CreateDirectory(_EditedReportPath);
                    //}

                    //string _FinalFileName = string.Format("{0} - Final Report - {1}.pdf"
                    //                                     , drr.FTR_JobNumber
                    //                                     , drr.FinalReportName);

                    //string _FinalReport = string.Format("{0}\\{1}", _EditedReportPath, _FinalFileName);

                    //File.Move(ReportInput.ReportPath, _FinalReport);

                    AppraisalReportBase = ReportInput.ReportPath;
                }
                else
                {
                    //AppraisalReportBase = AssignValuesToReport(drr);
                    string HTMLContent = AssignValuesToHTMLPage(drr);

                    string _FinalFileName = string.Format("{0} - Final Report - {1}.pdf"
                                                 , drr.FTR_JobNumber
                                                 , drr.FinalReportName);

                    string _FinalReport = string.Format("{0}/{1}", finalReportFolder, _FinalFileName);

                    string _input = ReplaceHTMLSymbols(HTMLContent);

                    AppraisalReportBase = ConvertHtmlToPdf(_input, _FinalReport);
                }

                string base64 = "";
                string serJson = "";

                if (!string.IsNullOrEmpty(AppraisalReportBase) && File.Exists(AppraisalReportBase))
                {
                    _logger.Info("Appraisal base report created");

                    List<string> _TISpreadSheetPdf = new List<string>();

                    #region ExcelFirstPageOld
                    //_logger.Info("Excel utility first page");
                    //Excel.Application oExcel = new Excel.Application();
                    //Excel.Workbook wb = oExcel.Workbooks.Open(ExcelSavePath);
                    //Excel.Sheets sheets = wb.Worksheets as Excel.Sheets;
                    //Excel.Worksheet sheet = sheets[1];

                    //_logger.Info("Before try func");
                    //try
                    //{
                    //    _logger.Info("Inside try func");
                    //    _logger.Info("sheet.PageSetup.Orientation : " + sheet.PageSetup.Orientation);
                    //    _logger.Info("Excel.XlPageOrientation.xlPortrait : " + Excel.XlPageOrientation.xlPortrait);
                    //    sheet.PageSetup.Orientation = Excel.XlPageOrientation.xlPortrait;
                    //    _logger.Info("After Orientation");
                    //    sheet.PageSetup.PaperSize = Excel.XlPaperSize.xlPaperA4;
                    //    _logger.Info("After PaperSize");
                    //    // Zoom property must be false, otherwise the "FitToPages" properties are ignored.
                    //    sheet.PageSetup.Zoom = false;
                    //    _logger.Info("After Zoom");
                    //    // these set the number of pages tall or wide the worksheet will be scaled to when printed.
                    //    sheet.PageSetup.FitToPagesTall = 1;
                    //    _logger.Info("After FitToPagesTall");
                    //    sheet.PageSetup.FitToPagesWide = 1;
                    //    _logger.Info("After FitToPagesWide");

                    //    ExcelPage1 = ExcelUtilPath + "\\" + drr.FTR_JobNumber + "_ExcelPage1.pdf";
                    //    if (File.Exists(ExcelPage1)) File.Delete(ExcelPage1);

                    //    _logger.Info("Before ExportAsFixedFormat");

                    //    sheet.Range["A1:Q60"].ExportAsFixedFormat(Excel.XlFixedFormatType.xlTypePDF
                    //                                             , ExcelPage1
                    //                                             , Excel.XlFixedFormatQuality.xlQualityStandard
                    //                                             , false, true, 1, 1, false);

                    //    _logger.Info("After ExportAsFixedFormat");

                    //    _logger.Info("ExcelPage1 : " + ExcelPage1);
                    //    wb.Save();
                    //}
                    //catch (Exception ex)
                    //{
                    //    _logger.Error("Error occured while generating pdf for first page excel utility. Message : " + ex);
                    //}
                    //finally
                    //{
                    //    wb.Close(false);
                    //    oExcel.Quit();

                    //    Marshal.ReleaseComObject(sheet);
                    //    Marshal.ReleaseComObject(wb);
                    //    Marshal.ReleaseComObject(oExcel);
                    //}
                    #endregion

                    _logger.Info("Before GenerateDepreciationListPage call");

                    #region DefaultExcel
                    int _rptTyId = drr.FTR_ReportType == (int)ReportType.AcquisitionPlusTI ? 1 : (int)drr.FTR_ReportType;
                    string _excelPath = GetExcelPath(_rptTyId, drr.FTR_AddressID, drr.FTR_JobNumber);

                    _logger.Info("ExcelSavePath : " + _excelPath);

                    string DefaultExcel = GeneratePdfForSpreadsheets(_excelPath);

                    if (string.IsNullOrEmpty(DefaultExcel))
                    {
                        _logger.Info("Unable to generate Pdf for excel utility");
                    }
                    else
                    {
                        _logger.Info("Pdf for excel utility created");
                    }
                    #endregion

                    #region TIExcel
                    string TIExcel = "";
                    if (drr.FTR_ReportType == (int)ReportType.AcquisitionPlusTI)
                    {
                        string _excelPathTI = GetExcelPath(0, drr.FTR_AddressID, drr.FTR_JobNumber, true);
                        _logger.Info("TIExcelSavePath : " + _excelPathTI);

                        #region GeneratePdfForMultipleTIExcel
                        if (File.Exists(_excelPathTI))
                        {
                            var effDts = drr.FTR_EffectiveDates.Replace("[", "").Replace("]", "").Replace("\"", "");
                            var effDtList = effDts.Split(',');

                            for (int i = 0; i < effDtList.Length; i++)
                            {
                                var _detl = effDtList[i].Split('|');
                                var _effDate = _detl[0];
                                var _depBasi = _detl.Length > 1 ? _detl[1] : "";

                                _effDate = DateTime.ParseExact(_effDate, "MM-dd-yyyy", System.Globalization.CultureInfo.InvariantCulture)
                                                        .ToString("MM/dd/yyyy", System.Globalization.CultureInfo.InvariantCulture);

                                string ExcelPath = CreateTIExcel(_excelPathTI, _effDate, _depBasi, drr.FTR_AddressID);

                                if (File.Exists(ExcelPath))
                                {
                                    string TIPdf = GeneratePdfForSpreadsheets(ExcelPath);

                                    if (File.Exists(TIPdf))
                                    {
                                        _TISpreadSheetPdf.Add(TIPdf);

                                        File.Delete(ExcelPath);
                                    }
                                }
                            }
                        }
                        else
                        {
                            _logger.Info("TIExcel does not exist");
                        }
                        #endregion
                    }
                    #endregion

                    #region GeneratePdfForMultipleExcel

                    _logger.Info("--------------GeneratePdfForMultipleExcel--------------" + drr.FTR_MultipleExcelPath);

                    string _PhyPath = "";
                    List<string> _spreadSheetPdf = new List<string>();

                    if (!string.IsNullOrEmpty(drr.FTR_MultipleExcelPath))
                    {
                        List<ExcelInfo> excels = JsonConvert.DeserializeObject<List<ExcelInfo>>(drr.FTR_MultipleExcelPath);

                        foreach (var _ex in excels)
                        {
                            GetPhysicalPath(_ex.ExcelSrc, ref _PhyPath);
                            string _pdf = GeneratePdfForSpreadsheets(_PhyPath);
                            if (File.Exists(_pdf))
                            {
                                _logger.Info("Pdf generated for excel : " + _ex.ExcelSrc);
                                _spreadSheetPdf.Add(_pdf);
                            }
                            else
                            {
                                _logger.Info("Unable to generate Pdf for excel : " + _ex.ExcelSrc);
                            }
                        }
                    }

                    #endregion

                    #region PhotoPages
                    //photoPagesFinalPath = string.Format("{0}PhotoPages_{1}_{2}.pdf"
                    //                                    , photoPagesFinalPath
                    //                                    , drr.FTR_JobNumber
                    //                                    , Guid.NewGuid().ToString());

                    //_logger.Info("photoPagesFinalPath : " + photoPagesFinalPath);

                    #region PhotoPageUsingCrystalReport - Old
                    //_logger.Info("PhotoPages Crystal RPT Path : " + PhotoPagesPath);
                    //using (ReportDocument repphtoPages = new ReportDocument())
                    //{
                    //    DataSet1 ds1 = new DataSet1();
                    //    ds1.Tables["PhotoPages"].Merge(ToDataTable(imgTst));
                    //    repphtoPages.Load(PhotoPagesPath);
                    //    repphtoPages.SetDataSource(ds1);
                    //    repphtoPages.SetParameterValue("JobNumber", drr.FTR_JobNumber);
                    //    repphtoPages.ExportToDisk(CrystalDecisions.Shared.ExportFormatType.PortableDocFormat, photoPagesFinalPath);
                    //    _logger.Info("Photo Pages Report Exported To Disk");
                    //}
                    #endregion

                    #region GeneratePhotoPageUsingAPI

                    string photoPagesFinalPath = "";

                    if (imgTst.Count > 0)
                    {
                        photoPagesFinalPath = GeneratePhotoPages(imgTst);
                    }

                    #endregion

                    #endregion

                    #region MergeDocuments

                    _logger.Info("Merging documents starts");
                    using (PdfDocument outPdff = new PdfDocument())
                    {
                        #region Merging documents

                        PdfDocument outPdf = outPdff;

                        MergePdf(AppraisalReportBase, ref outPdf);

                        #region Old
                        //MergeDocuments(MapAndSubjectSectionPath, ref outPdf);
                        //_logger.Info("Map and Subject Section Merged");

                        //_logger.Info("--------------drr.FTR_AreaMapPath--------------" + drr.FTR_AreaMapPath);
                        //GetPhysicalPath(drr.FTR_AreaMapPath, ref _PhyPath);
                        //_logger.Info("--------------_PhyPath--------------" + _PhyPath);

                        //if (_PhyPath != "")
                        //{
                        //    MergeDocuments(_PhyPath, ref outPdf);
                        //    _logger.Info("Area Map Merged");
                        //}
                        //else
                        //{
                        //    _logger.Info("Unable to Merge Area Map");
                        //}

                        //if (File.Exists(photoPagesFinalPath))
                        //{
                        //    MergeDocuments(photoPagesFinalPath, ref outPdf);
                        //    _logger.Info("Photo Pages Merged");
                        //    File.Delete(photoPagesFinalPath);
                        //}
                        //else
                        //{
                        //    _logger.Info("Unable to Merge Photo Pages");
                        //}
                        #endregion

                        MergeDocuments(AddendaSectionPath, ref outPdf);
                        _logger.Info("Addenda Section Merged");

                        if (!string.IsNullOrEmpty(drr.InvoiceEngagementLetterPath))
                        {
                            _logger.Info("--------------drr.InvoiceEngagementLetterPath--------------" + drr.InvoiceEngagementLetterPath);
                            GetPhysicalPath(drr.InvoiceEngagementLetterPath, ref _PhyPath);
                            _logger.Info("--------------_PhyPath--------------" + _PhyPath);
                            if (_PhyPath != "" && File.Exists(_PhyPath))
                            {
                                MergeDocuments(_PhyPath, ref outPdf);
                                _logger.Info("Invoice Engagement Letter Merged");
                            }
                            else
                            {
                                _logger.Info("Unable to Merge Invoice Engagement Letter");
                            }
                        }

                        //if (ExcelPage1 != "" && File.Exists(ExcelPage1))
                        //{
                        //    MergeDocuments(ExcelPage1, ref outPdf);
                        //    _logger.Info("Summary page spread sheet merged");
                        //    File.Delete(ExcelPage1);
                        //} 

                        if (DefaultExcel != "" && File.Exists(DefaultExcel))
                        {
                            MergeDocuments(DefaultExcel, ref outPdf);
                            _logger.Info("Depreciation page spread sheet merged for Default excel");
                            File.Delete(DefaultExcel);
                        }
                        else
                        {
                            _logger.Info("Unable to Merge Spread Sheet for Default excel");
                        }

                        if (drr.FTR_ReportType == (int)ReportType.AcquisitionPlusTI)
                        {
                            if (TIExcel != "" && File.Exists(TIExcel))
                            {
                                MergeDocuments(TIExcel, ref outPdf);
                                _logger.Info("Depreciation page spread sheet merged for TI excel");
                                File.Delete(TIExcel);
                            }
                            else
                            {
                                _logger.Info("Unable to Merge Spread Sheet for TI excel");
                            }

                            #region MultipleTIExcelSpreadsheetMerging
                            _logger.Info("Multiple TIExcel Spreadsheet Merging Starts");
                            foreach (var _sheet in _TISpreadSheetPdf)
                            {
                                try
                                {
                                    MergeDocuments(_sheet, ref outPdf);
                                    _logger.Info("Pdf for spreadsheet merged : " + _sheet);
                                    File.Delete(_sheet);
                                }
                                catch (Exception ex)
                                {
                                    _logger.Info("Error occured while merging TI spread sheet for Pdf : " + _sheet + " Error Message : " + ex);
                                }
                            }
                            _logger.Info("Multiple TIExcel Spreadsheet Merging Ends");
                            #endregion
                        }

                        #region MultipleExcelSpreadsheetMerging
                        _logger.Info("Multiple Excel Spreadsheet Merging Starts");
                        foreach (var _sheet in _spreadSheetPdf)
                        {
                            try
                            {
                                MergeDocuments(_sheet, ref outPdf);
                                _logger.Info("Pdf for spreadsheet merged : " + _sheet);
                                File.Delete(_sheet);
                            }
                            catch (Exception ex)
                            {
                                _logger.Info("Error occured while merging spread sheet for Pdf : " + _sheet + " Error Message : " + ex);
                            }
                        }
                        _logger.Info("Multiple Excel Spreadsheet Merging Ends");
                        #endregion

                        #region TaxRecordMergeOld
                        //_logger.Info("--------------drr.FTR_TaxRecordPath--------------" + drr.FTR_TaxRecordPath);
                        //GetPhysicalPath(drr.FTR_TaxRecordPath, ref _PhyPath);
                        //_logger.Info("--------------_PhyPath--------------" + _PhyPath);
                        //if (_PhyPath != "" && File.Exists(_PhyPath))
                        //{
                        //    MergeDocuments(_PhyPath, ref outPdf);
                        //    _logger.Info("Tax Record Merged");
                        //}
                        //else
                        //{
                        //    _logger.Info("Unable to Merge Tax Record");
                        //}
                        #endregion

                        _logger.Info("--------------drr.FTR_TaxRecordPath--------------" + drr.FTR_TaxRecordPath);
                        if (!string.IsNullOrEmpty(drr.FTR_TaxRecordPath))
                        {
                            List<TaxRecordInfo> taxRecords = JsonConvert.DeserializeObject<List<TaxRecordInfo>>(drr.FTR_TaxRecordPath);
                            taxRecords.ForEach(s =>
                            {
                                GetPhysicalPath(s.TaxRecordSrc, ref _PhyPath);
                                //_logger.Info("--------------_PhyPath--------------" + _PhyPath);
                                if (_PhyPath != "" && File.Exists(_PhyPath))
                                {
                                    MergeDocuments(_PhyPath, ref outPdf);
                                    _logger.Info("Tax Record " + _PhyPath + " Merged");
                                }
                                else
                                {
                                    _logger.Info("Unable to Merge " + _PhyPath + " Tax Record");
                                }
                            });
                        }

                        #region GISMapOld
                        //if (!string.IsNullOrEmpty(drr.FTR_GISMapPath))
                        //{
                        //    _logger.Info("--------------drr.FTR_GISMapPath--------------" + drr.FTR_GISMapPath);
                        //    GetPhysicalPath(drr.FTR_GISMapPath, ref _PhyPath);
                        //    //_logger.Info("--------------_PhyPath--------------" + _PhyPath);
                        //    if (_PhyPath != "" && File.Exists(_PhyPath))
                        //    {
                        //        MergeDocuments(_PhyPath, ref outPdf);
                        //        _logger.Info("GIS Map Merged");
                        //    }
                        //    else
                        //    {
                        //        _logger.Info("Unable to Merge GIS Map");
                        //    }
                        //}
                        #endregion

                        _logger.Info("--------------drr.FTR_GISMapsPath--------------" + drr.FTR_GISMapsPath);
                        if (!string.IsNullOrEmpty(drr.FTR_GISMapsPath))
                        {
                            List<GISMapInfo> gisMaps = JsonConvert.DeserializeObject<List<GISMapInfo>>(drr.FTR_GISMapsPath);
                            gisMaps.ForEach(s =>
                            {
                                GetPhysicalPath(s.GISMapSrc, ref _PhyPath);
                                //_logger.Info("--------------_PhyPath--------------" + _PhyPath);
                                if (_PhyPath != "" && File.Exists(_PhyPath))
                                {
                                    MergeDocuments(_PhyPath, ref outPdf);
                                    _logger.Info("GIS Map " + _PhyPath + " Merged");
                                }
                                else
                                {
                                    _logger.Info("Unable to Merge " + _PhyPath + " GIS Map");
                                }
                            });
                        }

                        #region FloodMapOld
                        //if (!string.IsNullOrEmpty(drr.FTR_FloodMapPath))
                        //{
                        //    _logger.Info("--------------drr.FTR_FloodMapPath--------------" + drr.FTR_FloodMapPath);
                        //    GetPhysicalPath(drr.FTR_FloodMapPath, ref _PhyPath);
                        //    _logger.Info("--------------_PhyPath--------------" + _PhyPath);
                        //    if (_PhyPath != "" && File.Exists(_PhyPath))
                        //    {
                        //        MergeDocuments(_PhyPath, ref outPdf);
                        //        _logger.Info("Flood Map Merged");
                        //    }
                        //    else
                        //    {
                        //        _logger.Info("Unable to Merge Flood Map");
                        //    }
                        //}
                        #endregion 

                        _logger.Info("--------------drr.FTR_FloodMapsPath--------------" + drr.FTR_FloodMapsPath);
                        if (!string.IsNullOrEmpty(drr.FTR_FloodMapsPath))
                        {
                            List<FloodMapInfo> floodMaps = JsonConvert.DeserializeObject<List<FloodMapInfo>>(drr.FTR_FloodMapsPath);
                            floodMaps.ForEach(s =>
                            {
                                GetPhysicalPath(s.FloodMapSrc, ref _PhyPath);
                                //_logger.Info("--------------_PhyPath--------------" + _PhyPath);
                                if (_PhyPath != "" && File.Exists(_PhyPath))
                                {
                                    MergeDocuments(_PhyPath, ref outPdf);
                                    _logger.Info("Flood Map " + _PhyPath + " Merged");
                                }
                                else
                                {
                                    _logger.Info("Unable to Merge " + _PhyPath + " Flood Map");
                                }
                            });
                        }

                        if (drr.FTR_IRSIndustryType == (int)IRSIndustryType.AutoDealerships)
                        {
                            MergePdf(IRSAutoDealerAddendaPath, ref outPdf);
                        }
                        else if (drr.FTR_IRSIndustryType == (int)IRSIndustryType.Restaurants)
                        {
                            MergePdf(IRSRestaurantAddendaPath, ref outPdf);
                        }
                        else if (drr.FTR_IRSIndustryType == (int)IRSIndustryType.Retail)
                        {
                            MergePdf(IRSAddendaSectionPath, ref outPdf);
                        }
                        else if (drr.FTR_IRSIndustryType == (int)IRSIndustryType.AutoManufacturing)
                        {
                            MergePdf(IRSAutoManufacturingAddendaPath, ref outPdf);
                        }
                        else if (drr.FTR_IRSIndustryType == (int)IRSIndustryType.Casinos)
                        {
                            MergePdf(IRSCasinosAddendaPath, ref outPdf);
                        }
                        else if (drr.FTR_IRSIndustryType == (int)IRSIndustryType.BiotechnologyAndPharmaceutical)
                        {
                            MergePdf(IRSPharmaceuticalsAndBiotechnologyAddendaPath, ref outPdf);
                        }
                        else if (drr.FTR_IRSIndustryType == (int)IRSIndustryType.ResidentialRentalProperties)
                        {
                            MergePdf(IRSResidentialRentalPropertiesAddendaPath, ref outPdf);
                        }

                        _logger.Info("IRSAddenda for property Merged");

                        if (ReportInput.ReportID == 1)
                        {
                            #region AppraisalReport

                            MergeDocuments(AppraisalCredentialsSectionPath, ref outPdf);
                            _logger.Info("Appraisal Credentials Section Merged");

                            if (!string.IsNullOrEmpty(drr.FTR_AppraiserCredentialsPath))
                            {
                                _logger.Info("--------------drr.FTR_AppraiserCredentialsPath--------------" + drr.FTR_AppraiserCredentialsPath);
                                GetPhysicalPath(drr.FTR_AppraiserCredentialsPath, ref _PhyPath);
                                _logger.Info("--------------_PhyPath--------------" + _PhyPath);
                                if (_PhyPath != "" && File.Exists(_PhyPath))
                                {
                                    MergeDocuments(_PhyPath, ref outPdf);
                                    _logger.Info("Appraiser Credentials Merged");
                                }
                                else
                                {
                                    _logger.Info("Unable to Merge Appraiser Credentials");
                                }
                            }

                            if (!string.IsNullOrEmpty(drr.FTR_AppraiserLicenseCopyPath))
                            {
                                _logger.Info("--------------drr.FTR_AppraiserLicenseCopyPath--------------" + drr.FTR_AppraiserLicenseCopyPath);
                                GetPhysicalPath(drr.FTR_AppraiserLicenseCopyPath, ref _PhyPath);
                                _logger.Info("--------------_PhyPath--------------" + _PhyPath);
                                if (_PhyPath != "" && File.Exists(_PhyPath))
                                {
                                    MergeDocuments(_PhyPath, ref outPdf);
                                    _logger.Info("Appraiser Licence Copy Merged");
                                }
                                else
                                {
                                    _logger.Info("Unable to Merge Appraiser Licence Copy");
                                }
                            }
                            #endregion
                        }

                        outPdf.Save(AppraisalReportBase);

                        _logger.Info("Merging documents ends");

                        #endregion
                    }

                    string _MapAndPhotosPage = string.Format("{0}_{1}.pdf"
                                          , "MapAndPhotos"
                                          , DateTime.Now.ToString("yyyyMMddHHmmssfff"));

                    _logger.Info("---------_MapAndPhotosPage------------" + _MapAndPhotosPage);

                    _MapAndPhotosPage = string.Format("{0}/{1}", finalReportFolder, _MapAndPhotosPage);

                    using (PdfDocument outPdff = new PdfDocument())
                    {
                        #region Merging Map and Photos

                        PdfDocument outPdf = outPdff;

                        MergeDocuments(MapAndSubjectSectionPath, ref outPdf);
                        _logger.Info("Map and Subject Section Merged");

                        if (!string.IsNullOrEmpty(drr.FTR_AreaMapPath))
                        {
                            _logger.Info("--------------drr.FTR_AreaMapPath--------------" + drr.FTR_AreaMapPath);
                            GetPhysicalPath(drr.FTR_AreaMapPath, ref _PhyPath);
                            _logger.Info("--------------_PhyPath--------------" + _PhyPath);

                            if (_PhyPath != "")
                            {
                                MergeDocuments(_PhyPath, ref outPdf);
                                _logger.Info("Area Map Merged");
                            }
                            else
                            {
                                _logger.Info("Unable to Merge Area Map");
                            }
                        }

                        if (!string.IsNullOrEmpty(photoPagesFinalPath) && File.Exists(photoPagesFinalPath))
                        {
                            MergeDocuments(photoPagesFinalPath, ref outPdf);
                            _logger.Info("--------------photoPagesFinalPath--------------" + photoPagesFinalPath);
                            _logger.Info("Photo Pages Merged");
                            File.Delete(photoPagesFinalPath);
                        }
                        else
                        {
                            _logger.Info("Unable to Merge Photo Pages");
                        }

                        outPdf.Save(_MapAndPhotosPage);

                        #endregion
                    }

                    #endregion

                    string _dir = Path.GetDirectoryName(AppraisalReportBase);
                    string _extn = Path.GetExtension(AppraisalReportBase);
                    string _fileName = string.Format("{0}{1}{2}"
                                                    , Path.GetFileNameWithoutExtension(AppraisalReportBase)
                                                    , Guid.NewGuid().ToString()
                                                    , _extn);

                    string _desti = _dir + "//" + _fileName;

                    bool _toCompress = Convert.ToBoolean(ConfigurationManager.AppSettings["ToCompressPdf"]);
                    if (_toCompress)
                    {
                        try { GhostscriptProcess(AppraisalReportBase, _desti, "compress"); }
                        catch (Exception gsEx) { _logger.Error("GhostscriptProcess failed: " + gsEx.Message); }
                    }

                    string _finReport = File.Exists(_desti) ? _desti : AppraisalReportBase;

                    #region Merging Above two docs

                    string _FinalReport = string.Format("{0}_{1}.pdf"
                                              , "FinalReport"
                                              , DateTime.Now.ToString("yyyyMMddHHmmssfff"));

                    _logger.Info("---------_FinalReport------------" + _FinalReport);

                    _FinalReport = string.Format("{0}/{1}", finalReportFolder, _FinalReport);

                    using (PdfDocument outPdff = new PdfDocument())
                    {
                        PdfDocument outPdf = outPdff;

                        MergeDocuments(_finReport, ref outPdf);

                        int SkipPgNum = drr.ReportFormat == 1 ? 18 : 11;

                        if (!string.IsNullOrEmpty(_MapAndPhotosPage) && File.Exists(_MapAndPhotosPage))
                        {
                            using (PdfDocument Pdf = PdfReader.Open(_MapAndPhotosPage, PdfDocumentOpenMode.Import))
                            {
                                for (int i = 0, pg = SkipPgNum; i < Pdf.PageCount; i++, pg++)
                                {
                                    outPdf.InsertPage(pg, Pdf.Pages[i]);
                                }
                            }
                        }

                        outPdf.Save(_FinalReport);
                    }

                    #endregion

                    // Compress the final PDF before encoding — reduces file size significantly
                    CompressPdf(_FinalReport);

                    using (Stream stream = new FileStream(_FinalReport, FileMode.Open, FileAccess.Read))
                    {
                        byte[] bytes = new byte[stream.Length];
                        stream.Read(bytes, 0, Convert.ToInt32(stream.Length));
                        base64 = "data:application/pdf;base64," + Convert.ToBase64String(bytes);
                    }

                    dynamic reportInfo = new ExpandoObject();
                    reportInfo.FileName = Path.GetFileName(AppraisalReportBase);
                    reportInfo.base64 = base64;

                    serJson = JsonConvert.SerializeObject(reportInfo);

                    File.Delete(AppraisalReportBase);
                    File.Delete(_MapAndPhotosPage);
                    File.Delete(_FinalReport);
                    File.Delete(_finReport);
                }
                else
                {
                    _logger.Info("Unable to generate report");
                }

                _logger.Info("---------GenerateReport()-- Ends ------------");

                return serJson;
            }
            catch (Exception ex)
            {
                _logger.Error("----Error:------GenerateReport()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                return null;
            }
        }

        public string GenerateReport(ReportInput ReportInput)
        {
            _logger.Info("---------GenerateReport()-- Starts ------------");

            try
            {
                DetailedReportWriter drr = new DetailedReportWriter();
                drr.FTR_UserID = ReportInput.UserID;
                drr.FTR_AddressID = ReportInput.AddressID;
                drr.ToGenerateReport = true;
                drr = GetDetailedReportWriter(drr);
                drr.ReportFormat = ReportInput.ReportID;
                drr.IsEditedReport = ReportInput.IsEditedReport;
                drr.EditedContents = ReportInput.EditedContents;

                string ExcelSavePath = ExcelUtilPath;

                double Yr5Val, Yr7Val, Yr15Val;
                string ExcelPage1 = string.Empty, ExcelPage2 = string.Empty;

                if (drr.FTR_ReportType == (int)ReportType.AcquisitionPlusTI)
                    GetDepreciationValuesThiru(drr, out Yr5Val, out Yr7Val, out Yr15Val);
                else
                    GetDepreciationValues(drr, out Yr5Val, out Yr7Val, out Yr15Val);

                drr.Year5DepreValue = Yr5Val;
                drr.Year7DepreValue = Yr7Val;
                drr.Year15DepreValue = Yr15Val;

                _logger.Info("Fetched Depreciation Values");

                if (drr.FTR_ReportType == (int)ReportType.Acquisition || drr.FTR_ReportType == (int)ReportType.AcquisitionPlusTI)
                {
                    drr.EffectiveDate = drr.FTR_PrimaryEffectiveDate;
                }
                else
                {
                    if (drr.FTR_EffectiveDates != null && drr.FTR_EffectiveDates.Trim() != "")
                    {
                        string _effDt = drr.FTR_EffectiveDates.Split(',')[0].Replace("[", "").Replace("]", "").Replace("\"", "");
                        _effDt = _effDt.Split('|')[0];
                        drr.EffectiveDate = _effDt;
                    }
                }

                // Derive TIEffectiveDate from FTR_EffectiveDates (not stored in DB, must be computed)
                if (drr.FTR_ReportType != (int)ReportType.Acquisition && !string.IsNullOrEmpty(drr.FTR_EffectiveDates))
                {
                    string _tiEffDts = drr.FTR_EffectiveDates.Replace("[", "").Replace("]", "").Replace("\"", "");
                    string _firstTiDt = _tiEffDts.Split(',')[0].Split('|')[0].Trim();
                    if (!string.IsNullOrEmpty(_firstTiDt))
                        drr.TIEffectiveDate = _firstTiDt;
                }

                drr.FTR_LastName01 = string.Format("{0} {1}", drr.FTR_SalutationName01, drr.FTR_LastName01);

                #region PhotoPages

                DataTable dt = new DataTable();
                DataSet1 ds = new DataSet1();
                List<ImageTest> imgTst = new List<ImageTest>();

                if (drr.FTR_MainPhotos != null)
                {
                    List<PhotoInfo> mainPhotos = JsonConvert.DeserializeObject<List<PhotoInfo>>(drr.FTR_MainPhotos);

                    var _othPhtos = mainPhotos.Where(X => X.PhotoType != "COVER").ToList();

                    for (int i = 0; i < _othPhtos.Count; i++)
                    {
                        DataRow dr = ds.PhotoPages.NewRow();

                        if (_othPhtos[i].Photo != "" && _othPhtos[i].Photo != null)
                        {
                            byte[] imgBytes = GetBytesFromBase64String(_othPhtos[i].Photo);

                            imgTst.Add(new ImageTest
                            {
                                Image = imgBytes,
                                PhotoDescription = _othPhtos[i].PhotoDescription,
                                PhotoPath = _othPhtos[i].PhotoPath,
                                JobNumber = drr.FTR_JobNumber
                            });
                        }
                    }

                    var CoverPage = mainPhotos.Where(X => X.PhotoType == "COVER").ToList();

                    drr.CoverPagePhotoPath = CoverPage.Count == 1
                                                ? CoverPage.FirstOrDefault().PhotoBasePath
                                                : "";
                }

                _logger.Info("Photo pages values fetched");

                #endregion

                string AppraisalReportBase = "";

                if (drr.IsEditedReport)
                {
                    AppraisalReportBase = ReportInput.ReportPath;
                }
                else
                {
                    string HTMLContent = AssignValuesToHTMLPage(drr);

                    string _FinalFileName = string.Format("{0} - Final Report - {1}.pdf"
                                                 , drr.FTR_JobNumber
                                                 , drr.FinalReportName);

                    string _FinalReport = string.Format("{0}/{1}", finalReportFolder, _FinalFileName);

                    string _input = ReplaceHTMLSymbols(HTMLContent);

                    AppraisalReportBase = ConvertHtmlToPdf(_input, _FinalReport);
                }

                string base64 = "";
                string serJson = "";

                if (!string.IsNullOrEmpty(AppraisalReportBase) && File.Exists(AppraisalReportBase))
                {
                    _logger.Info("Appraisal base report created");

                    List<string> _TISpreadSheetPdf = new List<string>();

                    _logger.Info("Before GenerateDepreciationListPage call");

                    #region DefaultExcel

                    int _rptTyId = drr.FTR_ReportType == (int)ReportType.AcquisitionPlusTI
                                        ? 1
                                        : (int)drr.FTR_ReportType;

                    string _excelPath = GetExcelPath(_rptTyId, drr.FTR_AddressID, drr.FTR_JobNumber);

                    _logger.Info("ExcelSavePath : " + _excelPath);

                    string DefaultExcel = GeneratePdfForSpreadsheets(_excelPath);

                    if (string.IsNullOrEmpty(DefaultExcel))
                    {
                        _logger.Info("Unable to generate Pdf for excel utility");
                    }
                    else
                    {
                        _logger.Info("Pdf for excel utility created");
                    }

                    #endregion

                    #region TIExcel

                    string TIExcel = "";

                    if (drr.FTR_ReportType == (int)ReportType.AcquisitionPlusTI)
                    {
                        string _excelPathTI = GetExcelPath(0, drr.FTR_AddressID, drr.FTR_JobNumber, true);

                        _logger.Info("TIExcelSavePath : " + _excelPathTI);

                        #region GeneratePdfForMultipleTIExcel

                        if (File.Exists(_excelPathTI))
                        {
                            var effDts = drr.FTR_EffectiveDates.Replace("[", "").Replace("]", "").Replace("\"", "");

                            var effDtList = effDts.Split(',');

                            for (int i = 0; i < effDtList.Length; i++)
                            {
                                var _detl = effDtList[i].Split('|');

                                var _effDate = _detl[0];

                                var _depBasi = _detl.Length > 1
                                                    ? _detl[1]
                                                    : "";

                                _effDate = DateTime.ParseExact(_effDate,
                                                                "MM-dd-yyyy",
                                                                System.Globalization.CultureInfo.InvariantCulture)
                                                                .ToString("MM/dd/yyyy",
                                                                System.Globalization.CultureInfo.InvariantCulture);

                                string ExcelPath = CreateTIExcel(_excelPathTI,
                                                                 _effDate,
                                                                 _depBasi,
                                                                 drr.FTR_AddressID);

                                if (File.Exists(ExcelPath))
                                {
                                    string TIPdf = GeneratePdfForSpreadsheets(ExcelPath);

                                    if (File.Exists(TIPdf))
                                    {
                                        _TISpreadSheetPdf.Add(TIPdf);

                                        File.Delete(ExcelPath);
                                    }
                                }
                            }
                        }
                        else
                        {
                            _logger.Info("TIExcel does not exist");
                        }

                        #endregion
                    }

                    #endregion

                    #region GeneratePdfForMultipleExcel

                    _logger.Info("--------------GeneratePdfForMultipleExcel--------------" + drr.FTR_MultipleExcelPath);

                    string _PhyPath = "";

                    List<string> _spreadSheetPdf = new List<string>();

                    if (!string.IsNullOrEmpty(drr.FTR_MultipleExcelPath))
                    {
                        List<ExcelInfo> excels = JsonConvert.DeserializeObject<List<ExcelInfo>>(drr.FTR_MultipleExcelPath);

                        foreach (var _ex in excels)
                        {
                            GetPhysicalPath(_ex.ExcelSrc, ref _PhyPath);

                            string _pdf = GeneratePdfForSpreadsheets(_PhyPath);

                            if (File.Exists(_pdf))
                            {
                                _logger.Info("Pdf generated for excel : " + _ex.ExcelSrc);

                                _spreadSheetPdf.Add(_pdf);
                            }
                            else
                            {
                                _logger.Info("Unable to generate Pdf for excel : " + _ex.ExcelSrc);
                            }
                        }
                    }

                    #endregion

                    #region GeneratePhotoPageUsingAPI

                    string photoPagesFinalPath = "";

                    if (imgTst.Count > 0)
                    {
                        photoPagesFinalPath = GeneratePhotoPages(imgTst);
                    }

                    #endregion

                    #region MergeDocuments

                    _logger.Info("Merging documents starts");

                    //
                    // Create Map And Photos Page BEFORE merge
                    //
                    string _MapAndPhotosPage = string.Format("{0}_{1}.pdf",
                                                             "MapAndPhotos",
                                                             DateTime.Now.ToString("yyyyMMddHHmmssfff"));

                    _logger.Info("---------_MapAndPhotosPage------------" + _MapAndPhotosPage);

                    _MapAndPhotosPage = string.Format("{0}/{1}",
                                                      finalReportFolder,
                                                      _MapAndPhotosPage);

                    using (PdfDocument outPdfff = new PdfDocument())
                    {
                        #region Merging Map and Photos

                        PdfDocument mapPdf = outPdfff;

                        MergeDocuments(MapAndSubjectSectionPath, ref mapPdf);

                        _logger.Info("Map and Subject Section Merged");

                        if (!string.IsNullOrEmpty(drr.FTR_AreaMapPath))
                        {
                            _logger.Info("--------------drr.FTR_AreaMapPath--------------" + drr.FTR_AreaMapPath);

                            GetPhysicalPath(drr.FTR_AreaMapPath, ref _PhyPath);

                            _logger.Info("--------------_PhyPath--------------" + _PhyPath);

                            if (_PhyPath != "")
                            {
                                MergeDocuments(_PhyPath, ref mapPdf);

                                _logger.Info("Area Map Merged");
                            }
                            else
                            {
                                _logger.Info("Unable to Merge Area Map");
                            }
                        }

                        if (!string.IsNullOrEmpty(photoPagesFinalPath) && File.Exists(photoPagesFinalPath))
                        {
                            MergeDocuments(photoPagesFinalPath, ref mapPdf);

                            _logger.Info("--------------photoPagesFinalPath--------------" + photoPagesFinalPath);

                            _logger.Info("Photo Pages Merged");

                            File.Delete(photoPagesFinalPath);
                        }
                        else
                        {
                            _logger.Info("Unable to Merge Photo Pages");
                        }

                        mapPdf.Save(_MapAndPhotosPage);

                        #endregion
                    }

                    using (PdfDocument outPdff = new PdfDocument())
                    {
                        #region Merging documents

                        PdfDocument outPdf = outPdff;

                        MergePdf(AppraisalReportBase, ref outPdf);

                        //
                        // Merge Map And Photos BEFORE Addenda
                        //
                        if (!string.IsNullOrEmpty(_MapAndPhotosPage) && File.Exists(_MapAndPhotosPage))
                        {
                            MergeDocuments(_MapAndPhotosPage, ref outPdf);

                            _logger.Info("Map And Photos Page Merged Before Addenda");
                        }
                        else
                        {
                            _logger.Info("Unable to Merge Map And Photos Page");
                        }

                        MergeDocuments(AddendaSectionPath, ref outPdf);

                        _logger.Info("Addenda Section Merged");

                        if (!string.IsNullOrEmpty(drr.InvoiceEngagementLetterPath))
                        {
                            _logger.Info("--------------drr.InvoiceEngagementLetterPath--------------" + drr.InvoiceEngagementLetterPath);

                            GetPhysicalPath(drr.InvoiceEngagementLetterPath, ref _PhyPath);

                            _logger.Info("--------------_PhyPath--------------" + _PhyPath);

                            if (_PhyPath != "" && File.Exists(_PhyPath))
                            {
                                MergeDocuments(_PhyPath, ref outPdf);

                                _logger.Info("Invoice Engagement Letter Merged");
                            }
                            else
                            {
                                _logger.Info("Unable to Merge Invoice Engagement Letter");
                            }
                        }

                        if (DefaultExcel != "" && File.Exists(DefaultExcel))
                        {
                            MergeDocuments(DefaultExcel, ref outPdf);

                            _logger.Info("Depreciation page spread sheet merged for Default excel");

                            File.Delete(DefaultExcel);
                        }
                        else
                        {
                            _logger.Info("Unable to Merge Spread Sheet for Default excel");
                        }

                        if (drr.FTR_ReportType == (int)ReportType.AcquisitionPlusTI)
                        {
                            if (TIExcel != "" && File.Exists(TIExcel))
                            {
                                MergeDocuments(TIExcel, ref outPdf);

                                _logger.Info("Depreciation page spread sheet merged for TI excel");

                                File.Delete(TIExcel);
                            }
                            else
                            {
                                _logger.Info("Unable to Merge Spread Sheet for TI excel");
                            }

                            #region MultipleTIExcelSpreadsheetMerging

                            _logger.Info("Multiple TIExcel Spreadsheet Merging Starts");

                            foreach (var _sheet in _TISpreadSheetPdf)
                            {
                                try
                                {
                                    MergeDocuments(_sheet, ref outPdf);

                                    _logger.Info("Pdf for spreadsheet merged : " + _sheet);

                                    File.Delete(_sheet);
                                }
                                catch (Exception ex)
                                {
                                    _logger.Info("Error occured while merging TI spread sheet for Pdf : "
                                                 + _sheet
                                                 + " Error Message : "
                                                 + ex);
                                }
                            }

                            _logger.Info("Multiple TIExcel Spreadsheet Merging Ends");

                            #endregion
                        }

                        #region MultipleExcelSpreadsheetMerging

                        _logger.Info("Multiple Excel Spreadsheet Merging Starts");

                        foreach (var _sheet in _spreadSheetPdf)
                        {
                            try
                            {
                                MergeDocuments(_sheet, ref outPdf);

                                _logger.Info("Pdf for spreadsheet merged : " + _sheet);

                                File.Delete(_sheet);
                            }
                            catch (Exception ex)
                            {
                                _logger.Info("Error occured while merging spread sheet for Pdf : "
                                             + _sheet
                                             + " Error Message : "
                                             + ex);
                            }
                        }

                        _logger.Info("Multiple Excel Spreadsheet Merging Ends");

                        #endregion

                        _logger.Info("--------------drr.FTR_TaxRecordPath--------------" + drr.FTR_TaxRecordPath);

                        if (!string.IsNullOrEmpty(drr.FTR_TaxRecordPath))
                        {
                            List<TaxRecordInfo> taxRecords =
                                JsonConvert.DeserializeObject<List<TaxRecordInfo>>(drr.FTR_TaxRecordPath);

                            taxRecords.ForEach(s =>
                            {
                                GetPhysicalPath(s.TaxRecordSrc, ref _PhyPath);

                                if (_PhyPath != "" && File.Exists(_PhyPath))
                                {
                                    MergeDocuments(_PhyPath, ref outPdf);

                                    _logger.Info("Tax Record " + _PhyPath + " Merged");
                                }
                                else
                                {
                                    _logger.Info("Unable to Merge " + _PhyPath + " Tax Record");
                                }
                            });
                        }

                        _logger.Info("--------------drr.FTR_GISMapsPath--------------" + drr.FTR_GISMapsPath);

                        if (!string.IsNullOrEmpty(drr.FTR_GISMapsPath))
                        {
                            List<GISMapInfo> gisMaps =
                                JsonConvert.DeserializeObject<List<GISMapInfo>>(drr.FTR_GISMapsPath);

                            gisMaps.ForEach(s =>
                            {
                                GetPhysicalPath(s.GISMapSrc, ref _PhyPath);

                                if (_PhyPath != "" && File.Exists(_PhyPath))
                                {
                                    MergeDocuments(_PhyPath, ref outPdf);

                                    _logger.Info("GIS Map " + _PhyPath + " Merged");
                                }
                                else
                                {
                                    _logger.Info("Unable to Merge " + _PhyPath + " GIS Map");
                                }
                            });
                        }

                        _logger.Info("--------------drr.FTR_FloodMapsPath--------------" + drr.FTR_FloodMapsPath);

                        if (!string.IsNullOrEmpty(drr.FTR_FloodMapsPath))
                        {
                            List<FloodMapInfo> floodMaps =
                                JsonConvert.DeserializeObject<List<FloodMapInfo>>(drr.FTR_FloodMapsPath);

                            floodMaps.ForEach(s =>
                            {
                                GetPhysicalPath(s.FloodMapSrc, ref _PhyPath);

                                if (_PhyPath != "" && File.Exists(_PhyPath))
                                {
                                    MergeDocuments(_PhyPath, ref outPdf);

                                    _logger.Info("Flood Map " + _PhyPath + " Merged");
                                }
                                else
                                {
                                    _logger.Info("Unable to Merge " + _PhyPath + " Flood Map");
                                }
                            });
                        }

                        if (drr.FTR_IRSIndustryType == (int)IRSIndustryType.AutoDealerships)
                        {
                            MergePdf(IRSAutoDealerAddendaPath, ref outPdf);
                        }
                        else if (drr.FTR_IRSIndustryType == (int)IRSIndustryType.Restaurants)
                        {
                            MergePdf(IRSRestaurantAddendaPath, ref outPdf);
                        }
                        else if (drr.FTR_IRSIndustryType == (int)IRSIndustryType.Retail)
                        {
                            MergePdf(IRSAddendaSectionPath, ref outPdf);
                        }
                        else if (drr.FTR_IRSIndustryType == (int)IRSIndustryType.AutoManufacturing)
                        {
                            MergePdf(IRSAutoManufacturingAddendaPath, ref outPdf);
                        }
                        else if (drr.FTR_IRSIndustryType == (int)IRSIndustryType.Casinos)
                        {
                            MergePdf(IRSCasinosAddendaPath, ref outPdf);
                        }
                        else if (drr.FTR_IRSIndustryType == (int)IRSIndustryType.BiotechnologyAndPharmaceutical)
                        {
                            MergePdf(IRSPharmaceuticalsAndBiotechnologyAddendaPath, ref outPdf);
                        }
                        else if (drr.FTR_IRSIndustryType == (int)IRSIndustryType.ResidentialRentalProperties)
                        {
                            MergePdf(IRSResidentialRentalPropertiesAddendaPath, ref outPdf);
                        }

                        _logger.Info("IRSAddenda for property Merged");

                        if (ReportInput.ReportID == 1)
                        {
                            #region AppraisalReport

                            MergeDocuments(AppraisalCredentialsSectionPath, ref outPdf);

                            _logger.Info("Appraisal Credentials Section Merged");

                            if (!string.IsNullOrEmpty(drr.FTR_AppraiserCredentialsPath))
                            {
                                _logger.Info("--------------drr.FTR_AppraiserCredentialsPath--------------" + drr.FTR_AppraiserCredentialsPath);

                                GetPhysicalPath(drr.FTR_AppraiserCredentialsPath, ref _PhyPath);

                                _logger.Info("--------------_PhyPath--------------" + _PhyPath);

                                if (_PhyPath != "" && File.Exists(_PhyPath))
                                {
                                    MergeDocuments(_PhyPath, ref outPdf);

                                    _logger.Info("Appraiser Credentials Merged");
                                }
                                else
                                {
                                    _logger.Info("Unable to Merge Appraiser Credentials");
                                }
                            }

                            if (!string.IsNullOrEmpty(drr.FTR_AppraiserLicenseCopyPath))
                            {
                                _logger.Info("--------------drr.FTR_AppraiserLicenseCopyPath--------------" + drr.FTR_AppraiserLicenseCopyPath);

                                GetPhysicalPath(drr.FTR_AppraiserLicenseCopyPath, ref _PhyPath);

                                _logger.Info("--------------_PhyPath--------------" + _PhyPath);

                                if (_PhyPath != "" && File.Exists(_PhyPath))
                                {
                                    MergeDocuments(_PhyPath, ref outPdf);

                                    _logger.Info("Appraiser Licence Copy Merged");
                                }
                                else
                                {
                                    _logger.Info("Unable to Merge Appraiser Licence Copy");
                                }
                            }

                            #endregion
                        }

                        outPdf.Save(AppraisalReportBase);

                        _logger.Info("Merging documents ends");

                        #endregion
                    }

                    #endregion

                    string _dir = Path.GetDirectoryName(AppraisalReportBase);

                    string _extn = Path.GetExtension(AppraisalReportBase);

                    string _fileName = string.Format("{0}{1}{2}",
                                                    Path.GetFileNameWithoutExtension(AppraisalReportBase),
                                                    Guid.NewGuid().ToString(),
                                                    _extn);

                    string _desti = _dir + "//" + _fileName;

                    bool _toCompress = Convert.ToBoolean(ConfigurationManager.AppSettings["ToCompressPdf"]);
                    if (_toCompress)
                    {
                        try { GhostscriptProcess(AppraisalReportBase, _desti, "compress"); }
                        catch (Exception gsEx) { _logger.Error("GhostscriptProcess failed: " + gsEx.Message); }
                    }

                    string _finReport = File.Exists(_desti)
                                            ? _desti
                                            : AppraisalReportBase;

                    using (Stream stream = new FileStream(_finReport,
                                                          FileMode.Open,
                                                          FileAccess.Read))
                    {
                        byte[] bytes = new byte[stream.Length];

                        stream.Read(bytes, 0, Convert.ToInt32(stream.Length));

                        base64 = "data:application/pdf;base64,"
                                    + Convert.ToBase64String(bytes);
                    }

                    dynamic reportInfo = new ExpandoObject();

                    reportInfo.FileName = Path.GetFileName(AppraisalReportBase);

                    reportInfo.base64 = base64;

                    serJson = JsonConvert.SerializeObject(reportInfo);

                    File.Delete(AppraisalReportBase);

                    if (File.Exists(_MapAndPhotosPage))
                    {
                        File.Delete(_MapAndPhotosPage);
                    }

                    if (File.Exists(_finReport))
                    {
                        File.Delete(_finReport);
                    }
                }
                else
                {
                    _logger.Info("Unable to generate report");
                }

                _logger.Info("---------GenerateReport()-- Ends ------------");

                return serJson;
            }
            catch (Exception ex)
            {
                _logger.Error("----Error:------GenerateReport()--------------Message: "
                                + ex.Message
                                + " /r/n InnerException: "
                                + ex.InnerException);

                return null;
            }
        }

        public void GhostscriptProcess(string source, string destination, string task)
        {
            try
            {
                _logger.Info("Enters GhostscriptProcess function");
                string command = task == "pdftoimg" ? GSPdfToImg : GSPdfCompression;
                command = command + "\"" + destination + "\" ";
                command = command + "\"" + source + "\"";

                var processInfo = new ProcessStartInfo("cmd.exe", "/c " + command);
                processInfo.Verb = "runas";

                processInfo.UserName = ServerUsername;
                string password = ServerPassword;
                SecureString pass = new SecureString();
                foreach (char chr in password) pass.AppendChar(chr);
                processInfo.Password = pass;
                processInfo.Domain = ServerDomain;

                processInfo.CreateNoWindow = true;
                processInfo.UseShellExecute = false;
                processInfo.RedirectStandardError = true;
                processInfo.RedirectStandardOutput = true;
                var process = Process.Start(processInfo);

                process.OutputDataReceived += (object sender, DataReceivedEventArgs e) =>
                    _logger.Info("output>>" + e.Data);
                process.BeginOutputReadLine();

                process.ErrorDataReceived += (object sender, DataReceivedEventArgs e) =>
                    _logger.Info("error>>" + e.Data);
                process.BeginErrorReadLine();

                bool exited = process.WaitForExit(60000); // 60-second timeout
                if (!exited)
                {
                    process.Kill();
                    _logger.Error("GhostscriptProcess timed out after 60 seconds and was killed.");
                }

                _logger.Info("ExitCode: " + (exited ? process.ExitCode.ToString() : "timed out"));
                process.Close();

                _logger.Info("Exits GhostscriptProcess function");
            }
            catch (Exception ex)
            {
                _logger.Error("Error occured in GhostscriptProcess. Error::" + ex);
                throw ex;
            }
        }

        public void GetPhysicalPath(string _Path, ref string _PhyPath)
        {
            if (_Path.Contains(FTRRW_API))
            {
                _Path = _Path.Replace(FTRRW_API, "");
            }
            else if (_Path.Contains(FTR_WebAPI))
            {
                _Path = _Path.Replace(FTR_WebAPI, "");
            }
            else if (_Path.Contains(FTRRW_API_UAT))
            {
                _Path = _Path.Replace(FTRRW_API_UAT, "");
            }
            _PhyPath = string.Format("{0}{1}", MainPath, _Path);
        }

        private string AssignValuesToDocumentAndImagesHTMLPage(DetailedReportWriter drr)
        {
            try
            {
                _logger.Info("---------AssignValuesToDocumentAndImagesHTMLPage()-- Starts ------------");

                string _htmlContent = File.ReadAllText(DocumentAndImagesHTMLPath);

                string AreaMapPath = FTRAPILink + drr.FTR_AreaMapPath;
                string MapCoverPagePathLink = FTRAPILink + MapCoverPagePath;

                _htmlContent = _htmlContent.Replace("<MapCoverPage>", MapCoverPagePathLink);
                _htmlContent = _htmlContent.Replace("<AreaMap>", AreaMapPath);

                _logger.Info("Exits AssignValuesToDocumentAndImagesHTMLPage function");

                return _htmlContent;
            }
            catch (Exception ex)
            {
                _logger.Error("Error occured in AssignValuesToDocumentAndImagesHTMLPage. Error::" + ex);
                throw ex;
            }
        }

        private string AssignValuesToHTMLPage(DetailedReportWriter drr)
        {
            try
            {
                _logger.Info("---------AssignValuesToHTMLPage()-- Starts ------------");

                string Template = string.Empty;

                string _dOfSVisit = "";
                if (!string.IsNullOrEmpty(drr.FTR_DateofSiteVisit))
                {
                    _dOfSVisit = drr.FTR_DateofSiteVisit;
                    DateTime _stdtime = DateTime.ParseExact(_dOfSVisit, "MM-dd-yyyy", System.Globalization.CultureInfo.InvariantCulture);
                    _dOfSVisit = _stdtime.ToString("MMMM d, yyyy");
                }

                _logger.Info("---------ReportFormat-----" + drr.ReportFormat.ToString());

                if (drr.ReportFormat == 1)
                {
                    Template = AppraisalTemplateHTMLPath;
                }
                else
                {
                    Template = NonAppraisalTemplateHTMLPath;
                    drr.SiteVisitDescription = drr.ReportFormat == 2 ?
                                               "The date of a site visit to the property was " + _dOfSVisit + "." :
                                               "";
                }

                _logger.Info("---------Template------------" + Template);

                string _SourceFileName = string.Format("{0}_{1}{2}"
                                                      , Path.GetFileNameWithoutExtension(Template)
                                                      , DateTime.Now.ToString("yyyyMMddHHmmssfff")
                                                      , Path.GetExtension(Template));

                _logger.Info("---------_SourceFileName------------" + _SourceFileName);

                string _SourceTemplate = string.Format("{0}/{1}", finalReportFolder, _SourceFileName);

                _logger.Info("---------_SourceTemplate------------" + _SourceTemplate);

                File.Copy(Template, _SourceTemplate);

                _logger.Info("---------Template Source ------------" + Template);
                _logger.Info("---------_SourceTemplate ------------" + _SourceTemplate);
                _logger.Info("---------Template Copied ------------");

                string _htmlContent = File.ReadAllText(_SourceTemplate);

                string _result = ReplaceValuesInHTML(_htmlContent, drr, _dOfSVisit);

                return _result;
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------AssignValuesToHTMLPage()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                throw ex;
            }
        }

        string CollapseSpaces(string value)
        {
            value = string.IsNullOrEmpty(value) ? "" : value;
            return Regex.Replace(value, @"\s+", " ");
        }

        private string AssignValuesToReport(DetailedReportWriter drr)
        {
            _logger.Info("---------AssignValuesToReport()-- Starts ------------");

            string Template = string.Empty;
            string _dOfSVisit = "";

            if (!string.IsNullOrEmpty(drr.FTR_DateofSiteVisit))
            {
                _dOfSVisit = drr.FTR_DateofSiteVisit;
                DateTime _stdtime = DateTime.ParseExact(_dOfSVisit, "MM-dd-yyyy", System.Globalization.CultureInfo.InvariantCulture);
                _dOfSVisit = _stdtime.ToString("MMMM d, yyyy");
            }

            _logger.Info("---------ReportFormat-----" + drr.ReportFormat.ToString());

            if (drr.ReportFormat == 1)
            {
                //Template = drr.IsEditedReport ? AppraisalTemplateEditedPath : AppraisalTemplatePath;
                Template = AppraisalTemplatePath;
            }
            else
            {
                //Template = drr.IsEditedReport ? NonAppraisalTemplateEditedPath : NonAppraisalTemplatePath;
                Template = NonAppraisalTemplatePath;
                drr.SiteVisitDescription = drr.ReportFormat == 2 ?
                                           "The date of a site visit to the property was " + _dOfSVisit + "." :
                                           "";
            }

            _logger.Info("---------Template------------" + Template);

            string _SourceFileName = string.Format("{0}_{1}{2}"
                                                  , Path.GetFileNameWithoutExtension(Template)
                                                  , DateTime.Now.ToString("yyyyMMddHHmmssfff")
                                                  , Path.GetExtension(Template));

            _logger.Info("---------_SourceFileName------------" + _SourceFileName);

            string _SourceTemplate = string.Format("{0}/{1}", finalReportFolder, _SourceFileName);

            _logger.Info("---------_SourceTemplate------------" + _SourceTemplate);

            File.Copy(Template, _SourceTemplate);

            _logger.Info("---------Template Source ------------" + Template);
            _logger.Info("---------_SourceTemplate ------------" + _SourceTemplate);
            _logger.Info("---------Template Copied ------------");

            //string _FinalFileName = string.Format("{0}_FinalReport_{1}.pdf"
            //                                      , Path.GetFileNameWithoutExtension(Template)
            //                                      , DateTime.Now.ToString("yyyyMMddHHmmssfff"));

            string _FinalFileName = string.Format("{0} - Final Report - {1}.pdf"
                                                 , drr.FTR_JobNumber
                                                 , drr.FinalReportName);

            string _FinalReport = string.Format("{0}/{1}", finalReportFolder, _FinalFileName);

            _logger.Info("---------_FinalReport ------------" + _FinalReport);

            object fileName = Path.Combine(System.Windows.Forms.Application.StartupPath, _SourceTemplate);
            _logger.Info("---------fileName ------------" + fileName);
            Microsoft.Office.Interop.Word.Application wordApp = new Microsoft.Office.Interop.Word.Application();
            _logger.Info("---------wordApp ------------");
            Microsoft.Office.Interop.Word.Document aDoc = wordApp.Documents.Open(ref fileName, ReadOnly: false);

            _logger.Info("---------Before Word Activation ------------" + _FinalReport);
            try
            {
                aDoc.Activate();

                _logger.Info("---------Word Activated ------------");

                #region ValuesAssigning
                FindAndReplace(wordApp, "<JBNU>", drr.FTR_JobNumber);
                FindAndReplace(wordApp, "<JobNumber>", drr.FTR_JobNumber);

                DateTime _dtime = new DateTime();

                if (!string.IsNullOrEmpty(drr.FTR_DateOfReport))
                {
                    string _dOfRpt = drr.FTR_DateOfReport;
                    _dtime = DateTime.ParseExact(_dOfRpt, "MM-dd-yyyy", System.Globalization.CultureInfo.InvariantCulture);
                    _dOfRpt = _dtime.ToString("MMMM d, yyyy");
                    FindAndReplace(wordApp, "<ReportDate>", _dOfRpt);
                }

                //string _dOfStVis = drr.FTR_DateofSiteVisit;
                //_dtime = DateTime.ParseExact(_dOfStVis, "MM-dd-yyyy", System.Globalization.CultureInfo.InvariantCulture);
                //_dOfStVis = _dtime.ToString("MMMM d, yyyy");

                FindAndReplace(wordApp, "<SiteVisitDate>", _dOfSVisit);

                if (string.IsNullOrEmpty(drr.FTR_Company))
                {
                    FindAndReplace(wordApp, "<ClientName1>", "");
                    FindAndReplace(wordApp, "<ClientCompany>", drr.ClientName1);
                }
                else
                {
                    FindAndReplace(wordApp, "<ClientName1>", drr.ClientName1);
                    FindAndReplace(wordApp, "<ClientCompany>", drr.FTR_Company);
                }

                FindAndReplace(wordApp, "<ClientLastName>", drr.FTR_LastName01);
                FindAndReplace(wordApp, "<ClientAddress>", drr.FTR_Address);

                string ClientName1ClientCompany = drr.ClientName1 + (!string.IsNullOrEmpty(drr.FTR_Company) ? ", " + drr.FTR_Company : "");
                FindAndReplace(wordApp, "<ClientName1ClientCompany>", ClientName1ClientCompany);
                FindAndReplace(wordApp, "<ClientFullAddress>", drr.ClientFullAddress);
                FindAndReplace(wordApp, "<ClientCityStateZip>", drr.FTR_ClientCityName + ", " + drr.FTR_ClientStateName + " " + drr.FTR_Zip);
                FindAndReplace(wordApp, "<PropertyName>", drr.FTR_PropertyName);

                List<string> _checkString = new List<string> { "a", "e", "i", "o", "u" };

                string _propertyTypeName = _checkString.Contains(drr.FTR_PropertyTypeName[0].ToString().Trim().ToLower())
                                            ? "an " + drr.FTR_PropertyTypeName
                                            : drr.FTR_PropertyTypeName;

                FindAndReplace(wordApp, "<PropertyTypeName>", _propertyTypeName);
                FindAndReplace(wordApp, "<PropertyTypeNameForReport>", drr.FTR_PropertyTypeNameForReport);

                string _bldgSqft = drr.FTR_BuildingAreaSqft > 0 ? drr.FTR_BuildingAreaSqft.ToString() : "0";
                _bldgSqft = FormatCellValue(_bldgSqft);
                FindAndReplace(wordApp, "<BuildingArea>", _bldgSqft);

                int num = 0;
                bool isNumeric = int.TryParse(drr.FTR_Tracks, out num);
                string _tract = num > 1 ? " tracts" : " tract";
                string _tracks = isNumeric ? NumberToWordsConverter.NumberToWords(num).ToLower() + _tract : drr.FTR_Tracks;

                FindAndReplace(wordApp, "<Tract>", _tracks);
                FindAndReplace(wordApp, "<LandAreaAcres>", drr.FTR_LandAreaAcres);

                string _landArSqft = drr.FTR_LandAreaSqft > 0 ? drr.FTR_LandAreaSqft.ToString() : "0";
                _landArSqft = FormatCellValue(_landArSqft);

                FindAndReplace(wordApp, "<LandAreaSqFt>", _landArSqft);
                FindAndReplace(wordApp, "<SiteLocation>", drr.FTR_SiteLocation);
                FindAndReplace(wordApp, "<PropertyCity>", drr.FTR_PropCityName);
                FindAndReplace(wordApp, "<CountyOrParish>", drr.FTR_CountryorParish);
                FindAndReplace(wordApp, "<PropertyState>", drr.FTR_PropStateName);
                FindAndReplace(wordApp, "<PropertyZip>", drr.FTR_ZipPropInfo);
                FindAndReplace(wordApp, "<PhysicalAddress>", drr.PhysicalLocationAddress);
                FindAndReplace(wordApp, "<FTRAppraiser>", drr.FTR_AppraiserName);
                FindAndReplace(wordApp, "<FTRAppraiserLicenseNumber>", drr.FTR_AppraiserLicenseNumber);
                FindAndReplace(wordApp, "<FTRAppraiserTitle>", drr.FTR_AppraiserTitle);
                FindAndReplace(wordApp, "<EstateName>", drr.FTR_EstateName);
                FindAndReplace(wordApp, "<SiteDescription>", drr.FTR_SiteDescription);
                FindAndReplace(wordApp, "<Source>", drr.FTR_Source);
                FindAndReplace(wordApp, "<BuildingDescription>", drr.FTR_BuildingDescription);
                FindAndReplace(wordApp, "<YearBuilt>", drr.FTR_YearBuilt);
                FindAndReplace(wordApp, "<ParkingDescription>", drr.FTR_ParkingDescription);
                string _css = string.IsNullOrEmpty(drr.FTR_CostSegregationSpecialist)
                              ? drr.FTR_OtherCostSegregationSpecialist
                              : drr.FTR_CostSegregationSpecialist;
                FindAndReplace(wordApp, "<SiteVistedPersonName>", _css);
                FindAndReplace(wordApp, "<CostSegregationSpecialist>", _css);

                FindAndReplace(wordApp, "<DateOfSiteVisit>", _dOfSVisit);

                string _effDate = "", _flMapDt = "";

                if (!string.IsNullOrEmpty(drr.EffectiveDate))
                {
                    _effDate = drr.EffectiveDate;
                    _dtime = DateTime.ParseExact(_effDate, "MM-dd-yyyy", System.Globalization.CultureInfo.InvariantCulture);
                    _effDate = _dtime.ToString("MMMM d, yyyy");
                }

                FindAndReplace(wordApp, "<EffectiveDate>", _effDate);
                FindAndReplace(wordApp, "<FloodMapPanel>", drr.FTR_FloodMapPanel);

                if (!string.IsNullOrEmpty(drr.FTR_FloodMapdate))
                {
                    _flMapDt = drr.FTR_FloodMapdate;
                    _dtime = DateTime.ParseExact(_flMapDt, "MM-dd-yyyy", System.Globalization.CultureInfo.InvariantCulture);
                    _flMapDt = _dtime.ToString("MMMM d, yyyy");
                }

                FindAndReplace(wordApp, "<FloodMapDate>", _flMapDt);
                FindAndReplace(wordApp, "<FloodMapZoneName>", drr.FTR_FloodMapZoneName);
                FindAndReplace(wordApp, "<FloodZoneDescription>", drr.FTR_FloodZoneDescriptionName);
                FindAndReplace(wordApp, "<WhoprovidedCurrentOwnerInformation>", drr.FTR_WhoprovidedCurrentOwnerInformation);
                FindAndReplace(wordApp, "<OwnerOfRecord>", drr.FTR_OwnerofRecord);

                string OwnershipProcess = "placed in-service";
                string ReportedAsDesc = "depreciable basis";

                if (drr.FTR_ReportType == (int)ReportType.Acquisition
                    || drr.FTR_ReportType == (int)ReportType.AcquisitionPlusTI)
                {
                    OwnershipProcess = "acquired";
                    ReportedAsDesc = "purchase price";
                }

                FindAndReplace(wordApp, "<OwnershipProcess>", OwnershipProcess);
                FindAndReplace(wordApp, "<ReportedAsDesc>", ReportedAsDesc);

                string _purchVal = drr.FTR_PurchasePrice > 0 ? FormatCellValue(drr.FTR_PurchasePrice.ToString(), true) : "$0";
                FindAndReplace(wordApp, "<PurchasePrice>", _purchVal);

                FindAndReplace(wordApp, "<PriorOwner>", drr.FTR_PriorOwner);
                FindAndReplace(wordApp, "<AccountNumber>", drr.FTR_AccountNumber);
                FindAndReplace(wordApp, "<PointOfContact>", drr.FTR_PointofContact);
                FindAndReplace(wordApp, "<PointOfContactAccompanied>", drr.FTR_PointofContactAccompanied);

                string _depVal = drr.Year5DepreValue > 0 ? FormatCellValue(drr.Year5DepreValue.ToString()) : "0";
                FindAndReplace(wordApp, "<FiveYrVal>", _depVal);
                _depVal = drr.Year7DepreValue > 0 ? FormatCellValue(drr.Year7DepreValue.ToString()) : "0";
                FindAndReplace(wordApp, "<SeveYrVal>", _depVal);
                _depVal = drr.Year15DepreValue > 0 ? FormatCellValue(drr.Year15DepreValue.ToString()) : "0";
                FindAndReplace(wordApp, "<FifYrVal>", _depVal);

                FindAndReplace(wordApp, "<SiteVisitDesc>", drr.SiteVisitDescription);

                #region EditedContent
                if (drr.IsEditedReport)
                {
                    string _content = CollapseSpaces(drr.EditedContents.LocationInfo);
                    FindAndReplace(wordApp, "<LocationInfo>", _content);
                    _content = CollapseSpaces(drr.EditedContents.PurposeOfAppraisalInfo);
                    FindAndReplace(wordApp, "<PurposeOfAppraisalInfo>", _content);
                    _content = CollapseSpaces(drr.EditedContents.PurposeOfEvaluationInfo);
                    FindAndReplace(wordApp, "<PurposeOfEvaluationInfo>", _content);
                    _content = CollapseSpaces(drr.EditedContents.SiteDescriptionInfo);
                    FindAndReplace(wordApp, "<SiteDescriptionInfo>", _content);
                    _content = CollapseSpaces(drr.EditedContents.ImprovementDescriptionInfo);
                    FindAndReplace(wordApp, "<ImprovementDescriptionInfo>", _content);
                    _content = CollapseSpaces(drr.EditedContents.FloodPlainInfo);
                    FindAndReplace(wordApp, "<FloodPlainInfo>", _content);
                    _content = CollapseSpaces(drr.EditedContents.OwnershipHistoryInfo);
                    FindAndReplace(wordApp, "<OwnershipHistoryInfo>", _content);
                }
                #endregion

                #endregion

                _logger.Info("---------Values assigned to Word------------");

                //if (drr.ReportFormat == 1)
                //{
                object saveWithObject = false;
                object vk_read_only = false;
                object vk_visibile = true;
                object vk_false = false;
                object vk_true = true;
                object vk_dynamic = 2;
                object vk_missing = System.Reflection.Missing.Value;
                object LinkToFile = true;
                object myRange = System.Reflection.Missing.Value;
                object vk_format = Microsoft.Office.Interop.Word.WdOpenFormat.wdOpenFormatDocument;
                object Left = 129;
                object Top = CoverPageTop;
                object Width = 287;
                object Height = 215;

                if (!string.IsNullOrEmpty(drr.CoverPagePhotoPath))
                {
                    _logger.Info("---------drr.CoverPagePhotoPath--------" + drr.CoverPagePhotoPath + "----");

                    string _CoverPgPath = MainPath + drr.CoverPagePhotoPath;

                    _logger.Info("---------MainPath--------" + MainPath + "----");
                    _logger.Info("---------_CoverPgPath--------" + _CoverPgPath + "----");

                    wordApp.Selection.MoveStart(Microsoft.Office.Interop.Word.WdUnits.wdParagraph, 1);
                    aDoc.Shapes.AddPicture(_CoverPgPath, ref LinkToFile, ref saveWithObject, ref Left, ref Top, ref Width, ref Height, ref vk_missing);
                }
                //}

                _logger.Info("---------Word to PDF Before Save------------");
                aDoc.SaveAs2(_FinalReport, Microsoft.Office.Interop.Word.WdSaveFormat.wdFormatPDF);
                //aDoc.ExportAsFixedFormat(_FinalReport, Microsoft.Office.Interop.Word.WdExportFormat.wdExportFormatPDF);
                _logger.Info("---------Word to PDF After Save------------");

                _logger.Info("---------AssignValuesToReport()-- Ends ------------");
                return _FinalReport;
            }
            catch (Exception ex)
            {
                _logger.Error("----Error:------AssignValuesToReport()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                return "";
            }
            finally
            {
                aDoc.Close(true);
                wordApp.Quit(true);

                try
                {
                    File.Delete(_SourceTemplate);
                }
                catch (Exception exx)
                {
                    _logger.Info("---------Unable to Delete SourceTemplate------------" + _SourceTemplate);
                    throw exx;
                }
            }
        }

        public string ReplaceValuesInHTML(string _htmlContent, DetailedReportWriter drr, string _dOfSVisit)
        {
            try
            {
                #region ValuesAssigning
                _htmlContent = _htmlContent.Replace("<JBNU>", drr.FTR_JobNumber);
                _htmlContent = _htmlContent.Replace("<JobNumber>", drr.FTR_JobNumber);

                string _dOfRpt = "";
                DateTime _dtime = new DateTime();
                if (!string.IsNullOrEmpty(drr.FTR_DateOfReport))
                {
                    _dOfRpt = drr.FTR_DateOfReport;
                    _dtime = DateTime.ParseExact(_dOfRpt, "MM-dd-yyyy", System.Globalization.CultureInfo.InvariantCulture);
                    _dOfRpt = _dtime.ToString("MMMM d, yyyy");
                }
                _htmlContent = _htmlContent.Replace("<ReportDate>", _dOfRpt);

                _htmlContent = _htmlContent.Replace("<SiteVisitDate>", _dOfSVisit);

                string OconnorLogo = FTRAPILink + "/Images/oconnor_logo.png";

                _htmlContent = _htmlContent.Replace("<OconnorLogo>", OconnorLogo);

                if (string.IsNullOrEmpty(drr.FTR_Company))
                {
                    _htmlContent = _htmlContent.Replace("<ClientName1>", "");
                    _htmlContent = _htmlContent.Replace("<ClientCompany>", drr.ClientName1);
                }
                else
                {
                    _htmlContent = _htmlContent.Replace("<ClientName1>", drr.ClientName1);
                    _htmlContent = _htmlContent.Replace("<ClientCompany>", drr.FTR_Company);
                }

                _htmlContent = _htmlContent.Replace("<ClientLastName>", drr.FTR_LastName01);
                _htmlContent = _htmlContent.Replace("<ClientAddress>", drr.FTR_Address);

                string ClientName1ClientCompany = drr.ClientName1 + (!string.IsNullOrEmpty(drr.FTR_Company) ? ", " + drr.FTR_Company : "");
                _htmlContent = _htmlContent.Replace("<ClientName1ClientCompany>", ClientName1ClientCompany);
                _htmlContent = _htmlContent.Replace("<ClientFullAddress>", drr.ClientFullAddress);
                _htmlContent = _htmlContent.Replace("<ClientCityStateZip>", drr.FTR_ClientCityName + ", " + drr.FTR_ClientStateName + " " + drr.FTR_Zip);
                _htmlContent = _htmlContent.Replace("<PropertyName>", drr.FTR_PropertyName);

                List<string> _checkString = new List<string> { "a", "e", "i", "o", "u" };

                //string _propertyTypeName = _checkString.Contains(drr.FTR_PropertyTypeName[0].ToString().Trim().ToLower())
                //                            ? "an " + drr.FTR_PropertyTypeName
                //                            : drr.FTR_PropertyTypeName;

                string _propertyTypeName = drr.FTR_PropertyTypeName;

                if (!string.IsNullOrWhiteSpace(drr.FTR_PropertyTypeName))
                {
                    string firstChar = drr.FTR_PropertyTypeName.Trim()[0].ToString().ToLower();

                    if (_checkString.Contains(firstChar))
                    {
                        _propertyTypeName = "an " + drr.FTR_PropertyTypeName;
                    }
                }


                _htmlContent = _htmlContent.Replace("<PropertyTypeName>", _propertyTypeName);
                _htmlContent = _htmlContent.Replace("<PropertyTypeNameForReport>", drr.FTR_PropertyTypeNameForReport);

                string _bldgSqft = drr.FTR_BuildingAreaSqft > 0 ? drr.FTR_BuildingAreaSqft.ToString() : "0";
                _bldgSqft = FormatCellValue(_bldgSqft);
                _htmlContent = _htmlContent.Replace("<BuildingArea>", _bldgSqft);

                int num = 0;
                bool isNumeric = int.TryParse(drr.FTR_Tracks, out num);
                string _tract = num > 1 ? " tracts" : " tract";
                string _tracks = isNumeric ? NumberToWordsConverter.NumberToWords(num).ToLower() + _tract : drr.FTR_Tracks;

                _htmlContent = _htmlContent.Replace("<Tract>", _tracks);
                _htmlContent = _htmlContent.Replace("<LandAreaAcres>", drr.FTR_LandAreaAcres.ToString());

                string _landArSqft = drr.FTR_LandAreaSqft > 0 ? drr.FTR_LandAreaSqft.ToString() : "0";
                _landArSqft = FormatCellValue(_landArSqft);

                _htmlContent = _htmlContent.Replace("<LandAreaSqFt>", _landArSqft);
                _htmlContent = _htmlContent.Replace("<SiteLocation>", drr.FTR_SiteLocation);
                _htmlContent = _htmlContent.Replace("<PropertyCity>", drr.FTR_PropCityName);
                _htmlContent = _htmlContent.Replace("<CountyOrParish>", drr.FTR_CountryorParish);
                _htmlContent = _htmlContent.Replace("<PropertyState>", drr.FTR_PropStateName);
                _htmlContent = _htmlContent.Replace("<PropertyZip>", drr.FTR_ZipPropInfo);
                _htmlContent = _htmlContent.Replace("<PhysicalAddress>", drr.PhysicalLocationAddress);
                string addrCity = string.Format("{0}, {1}", drr.FTR_PhysicalAddress, drr.FTR_PropCityName);
                _htmlContent = _htmlContent.Replace("<AddressCity>", addrCity);
                string stateZip = string.Format("{0}, {1}", drr.FTR_PropStateName, drr.FTR_ZipPropInfo);
                _htmlContent = _htmlContent.Replace("<StateZip>", stateZip);
                _htmlContent = _htmlContent.Replace("<FTRAppraiser>", drr.FTR_AppraiserName);
                _htmlContent = _htmlContent.Replace("<FTRAppraiserLicenseNumber>", drr.FTR_AppraiserLicenseNumber);
                _htmlContent = _htmlContent.Replace("<FTRAppraiserTitle>", drr.FTR_AppraiserTitle);
                _htmlContent = _htmlContent.Replace("<EstateName>", drr.FTR_EstateName);
                _htmlContent = _htmlContent.Replace("<SiteDescription>", drr.FTR_SiteDescription);
                _htmlContent = _htmlContent.Replace("<Source>", drr.FTR_Source);
                _htmlContent = _htmlContent.Replace("<BuildingDescription>", drr.FTR_BuildingDescription);
                _htmlContent = _htmlContent.Replace("<YearBuilt>", drr.FTR_YearBuilt.ToString());
                _htmlContent = _htmlContent.Replace("<ParkingDescription>", drr.FTR_ParkingDescription);
                string _css = string.IsNullOrEmpty(drr.FTR_CostSegregationSpecialist)
                              ? drr.FTR_OtherCostSegregationSpecialist
                              : drr.FTR_CostSegregationSpecialist;

                _htmlContent = _htmlContent.Replace("<SiteVistedPersonName>", _css);
                _htmlContent = _htmlContent.Replace("<CostSegregationSpecialist>", _css);

                _htmlContent = _htmlContent.Replace("<DateOfSiteVisit>", _dOfSVisit);

                string _effDate = "";
                if (!string.IsNullOrEmpty(drr.EffectiveDate))
                {
                    _effDate = drr.EffectiveDate;
                    _dtime = DateTime.ParseExact(_effDate, "MM-dd-yyyy", System.Globalization.CultureInfo.InvariantCulture);
                    _effDate = _dtime.ToString("MMMM d, yyyy");
                }


                // Build combined effective dates only for Excel files that actually exist (mirrors BuildExcelBreakdownTableHtml)
                var _allEffDates = new List<string>();

                if (drr.FTR_ReportType == (int)ReportType.Acquisition || drr.FTR_ReportType == (int)ReportType.AcquisitionPlusTI)
                {
                    string _acqPath = GetExcelPath((int)ReportType.Acquisition, drr.FTR_AddressID, drr.FTR_JobNumber, false);
                    if (File.Exists(_acqPath))
                        _allEffDates.Add(_effDate);
                }
                else if (drr.FTR_ReportType == (int)ReportType.NewConstruction)
                {
                    _allEffDates.Add(_effDate);
                }

                if (drr.FTR_ReportType == (int)ReportType.TenantImprovement || drr.FTR_ReportType == (int)ReportType.AcquisitionPlusTI)
                {
                    string _tiPath = GetExcelPath((int)ReportType.TenantImprovement, drr.FTR_AddressID, drr.FTR_JobNumber, true);
                    if (File.Exists(_tiPath) && !string.IsNullOrWhiteSpace(drr.TIEffectiveDate))
                    {
                        try
                        {
                            DateTime _tiDate = DateTime.ParseExact(drr.TIEffectiveDate, "MM-dd-yyyy", CultureInfo.InvariantCulture);
                            _allEffDates.Add(_tiDate.ToString("MMMM dd, yyyy"));
                        }
                        catch (FormatException) { }
                    }
                }

                if (!string.IsNullOrEmpty(drr.FTR_MultipleExcel))
                {
                    try
                    {
                        List<ExcelInfo> _mexList = JsonConvert.DeserializeObject<List<ExcelInfo>>(drr.FTR_MultipleExcel);
                        foreach (var _mex in _mexList)
                        {
                            if (!string.IsNullOrEmpty(_mex.InServiceDate))
                            {
                                DateTime _mexDate;
                                if (DateTime.TryParse(_mex.InServiceDate, out _mexDate))
                                    _allEffDates.Add(_mexDate.ToString("MMMM dd, yyyy"));
                                else
                                    _allEffDates.Add(_mex.InServiceDate);
                            }
                        }
                    }
                    catch (Exception) { }
                }

                // Format: "D1", "D1 and D2", "D1, D2 and D3", etc. Fallback to _effDate if no files uploaded.
                string _combinedDates = _allEffDates.Count == 1 ? _allEffDates[0] : _effDate;
                if (_allEffDates.Count > 1)
                {
                    var _sbDates = new StringBuilder();
                    for (int _di = 0; _di < _allEffDates.Count; _di++)
                    {
                        if (_di == 0)
                            _sbDates.Append(_allEffDates[_di]);
                        else if (_di == _allEffDates.Count - 1)
                            _sbDates.Append(" and ").Append(_allEffDates[_di]);
                        else
                            _sbDates.Append(", ").Append(_allEffDates[_di]);
                    }
                    _combinedDates = _sbDates.ToString();
                }

                // Replace combined placeholder first (covers all locations where both appear together)
                _htmlContent = _htmlContent.Replace("<EffectiveDate> <TIEffectiveDate>", _combinedDates);
                // Replace any remaining standalone occurrences
                _htmlContent = _htmlContent.Replace("<EffectiveDate>", _effDate);
                _htmlContent = _htmlContent.Replace("<TIEffectiveDate>", "");

                _htmlContent = _htmlContent.Replace("<FloodMapPanel>", drr.FTR_FloodMapPanel);

                string _flMapDt = "";
                if (!string.IsNullOrEmpty(drr.FTR_FloodMapdate))
                {
                    _flMapDt = drr.FTR_FloodMapdate;
                    _dtime = DateTime.ParseExact(_flMapDt, "MM-dd-yyyy", System.Globalization.CultureInfo.InvariantCulture);
                    _flMapDt = _dtime.ToString("MMMM d, yyyy");
                }

                _htmlContent = _htmlContent.Replace("<FloodMapDate>", _flMapDt);
                _htmlContent = _htmlContent.Replace("<FloodMapZoneName>", drr.FTR_FloodMapZoneName);
                _htmlContent = _htmlContent.Replace("<FloodZoneDescription>", drr.FTR_FloodZoneDescriptionName);
                _htmlContent = _htmlContent.Replace("<WhoprovidedCurrentOwnerInformation>", drr.FTR_WhoprovidedCurrentOwnerInformation);
                _htmlContent = _htmlContent.Replace("<OwnerOfRecord>", drr.FTR_OwnerofRecord);

                string OwnershipProcess = "placed in-service";
                string ReportedAsDesc = "depreciable basis";

                if (drr.FTR_ReportType == (int)ReportType.Acquisition
                    || drr.FTR_ReportType == (int)ReportType.AcquisitionPlusTI)
                {
                    OwnershipProcess = "acquired";
                    ReportedAsDesc = "purchase price";
                }

                _htmlContent = _htmlContent.Replace("<OwnershipProcess>", OwnershipProcess);
                _htmlContent = _htmlContent.Replace("<ReportedAsDesc>", ReportedAsDesc);

                string _purchVal = drr.FTR_PurchasePrice > 0 ? FormatCellValue(drr.FTR_PurchasePrice.ToString(), true) : "$0";
                _htmlContent = _htmlContent.Replace("<PurchasePrice>", _purchVal);

                _htmlContent = _htmlContent.Replace("<PriorOwner>", drr.FTR_PriorOwner);
                _htmlContent = _htmlContent.Replace("<AccountNumber>", drr.FTR_AccountNumber);
                _htmlContent = _htmlContent.Replace("<PointOfContact>", drr.FTR_PointofContact);
                _htmlContent = _htmlContent.Replace("<PointOfContactAccompanied>", drr.FTR_PointofContactAccompanied);

                string _depVal = drr.Year5DepreValue > 0 ? FormatCellValue(drr.Year5DepreValue.ToString()) : "0";
                _htmlContent = _htmlContent.Replace("<FiveYrVal>", _depVal);
                _depVal = drr.Year7DepreValue > 0 ? FormatCellValue(drr.Year7DepreValue.ToString()) : "0";
                _htmlContent = _htmlContent.Replace("<SeveYrVal>", _depVal);
                _depVal = drr.Year15DepreValue > 0 ? FormatCellValue(drr.Year15DepreValue.ToString()) : "0";
                _htmlContent = _htmlContent.Replace("<FifYrVal>", _depVal);

                _htmlContent = _htmlContent.Replace("<ExcelBreakdownTable>", BuildExcelBreakdownTableHtml(drr));

                _htmlContent = _htmlContent.Replace("<SiteVisitDesc>", drr.SiteVisitDescription);

                _logger.Info("Replace values in HTML :: drr.CoverPagePhotoPath : " + drr.CoverPagePhotoPath);

                var CoverPagePhotoPath = string.IsNullOrEmpty(drr.CoverPagePhotoPath) ? "" : drr.CoverPagePhotoPath;
                //fileprepapps01
                if (FTRAPILink.Contains("ftr.poconnor.com"))
                {
                    CoverPagePhotoPath = CoverPagePhotoPath.Replace(FTRRW_API_UAT, "");
                }
                string _coverPgPhoto = FTRAPILink + CoverPagePhotoPath;
                _logger.Info("Replace values in HTML :: _coverPgPhoto : " + _coverPgPhoto);
                _htmlContent = _htmlContent.Replace("<CoverPagePhoto>", _coverPgPhoto);

                return _htmlContent;
                #endregion
            }
            catch (Exception ex)
            {
                _logger.Error("----Error:------ReplaceValuesInDocument()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                throw ex;
            }
        }

        private void MergeDocuments(string path, ref PdfDocument outPdf)
        {
            try
            {
                string _type = MimeMapping.GetMimeMapping(path);

                if (_type == "application/pdf")
                {
                    MergePdf(path, ref outPdf);
                }
                else if (_type == "image/jpeg")
                {
                    string fileName = Path.GetFileNameWithoutExtension(path);
                    string _pdfPath = ExcelUtilPath + "\\" + fileName + ".pdf";
                    ConvertImageToPdf(path, ref _pdfPath);
                    MergePdf(_pdfPath, ref outPdf);
                }
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------MergeDocuments()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
            }
        }

        private void MergePdf(string path, ref PdfDocument outPdf)
        {
            try
            {
                if (path != "")
                {
                    using (PdfDocument Pdf = PdfReader.Open(path, PdfDocumentOpenMode.Import))
                    {
                        for (int i = 0; i < Pdf.PageCount; i++)
                        {
                            outPdf.AddPage(Pdf.Pages[i]);
                        }
                    }
                }
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------MergePdf()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
            }
        }

        private void EditPdf(string pdfPath, out string outPath, string title)
        {
            _logger.Info("---------EditPdf()-- Starts ------------");

            outPath = "";
            try
            {
                string newFile = Path.GetFileNameWithoutExtension(pdfPath) + "_" + Guid.NewGuid() + ".pdf";
                outPath = Path.GetDirectoryName(pdfPath) + "\\" + newFile;

                string oldFile = pdfPath;

                // open the reader
                iTextSharp.text.pdf.PdfReader reader = new iTextSharp.text.pdf.PdfReader(oldFile);
                iTextSharp.text.Rectangle size = reader.GetPageSizeWithRotation(1);
                iTextSharp.text.Document document = new iTextSharp.text.Document(size);

                // open the writer
                FileStream fs = new FileStream(outPath, FileMode.Create, FileAccess.Write);
                iTextSharp.text.pdf.PdfWriter writer = iTextSharp.text.pdf.PdfWriter.GetInstance(document, fs);
                document.Open();

                // the pdf content
                iTextSharp.text.pdf.PdfContentByte cb = writer.DirectContent;

                // Copy pages from input to output document
                for (int i = 1; i <= reader.NumberOfPages; i++)
                {
                    var existingRec = reader.GetPageSizeWithRotation(i);
                    var newRec = new iTextSharp.text.Rectangle(0.0f, 0.0f, existingRec.Width + 50, existingRec.Height + 25, 0);

                    document.SetPageSize(newRec);
                    document.NewPage();

                    iTextSharp.text.pdf.PdfImportedPage pagee = writer.GetImportedPage(reader, i);
                    int rotation = reader.GetPageRotation(i);

                    if (rotation == 90 || rotation == 270)
                        cb.AddTemplate(pagee, 0, -1f, 1f, 0, 0, reader.GetPageSizeWithRotation(i).Height);
                    else cb.AddTemplate(pagee, 1f, 0, 0, 1f, 25, 13);
                }

                // select the font properties
                iTextSharp.text.pdf.BaseFont bf = iTextSharp.text.pdf.BaseFont.CreateFont(iTextSharp.text.pdf.BaseFont.HELVETICA
                    , iTextSharp.text.pdf.BaseFont.CP1252, iTextSharp.text.pdf.BaseFont.NOT_EMBEDDED);
                cb.SetColorFill(iTextSharp.text.BaseColor.DARK_GRAY);
                cb.SetFontAndSize(bf, 8);

                // write the text in the pdf content
                string text = string.Empty;
                //cb.BeginText();

                //// put the alignment and coordinates here
                //cb.ShowTextAligned(1, text, 520, 640, 0);
                //cb.EndText();
                cb.BeginText();
                text = title;
                // put the alignment and coordinates here
                cb.ShowTextAligned(2, text, 250, 850, 0);
                cb.EndText();

                // create the new page and add it to the pdf
                iTextSharp.text.pdf.PdfImportedPage page = writer.GetImportedPage(reader, 1);
                cb.AddTemplate(page, 0, 0);

                // close the streams and voilá the file should be changed :)
                document.Close();
                fs.Close();
                writer.Close();
                reader.Close();

                _logger.Info("---------EditPdf()-- Ends ------------");
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------EditPdf()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
            }
        }

        private void ConvertImageToPdf(string srcFilename, ref string dstFilename)
        {
            try
            {
                using (var ms = new MemoryStream())
                {
                    var document = new iTextSharp.text.Document(iTextSharp.text.PageSize.A4);
                    iTextSharp.text.pdf.PdfWriter.GetInstance(document, ms).SetFullCompression();
                    document.Open();
                    var image = iTextSharp.text.Image.GetInstance(srcFilename);

                    image.SetAbsolutePosition(10, 300);
                    //image.ScaleAbsoluteHeight(document.PageSize.Height);
                    //image.ScaleAbsoluteWidth(document.PageSize.Width);
                    image.ScaleAbsoluteHeight(300);
                    float _imgWidth = image.Width > document.PageSize.Width ? document.PageSize.Width - 20 : image.Width;
                    image.ScaleAbsoluteWidth(_imgWidth);

                    document.SetPageSize(iTextSharp.text.PageSize.A4);
                    document.Add(image);
                    document.Close();
                    File.WriteAllBytes(dstFilename, ms.ToArray());
                }
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------ConvertImageToPdf()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                dstFilename = "";
            }
        }

        private void GetDepreciationValues(DetailedReportWriter reportInfo, out double Yr5Val, out double Yr7Val, out double Yr15Val)
        {
            _logger.Info("---------GetDepreciationValues()-- Starts ------------");

            Yr5Val = 0;
            Yr7Val = 0;
            Yr15Val = 0;
            string fileOutput = string.Empty;

            try
            {
                ExcelWorksheet newexcelWorksheet = null;

                GenerateExcelUtility(reportInfo, out fileOutput, out newexcelWorksheet);

                #region AdjRCNValues
                //_logger.Info("Cells['C34'].Value : " + newexcelWorksheet.Cells["C34"].Value);

                //try
                //{
                //    newexcelWorksheet.Cells["C34"].Calculate();//5Yr$Value
                //}
                //catch (Exception exx)
                //{
                //    _logger.Info("Error in Cells['C34'].Value. Message : " + exx);
                //}

                //_logger.Info("After Cells['C34'].Value");

                //if (newexcelWorksheet.Cells["C34"].Value.ToString() != "#NUM!")
                //{
                //    _logger.Info("Cells['C34'].Value : " + newexcelWorksheet.Cells["C34"].Value);

                //    Yr5Val = Convert.ToDouble(newexcelWorksheet.Cells["C34"].Value);
                //    Yr5Val = Math.Round(Yr5Val);
                //}


                //_logger.Info("Cells['C35'].Value : " + newexcelWorksheet.Cells["C35"].Value);
                //newexcelWorksheet.Cells["C35"].Calculate();//7Yr$Value
                //if (newexcelWorksheet.Cells["C35"].Value.ToString() != "#NUM!")
                //{
                //    Yr7Val = Convert.ToDouble(newexcelWorksheet.Cells["C35"].Value);
                //    Yr7Val = Math.Round(Yr7Val);
                //}

                //_logger.Info("Cells['C36'].Value : " + newexcelWorksheet.Cells["C36"].Value);
                //newexcelWorksheet.Cells["C36"].Calculate();//15Yr$Value
                //if (newexcelWorksheet.Cells["C36"].Value.ToString() != "#NUM!")
                //{
                //    Yr15Val = Convert.ToDouble(newexcelWorksheet.Cells["C36"].Value);
                //    Yr15Val = Math.Round(Yr15Val);
                //}
                #endregion

                #region AllocationToDepreciableBasis

                _logger.Info("Cells['N34'].Value : " + newexcelWorksheet.Cells["N34"].Value);

                try
                {
                    newexcelWorksheet.Cells["N34"].Calculate();//5Yr$Value
                }
                catch (Exception exx)
                {
                    _logger.Info("Error in Cells['N34'].Value. Message : " + exx);
                }

                _logger.Info("After Cells['N34'].Value");

                if (newexcelWorksheet.Cells["N34"].Value.ToString() != "#NUM!")
                {
                    _logger.Info("Cells['N34'].Value : " + newexcelWorksheet.Cells["N34"].Value);

                    Yr5Val = Convert.ToDouble(newexcelWorksheet.Cells["N34"].Value);
                    Yr5Val = Math.Round(Yr5Val);
                }


                _logger.Info("Cells['N35'].Value : " + newexcelWorksheet.Cells["N35"].Value);
                newexcelWorksheet.Cells["N35"].Calculate();//7Yr$Value
                if (newexcelWorksheet.Cells["N35"].Value.ToString() != "#NUM!")
                {
                    Yr7Val = Convert.ToDouble(newexcelWorksheet.Cells["N35"].Value);
                    Yr7Val = Math.Round(Yr7Val);
                }

                _logger.Info("Cells['N36'].Value : " + newexcelWorksheet.Cells["N36"].Value);
                newexcelWorksheet.Cells["N36"].Calculate();//15Yr$Value
                if (newexcelWorksheet.Cells["N36"].Value.ToString() != "#NUM!")
                {
                    Yr15Val = Convert.ToDouble(newexcelWorksheet.Cells["N36"].Value);
                    Yr15Val = Math.Round(Yr15Val);
                }

                #endregion

                newexcelWorksheet.Dispose();

                _logger.Info("---------GetDepreciationValues()-- Ends ------------");
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------GetDepreciationValues()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
            }
        }

        private string BuildExcelBreakdownTableHtml(DetailedReportWriter reportInfo)
        {
            var rowNames = new List<string>();
            var row5 = new List<double>();
            var row7 = new List<double>();
            var row15 = new List<double>();

            try
            {
                if (reportInfo.FTR_ReportType == (int)ReportType.Acquisition || reportInfo.FTR_ReportType == (int)ReportType.AcquisitionPlusTI)
                {
                    string acqFilePath = GetExcelPath((int)ReportType.Acquisition, reportInfo.FTR_AddressID, reportInfo.FTR_JobNumber, false);
                    if (File.Exists(acqFilePath))
                    {
                        double acq5 = 0, acq7 = 0, acq15 = 0;
                        using (ExcelPackage pkg = new ExcelPackage(new FileInfo(acqFilePath)))
                        {
                            var ws = pkg.Workbook.Worksheets.First();
                            acq5 = GetCellValue(ws, "N34");
                            acq7 = GetCellValue(ws, "N35");
                            acq15 = GetCellValue(ws, "N36");
                        }
                        string acqName = Path.GetFileNameWithoutExtension(!string.IsNullOrEmpty(reportInfo.FTR_ExcelUploadName) ? reportInfo.FTR_ExcelUploadName : "Acquisition");
                        rowNames.Add(acqName); row5.Add(acq5); row7.Add(acq7); row15.Add(acq15);
                    }
                }

                if (reportInfo.FTR_ReportType == (int)ReportType.TenantImprovement || reportInfo.FTR_ReportType == (int)ReportType.AcquisitionPlusTI)
                {
                    string tiFilePath = GetExcelPath((int)ReportType.TenantImprovement, reportInfo.FTR_AddressID, reportInfo.FTR_JobNumber, true);
                    if (File.Exists(tiFilePath))
                    {
                        double ti5 = 0, ti7 = 0, ti15 = 0;
                        using (ExcelPackage pkg = new ExcelPackage(new FileInfo(tiFilePath)))
                        {
                            var ws = pkg.Workbook.Worksheets.First();
                            ti5 = GetCellValue(ws, "N34");
                            ti7 = GetCellValue(ws, "N35");
                            ti15 = GetCellValue(ws, "N36");
                        }
                        string tiName = Path.GetFileNameWithoutExtension(!string.IsNullOrEmpty(reportInfo.FTR_TIExcelUploadName) ? reportInfo.FTR_TIExcelUploadName : "Tenant Improvement");
                        rowNames.Add(tiName); row5.Add(ti5); row7.Add(ti7); row15.Add(ti15);
                    }
                }

                if (reportInfo.FTR_ReportType == (int)ReportType.NewConstruction)
                {
                    string ncName = Path.GetFileNameWithoutExtension(!string.IsNullOrEmpty(reportInfo.FTR_ExcelUploadName) ? reportInfo.FTR_ExcelUploadName : "New Construction");
                    rowNames.Add(ncName); row5.Add(reportInfo.Year5DepreValue); row7.Add(reportInfo.Year7DepreValue); row15.Add(reportInfo.Year15DepreValue);
                }

                if (!string.IsNullOrEmpty(reportInfo.FTR_MultipleExcel))
                {
                    List<ExcelInfo> multipleExcels = JsonConvert.DeserializeObject<List<ExcelInfo>>(reportInfo.FTR_MultipleExcel);
                    // FTR_MultipleExcelPath has raw DB paths (/UploadedFiles/...) that GetPhysicalPath resolves correctly
                    List<ExcelInfo> rawPathExcels = new List<ExcelInfo>();
                    if (!string.IsNullOrEmpty(reportInfo.FTR_MultipleExcelPath))
                        rawPathExcels = JsonConvert.DeserializeObject<List<ExcelInfo>>(reportInfo.FTR_MultipleExcelPath);

                    for (int _idx = 0; _idx < multipleExcels.Count; _idx++)
                    {
                        string meName = Path.GetFileNameWithoutExtension(!string.IsNullOrEmpty(multipleExcels[_idx].ExcelFileName) ? multipleExcels[_idx].ExcelFileName : "Additional Excel");
                        double me5 = multipleExcels[_idx].Excel5YearValue;
                        double me7 = multipleExcels[_idx].Excel7YearValue;
                        double me15 = multipleExcels[_idx].Excel15YearValue;

                        if (me5 == 0 && me7 == 0 && me15 == 0)
                        {
                            string rawSrc = (_idx < rawPathExcels.Count && !string.IsNullOrEmpty(rawPathExcels[_idx].ExcelSrc))
                                ? rawPathExcels[_idx].ExcelSrc
                                : multipleExcels[_idx].ExcelSrc;

                            if (!string.IsNullOrEmpty(rawSrc))
                            {
                                string _phyPath = "";
                                GetPhysicalPath(rawSrc, ref _phyPath);
                                if (File.Exists(_phyPath))
                                {
                                    using (ExcelPackage pkg = new ExcelPackage(new FileInfo(_phyPath)))
                                    {
                                        var ws = pkg.Workbook.Worksheets.First();
                                        me5 = GetCellValue(ws, "N34");
                                        me7 = GetCellValue(ws, "N35");
                                        me15 = GetCellValue(ws, "N36");
                                    }
                                }
                            }
                        }

                        rowNames.Add(meName); row5.Add(me5); row7.Add(me7); row15.Add(me15);
                    }
                }
            }
            catch (Exception ex)
            {
                _logger.Error("Error in BuildExcelBreakdownTableHtml: " + ex.Message);
                return string.Format(
                    @"<table style=""margin-left: 25%;"" class=""bold-text""><tr><th colspan=""3"">SHORT-LIFE DEPRECIATION COMPONENTS</th></tr>" +
                    @"<tr><td style=""text-align:end;"">5 Year Items - </td><td>$ </td><td>{0}</td></tr>" +
                    @"<tr><td style=""text-align:end;"">7 Year Items - </td><td>$ </td><td>{1}</td></tr>" +
                    @"<tr><td style=""text-align:end;"">15 Year Items -</td><td>$ </td><td>{2}</td></tr></table>",
                    reportInfo.Year5DepreValue > 0 ? FormatCellValue(reportInfo.Year5DepreValue.ToString()) : "0",
                    reportInfo.Year7DepreValue > 0 ? FormatCellValue(reportInfo.Year7DepreValue.ToString()) : "0",
                    reportInfo.Year15DepreValue > 0 ? FormatCellValue(reportInfo.Year15DepreValue.ToString()) : "0");
            }

            double total5 = 0, total7 = 0, total15 = 0;
            for (int i = 0; i < rowNames.Count; i++) { total5 += row5[i]; total7 += row7[i]; total15 += row15[i]; }

            string thStyle = @"padding: 8px 20px; text-align: right; border-bottom: 2px solid black; white-space: nowrap; font-weight: bold;";
            string thNameStyle = @"padding: 8px 20px; text-align: left; border-bottom: 2px solid black; white-space: nowrap; font-weight: bold;";
            string tdStyle = @"padding: 8px 20px; text-align: right; white-space: nowrap; font-weight: normal;";
            string tdNameStyle = @"padding: 8px 20px; text-align: left; white-space: nowrap; font-weight: normal;";
            string tdTotalStyle = @"padding: 8px 20px; text-align: right; white-space: nowrap; border-top: 2px solid black; font-weight: bold;";
            string tdTotalNameStyle = @"padding: 8px 20px; text-align: left; white-space: nowrap; border-top: 2px solid black; font-weight: bold;";

            var sb = new StringBuilder();
            sb.Append(@"<div style=""padding: 0 8%;"">");
            sb.Append(@"<table style=""border-collapse: collapse; width: 100%;"">");
            sb.AppendFormat(@"<tr><th style=""{0}"">Name</th><th style=""{1}"">5 Year Items</th><th style=""{1}"">7 Year Items</th><th style=""{1}"">15 Year Items</th></tr>",
                thNameStyle, thStyle);

            for (int i = 0; i < rowNames.Count; i++)
            {
                sb.AppendFormat(@"<tr><td style=""{0}"">{1}</td><td style=""{2}"">$ {3}</td><td style=""{2}"">$ {4}</td><td style=""{2}"">$ {5}</td></tr>",
                    tdNameStyle, rowNames[i],
                    tdStyle,
                    row5[i] > 0 ? FormatCellValue(row5[i].ToString()) : "0",
                    row7[i] > 0 ? FormatCellValue(row7[i].ToString()) : "0",
                    row15[i] > 0 ? FormatCellValue(row15[i].ToString()) : "0");
            }

            sb.AppendFormat(@"<tr><td style=""{0}"">Total</td><td style=""{1}"">$ {2}</td><td style=""{1}"">$ {3}</td><td style=""{1}"">$ {4}</td></tr>",
                tdTotalNameStyle, tdTotalStyle,
                total5 > 0 ? FormatCellValue(total5.ToString()) : "0",
                total7 > 0 ? FormatCellValue(total7.ToString()) : "0",
                total15 > 0 ? FormatCellValue(total15.ToString()) : "0");

            sb.Append("</table>");
            sb.Append("</div>");

            return sb.ToString();
        }

        private void GetDepreciationValuesThiru(DetailedReportWriter reportInfo, out double Yr5Val, out double Yr7Val, out double Yr15Val)
        {
            _logger.Info("---------GetDepreciationValues()-- Starts ------------");

            Yr5Val = 0;
            Yr7Val = 0;
            Yr15Val = 0;

            try
            {
                double acq5 = 0, acq7 = 0, acq15 = 0;
                double ti5 = 0, ti7 = 0, ti15 = 0;

                // =========================================
                // ACQUISITION VALUES
                // =========================================

                if (reportInfo.FTR_ReportType == (int)ReportType.Acquisition || reportInfo.FTR_ReportType == (int)ReportType.AcquisitionPlusTI)
                {
                    // Read directly from the saved uploaded Excel — GenerateExcelUtility calls AssignValuesToExcel
                    // which overwrites the Depreciable Basis cell and breaks the N34/N35/N36 formula chain.
                    // Reading the cached values from the original uploaded file avoids this corruption.
                    string acqFilePath = GetExcelPath((int)ReportType.Acquisition, reportInfo.FTR_AddressID, reportInfo.FTR_JobNumber, false);
                    _logger.Info("Looking for Acquisition Excel at: " + acqFilePath);

                    if (File.Exists(acqFilePath))
                    {
                        var acqFile = new FileInfo(acqFilePath);
                        using (ExcelPackage acqPkg = new ExcelPackage(acqFile))
                        {
                            var acqWs = acqPkg.Workbook.Worksheets.First();
                            acq5 = GetCellValue(acqWs, "N34");
                            acq7 = GetCellValue(acqWs, "N35");
                            acq15 = GetCellValue(acqWs, "N36");
                            _logger.Info(string.Format("Acquisition Excel values — 5yr:{0}, 7yr:{1}, 15yr:{2}", acq5, acq7, acq15));
                        }
                    }
                    else
                    {
                        _logger.Info("Acquisition Excel not found at: " + acqFilePath);
                    }
                }

                // =========================================
                // TI VALUES
                // =========================================

                if (reportInfo.FTR_ReportType == (int)ReportType.TenantImprovement || reportInfo.FTR_ReportType == (int)ReportType.AcquisitionPlusTI)
                {
                    string tiFilePath = GetExcelPath((int)ReportType.TenantImprovement, reportInfo.FTR_AddressID, reportInfo.FTR_JobNumber, true);
                    _logger.Info("Looking for TI Excel at: " + tiFilePath);

                    if (File.Exists(tiFilePath))
                    {
                        var tiFile = new FileInfo(tiFilePath);
                        using (ExcelPackage tiPkg = new ExcelPackage(tiFile))
                        {
                            var tiWs = tiPkg.Workbook.Worksheets.First();
                            try { tiWs.Cells["N34"].Calculate(); } catch { }
                            try { tiWs.Cells["N35"].Calculate(); } catch { }
                            try { tiWs.Cells["N36"].Calculate(); } catch { }
                            ti5 = GetCellValue(tiWs, "N34");
                            ti7 = GetCellValue(tiWs, "N35");
                            ti15 = GetCellValue(tiWs, "N36");
                            _logger.Info(string.Format("TI Excel values — 5yr:{0}, 7yr:{1}, 15yr:{2}", ti5, ti7, ti15));
                        }
                    }
                    else
                    {
                        _logger.Info("TI Excel not found at: " + tiFilePath);
                    }
                }

                // =========================================
                // FINAL SUM
                // =========================================

                Yr5Val = acq5 + ti5;
                Yr7Val = acq7 + ti7;
                Yr15Val = acq15 + ti15;

                _logger.Info($"Final Values => 5Yr:{Yr5Val}, 7Yr:{Yr7Val}, 15Yr:{Yr15Val}");

                _logger.Info("---------GetDepreciationValues()-- Ends ------------");
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------GetDepreciationValues()--------------Message: "
                    + ex.Message + " /r/n InnerException: " + ex.InnerException);
            }
        }

        private double GetCellValue(ExcelWorksheet worksheet, string cellName)
        {
            try
            {
                var cell = worksheet.Cells[cellName].Value;

                if (cell == null)
                    return 0;

                string value = cell.ToString();

                if (value == "#NUM!" || value == "#REF!")
                    return 0;

                return Math.Round(Convert.ToDouble(value));
            }
            catch
            {
                return 0;
            }
        }

        private string GeneratePhotoPages(List<ImageTest> imgTst)
        {
            _logger.Info("---------GeneratePhotoPages()-- Starts ------------");

            try
            {
                // Check whether we have image byte arrays already loaded from disk.
                bool hasImageBytes = imgTst.Any(s => s.Image != null && s.Image.Length > 0);

                if (hasImageBytes)
                {
                    // Build photo pages as HTML with images embedded as base64 data URIs.
                    // This avoids the external service needing to fetch HTTP URLs.
                    return GeneratePhotoPagesFromBase64Html(imgTst);
                }

                // Fallback: send to external API (original behaviour when Image bytes are unavailable).
                List<ImageTest> _photos = new List<ImageTest>();
                imgTst.ForEach(s =>
                {
                    _photos.Add(new ImageTest
                    {
                        PhotoPath = s.PhotoPath,
                        PhotoDescription = s.PhotoDescription,
                        JobNumber = s.JobNumber
                    });
                });

                string PhotoPagePath = "";
                using (WebClient webClient = new WebClient())
                {
                    _logger.Info("---------GeneratePhotoPages inside web client (fallback)------------");
                    webClient.BaseAddress = ExcelToPdfAPI;
                    webClient.Headers[HttpRequestHeader.ContentType] = "application/json";
                    string data = JsonConvert.SerializeObject(_photos);
                    var response = webClient.UploadString(GeneratePhotoPagesEndPoint, data);
                    Response result = JsonConvert.DeserializeObject<Response>(response);

                    PhotoPagePath = ShortLifeItemsPdfPath + Guid.NewGuid() + ".pdf";
                    if (!string.IsNullOrEmpty(result.Data))
                    {
                        using (System.IO.FileStream stream = System.IO.File.Create(PhotoPagePath))
                        {
                            System.Byte[] byteArray = System.Convert.FromBase64String(result.Data);
                            stream.Write(byteArray, 0, byteArray.Length);
                        }
                    }
                }

                return PhotoPagePath;
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------GeneratePhotoPages()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                return "";
            }
        }

        /// <summary>
        /// Generates a photo pages PDF directly using PdfSharp — no external HTTP call needed.
        /// 2 photos per page, stacked vertically, matching the existing layout.
        /// Falls back to HTML+ConvertHtmlToPdf if PdfSharp rendering fails.
        /// </summary>
        private string GeneratePhotoPagesFromBase64Html(List<ImageTest> imgTst)
        {
            _logger.Info("---------GeneratePhotoPagesFromBase64Html (PdfSharp)-- Starts ------------");
            string photoPagePath = ShortLifeItemsPdfPath + Guid.NewGuid() + ".pdf";
            try
            {
                // A4 dimensions in points (1 pt = 1/72 inch)
                double pageW   = 595.0;
                double pageH   = 842.0;
                double marginX = 60.0;
                double marginY = 30.0;
                double gap     = 20.0;
                double captionH = 20.0;
                // Each of 2 photos gets half the vertical space minus margins/gap/captions
                double slotH = (pageH - 2 * marginY - gap - 2 * captionH) / 2.0;
                double photoW = pageW - 2 * marginX;

                using (PdfDocument document = new PdfDocument())
                {
                    for (int i = 0; i < imgTst.Count; i += 2)
                    {
                        PdfPage page   = document.AddPage();
                        page.Width     = XUnit.FromPoint(pageW);
                        page.Height    = XUnit.FromPoint(pageH);

                        using (XGraphics gfx = XGraphics.FromPdfPage(page))
                        {
                            DrawPhotoSlot(gfx, imgTst[i], 0,
                                marginX, marginY, photoW, slotH, captionH, gap);

                            if (i + 1 < imgTst.Count)
                                DrawPhotoSlot(gfx, imgTst[i + 1], 1,
                                    marginX, marginY, photoW, slotH, captionH, gap);
                        }
                    }
                    document.Save(photoPagePath);
                }

                _logger.Info("---------GeneratePhotoPagesFromBase64Html (PdfSharp)-- Ends ------------");
                return photoPagePath;
            }
            catch (Exception ex)
            {
                _logger.Warn("PdfSharp photo pages failed (" + ex.Message + "), falling back to HTML conversion.");
                return GeneratePhotoPagesHtmlFallback(imgTst, photoPagePath);
            }
        }

        private void DrawPhotoSlot(XGraphics gfx, ImageTest photo, int slot,
            double marginX, double marginY, double photoW, double slotH,
            double captionH, double gap)
        {
            double y = marginY + slot * (slotH + captionH + gap);

            // Outer border (double-line effect)
            XPen outerPen = new XPen(XColors.Black, 3);
            XPen innerPen = new XPen(XColors.Black, 1);
            gfx.DrawRectangle(outerPen, marginX, y, photoW, slotH);
            gfx.DrawRectangle(innerPen, marginX + 4, y + 4, photoW - 8, slotH - 8);

            // Image — resize before drawing to keep PDF file size small
            if (photo.Image != null && photo.Image.Length > 0)
            {
                try
                {
                    // Resize to fit the slot in points (pt ≈ 0.35 mm; 800×550 pt ≈ print quality)
                    byte[] imgBytes = ResizeImageForReport(photo.Image, 800, (int)slotH);
                    using (System.IO.MemoryStream ms = new System.IO.MemoryStream(imgBytes))
                    {
                        XImage img = XImage.FromStream(ms);
                        gfx.DrawImage(img,
                            marginX + 6, y + 6,
                            photoW - 12, slotH - 12);
                    }
                }
                catch (Exception imgEx)
                {
                    _logger.Warn("DrawPhotoSlot: could not draw image — " + imgEx.Message);
                }
            }

            // Caption below photo
            XFont captionFont = new XFont("Arial", 11, XFontStyle.Bold);
            gfx.DrawString(photo.PhotoDescription ?? "",
                captionFont, XBrushes.Black,
                new XRect(marginX, y + slotH + 3, photoW, captionH),
                XStringFormats.TopCenter);
        }

        /// Fallback: HTML base64 → external ConvertHtmlToPdf (original approach).
        private string GeneratePhotoPagesHtmlFallback(List<ImageTest> imgTst, string photoPagePath)
        {
            var sb = new StringBuilder();
            sb.Append(@"<!DOCTYPE html><html><head><style>
                body{margin:0;padding:0;font-family:Arial,sans-serif;}
                .photo-page{width:100%;padding:20px 40px;box-sizing:border-box;page-break-after:always;}
                .photo-row{display:flex;flex-direction:column;align-items:center;gap:20px;}
                .photo-item{width:75%;text-align:center;}
                .photo-box{border:2px solid #333;outline:4px solid #333;outline-offset:3px;
                            width:100%;height:300px;display:flex;align-items:center;
                            justify-content:center;overflow:hidden;background:#fff;}
                .photo-box img{max-width:100%;max-height:100%;object-fit:contain;display:block;}
                .photo-caption{font-weight:bold;font-size:14px;margin-top:8px;}
            </style></head><body>");

            foreach (var photo in imgTst)
            {
                string imgTag = "";
                if (photo.Image != null && photo.Image.Length > 0)
                    imgTag = string.Format("<img src='data:image/jpeg;base64,{0}' alt=''>",
                                          Convert.ToBase64String(photo.Image));
                sb.AppendFormat(
                    "<div class='photo-page'><div class='photo-row'><div class='photo-item'>" +
                    "<div class='photo-box'>{0}</div><div class='photo-caption'>{1}</div>" +
                    "</div></div></div>",
                    imgTag,
                    HttpUtility.HtmlEncode(photo.PhotoDescription ?? ""));
            }
            sb.Append("</body></html>");
            return ConvertHtmlToPdf(sb.ToString(), photoPagePath);
        }

        private string GeneratePdfForSpreadsheets(string ExcelSavePath)
        {
            _logger.Info("---------GenerateDepreciationListPage()-- Starts ------------");


            _logger.Info("---------Excel Data ExcelSavePath-------" + ExcelSavePath);

            ExcelSpreadsheet _excelData = new ExcelSpreadsheet();
            _excelData.SummerySpreadsheetDataSet = new SummerySheetDataSet();
            _excelData.CostBasicDataSet = new CostBasisDataSet();
            _excelData.PropertyDetailsDataSet = new PropertyDetailDataSet();
            _excelData.ResultsDataSet = new List<ResultsDataSet>();
            _excelData.SquareFootageDataSet1 = new List<Dictionary<string, string>>();
            _excelData.SquareFootageDataSet2 = new List<Dictionary<string, string>>();
            _excelData.OtherDataSet = new List<List<Dictionary<string, string>>>();

            _logger.Info("---------Excel Data Log 1------------");

            try
            {
                var file = new FileInfo(ExcelSavePath);

                using (ExcelPackage excelPackage = new ExcelPackage(file))
                {
                    using (ExcelWorkbook excelWorkBook = excelPackage.Workbook)
                    {
                        using (ExcelWorksheet excelWorksheet = excelWorkBook.Worksheets.First())
                        {
                            var _lastRow = excelWorksheet.Dimension.End.Row;

                            #region SummaryPage

                            _logger.Info("---------Excel Data Log 2------------");

                            var _cellValue = excelWorksheet.Cells[2, 14].Value;
                            _excelData.SummerySpreadsheetDataSet.Job = _cellValue != null ? _cellValue.ToString() : "";
                            _cellValue = excelWorksheet.Cells[3, 14].Value;
                            _excelData.SummerySpreadsheetDataSet.PreparedFor = _cellValue != null ? _cellValue.ToString() : "";
                            _cellValue = excelWorksheet.Cells[4, 14].Value;
                            _excelData.SummerySpreadsheetDataSet.Company = _cellValue != null ? _cellValue.ToString() : "";
                            _cellValue = excelWorksheet.Cells[5, 14].Value;
                            var _propAddr = _cellValue != null ? _cellValue.ToString() : "";
                            var _cityStateZip = excelWorksheet.Cells[6, 14].Value;
                            _excelData.SummerySpreadsheetDataSet.PropertyAddress = _propAddr;
                            _excelData.SummerySpreadsheetDataSet.PropertyStateCityZip = _cityStateZip != null ? _cityStateZip.ToString() : "";

                            _logger.Info("---------Excel Data Log 3------------");

                            _cellValue = excelWorksheet.Cells[10, 3].Value;
                            _excelData.PropertyDetailsDataSet.InserviceDate = _cellValue != null ? _cellValue.ToString().Replace('-', '/') : "";
                            _cellValue = excelWorksheet.Cells[11, 3].Value;
                            _excelData.PropertyDetailsDataSet.YearBuilt = _cellValue != null ? _cellValue.ToString() : "";
                            _cellValue = excelWorksheet.Cells[12, 3].Value;
                            _excelData.PropertyDetailsDataSet.LandUse = _cellValue != null ? _cellValue.ToString() : "";
                            _cellValue = excelWorksheet.Cells[13, 3].Value;
                            _excelData.PropertyDetailsDataSet.NoofUnits = _cellValue != null ? _cellValue.ToString() : "";

                            _logger.Info("---------Excel Data Log 3------------");

                            if (excelWorksheet.Cells[41, 1].Value != null && excelWorksheet.Cells[41, 1].Value.ToString().ToLower().Contains("square"))
                            {
                                _cellValue = excelWorksheet.Cells[26, 1].Value;
                                _excelData.CostBasicDataSet.CostBasisText1 = _cellValue != null ? FormatCellValue(_cellValue.ToString()) : "";
                                _cellValue = excelWorksheet.Cells[27, 1].Value;
                                _excelData.CostBasicDataSet.CostBasisText2 = _cellValue != null ? FormatCellValue(_cellValue.ToString()) : "";

                                _cellValue = excelWorksheet.Cells[26, 3].Value;
                                _excelData.CostBasicDataSet.CostBasisValue1 = _cellValue != null ? FormatCellValue(_cellValue.ToString()) : "";
                                _cellValue = excelWorksheet.Cells[27, 3].Value;
                                _excelData.CostBasicDataSet.CostBasisValue2 = _cellValue != null ? FormatCellValue(_cellValue.ToString()) : "";
                            }
                            else
                            {
                                _excelData.CostBasicDataSet.CostBasisText1 = "&nbsp;";
                                _excelData.CostBasicDataSet.CostBasisText2 = "&nbsp;";

                                _excelData.CostBasicDataSet.CostBasisValue1 = "";
                                _excelData.CostBasicDataSet.CostBasisValue2 = "";
                            }

                            _cellValue = excelWorksheet.Cells[28, 1].Value;
                            _excelData.CostBasicDataSet.CostBasisText3 = _cellValue != null ? FormatCellValue(_cellValue.ToString()) : "";
                            excelWorksheet.Cells[28, 3].Calculate();
                            _cellValue = excelWorksheet.Cells[28, 3].Value;
                            _excelData.CostBasicDataSet.CostBasisValue3 = _cellValue != null ? FormatCellValue(_cellValue.ToString()) : "";

                            _logger.Info("---------Excel Data Log 4------------");

                            for (var rw = 34; rw <= 39; rw++)
                            {
                                if (rw != 38)
                                {
                                    ResultsDataSet _dtSet = new ResultsDataSet();
                                    excelWorksheet.Cells[rw, 1].Calculate();
                                    _cellValue = excelWorksheet.Cells[rw, 1].Value;
                                    _dtSet.Title = _cellValue != null ? _cellValue.ToString() : "";
                                    //_logger.Info("---------Excel Data Log _dtSet.Title---" + _dtSet.Title + "---------");
                                    excelWorksheet.Cells[rw, 3].Calculate();
                                    _cellValue = excelWorksheet.Cells[rw, 3].Value;
                                    _cellValue = CheckValueError(_cellValue);
                                    _dtSet.AdjRCNValue = _cellValue != null ? FormatCellValue(_cellValue.ToString()) : "";
                                    //_logger.Info("---------Excel Data Log _dtSet.AdjRCNValue---" + _dtSet.AdjRCNValue + "---------");
                                    excelWorksheet.Cells[rw, 13].Calculate();
                                    _cellValue = excelWorksheet.Cells[rw, 13].Value;
                                    //_logger.Info("---------Excel Data Log [rw, 13]---" + _cellValue + "---------");
                                    _cellValue = CheckValueError(_cellValue);
                                    _cellValue = _cellValue.ToString() == "" ? 0 : _cellValue;
                                    _dtSet.PercentageofImps = _cellValue != null ? CheckPercentageofImps(_cellValue.ToString()) : "";
                                    //_logger.Info("---------Excel Data Log _dtSet.PercentageofImps---" + _dtSet.PercentageofImps + "---------");
                                    excelWorksheet.Cells[rw, 14].Calculate();
                                    var _igErr = excelWorksheet.IgnoredErrors.Add(excelWorksheet.Cells[rw, 14]);
                                    _igErr.Formula = true;
                                    _cellValue = excelWorksheet.Cells[rw, 14].Value;
                                    _cellValue = CheckValueError(_cellValue);
                                    _dtSet.AllocationtoDepreciableBasis = _cellValue != null ? FormatCellValue(_cellValue.ToString()) : "";
                                    //_logger.Info("---------Excel Data Log _dtSet.AllocationtoDepreciableBasis---" + _dtSet.AllocationtoDepreciableBasis + "---------");
                                    _excelData.ResultsDataSet.Add(_dtSet);
                                }
                            }

                            if (excelWorksheet.Cells[41, 1].Value != null && excelWorksheet.Cells[41, 1].Value.ToString().ToLower().Contains("square"))
                            {
                                #region SquareFootageDataSet1
                                Dictionary<string, string> set1 = new Dictionary<string, string>();

                                for (var rw = 43; rw <= 55; rw++)
                                {
                                    try
                                    {
                                        excelWorksheet.Cells[rw, 1].Calculate();
                                        _cellValue = excelWorksheet.Cells[rw, 1].Value;
                                        _cellValue = CheckValueError(_cellValue);
                                        string key = _cellValue != null ? _cellValue.ToString() : "";
                                        excelWorksheet.Cells[rw, 2].Calculate();
                                        _cellValue = excelWorksheet.Cells[rw, 2].Value;
                                        _cellValue = CheckValueError(_cellValue);
                                        string value = "";

                                        if (rw != 54)
                                        {
                                            if (set1.Select(s => s.Key == key).Count() > 0)
                                            {
                                                key = key + " ";
                                            }

                                            if (_cellValue != null)
                                            {
                                                _cellValue = FormatCellValue(_cellValue.ToString());
                                                value = _cellValue.ToString() == "" ? "-" : _cellValue.ToString();
                                            }
                                            else
                                            {
                                                value = "-";
                                            }
                                        }
                                        else
                                        {
                                            key = "&nbsp;";
                                            value = "&nbsp;";
                                        }
                                        set1.Add(key, value);
                                    }
                                    catch (Exception ex)
                                    {

                                    }
                                }
                                _excelData.SquareFootageDataSet1.Add(set1);
                                #endregion

                                #region SquareFootageDataSet2
                                Dictionary<string, string> set2 = new Dictionary<string, string>();
                                for (var rw = 43; rw <= 47; rw++)
                                {
                                    try
                                    {
                                        string value = "";
                                        excelWorksheet.Cells[rw, 13].Calculate();
                                        _cellValue = excelWorksheet.Cells[rw, 13].Value;
                                        _cellValue = CheckValueError(_cellValue);
                                        string key = _cellValue != null ? _cellValue.ToString() : "";
                                        excelWorksheet.Cells[rw, 14].Calculate();
                                        _cellValue = excelWorksheet.Cells[rw, 14].Value;
                                        _cellValue = CheckValueError(_cellValue);
                                        if (_cellValue != null)
                                        {
                                            _cellValue = FormatCellValue(_cellValue.ToString());
                                            value = _cellValue.ToString() == "" ? "-" : _cellValue.ToString();
                                        }
                                        else
                                        {
                                            value = "-";
                                        }

                                        set2.Add(key, value);
                                    }
                                    catch (Exception ex)
                                    {

                                    }
                                }
                                _excelData.SquareFootageDataSet2.Add(set2);
                                #endregion

                            }
                            #endregion

                            #region DepreciationPage
                            ShortLifeItemsByYears _lflist = new ShortLifeItemsByYears();

                            List<List<Dictionary<string, string>>> _allshortLife = new List<List<Dictionary<string, string>>>();

                            List<Dictionary<string, string>> _depshortLife = new List<Dictionary<string, string>>();

                            string _shortLifeHeader = string.Empty;

                            int _shrtLfHeadCount = 0;

                            for (int r = 90; r <= _lastRow; r++)
                            {
                                excelWorksheet.Cells["M" + r].Calculate();
                                var check = excelWorksheet.Cells["M" + r].Value;
                                string _adjRCNVal = check != null ? check.ToString().Trim() : "";
                                _adjRCNVal = FormatCellValue(_adjRCNVal, true);

                                if (!_adjRCNVal.ToLower().Contains("year"))
                                {
                                    bool _res = _adjRCNVal != null && _adjRCNVal.ToString() != "0" && _adjRCNVal.ToString().Trim() != "";
                                    bool IsHidden = excelWorksheet.Row(r).Hidden;

                                    if (IsHidden || !_res)
                                    {
                                        continue;
                                    }
                                }

                                check = excelWorksheet.Cells["A" + r].Value;
                                string _shortLifeDesc = check != null ? check.ToString().Trim() : "";

                                check = excelWorksheet.Cells["B" + r].Value;
                                string _unit = check != null ? check.ToString().Trim() : "";

                                check = excelWorksheet.Cells["C" + r].Value;
                                string _depLife = check != null ? check.ToString().Trim() : "";

                                excelWorksheet.Cells["N" + r].Calculate();
                                check = excelWorksheet.Cells["N" + r].Value;
                                string _adjRCNTot = check != null ? check.ToString().Trim() : "";
                                _adjRCNTot = FormatCellValue(_adjRCNTot, true);

                                excelWorksheet.Cells["O" + r].Calculate();
                                check = excelWorksheet.Cells["O" + r].Value;
                                string _adjToMkt = check != null ? check.ToString().Trim() : "";
                                _adjToMkt = FormatCellValue(_adjToMkt, true);

                                excelWorksheet.Cells["P" + r].Calculate();
                                check = excelWorksheet.Cells["P" + r].Value;
                                string _mktAdjTot = check != null ? check.ToString().Trim() : "";
                                _mktAdjTot = FormatCellValue(_mktAdjTot, true);

                                check = excelWorksheet.Cells["Q" + r].Value;
                                string _secAndPage = check != null ? check.ToString().Trim() : "";


                                Dictionary<string, string> _shortLife = new Dictionary<string, string>();

                                if (_unit.ToLower() == "unit")
                                {
                                    _shortLifeHeader = _shortLifeDesc;
                                }

                                if (_unit.ToLower() != "unit")
                                {
                                    _shortLife.Add(_shortLifeHeader, _shortLifeDesc);

                                    _shortLife.Add("Unit", _unit);
                                    _shortLife.Add("Dep. Life", _depLife);
                                    _shortLife.Add("Adj RCN Value", _adjRCNVal);
                                    _shortLife.Add("Adj RCN Totals", _adjRCNTot);
                                    _shortLife.Add("Adj to Mkt", _adjToMkt);
                                    _shortLife.Add("Mkt Adj Totals", _mktAdjTot);
                                    _shortLife.Add("Sec & Page", _secAndPage);

                                    _depshortLife.Add(_shortLife);

                                    if (_adjRCNVal.ToLower().Contains("year"))
                                    {
                                        _shrtLfHeadCount = _shrtLfHeadCount + 1;
                                        _allshortLife.Add(_depshortLife);
                                        _depshortLife = new List<Dictionary<string, string>>();

                                        if (_shrtLfHeadCount == 4)
                                        {
                                            break;
                                        }
                                    }
                                }
                            }

                            _excelData.OtherDataSet = _allshortLife;
                            #endregion
                        }
                    }
                }

                #region APICall
                string DepreciationListPdf = "";
                using (WebClient webClient = new WebClient())
                {
                    _logger.Info("---------Excel Data Log 11------------");

                    webClient.BaseAddress = ExcelToPdfAPI;
                    webClient.Headers[HttpRequestHeader.ContentType] = "application/json";
                    string data = JsonConvert.SerializeObject(_excelData);
                    var response = webClient.UploadString(ExcelToPdfAPIEndPoint, data);
                    Response result = JsonConvert.DeserializeObject<Response>(response);

                    DepreciationListPdf = ShortLifeItemsPdfPath + Guid.NewGuid() + ".pdf";
                    if (!string.IsNullOrEmpty(result.Data))
                    {
                        using (System.IO.FileStream stream = System.IO.File.Create(DepreciationListPdf))
                        {
                            System.Byte[] byteArray = System.Convert.FromBase64String(result.Data);
                            stream.Write(byteArray, 0, byteArray.Length);
                        }
                    }

                    _logger.Info("---------Excel Data Log 12------------");
                }
                #endregion

                _logger.Info("---------GenerateDepreciationListPage()-- Ends ------------");

                return DepreciationListPdf;
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------GenerateDepreciationListPage()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                return null;
            }
        }

        public string CheckPercentageofImps(string _input)
        {
            try
            {
                decimal _res = Math.Round(Convert.ToDecimal(_input) * 100, 2);
                string _pfi = _res > 0 ? _res.ToString() + "%" : "";
                return _pfi;
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------CheckPercentageofImps()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                return "";
            }
        }

        public string FormatCellValue(string _value, bool dollar = false)
        {
            decimal _decVal = 0;
            if (_value != "" && _value != "0" && (_value.All(char.IsDigit) || decimal.TryParse(_value, out _decVal)))
            {
                _value = _decVal != 0 ? Math.Round(_decVal).ToString() : _value;

                _value = Convert.ToInt32(_value).ToString("###,##0").Trim();

                _value = dollar ? "$" + _value : _value;
            }
            else if (_value == "0")
            {
                _value = "";
            }

            return _value;
        }

        private string CheckValueError(object value)
        {
            return value == null || value.ToString() == "#VALUE!" || value.ToString() == "#DIV/0!" ? "" : value.ToString();
        }

        public string GetDefaultExcelFile(DetailedReportWriter reportInfo)
        {
            _logger.Info("---------GetDefaultExcelFile()-- Starts ------------");

            try
            {
                string fileOutput = string.Empty;
                ExcelWorksheet excelWorksheet = null;

                DetailedReportWriter _detlReportInfo = GetDetailedReportWriter(reportInfo);

                //if (reportInfo.FTR_ReportType == (int)ReportType.AcquisitionPlusTI
                //    || _detlReportInfo.FTR_ReportType == (int)ReportType.AcquisitionPlusTI)
                //{
                //    _detlReportInfo.FTR_ReportType = 3;
                //}
                //else
                //{
                _detlReportInfo.FTR_ReportType = reportInfo.FTR_ReportType;
                //}

                _detlReportInfo.IsTemplate = true;
                GenerateExcelUtility(_detlReportInfo, out fileOutput, out excelWorksheet);

                _logger.Info("---------GetDefaultExcelFile()-- Exits ------------");
                return fileOutput;
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------GetDefaultExcelFile()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                return "[]";
            }
        }

        public string SaveExcelUtility(DetailedReportWriter reportInfo, bool IsTIExcel)
        {
            _logger.Info("---------SaveExcelUtility()-- Starts ------------");

            try
            {
                Hashtable Hashtable = new Hashtable();

                Hashtable.Add("@UserID", reportInfo.FTR_UserID);
                Hashtable.Add("@AddressId", reportInfo.FTR_AddressID);
                Hashtable.Add("@IsTIExcel", IsTIExcel);

                if (!IsTIExcel)  // ACQUISITION
                {
                    Hashtable.Add("@AssetClassLife", reportInfo.FTR_AssetClassLife);
                    //Hashtable.Add("@IsExchange1031", reportInfo.FTR_Exchange);
                    Hashtable.Add("@Region", reportInfo.FTR_Region);
                    Hashtable.Add("@LocalMultiplier", reportInfo.FTR_LocalMultiplier);
                    Hashtable.Add("@RCNFactor", reportInfo.FTR_RCNFactor);
                    Hashtable.Add("@JobNumber", reportInfo.FTR_JobNumber);
                    Hashtable.Add("@PrimaryEffectiveDate", reportInfo.FTR_PrimaryEffectiveDate);
                    Hashtable.Add("@EffectiveDates", reportInfo.FTR_EffectiveDates);
                    Hashtable.Add("@FirstName1", reportInfo.FTR_FirstName01);
                    Hashtable.Add("@LastName1", reportInfo.FTR_LastName01);
                    Hashtable.Add("@Salutation1", reportInfo.FTR_Salution01);
                    Hashtable.Add("@Company", reportInfo.FTR_Company);
                    Hashtable.Add("@PurchasePrice", reportInfo.FTR_PurchasePrice);
                    Hashtable.Add("@LandBasics", reportInfo.FTR_LandBasics);
                    Hashtable.Add("@YearBuilt", reportInfo.FTR_YearBuilt);
                    Hashtable.Add("@PropertyAddress", reportInfo.FTR_PhysicalAddress);
                    Hashtable.Add("@PropertyState", reportInfo.FTR_StatePropInfo);
                    Hashtable.Add("@PropertyZipCode", reportInfo.FTR_ZipPropInfo);
                    Hashtable.Add("@propertyType", reportInfo.FTR_PropertyType);
                    Hashtable.Add("@PropertyCity", reportInfo.FTR_CityPropInfo);
                    Hashtable.Add("@NoOfUnits", reportInfo.FTR_NoOfUnits);

                    Hashtable.Add("@TotalNumberOfFloors", reportInfo.FTR_TotalnumberofFloors);
                    Hashtable.Add("@BuildingFootprint", reportInfo.FTR_BuildingFootprint);
                    Hashtable.Add("@UndevelopedLand", reportInfo.FTR_UndevelopedLand);
                    Hashtable.Add("@LandAreaInSqFt", reportInfo.FTR_LandAreaSqft);
                    Hashtable.Add("@LandAreaInAcres", reportInfo.FTR_LandAreaAcres);
                    Hashtable.Add("@BuildingAreaInSqFt", reportInfo.FTR_BuildingAreaSqft);

                    Hashtable.Add("@TIYear", reportInfo.FTR_TIYear);
                    Hashtable.Add("@ReportType", reportInfo.FTR_ReportType);

                    Hashtable.Add("@UnHideFormatChk", reportInfo.FTR_UnHideFormatChk);
                    Hashtable.Add("@ReviewFormatChk", reportInfo.FTR_ReviewFormatChk);
                    Hashtable.Add("@ClientFormatChk", reportInfo.FTR_ClientFormatChk);
                    Hashtable.Add("@ClientCopyChk", reportInfo.FTR_ClientCopyChk);
                }
                else  // TI
                {
                    // TI Excel file is already saved to disk by the controller.
                    // Try to persist TI_ExcelData to DB; if SP doesn't support it yet (pending DB migration), still succeed.
                    try
                    {
                        Hashtable.Add("@TI_ExcelData", reportInfo.TI_ExcelData ?? "");
                        _AdoConn.ExecuteNonQuery("FTRRW_SaveExcelDetails_IU", CommandType.StoredProcedure, Hashtable, "testspartaxxdb");
                    }
                    catch (Exception tiSpEx)
                    {
                        _logger.Error("TI SaveExcelUtility SP failed (DB migration pending - add TI_ExcelData column): " + tiSpEx.Message);
                    }
                    _logger.Info("---------SaveExcelUtility()-- Ends (TI) ------------");
                    return "Success";
                }

                var result = _AdoConn.ExecuteNonQuery("FTRRW_SaveExcelDetails_IU", CommandType.StoredProcedure, Hashtable, "testspartaxxdb");

                string fileOutput = "Success";

                ExcelWorksheet excelWorksheet = null;

                bool ToCreateFile = reportInfo.CreateFile;

                if (result > 0)
                {
                    if (ToCreateFile)
                    {
                        DetailedReportWriter _detlReportInfo = GetDetailedReportWriter(reportInfo);
                        if (_detlReportInfo != null)
                        {
                            _detlReportInfo.FTR_ReportType = reportInfo.FTR_ReportType;
                            GenerateExcelUtility(_detlReportInfo, out fileOutput, out excelWorksheet);
                        }
                    }

                    fileOutput = ToCreateFile ? fileOutput : "Success";
                }

                _logger.Info("---------SaveExcelUtility()-- Ends ------------");

                return result > 0 ? fileOutput : "InsertFailed";
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------SaveExcelUtility()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                return null;
            }
        }

        public string SaveExcelFile(DetailedReportWriter reportInfo)
        {
            try
            {
                string FileName = reportInfo.FTR_JobNumber;

                int _rptType = reportInfo.FTR_ReportType == (int)ReportType.AcquisitionPlusTI ? 1 : (int)reportInfo.FTR_ReportType;

                string ExcelTemplatePath = GetExcelTemplateByReportType(_rptType);

                string Extension = Path.GetExtension(ExcelTemplatePath);

                string FileCategory = "excel";

                string _addrPath = _Path + reportInfo.FTR_AddressID + "\\" + FileCategory;

                if (!Directory.Exists(_addrPath))
                {
                    Directory.CreateDirectory(_addrPath);
                }

                string _templateName = Path.GetFileNameWithoutExtension(ExcelTemplatePath);

                FileName = FileName + "_" + _templateName + Extension;

                string _excelPath = _addrPath + "\\" + FileName;

                if (File.Exists(_excelPath))
                {
                    File.Delete(_excelPath);
                }

                File.Copy(reportInfo.FTR_ExcelUtility, _excelPath);

                File.Delete(reportInfo.FTR_ExcelUtility);

                return _excelPath;
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------SaveExcelFile()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                throw ex;
            }
        }

        private double ReadYearValueFromCell(ExcelWorksheet ws, string cellAddress)
        {
            try { ws.Cells[cellAddress].Calculate(); } catch { }
            try
            {
                var val = ws.Cells[cellAddress].Value;
                if (val != null && val.ToString() != "#NUM!")
                    return Math.Round(Convert.ToDouble(val));
            }
            catch { }
            return 0;
        }

        public DetailedReportWriter UploadExcelUtility(DetailedReportWriter input, bool IsTIExcel)
        {
            DetailedReportWriter reportInfo = new DetailedReportWriter();

            try
            {
                _logger.Info("---------UploadExcelUtility()-- Starts ------------");

                ErrorMessages = new List<string>();

                reportInfo = GetDetailedReportWriter(input);
                reportInfo.FTR_ExcelUtility = input.FTR_ExcelUtility;

                string _excelPath = "";
                if (!IsTIExcel)
                    _excelPath = SaveExcelFile(reportInfo);
                else
                    _excelPath = input.FTR_ExcelUtility;

                var file = new FileInfo(_excelPath);
                DetailedReportWriter _detlReportInfo = new DetailedReportWriter();

                using (ExcelPackage excelPackage = new ExcelPackage(file))
                {
                    using (ExcelWorkbook excelWorkBook = excelPackage.Workbook)
                    {
                        using (ExcelWorksheet excelWorksheet = excelWorkBook.Worksheets.First())
                        {
                            //reportInfo.FTR_YearBuilt = ValidateInput(excelWorksheet.Cells[11, 3].Value, "INT", "Year Built");// Convert.ToInt32(excelWorksheet.Cells[11, 3].Value);//Year Built
                            //reportInfo.FTR_NoOfUnits = ValidateInput(excelWorksheet.Cells[13, 3].Value, "INT", "No. of Units");// Convert.ToInt32(excelWorksheet.Cells[13, 3].Value);//No. of Units
                            //reportInfo.FTR_AssetClassLife = ValidateInput(excelWorksheet.Cells[17, 3].Value, "DOUBLE", "Asset Class Life (27.5 / 31.5 / 39)");//Convert.ToDouble(excelWorksheet.Cells[17, 3].Value);//Asset Class Life (27.5 / 31.5 / 39)
                            //reportInfo.FTR_LocalMultiplier = ValidateInput(excelWorksheet.Cells[20, 3].Value, "DOUBLE", "Local Multiplier");//Convert.ToInt32(excelWorksheet.Cells[20, 3].Value);//Local Multiplier
                            //reportInfo.FTR_RCNFactor = ValidateInput(excelWorksheet.Cells[21, 3].Value, "DOUBLE", "RCN Factor");//Convert.ToInt32(excelWorksheet.Cells[21, 3].Value);//RCN Factor
                            ////reportInfo.FTR_Exchange = excelWorksheet.Cells[18, 3].Value.ToString();//1031 Exchange?
                            //reportInfo.FTR_Region = excelWorksheet.Cells[19, 3].Value.ToString();//Region
                            //reportInfo.FTR_PurchasePrice = ValidateInput(excelWorksheet.Cells[26, 3].Value, "DOUBLE", "Total Cost Basis");//Convert.ToDouble(excelWorksheet.Cells[26, 3].Value);//Total Cost Basis
                            //reportInfo.FTR_LandBasics = ValidateInput(excelWorksheet.Cells[27, 3].Value, "DOUBLE", "Less Land Basis");//Convert.ToDouble(excelWorksheet.Cells[27, 3].Value);//Less Land Basis

                            //if (excelWorksheet.Cells[41, 1].Value != null && excelWorksheet.Cells[41, 1].Value.ToString().ToLower().Contains("square"))
                            //{
                            //    reportInfo.FTR_TotalnumberofFloors = ValidateInput(excelWorksheet.Cells[45, 2].Value, "INT", "Total number of floors");//Convert.ToInt32(excelWorksheet.Cells[45, 2].Value);//Total number of floors
                            //    reportInfo.FTR_LandAreaSqft = ValidateInput(excelWorksheet.Cells[43, 2].Value, "DOUBLE", "Total land area");//Convert.ToDouble(excelWorksheet.Cells[43, 2].Value);//Total land area
                            //    reportInfo.FTR_BuildingAreaSqft = ValidateInput(excelWorksheet.Cells[44, 2].Value, "DOUBLE", "Total building");//Convert.ToDouble(excelWorksheet.Cells[44, 2].Value);//Total building
                            //    reportInfo.FTR_BuildingFootprint = ValidateInput(excelWorksheet.Cells[46, 2].Value, "DOUBLE", "Building footprint");
                            //    reportInfo.FTR_Garagefootprint = ValidateInput(excelWorksheet.Cells[48, 2].Value, "DOUBLE", "Garages/Storage footprint");
                            //    reportInfo.FTR_ClubhouseLeasingOfficeFootprint = ValidateInput(excelWorksheet.Cells[49, 2].Value, "DOUBLE", "Clubhouse / Leasing office footprint");
                            //    reportInfo.FTR_UndevelopedLand = ValidateInput(excelWorksheet.Cells[54, 2].Value, "DOUBLE", "Undeveloped land");//Convert.ToDouble(excelWorksheet.Cells[54, 2].Value);//Undeveloped land                            
                            //}



                            // Read display header metadata — same cell positions for all templates
                            try
                            {
                                Func<object, string> _ds = v => v != null ? v.ToString() : "";
                                reportInfo.ExcelDisplayData = JsonConvert.SerializeObject(
                                    new System.Collections.Generic.Dictionary<string, string>
                                    {
                                        { "JobNumber",     _ds(excelWorksheet.Cells[2, 14].Value) },  // N2
                                        { "PreparedFor",   _ds(excelWorksheet.Cells[3, 14].Value) },  // N3
                                        { "InServiceDate", _ds(excelWorksheet.Cells[10, 3].Value) },  // C10
                                        { "YearBuilt",     _ds(excelWorksheet.Cells[11, 3].Value) }   // C11
                                    });
                            }
                            catch { }

                            if (!IsTIExcel)  // ACQUISITION EXCEL
                            {
                                reportInfo.FTR_YearBuilt = ValidateInput(excelWorksheet.Cells[11, 3].Value, "INT", "Year Built");
                                reportInfo.FTR_NoOfUnits = ValidateInput(excelWorksheet.Cells[13, 3].Value, "INT", "No. of Units");
                                reportInfo.FTR_AssetClassLife = ValidateInput(excelWorksheet.Cells[17, 3].Value, "DOUBLE", "Asset Class Life (27.5 / 31.5 / 39)");
                                reportInfo.FTR_LocalMultiplier = ValidateInput(excelWorksheet.Cells[20, 3].Value, "DOUBLE", "Local Multiplier");
                                reportInfo.FTR_RCNFactor = ValidateInput(excelWorksheet.Cells[21, 3].Value, "DOUBLE", "RCN Factor");
                                reportInfo.FTR_Region = excelWorksheet.Cells[19, 3].Value.ToString();
                                reportInfo.FTR_PurchasePrice = ValidateInput(excelWorksheet.Cells[26, 3].Value, "DOUBLE", "Total Cost Basis");
                                reportInfo.FTR_LandBasics = ValidateInput(excelWorksheet.Cells[27, 3].Value, "DOUBLE", "Less Land Basis");

                                if (excelWorksheet.Cells[41, 1].Value != null && excelWorksheet.Cells[41, 1].Value.ToString().ToLower().Contains("square"))
                                {
                                    reportInfo.FTR_TotalnumberofFloors = ValidateInput(excelWorksheet.Cells[45, 2].Value, "INT", "Total number of floors");//Convert.ToInt32(excelWorksheet.Cells[45, 2].Value);//Total number of floors
                                    reportInfo.FTR_LandAreaSqft = ValidateInput(excelWorksheet.Cells[43, 2].Value, "DOUBLE", "Total land area");//Convert.ToDouble(excelWorksheet.Cells[43, 2].Value);//Total land area
                                    reportInfo.FTR_BuildingAreaSqft = ValidateInput(excelWorksheet.Cells[44, 2].Value, "DOUBLE", "Total building");//Convert.ToDouble(excelWorksheet.Cells[44, 2].Value);//Total building
                                    reportInfo.FTR_BuildingFootprint = ValidateInput(excelWorksheet.Cells[46, 2].Value, "DOUBLE", "Building footprint");
                                    reportInfo.FTR_Garagefootprint = ValidateInput(excelWorksheet.Cells[48, 2].Value, "DOUBLE", "Garages/Storage footprint");
                                    reportInfo.FTR_ClubhouseLeasingOfficeFootprint = ValidateInput(excelWorksheet.Cells[49, 2].Value, "DOUBLE", "Clubhouse / Leasing office footprint");
                                    reportInfo.FTR_UndevelopedLand = ValidateInput(excelWorksheet.Cells[54, 2].Value, "DOUBLE", "Undeveloped land");//Convert.ToDouble(excelWorksheet.Cells[54, 2].Value);//Undeveloped land
                                }

                                // Read 5/7/15-year depreciation totals from allocation section
                                reportInfo.FTR_Excel5YearValue = ReadYearValueFromCell(excelWorksheet, "N34");
                                reportInfo.FTR_Excel7YearValue = ReadYearValueFromCell(excelWorksheet, "N35");
                                reportInfo.FTR_Excel15YearValue = ReadYearValueFromCell(excelWorksheet, "N36");
                            }
                            else  // TI EXCEL - Store as JSON
                            {
                                // Safe reads for TI fields — do NOT use ValidateInput (avoids blocking upload on empty cells)
                                object _v17 = excelWorksheet.Cells[17, 3].Value;
                                object _v20 = excelWorksheet.Cells[20, 3].Value;
                                object _v21 = excelWorksheet.Cells[21, 3].Value;
                                object _v26 = excelWorksheet.Cells[26, 3].Value;
                                double _tiAcl = 0, _tiLm = 0, _tiRcn = 0, _tiPp = 0;
                                if (_v17 != null) Double.TryParse(_v17.ToString(), out _tiAcl);
                                if (_v20 != null) Double.TryParse(_v20.ToString(), out _tiLm);
                                if (_v21 != null) Double.TryParse(_v21.ToString(), out _tiRcn);
                                if (_v26 != null) Double.TryParse(_v26.ToString(), out _tiPp);

                                Dictionary<string, object> tiData = new Dictionary<string, object>
                                    {
                                        { "TI_EffectiveDates", excelWorksheet.Cells[10, 3].Value != null ? excelWorksheet.Cells[10, 3].Value.ToString() : "" },
                                        { "TI_AssetClassLife", _tiAcl },
                                        { "TI_Region", excelWorksheet.Cells[19, 3].Value != null ? excelWorksheet.Cells[19, 3].Value.ToString() : "" },
                                        { "TI_LocalMultiplier", _tiLm },
                                        { "TI_RCNFactor", _tiRcn },
                                        { "TI_PurchasePrice", _tiPp },
                                        // 5/7/15-year depreciation totals from TI Excel
                                        { "TI_5YearValue", ReadYearValueFromCell(excelWorksheet, "N34") },
                                        { "TI_7YearValue", ReadYearValueFromCell(excelWorksheet, "N35") },
                                        { "TI_15YearValue", ReadYearValueFromCell(excelWorksheet, "N36") }
                                    };
                                reportInfo.TI_ExcelData = JsonConvert.SerializeObject(tiData);

                                // Save TI Excel to the expected path via EPPlus (avoids file-lock issue with File.Copy)
                                try
                                {
                                    string tiExpectedPath = GetExcelPath(reportInfo.FTR_ReportType, reportInfo.FTR_AddressID, reportInfo.FTR_JobNumber, true);
                                    if (File.Exists(tiExpectedPath)) File.Delete(tiExpectedPath);
                                    excelPackage.SaveAs(new FileInfo(tiExpectedPath));
                                    _logger.Info("TI Excel saved to expected path: " + tiExpectedPath);
                                }
                                catch (Exception copyEx)
                                {
                                    _logger.Error("Error saving TI Excel to expected path: " + copyEx.Message);
                                }
                            }

                            string _output = string.Empty;

                            if (ErrorMessages.Count > 0)
                            {
                                _output = JsonConvert.SerializeObject(ErrorMessages);
                                reportInfo.UploadExcelResult = _output = _output.Replace("[", "").Replace("]", "").Replace("\"", "").Replace(",", "<br />");
                                _detlReportInfo = reportInfo;  // return reportInfo so frontend receives UploadExcelResult
                                File.Delete(_excelPath);
                            }
                            else
                            {
                                reportInfo.CreateFile = false;
                                string UploadExcelResult = SaveExcelUtility(reportInfo, IsTIExcel);
                                if (UploadExcelResult == null)
                                {
                                    reportInfo.UploadExcelResult = "ErrorOccured";
                                    _detlReportInfo = reportInfo;
                                }
                                else
                                {
                                    _detlReportInfo = GetDetailedReportWriter(reportInfo);
                                    if (_detlReportInfo == null)
                                    {
                                        reportInfo.UploadExcelResult = "ErrorOccured";
                                        _detlReportInfo = reportInfo;
                                    }
                                    else
                                    {
                                        _detlReportInfo.UploadExcelResult = UploadExcelResult;
                                        _detlReportInfo.ExcelDisplayData = reportInfo.ExcelDisplayData;
                                        if (!IsTIExcel)
                                        {
                                            _detlReportInfo.FTR_Excel5YearValue = reportInfo.FTR_Excel5YearValue;
                                            _detlReportInfo.FTR_Excel7YearValue = reportInfo.FTR_Excel7YearValue;
                                            _detlReportInfo.FTR_Excel15YearValue = reportInfo.FTR_Excel15YearValue;
                                        }
                                        else
                                        {
                                            // Copy TI_ExcelData back — GetDetailedReportWriter only returns it after DB SP is updated
                                            if (string.IsNullOrEmpty(_detlReportInfo.TI_ExcelData))
                                                _detlReportInfo.TI_ExcelData = reportInfo.TI_ExcelData;
                                        }
                                    }
                                }
                            }
                        }
                    }
                }

                _logger.Info("---------UploadExcelUtility()-- Ends ------------");

                return _detlReportInfo;
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------UploadExcelUtility()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                reportInfo.UploadExcelResult = "ErrorOccured";
                return reportInfo;
            }
        }

        public string ReadValuesFromExcel(string ExcelPath, string ExcelUrlPath)
        {
            try
            {
                _logger.Info("---------ReadValuesFromExcel()-- Starts ------------");

                dynamic reportInfo = new ExpandoObject();

                var file = new FileInfo(ExcelPath);
                using (ExcelPackage excelPackage = new ExcelPackage(file))
                {
                    using (ExcelWorkbook excelWorkBook = excelPackage.Workbook)
                    {
                        using (ExcelWorksheet excelWorksheet = excelWorkBook.Worksheets.First())
                        {
                            if (excelWorksheet.Cells["M2"].Value != null//Job#
                                && excelWorksheet.Cells["M3"].Value != null//Prepared For
                                && excelWorksheet.Cells["M4"].Value != null//Company
                                && excelWorksheet.Cells["M5"].Value != null//Property
                                && excelWorksheet.Cells["A10"].Value != null//In-service Date
                                && excelWorksheet.Cells["A11"].Value != null//Year Built
                                )
                            {
                                Func<object, string> str = v => v == null ? "" : v.ToString();

                                reportInfo.JobNumber     = str(excelWorksheet.Cells["N2"].Value);
                                reportInfo.PreparedFor   = str(excelWorksheet.Cells["N3"].Value);
                                reportInfo.InServiceDate = str(excelWorksheet.Cells["C10"].Value);
                                reportInfo.YearBuilt     = str(excelWorksheet.Cells["C11"].Value);

                                // Internal Information fields
                                reportInfo.AssetClassLife    = str(excelWorksheet.Cells[17, 3].Value);  // C17
                                reportInfo.Region            = str(excelWorksheet.Cells[19, 3].Value);  // C19
                                reportInfo.LocalMultiplier   = str(excelWorksheet.Cells[20, 3].Value);  // C20
                                reportInfo.RCNFactor         = str(excelWorksheet.Cells[21, 3].Value);  // C21

                                // Square Footage section — only set if rows exist
                                var floorVal = excelWorksheet.Cells[45, 2].Value;
                                var footVal  = excelWorksheet.Cells[46, 2].Value;
                                reportInfo.TotalFloors      = floorVal != null ? str(floorVal) : "";   // B45
                                reportInfo.BuildingFootprint = footVal != null ? str(footVal) : "";    // B46

                                reportInfo.ExcelUrlPath = ExcelUrlPath;
                                reportInfo.Error = "Success";
                            }
                            else
                            {
                                reportInfo.Error = "Error";
                            }
                        }
                    }
                }
                _logger.Info("---------ReadValuesFromExcel()-- Starts ------------");

                string serJson = JsonConvert.SerializeObject(reportInfo);

                return serJson;
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------ReadValuesFromExcel()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                return "";
            }
        }

        public dynamic ValidateInput(object input, string type, string field)
        {
            try
            {
                dynamic strInput = input.ToString();

                if (strInput != "")
                {
                    switch (type)
                    {
                        case "INT":
                            int intResult = 0;
                            Int32.TryParse(strInput, out intResult);
                            strInput = intResult == 0 ? 0 : intResult;
                            break;

                        case "DOUBLE":
                            double douResult = 0;
                            Double.TryParse(strInput, out douResult);
                            strInput = douResult == 0 ? 0 : douResult;
                            break;
                    }
                }
                else
                {
                    ErrorMessages.Add(field);
                }

                return strInput;
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------ValidateInput()--------------Message: " + ex + " /r/n InnerException: " + ex.InnerException);
                return null;
            }
        }

        public void GenerateExcelUtility(DetailedReportWriter reportInfo, out string fileOutput, out ExcelWorksheet excelWorksheet)
        {
            try
            {
                _logger.Info("---------GenerateExcelUtility()-- Starts ------------");

                fileOutput = "";
                excelWorksheet = null;

                // DownloadSingleType: user selected a specific MultipleExcel row — download only that type.
                // Otherwise fall through to report-type logic (Acquisition+TI downloads both).
                bool _dlAcquisition = reportInfo.DownloadSingleType
                    ? !reportInfo.IsTIExcel
                    : (reportInfo.FTR_ReportType == (int)ReportType.Acquisition || reportInfo.FTR_ReportType == (int)ReportType.AcquisitionPlusTI);

                if (_dlAcquisition)
                {
                    #region Acquisition
                    string ExcelTemplatePath = GetExcelTemplateByReportType(1);

                    string ExcelType = Path.GetFileNameWithoutExtension(ExcelTemplatePath);

                    string Extension = Path.GetExtension(ExcelTemplatePath);

                    string FileCategory = "excel";

                    string _addrPath = _Path + reportInfo.FTR_AddressID + "\\" + FileCategory;

                    if (!Directory.Exists(_addrPath))
                    {
                        Directory.CreateDirectory(_addrPath);
                    }

                    string _excelPath = "";
                    string _filePath = "";
                    string FileName = "";

                    //string _filePath = File.Exists(_excelPath) ? _excelPath : ExcelTemplatePath;
                    string _jbNum = !string.IsNullOrEmpty(reportInfo.FTR_JobNumber) ? reportInfo.FTR_JobNumber + "_" : "";

                    if (reportInfo.IsTemplate)
                    {
                        FileName = string.Format("{0}{1}_Template{2}", _jbNum, ExcelType, Extension);
                        _excelPath = ExcelTemplatePath;
                        _filePath = ExcelTemplatePath;
                    }
                    else
                    {
                        FileName = string.Format("{0}{1}{2}", _jbNum, ExcelType, Extension);
                        _excelPath = _addrPath + "\\" + FileName;
                        _filePath = _excelPath;
                    }

                    if (File.Exists(_filePath))
                    {
                        var file = new FileInfo(_filePath);

                        //ExcelPackage.LicenseContext = LicenseContext.NonCommercial;
                        ExcelPackage excelPackage = new ExcelPackage(file);

                        AssignValuesToExcel(reportInfo, ref excelPackage, out excelWorksheet);

                        excelPackage.SaveAs(new FileInfo(_excelPath));

                        string FinalExcelPath = _excelPath;

                        #region RemoveFormulas and RemoveSpreadsheets
                        if (!reportInfo.IsTemplate && reportInfo.FTR_ClientCopyChk)
                        {
                            string FileNameNF = string.Format("{0}_{1}_NoFormulas", reportInfo.FTR_JobNumber, ExcelType);
                            FileNameNF = FileNameNF + Extension;
                            string _excelPathNF = _addrPath + "\\" + FileNameNF;

                            if (File.Exists(_excelPathNF))
                                File.Delete(_excelPathNF);

                            //remove formulas and keep only values
                            excelWorksheet.Calculate();
                            // Loop through all cells in the worksheet
                            foreach (var cell in excelWorksheet.Cells)
                            {
                                if (!string.IsNullOrEmpty(cell.Formula))
                                {
                                    var _val = cell.Value;
                                    cell.Formula = null;
                                    // Keep the calculated value and remove the formula
                                    cell.Value = _val; // This is actually optional, just for clarity
                                }
                            }

                            var _spreadsheets = SpreadsheetsToRemove.Split(',');
                            var workbook = excelPackage.Workbook;

                            foreach (var sName in _spreadsheets)
                            {
                                var sheet = workbook.Worksheets[sName];

                                if (sheet != null)
                                {
                                    workbook.Worksheets.Delete(sheet);
                                }
                            }

                            excelPackage.SaveAs(new FileInfo(_excelPathNF));
                            FinalExcelPath = _excelPathNF;
                        }
                        #endregion

                        byte[] bytes = File.ReadAllBytes(FinalExcelPath);
                        string base64 = Convert.ToBase64String(bytes);
                        base64 = "data:application/xlsx;base64," + base64;

                        fileOutput = "{\"FileName\":\"" + FileName + "\", \"base64\":\"" + base64 + "\", \"ExcelType\":\"FTR_ExcelUpload\"}";

                        if ((_filePath != _excelPath) && (File.Exists(_excelPath)))
                            File.Delete(_excelPath);

                        if (reportInfo.FTR_ClientCopyChk)
                        {
                            if (File.Exists(FinalExcelPath))
                                File.Delete(FinalExcelPath);
                        }
                        #endregion
                    }
                }

                bool _isTI = reportInfo.DownloadSingleType
                    ? reportInfo.IsTIExcel
                    : (reportInfo.FTR_ReportType == (int)ReportType.TenantImprovement || reportInfo.FTR_ReportType == (int)ReportType.AcquisitionPlusTI);

                string _filePathTI = GetExcelPath(reportInfo.FTR_ReportType, reportInfo.FTR_AddressID, reportInfo.FTR_JobNumber, _isTI);

                bool _dlTI = reportInfo.DownloadSingleType
                    ? reportInfo.IsTIExcel
                    : (reportInfo.FTR_ReportType != (int)ReportType.Acquisition);

                if (_dlTI)
                {
                    #region OtherThanAcquisition
                    string TITemplate = GetExcelTemplateByReportType(reportInfo.FTR_ReportType);

                    //string _tiFilePath = File.Exists(_filePathTI) ? _filePathTI : TITemplate;

                    string _tiFilePath = "";
                    if (reportInfo.IsTemplate)
                    {
                        string directory = Path.GetDirectoryName(_filePathTI);
                        string extension = Path.GetExtension(_filePathTI);
                        string fileName = Path.GetFileNameWithoutExtension(_filePathTI);

                        _filePathTI = Path.Combine(directory, fileName + "_Template" + extension);

                        _tiFilePath = TITemplate;
                    }
                    else
                    {
                        _tiFilePath = _filePathTI;
                    }

                    if (File.Exists(_tiFilePath))
                    {
                        var effDts = (reportInfo.FTR_EffectiveDates ?? "").Replace("[", "").Replace("]", "").Replace("\"", "");
                        var effDtList = effDts.Split(',');

                        // Override acquisition fields with TI-specific values from TI_ExcelData JSON
                        if (!string.IsNullOrEmpty(reportInfo.TI_ExcelData))
                        {
                            try
                            {
                                var tiJson = JsonConvert.DeserializeObject<Dictionary<string, object>>(reportInfo.TI_ExcelData);
                                if (tiJson != null)
                                {
                                    object tiAcl, tiReg, tiLm, tiRcn, tiPp;
                                    if (tiJson.TryGetValue("TI_AssetClassLife", out tiAcl) && tiAcl != null)
                                        reportInfo.FTR_AssetClassLife = Convert.ToDouble(tiAcl);
                                    if (tiJson.TryGetValue("TI_Region", out tiReg) && tiReg != null)
                                        reportInfo.FTR_Region = tiReg.ToString();
                                    if (tiJson.TryGetValue("TI_LocalMultiplier", out tiLm) && tiLm != null)
                                        reportInfo.FTR_LocalMultiplier = Convert.ToDouble(tiLm);
                                    if (tiJson.TryGetValue("TI_RCNFactor", out tiRcn) && tiRcn != null)
                                        reportInfo.FTR_RCNFactor = Convert.ToDouble(tiRcn);
                                    if (tiJson.TryGetValue("TI_PurchasePrice", out tiPp) && tiPp != null)
                                        reportInfo.FTR_PurchasePrice = Convert.ToDouble(tiPp);
                                }
                            }
                            catch (Exception tiDataEx)
                            {
                                _logger.Error("Error parsing TI_ExcelData in GenerateExcelUtility: " + tiDataEx.Message);
                            }
                        }

                        if (effDtList.Length == 0 && reportInfo.IsTemplate)
                        {
                            effDtList[0] = "01/01/1900|0";
                        }

                        for (int i = 0; i < effDtList.Length; i++)
                        {
                            var _detl = effDtList[i].Split('|');
                            var _effDate = _detl[0];
                            var _depBasi = _detl.Length > 1 ? _detl[1] : "";

                            if (!string.IsNullOrEmpty(_effDate))
                            {
                                _effDate = DateTime.ParseExact(_effDate, "MM-dd-yyyy", System.Globalization.CultureInfo.InvariantCulture)
                                                        .ToString("MM/dd/yyyy", System.Globalization.CultureInfo.InvariantCulture);
                            }

                            reportInfo.TIEffectiveDate = _effDate;
                            reportInfo.TIDepreciableBasis = _depBasi;

                            var _tiFile = new FileInfo(_tiFilePath);

                            ExcelPackage _tiExcelPackage = new ExcelPackage(_tiFile);

                            ExcelWorksheet _tiExcelWorksheet = null;

                            int? FTR_ReportType = reportInfo.FTR_ReportType;
                            reportInfo.FTR_ReportType = reportInfo.FTR_ReportType == (int)ReportType.AcquisitionPlusTI ? 3 : FTR_ReportType;
                            AssignValuesToExcel(reportInfo, ref _tiExcelPackage, out _tiExcelWorksheet);
                            excelWorksheet = _tiExcelWorksheet;
                            reportInfo.FTR_ReportType = FTR_ReportType;

                            _tiExcelPackage.SaveAs(new FileInfo(_filePathTI));

                            string FinalExcelPath = _filePathTI;

                            #region RemoveFormulas
                            if (!reportInfo.IsTemplate && reportInfo.FTR_ClientCopyChk)
                            {
                                string Extension = Path.GetExtension(TITemplate);
                                string ExcelType = Path.GetFileNameWithoutExtension(TITemplate);
                                string FileCategory = reportInfo.FTR_ReportType == (int)ReportType.TenantImprovement
                                                        || reportInfo.FTR_ReportType == (int)ReportType.AcquisitionPlusTI ? "TIExcel" : "excel";

                                string _addrPath = _Path + reportInfo.FTR_AddressID + "\\" + FileCategory;

                                string FileNameNF = string.Format("{0}_{1}_NoFormulas", reportInfo.FTR_JobNumber, ExcelType);
                                FileNameNF = FileNameNF + Extension;
                                string _excelPathNF = _addrPath + "\\" + FileNameNF;

                                if (File.Exists(_excelPathNF))
                                    File.Delete(_excelPathNF);

                                //remove formulas and keep only values
                                _tiExcelWorksheet.Calculate();
                                // Loop through all cells in the worksheet
                                foreach (var cell in _tiExcelWorksheet.Cells)
                                {
                                    if (!string.IsNullOrEmpty(cell.Formula))
                                    {
                                        var _val = cell.Value;
                                        cell.Formula = null;
                                        // Keep the calculated value and remove the formula
                                        cell.Value = _val; // This is actually optional, just for clarity
                                    }
                                }

                                var _spreadsheets = SpreadsheetsToRemove.Split(',');
                                var workbook = _tiExcelPackage.Workbook;

                                foreach (var sName in _spreadsheets)
                                {
                                    var sheet = workbook.Worksheets[sName];

                                    if (sheet != null)
                                    {
                                        workbook.Worksheets.Delete(sheet);
                                    }
                                }
                                _tiExcelPackage.SaveAs(new FileInfo(_excelPathNF));

                                FinalExcelPath = _excelPathNF;
                            }
                            #endregion

                            string TIFileName = Path.GetFileName(_filePathTI);
                            string TIBase64 = GetExcelBase64(FinalExcelPath);

                            string fileOutputTI = "{\"FileName\":\"" + TIFileName + "\", \"base64\":\"" + TIBase64 + "\", \"ExcelType\":\"FTR_TIExcelUpload\"}";

                            fileOutput = fileOutput != "" ? fileOutput + ", " + fileOutputTI : fileOutput + fileOutputTI;

                            if ((_tiFilePath != _filePathTI) && (File.Exists(_filePathTI)))
                                File.Delete(_filePathTI);

                            if (reportInfo.FTR_ClientCopyChk)
                            {
                                if (File.Exists(FinalExcelPath))
                                    File.Delete(FinalExcelPath);
                            }

                            if (reportInfo.IsTemplate)
                                break;
                        }
                        #endregion
                    }
                }

                fileOutput = "[" + fileOutput + "]";

                _logger.Info("---------GenerateExcelUtility()-- Ends ------------");
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------GenerateExcelUtility()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                fileOutput = string.Empty;
                excelWorksheet = null;
            }
        }

        private void DeleteAllFiles(string DirName)
        {
            try
            {
                DirectoryInfo di = new DirectoryInfo(DirName);

                foreach (FileInfo fil in di.GetFiles())
                {
                    fil.Delete();
                }
            }
            catch
            {

            }
        }

        private string GetExcelBase64(string filePath)
        {
            byte[] bytes = File.ReadAllBytes(filePath);
            string base64 = Convert.ToBase64String(bytes);
            base64 = "data:application/xlsx;base64," + base64;

            return base64;
        }

        public void AssignValuesToExcel(DetailedReportWriter reportInfo, ref ExcelPackage excelPackage, out ExcelWorksheet excelWorksheet)
        {
            try
            {
                _logger.Info("---------AssignValuesToExcel()-- Starts ------------");

                #region BindDataToExcel

                ExcelWorkbook excelWorkBook = excelPackage.Workbook;
                excelWorksheet = excelWorkBook.Worksheets.First();

                excelWorksheet.Cells[2, 14].Value = reportInfo.FTR_JobNumber;
                excelWorksheet.Cells[3, 14].Value = reportInfo.ClientName1;

                excelWorksheet.Cells[4, 14].Value = "";
                excelWorksheet.Cells[5, 14].Value = "";
                excelWorksheet.Cells[6, 14].Value = "";
                excelWorksheet.Cells[5, 13].Value = "";

                if (string.IsNullOrEmpty(reportInfo.FTR_Company))
                {
                    excelWorksheet.Cells[4, 13].Value = "Property:";
                    excelWorksheet.Cells[4, 14].Value = reportInfo.FTR_PhysicalAddress;
                    excelWorksheet.Cells[5, 14].Value = reportInfo.PhysicalStateCityZip;
                }
                else
                {
                    excelWorksheet.Cells[4, 13].Value = "Company:";
                    excelWorksheet.Cells[4, 14].Value = reportInfo.FTR_Company;
                    excelWorksheet.Cells[5, 13].Value = "Property:";
                    excelWorksheet.Cells[5, 14].Value = reportInfo.FTR_PhysicalAddress;
                    excelWorksheet.Cells[6, 14].Value = reportInfo.PhysicalStateCityZip;
                }

                excelWorksheet.Cells[10, 3].Style.HorizontalAlignment = ExcelHorizontalAlignment.Right;
                excelWorksheet.Cells[11, 3].Value = reportInfo.FTR_YearBuilt;//Year Built
                excelWorksheet.Cells[12, 3].Value = reportInfo.FTR_PropertyTypeNameForReport;//Land Use
                excelWorksheet.Cells[12, 3].Style.HorizontalAlignment = ExcelHorizontalAlignment.Right;
                excelWorksheet.Cells[13, 3].Value = reportInfo.FTR_NoOfUnits;//No. of Units
                excelWorksheet.Cells[17, 3].Value = reportInfo.FTR_AssetClassLife;//Asset Class Life (27.5 / 31.5 / 39)
                excelWorksheet.Cells[17, 3].Style.HorizontalAlignment = ExcelHorizontalAlignment.Right;
                //excelWorksheet.Cells[18, 3].Value = reportInfo.FTR_Exchange;//1031 Exchange?
                excelWorksheet.Cells[19, 3].Value = reportInfo.FTR_Region;//Region
                excelWorksheet.Cells[20, 3].Value = reportInfo.FTR_LocalMultiplier;//Local Multiplier
                excelWorksheet.Cells[20, 3].Style.HorizontalAlignment = ExcelHorizontalAlignment.Right;
                excelWorksheet.Cells[21, 3].Value = reportInfo.FTR_RCNFactor;//RCN Factor
                excelWorksheet.Cells[21, 3].Style.HorizontalAlignment = ExcelHorizontalAlignment.Right;

                _logger.Info("---reportInfo.FTR_ReportType--- : " + reportInfo.FTR_ReportType);

                if (reportInfo.FTR_ReportType == (int)ReportType.Acquisition || reportInfo.FTR_ReportType == (int)ReportType.AcquisitionPlusTI)
                {
                    string _inServiceDt = reportInfo.FTR_PrimaryEffectiveDate;
                    if (!string.IsNullOrEmpty(reportInfo.FTR_PrimaryEffectiveDate))
                        _inServiceDt = DateTime.ParseExact(_inServiceDt, "MM-dd-yyyy", System.Globalization.CultureInfo.InvariantCulture)
                                                .ToString("MM/dd/yyyy", System.Globalization.CultureInfo.InvariantCulture);

                    excelWorksheet.Cells[10, 3].Value = _inServiceDt;
                    excelWorksheet.Cells[43, 2].Value = reportInfo.FTR_LandAreaSqft;//Total land area
                    excelWorksheet.Cells[43, 2].Style.HorizontalAlignment = ExcelHorizontalAlignment.Right;
                    excelWorksheet.Cells[44, 2].Value = reportInfo.FTR_BuildingAreaSqft;//Total building
                    excelWorksheet.Cells[44, 2].Style.HorizontalAlignment = ExcelHorizontalAlignment.Right;
                    excelWorksheet.Cells[45, 2].Value = reportInfo.FTR_TotalnumberofFloors;//Total number of floors
                    excelWorksheet.Cells[45, 2].Style.HorizontalAlignment = ExcelHorizontalAlignment.Right;
                    excelWorksheet.Cells[46, 2].Value = reportInfo.FTR_BuildingFootprint;//Building footprint
                    excelWorksheet.Cells[46, 2].Style.HorizontalAlignment = ExcelHorizontalAlignment.Right;
                    excelWorksheet.Cells[47, 2].Value = reportInfo.FTR_Garagefootprint;//Garages/Storage footprint
                    excelWorksheet.Cells[47, 2].Style.HorizontalAlignment = ExcelHorizontalAlignment.Right;
                    excelWorksheet.Cells[48, 2].Value = reportInfo.FTR_ClubhouseLeasingOfficeFootprint;//Clubhouse / Leasing office footprint
                    excelWorksheet.Cells[48, 2].Style.HorizontalAlignment = ExcelHorizontalAlignment.Right;
                    excelWorksheet.Cells[54, 2].Value = reportInfo.FTR_UndevelopedLand;//Undeveloped land
                    excelWorksheet.Cells[54, 2].Style.HorizontalAlignment = ExcelHorizontalAlignment.Right;

                    excelWorksheet.Cells[26, 3].Value = reportInfo.FTR_PurchasePrice;//Total Cost Basis
                    excelWorksheet.Cells[27, 3].Value = reportInfo.FTR_LandBasics;//Less Land Basis
                }
                else
                {
                    if (reportInfo.FTR_ReportType == (int)ReportType.TenantImprovement)
                    {
                        string _tiInfo = reportInfo.FTR_TIYear.ToString() + " Tenant Improvements";
                        _logger.Info("---_tiInfo--- : " + _tiInfo);
                        excelWorksheet.Cells[7, 14].Value = _tiInfo;
                    }

                    excelWorksheet.Cells[10, 3].Value = reportInfo.TIEffectiveDate;
                    excelWorksheet.Cells[26, 3].Value = reportInfo.FTR_PurchasePrice; // TI Total Cost Basis
                    excelWorksheet.Cells[28, 3].Formula = reportInfo.TIDepreciableBasis;
                    excelWorksheet.Cells[28, 3].Calculate();
                }

                #endregion

                if (reportInfo.IsTemplate)
                {
                    var _lastRow = excelWorksheet.Dimension.End.Row;
                    #region Un-HideRows
                    for (int r = 91; r <= _lastRow; r++)
                    {
                        excelWorksheet.Row(r).Hidden = false;
                    }
                    #endregion

                    HideOrUnHideColumns(ref excelWorksheet, false);
                }
                else
                {
                    #region MacroFeatureConditions
                    DisplayRowsAndColumns(reportInfo, ref excelWorksheet);
                    #endregion
                }
                _logger.Info("---------AssignValuesToExcel()-- Ends ------------");
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------AssignValuesToExcel()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                excelWorksheet = null;
            }
        }

        private void DisplayRowsAndColumns(DetailedReportWriter reportInfo, ref ExcelWorksheet excelWorksheet)
        {
            try
            {
                var _lastRow = excelWorksheet.Dimension.End.Row;

                if (reportInfo.FTR_ReviewFormatChk || reportInfo.FTR_ClientFormatChk || reportInfo.FTR_ClientCopyChk)
                {
                    DeleteRowsInDepreciationList(reportInfo.FTR_AssetClassLife, ref excelWorksheet);

                    if (reportInfo.FTR_ReviewFormatChk)
                    {
                        // Review Format: delete depreciation rows, leave columns visible
                        HideOrUnHideColumns(ref excelWorksheet, false);
                    }
                    else if (reportInfo.FTR_ClientFormatChk)
                    {
                        // Client Format: hide columns + hide New Construction Internal Info rows 15-23
                        HideOrUnHideColumns(ref excelWorksheet, true);
                        for (int r = 15; r <= 23; r++)
                            excelWorksheet.Row(r).Hidden = true;
                    }
                    else if (reportInfo.FTR_ClientCopyChk)
                    {
                        // Client Copy: permanently DELETE columns and rows 15-23 (values already stripped of formulas above)
                        DeleteColumns(ref excelWorksheet);
                        for (int r = 23; r >= 15; r--)   // delete bottom-to-top to avoid index shift
                            excelWorksheet.DeleteRow(r);
                    }
                }
                else if (reportInfo.FTR_UnHideFormatChk)
                {
                    #region Un-HideRows
                    for (int r = 91; r <= _lastRow; r++)
                    {
                        excelWorksheet.Row(r).Hidden = false;
                    }
                    #endregion

                    HideOrUnHideColumns(ref excelWorksheet, false);
                }
                else
                {
                    #region Un-HideRows
                    for (int r = 91; r <= _lastRow; r++)
                    {
                        excelWorksheet.Row(r).Hidden = false;
                    }
                    #endregion

                    HideOrUnHideColumns(ref excelWorksheet, false);
                }
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------DisplayRowsAndColumns()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                excelWorksheet = null;
            }
        }

        private void HideRowsInDepreciationList(double? AssetClassLife, ref ExcelWorksheet excelWorksheet)
        {
            try
            {
                var _lastRow = excelWorksheet.Dimension.End.Row;

                int _maxDepRowNum = 0;

                for (int r = 91; r <= _lastRow; r++)
                {
                    //excelWorksheet.Cells["D" + r].Calculate();
                    //var _quantity = excelWorksheet.Cells["D" + r].Value;
                    //_quantity = _quantity == null ? "" : _quantity;

                    excelWorksheet.Cells["M" + r].Calculate();
                    var _adjRCNVal = excelWorksheet.Cells["M" + r].Value;
                    _adjRCNVal = _adjRCNVal == null ? "" : _adjRCNVal;

                    if ((_adjRCNVal.ToString().Trim() == "0" || _adjRCNVal.ToString().Trim() == "")
                       && !_adjRCNVal.ToString().ToLower().Contains("year"))
                    {
                        excelWorksheet.Row(r).Hidden = true;
                    }

                    if (_adjRCNVal.ToString().ToLower().Contains("year"))
                    {
                        excelWorksheet.Cells["M" + r].Calculate();
                        var _yrTxt = excelWorksheet.Cells["M" + r].Value;
                        if (_yrTxt.ToString().ToLower().Contains(AssetClassLife.ToString()))
                        {
                            _maxDepRowNum = r;
                        }
                    }
                }

                if (_maxDepRowNum > 0)
                {
                    _maxDepRowNum++;
                    excelWorksheet.Row(_maxDepRowNum).Hidden = false; //Unhiding bottom green border
                }

            }
            catch (Exception ex)
            {
                _logger.Error("Error:------HideRows()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
            }
        }

        private void DeleteRowsInDepreciationList(double? AssetClassLife, ref ExcelWorksheet excelWorksheet)
        {
            try
            {
                var _lastRow = excelWorksheet.Dimension.End.Row;

                int _maxDepRowNum = 0;

                // Loop from bottom to top to avoid skipping rows after deletion
                for (int r = _lastRow; r >= 91; r--)
                {
                    excelWorksheet.Cells["M" + r].Calculate();
                    var _adjRCNVal = excelWorksheet.Cells["M" + r].Value;
                    _adjRCNVal = _adjRCNVal == null ? "" : _adjRCNVal;

                    if ((_adjRCNVal.ToString().Trim() == "0" || _adjRCNVal.ToString().Trim() == "")
                        && !_adjRCNVal.ToString().ToLower().Contains("year"))
                    {
                        excelWorksheet.DeleteRow(r); // Delete the row instead of hiding
                    }

                    if (_adjRCNVal.ToString().ToLower().Contains("year"))
                    {
                        var _yrTxt = excelWorksheet.Cells["M" + r].Value;
                        if (_yrTxt.ToString().ToLower().Contains(AssetClassLife.ToString()))
                        {
                            _maxDepRowNum = r;
                        }
                    }
                }

                if (_maxDepRowNum > 0)
                {
                    _maxDepRowNum++;
                    excelWorksheet.Row(_maxDepRowNum).Hidden = false; // Optional: Unhide bottom green border
                }
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------DeleteRows()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
            }
        }

        private void HideOrUnHideColumns(ref ExcelWorksheet excelWorksheet, bool hideOrUnHide)
        {
            try
            {
                List<int> Columns = ColumnsToHide.Split(',')
                                    .Select(c => int.Parse(c.Trim()))
                                    .ToList();

                foreach (var col in Columns)
                {
                    excelWorksheet.Column(col).Hidden = hideOrUnHide;
                }
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------HideOrUnHideColumns()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
            }
        }

        // Client Copy: permanently removes columns instead of hiding them.
        // Deletes right-to-left to prevent index shifting after each deletion.
        private void DeleteColumns(ref ExcelWorksheet excelWorksheet)
        {
            try
            {
                List<int> Columns = ColumnsToHide.Split(',')
                                    .Select(c => int.Parse(c.Trim()))
                                    .OrderByDescending(c => c)  // right-to-left
                                    .ToList();

                foreach (var col in Columns)
                {
                    excelWorksheet.DeleteColumn(col);
                }
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------DeleteColumns()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
            }
        }

        public int SaveCostIndexFactorData(CostIndexFactor input)
        {
            try
            {
                _logger.Info("---------SaveCostIndexFactorData()-- Starts ------------");

                Hashtable Hashtable = new Hashtable();
                Hashtable.Add("@CreatedBy", input.UserID);
                Hashtable.Add("@CostIndexFactor", input.CostIndexFactorData);
                Hashtable.Add("@type", "INSERT");

                var result = _AdoConn.ExecuteNonQuery("FTRRW_CostIndexFactorData_INSSel", CommandType.StoredProcedure, Hashtable, "testspartaxxdb");

                CostIndexFactor CostInFact = GetCostIndexFactor();

                _logger.Info("---------SaveCostIndexFactorData()-- Ends ------------");

                return result;
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------SaveCostIndexFactorData()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                return 0;
            }
        }

        public CostIndexFactor GetCostIndexFactor()
        {
            try
            {
                _logger.Info("---------GetCostIndexFactor()-- Starts ------------");

                DataTable dt = new DataTable();
                Hashtable hashtable = new Hashtable();

                hashtable.Add("@type", "SELECT");

                dt = _AdoConn.GetDataTableResults("FTRRW_CostIndexFactorData_INSSel", CommandType.StoredProcedure, hashtable, "testspartaxxdb");
                var result = dt.AsEnumerable().FirstOrDefault();

                CostIndexFactor cif = new CostIndexFactor();
                cif.CostIndexFactorData = result.Field<string>("CostIndexFactor");

                _logger.Info("---------GetCostIndexFactor()-- Ends ------------");

                return cif;
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------GetCostIndexFactor()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                return null;
            }
        }

        // ----------------------------------------------------------------
        // Microsoft 365 Excel Online integration
        // ----------------------------------------------------------------

        private string GetGraphToken()
        {
            // Microsoft Graph requires TLS 1.2; .NET 4.5 defaults to TLS 1.0
            System.Net.ServicePointManager.SecurityProtocol =
                System.Net.SecurityProtocolType.Tls12 | System.Net.SecurityProtocolType.Tls11;

            using (var client = new System.Net.Http.HttpClient())
            {
                string tokenUrl = string.Format("https://login.microsoftonline.com/{0}/oauth2/v2.0/token", _spTenantId);
                var pairs = new List<System.Collections.Generic.KeyValuePair<string, string>>
                {
                    new System.Collections.Generic.KeyValuePair<string, string>("grant_type",    "client_credentials"),
                    new System.Collections.Generic.KeyValuePair<string, string>("client_id",     _spClientId),
                    new System.Collections.Generic.KeyValuePair<string, string>("client_secret", _spClientSecret),
                    new System.Collections.Generic.KeyValuePair<string, string>("scope",         "https://graph.microsoft.com/.default"),
                };
                var body = new System.Net.Http.FormUrlEncodedContent(pairs);
                string json = client.PostAsync(tokenUrl, body).Result.Content.ReadAsStringAsync().Result;
                dynamic obj = JsonConvert.DeserializeObject<dynamic>(json);
                return (string)obj.access_token;
            }
        }

        private static string ExtractJobNumber(string fileName)
        {
            // Filename pattern: {JobNumber}_{TemplateName}_{Random}.xlsx
            // e.g. JB-111222_Acquisition(1)_1930926951.xlsx → JB-111222
            string stem = Path.GetFileNameWithoutExtension(fileName ?? "");
            int idx = stem.IndexOf('_');
            return idx > 0 ? stem.Substring(0, idx) : stem;
        }

        private ExcelSharePointEntry UploadExcelToSharePoint(byte[] fileBytes, string remoteFileName, string localPath, string jobNumber = "")
        {
            // Build SharePoint folder path: {TaxYear}/{JobNumber}/{FileName}
            string taxYear  = DateTime.Now.Year.ToString();
            // Use job number passed from Angular (e.g. TEST_0306); fall back to filename stem if empty
            if (string.IsNullOrWhiteSpace(jobNumber))
                jobNumber = ExtractJobNumber(remoteFileName);
            string remotePath = string.Format("{0}/{1}/{2}",
                Uri.EscapeDataString(taxYear),
                Uri.EscapeDataString(jobNumber),
                Uri.EscapeDataString(remoteFileName));

            string token = GetGraphToken();
            using (var client = new System.Net.Http.HttpClient())
            {
                client.DefaultRequestHeaders.Authorization =
                    new System.Net.Http.Headers.AuthenticationHeaderValue("Bearer", token);

                // Upload file to {TaxYear}/{JobNumber}/{FileName} — Graph creates folders automatically
                string uploadUrl = string.Format(
                    "https://graph.microsoft.com/v1.0/sites/{0}/drive/root:/{1}:/content",
                    _spSiteId, remotePath);
                var uploadContent = new System.Net.Http.ByteArrayContent(fileBytes);
                uploadContent.Headers.ContentType = new System.Net.Http.Headers.MediaTypeHeaderValue(
                    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
                string uploadJson = client.PutAsync(uploadUrl, uploadContent).Result.Content.ReadAsStringAsync().Result;
                dynamic uploadResult = JsonConvert.DeserializeObject<dynamic>(uploadJson);
                string itemId = (string)uploadResult.id;
                string webUrl = (string)uploadResult.webUrl;

                // Create org-wide edit sharing link
                string linkUrl = string.Format(
                    "https://graph.microsoft.com/v1.0/sites/{0}/drive/items/{1}/createLink", _spSiteId, itemId);
                var linkBody = new System.Net.Http.StringContent(
                    "{\"type\":\"edit\",\"scope\":\"organization\"}",
                    System.Text.Encoding.UTF8, "application/json");
                var linkResp = client.PostAsync(linkUrl, linkBody).Result;
                if (linkResp.IsSuccessStatusCode)
                {
                    dynamic linkResult = JsonConvert.DeserializeObject<dynamic>(
                        linkResp.Content.ReadAsStringAsync().Result);
                    if (linkResult != null && linkResult.link != null)
                        webUrl = (string)linkResult.link.webUrl;
                }

                return new ExcelSharePointEntry { WebUrl = webUrl, ItemId = itemId, LocalPath = localPath, SharePointPath = remotePath };
            }
        }

        private string FindExcelFileOnDisk(int addressId, string excelFileName)
        {
            string addrBase = Path.Combine(_Path.TrimEnd('\\'), addressId.ToString());
            string stem = Path.GetFileNameWithoutExtension(excelFileName ?? "");

            // Helper: pick best match from a set of files using the original filename stem.
            Func<string[], string> bestMatch = files =>
            {
                if (files.Length == 0) return null;
                if (files.Length == 1) return files[0];
                // Try matching the full stem first
                if (!string.IsNullOrEmpty(stem))
                {
                    string hit = files.FirstOrDefault(f =>
                        Path.GetFileNameWithoutExtension(f).StartsWith(stem, StringComparison.OrdinalIgnoreCase));
                    if (hit != null) return hit;
                    hit = files.FirstOrDefault(f =>
                        Path.GetFileNameWithoutExtension(f).IndexOf(stem, StringComparison.OrdinalIgnoreCase) >= 0);
                    if (hit != null) return hit;
                }
                // Fallback: most recently modified file
                return files.OrderByDescending(f => new FileInfo(f).LastWriteTime).First();
            };

            // 1. Primary location: MultipleExcel\ subfolder (used by UploadPhotos controller for tab-4 uploads)
            string multiExcelDir = Path.Combine(addrBase, "MultipleExcel");
            if (Directory.Exists(multiExcelDir))
            {
                var files = Directory.GetFiles(multiExcelDir, "*.xlsx");
                if (files.Length > 0)
                {
                    string found = bestMatch(files);
                    if (found != null) return found;
                }
                // Also check .xls
                files = Directory.GetFiles(multiExcelDir, "*.xls");
                if (files.Length > 0) return bestMatch(files);
            }

            // 2. Secondary: excel\ subfolder (used by SaveExcelFile for standard single Excel)
            string excelSubDir = Path.Combine(addrBase, "excel");
            if (Directory.Exists(excelSubDir))
            {
                var files = Directory.GetFiles(excelSubDir, "*.xlsx");
                if (files.Length > 0) return bestMatch(files);
            }

            // 3. Last resort: root of address directory
            if (Directory.Exists(addrBase))
            {
                var files = Directory.GetFiles(addrBase, "*.xlsx");
                if (files.Length > 0) return bestMatch(files);
            }

            return null;
        }

        public string GetExcelOnlineUrl(int addressId, string excelFileName, string jobNumber = "")
        {
            _logger.Info(string.Format("---------GetExcelOnlineUrl() addressId={0} file={1} job={2}------------", addressId, excelFileName, jobNumber));
            string cacheKey = string.Format("{0}_{1}", addressId, excelFileName);

            ExcelSharePointEntry cached;
            if (_excelSpCache.TryGetValue(cacheKey, out cached))
            {
                _logger.Info("GetExcelOnlineUrl: cache hit → " + cached.WebUrl);
                return cached.WebUrl;
            }

            string filePath = FindExcelFileOnDisk(addressId, excelFileName);
            if (string.IsNullOrEmpty(filePath) || !File.Exists(filePath))
            {
                string searched = Path.Combine(_Path.TrimEnd('\\'), addressId.ToString(), "MultipleExcel");
                throw new FileNotFoundException(string.Format(
                    "Excel file not found. Searched in: {0}. FileName hint: {1}", searched, excelFileName));
            }

            _logger.Info("GetExcelOnlineUrl: found file at " + filePath);

            try
            {
                byte[] bytes = File.ReadAllBytes(filePath);
                ExcelSharePointEntry entry = UploadExcelToSharePoint(bytes, Path.GetFileName(filePath), filePath, jobNumber);
                _excelSpCache[cacheKey] = entry;
                _logger.Info("GetExcelOnlineUrl: webUrl=" + entry.WebUrl);
                return entry.WebUrl;
            }
            catch (Exception spEx)
            {
                throw new Exception("SharePoint upload failed: " + spEx.Message +
                    (spEx.InnerException != null ? " | " + spEx.InnerException.Message : ""), spEx);
            }
        }

        public bool SyncExcelFromSharePoint(int addressId, string excelFileName)
        {
            try
            {
                _logger.Info(string.Format("---------SyncExcelFromSharePoint() addressId={0} file={1}------------", addressId, excelFileName));
                string cacheKey = string.Format("{0}_{1}", addressId, excelFileName);

                ExcelSharePointEntry entry;
                if (!_excelSpCache.TryGetValue(cacheKey, out entry)) return false;
                if (string.IsNullOrEmpty(entry.ItemId) || string.IsNullOrEmpty(entry.LocalPath)) return false;

                string token = GetGraphToken();
                using (var client = new System.Net.Http.HttpClient())
                {
                    client.DefaultRequestHeaders.Authorization =
                        new System.Net.Http.Headers.AuthenticationHeaderValue("Bearer", token);

                    string dlMetaUrl = string.Format(
                        "https://graph.microsoft.com/v1.0/sites/{0}/drive/items/{1}?$select=@microsoft.graph.downloadUrl",
                        _spSiteId, entry.ItemId);
                    string dlJson = client.GetAsync(dlMetaUrl).Result.Content.ReadAsStringAsync().Result;
                    dynamic dlResult = JsonConvert.DeserializeObject<dynamic>(dlJson);
                    string downloadUrl = dlResult != null ? (string)dlResult["@microsoft.graph.downloadUrl"] : null;

                    if (string.IsNullOrEmpty(downloadUrl)) return false;

                    byte[] bytes = client.GetByteArrayAsync(downloadUrl).Result;
                    File.WriteAllBytes(entry.LocalPath, bytes);
                    _logger.Info("SyncExcelFromSharePoint: synced " + entry.LocalPath);
                    return true;
                }
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------SyncExcelFromSharePoint()------" + ex.Message + " " + ex.InnerException);
                return false;
            }
        }

        // ── Word placeholder replacement helpers ──────────────────────────────

        /// <summary>
        /// Replaces a placeholder of the form &lt;FieldName&gt; in Word XML.
        /// Handles both same-run and split-run (3 separate &lt; / name / &gt; runs) patterns.
        /// </summary>
        // These compound field names only ever appear as placeholder text in the template —
        // they will never match regular paragraph text, so regex is safe for them.
        private static readonly System.Collections.Generic.HashSet<string> _splitRunFields =
            new System.Collections.Generic.HashSet<string>(System.StringComparer.Ordinal)
            {
                "PhysicalAddress", "ClientAddress", "ClientCityStateZip", "ClientCompany",
                "ClientLastName", "ClientName1ClientCompany",
                "EstateName", "FTRAppraiser", "FTRAppraiserLicenseNumber", "FTRAppraiserTitle",
                "JobNumber", "JBNU", "PropertyName", "PropertyTypeName", "PropertyTypeNameForReport",
                "ReportDate", "SiteVisitDate", "DateOfSiteVisit",
                "EffectiveDate", "TIEffectiveDate", "FloodMapDate",
                "PropertyCity", "PropertyState", "PropertyZip", "CountyOrParish",
                "SiteLocation", "BuildingArea", "LandAreaSqFt", "LandAreaAcres",
                "BuildingDescription", "ParkingDescription", "SiteDescription",
                "FloodMapPanel", "FloodMapZoneName", "FloodZoneDescription",
                "PriorOwner", "OwnerOfRecord", "PurchasePrice",
                "PointOfContact", "PointOfContactAccompanied",
                "SiteVistedPersonName", "AccountNumber"
            };

        private string ReplaceWordPlaceholder(string xml, string fieldName, string value)
        {
            if (string.IsNullOrEmpty(fieldName)) return xml;
            string safe = System.Security.SecurityElement.Escape(value ?? "");

            // Case 1: same-run — &lt;FieldName&gt; fully in one <w:t> element
            xml = xml.Replace("&lt;" + fieldName + "&gt;", safe);

            // Case 2: split-run — FieldName is in its own <w:t> with &lt; and &gt; in adjacent runs.
            // Strategy: convert the split form to same-run form (no regex — pure string replace),
            // then Case 1 handles it on the second pass.
            if (_splitRunFields.Contains(fieldName))
            {
                // Convert <w:t>FieldName</w:t>       →  <w:t>&lt;FieldName&gt;</w:t>
                // Convert <w:t ...>FieldName</w:t>   →  <w:t ...>&lt;FieldName&gt;</w:t>
                // (both plain and xml:space="preserve" variants)
                xml = xml.Replace("<w:t>" + fieldName + "</w:t>",
                                  "<w:t>&lt;" + fieldName + "&gt;</w:t>");
                xml = xml.Replace("<w:t xml:space=\"preserve\">" + fieldName + "</w:t>",
                                  "<w:t xml:space=\"preserve\">&lt;" + fieldName + "&gt;</w:t>");

                // Now the converted form is &lt;FieldName&gt; — same-run Case 1 handles it
                xml = xml.Replace("&lt;" + fieldName + "&gt;", safe);
            }

            return xml;
        }

        /// <summary>
        /// Reads the Word template, fills all data placeholders, and returns the
        /// modified .docx bytes.  The template is NOT modified on disk.
        /// </summary>
        private byte[] FillWordTemplate(DetailedReportWriter drr)
        {
            // Use a temp folder on disk — ZipFile.ExtractToDirectory / CreateFromDirectory
            // produce byte-perfect DOCX files unlike the in-memory ZipArchive approach.
            string tempDir  = Path.Combine(Path.GetTempPath(), "FTR_" + Guid.NewGuid().ToString("N"));
            string tempDocx = tempDir + ".docx";
            try
            {
                System.IO.Compression.ZipFile.ExtractToDirectory(_wordTemplatePath, tempDir);

                // Collect all XML files that contain placeholders:
                // document.xml + all header/footer files
                string wordDir = Path.Combine(tempDir, "word");
                var xmlFilesToProcess = new System.Collections.Generic.List<string>();
                string docXmlPath = Path.Combine(wordDir, "document.xml");
                if (!File.Exists(docXmlPath)) return File.ReadAllBytes(_wordTemplatePath);
                xmlFilesToProcess.Add(docXmlPath);
                // Include all footer and header XML files (they contain JBNU and other fields)
                foreach (var f in Directory.GetFiles(wordDir, "footer*.xml").Concat(
                                   Directory.GetFiles(wordDir, "header*.xml")))
                    xmlFilesToProcess.Add(f);

                // Process each file
                foreach (string xmlFilePath in xmlFilesToProcess)
                {
                string xml = File.ReadAllText(xmlFilePath, new System.Text.UTF8Encoding(false));

                Func<object, string> S = v => v == null ? "" : v.ToString().Trim();

                // Format dates as "June 5, 2024" to match the HTML report format
                Func<string, string> FmtDate = dateStr => {
                    if (string.IsNullOrEmpty(dateStr)) return "";
                    System.DateTime dt;
                    if (System.DateTime.TryParseExact(dateStr,
                            new[] { "MM-dd-yyyy", "MM/dd/yyyy", "yyyy-MM-dd", "M/d/yyyy", "M-d-yyyy" },
                            System.Globalization.CultureInfo.InvariantCulture,
                            System.Globalization.DateTimeStyles.None, out dt))
                        return dt.ToString("MMMM d, yyyy");
                    return dateStr;
                };

                string clientName1        = S(drr.ClientName1);
                string clientCityStateZip = (S(drr.FTR_ClientCityName) + ", " + S(drr.FTR_ClientStateName)).TrimEnd(',').Trim();
                string propCity           = S(drr.FTR_PropCityName);
                string propState          = S(drr.FTR_PropStateName);
                string propZip            = S(drr.FTR_ZipPropInfo);

                xml = ReplaceWordPlaceholder(xml, "PhysicalAddress",           S(drr.FTR_PhysicalAddress));
                xml = ReplaceWordPlaceholder(xml, "ClientName1",               clientName1);
                xml = ReplaceWordPlaceholder(xml, "ClientCompany",             S(drr.FTR_Company));
                xml = ReplaceWordPlaceholder(xml, "ClientAddress",             S(drr.FTR_Address));
                xml = ReplaceWordPlaceholder(xml, "ClientCityStateZip",        clientCityStateZip);
                xml = ReplaceWordPlaceholder(xml, "ClientLastName",            S(drr.FTR_LastName01));
                xml = ReplaceWordPlaceholder(xml, "ClientName1ClientCompany",  clientName1 + (string.IsNullOrEmpty(S(drr.FTR_Company)) ? "" : ", " + S(drr.FTR_Company)));
                xml = ReplaceWordPlaceholder(xml, "ReportDate",                FmtDate(S(drr.FTR_DateOfReport)));
                xml = ReplaceWordPlaceholder(xml, "SiteVisitDate",             FmtDate(S(drr.FTR_DateofSiteVisit)));
                xml = ReplaceWordPlaceholder(xml, "DateOfSiteVisit",           FmtDate(S(drr.FTR_DateofSiteVisit)));
                xml = ReplaceWordPlaceholder(xml, "EffectiveDate",             FmtDate(S(drr.EffectiveDate)));
                xml = ReplaceWordPlaceholder(xml, "TIEffectiveDate",           FmtDate(S(drr.FTR_EffectiveDates)));
                xml = ReplaceWordPlaceholder(xml, "FloodMapDate",              FmtDate(S(drr.FTR_FloodMapdate)));
                xml = ReplaceWordPlaceholder(xml, "JobNumber",                 S(drr.FTR_JobNumber));
                xml = ReplaceWordPlaceholder(xml, "PropertyName",              S(drr.FTR_PropertyName));
                xml = ReplaceWordPlaceholder(xml, "PropertyTypeName",          S(drr.FTR_PropertyTypeName));
                xml = ReplaceWordPlaceholder(xml, "PropertyCity",              propCity);
                xml = ReplaceWordPlaceholder(xml, "PropertyState",             propState);
                xml = ReplaceWordPlaceholder(xml, "PropertyZip",               propZip);
                xml = ReplaceWordPlaceholder(xml, "CountyOrParish",            S(drr.FTR_CountryorParish));
                xml = ReplaceWordPlaceholder(xml, "SiteLocation",              S(drr.FTR_SiteLocation));
                xml = ReplaceWordPlaceholder(xml, "BuildingArea",              S(drr.FTR_BuildingAreaSqft));
                xml = ReplaceWordPlaceholder(xml, "LandAreaSqFt",              S(drr.FTR_LandAreaSqft));
                xml = ReplaceWordPlaceholder(xml, "LandAreaAcres",             S(drr.FTR_LandAreaAcres));
                xml = ReplaceWordPlaceholder(xml, "Tract",                     S(drr.FTR_Tracks));
                xml = ReplaceWordPlaceholder(xml, "YearBuilt",                 S(drr.FTR_YearBuilt));
                xml = ReplaceWordPlaceholder(xml, "Source",                    S(drr.FTR_Source));
                xml = ReplaceWordPlaceholder(xml, "EstateName",                S(drr.FTR_EstateName));
                xml = ReplaceWordPlaceholder(xml, "FTRAppraiser",              S(drr.FTR_AppraiserName));
                xml = ReplaceWordPlaceholder(xml, "FTRAppraiserTitle",         S(drr.FTR_AppraiserTitle));
                xml = ReplaceWordPlaceholder(xml, "FTRAppraiserLicenseNumber", S(drr.FTR_AppraiserLicenseNumber));

                // Additional placeholders found in full template scan
                xml = ReplaceWordPlaceholder(xml, "JBNU",                      S(drr.FTR_JobNumber));
                xml = ReplaceWordPlaceholder(xml, "AccountNumber",             S(drr.FTR_AccountNumber));
                xml = ReplaceWordPlaceholder(xml, "BuildingDescription",       S(drr.FTR_BuildingDescription));
                xml = ReplaceWordPlaceholder(xml, "ParkingDescription",        S(drr.FTR_ParkingDescription));
                xml = ReplaceWordPlaceholder(xml, "SiteDescription",           S(drr.FTR_SiteDescription));
                xml = ReplaceWordPlaceholder(xml, "FloodMapPanel",             S(drr.FTR_FloodMapPanel));
                xml = ReplaceWordPlaceholder(xml, "FloodMapZoneName",          S(drr.FTR_FloodMapZoneName));
                xml = ReplaceWordPlaceholder(xml, "FloodZoneDescription",      S(drr.FTR_FloodZoneDescriptionName));
                xml = ReplaceWordPlaceholder(xml, "PriorOwner",                S(drr.FTR_PriorOwner));
                xml = ReplaceWordPlaceholder(xml, "OwnerOfRecord",             S(drr.FTR_OwnerofRecord));
                xml = ReplaceWordPlaceholder(xml, "PurchasePrice",             S(drr.FTR_PurchasePrice));
                xml = ReplaceWordPlaceholder(xml, "PropertyTypeNameForReport", S(drr.FTR_PropertyTypeNameForReport));
                xml = ReplaceWordPlaceholder(xml, "PointOfContact",            S(drr.FTR_PointofContact));
                xml = ReplaceWordPlaceholder(xml, "PointOfContactAccompanied", S(drr.FTR_PointofContactAccompanied));
                xml = ReplaceWordPlaceholder(xml, "SiteVistedPersonName",      S(drr.FTR_SiteVisitedPersonName));

                // ── Post-replacement cleanup ───────────────────────────────────
                // Diagnostic confirmed: the template ITSELF cannot be edited in Word Online
                // regardless of our modifications. So the regex below is safe to use —
                // it removes ALL remaining &lt;/&gt; from text content (handles both the
                // isolated-run case AND inline cases like ±&lt;5265&gt; or &gt;:).
                // Only applied to document.xml — footer/header files have real &lt;/&gt;
                // in field instructions that must not be touched.
                if (xmlFilePath == docXmlPath)
                {
                    xml = System.Text.RegularExpressions.Regex.Replace(
                        xml, @"(<w:t[^>]*>)([^<]*)", m => {
                            string tag  = m.Groups[1].Value;
                            string text = m.Groups[2].Value
                                .Replace("&lt;", "").Replace("&gt;", "");
                            return tag + text;
                        });
                }
                else
                {
                    // Footers/headers: only remove isolated marker runs, leave the rest
                    xml = xml.Replace("<w:t>&lt;</w:t>", "<w:t></w:t>");
                    xml = xml.Replace("<w:t>&gt;</w:t>", "<w:t></w:t>");
                    xml = xml.Replace("<w:t xml:space=\"preserve\">&lt;</w:t>", "<w:t xml:space=\"preserve\"></w:t>");
                    xml = xml.Replace("<w:t xml:space=\"preserve\">&gt;</w:t>", "<w:t xml:space=\"preserve\"></w:t>");
                }

                // Write modified XML back to disk (no BOM — matches original encoding)
                File.WriteAllText(xmlFilePath, xml, new System.Text.UTF8Encoding(false));
                } // end foreach xmlFilesToProcess

                // Repack into a new DOCX — ZipFile.CreateFromDirectory produces a valid ZIP
                System.IO.Compression.ZipFile.CreateFromDirectory(
                    tempDir, tempDocx,
                    System.IO.Compression.CompressionLevel.Fastest, false);

                return File.ReadAllBytes(tempDocx);
            }
            finally
            {
                try { if (Directory.Exists(tempDir)) Directory.Delete(tempDir, true); } catch { }
                try { if (File.Exists(tempDocx))     File.Delete(tempDocx); }              catch { }
            }
        }

        /// <summary>
        /// Fills property data into AR_Template_Appraisal_Word.docx, uploads the
        /// filled document to SharePoint under {Year}/{JobNumber}/, and returns
        /// [ embedUrl, editUrl ].
        /// </summary>
        /// <summary>
        /// Checks if the Word file in SharePoint has been modified since it was uploaded.
        /// Returns { modified, lastModified } for the Angular polling loop.
        /// </summary>
        public string[] CheckWordFileModified(int addressId)
        {
            try
            {
                // Find the most recent cache entry for this address
                WordSharePointCache entry = null;
                string entryKey = "";
                foreach (var kv in _wordSpCache)
                {
                    if (kv.Key.StartsWith(addressId + "_") &&
                        (entry == null || string.Compare(kv.Key, entryKey) > 0))
                    { entry = kv.Value; entryKey = kv.Key; }
                }
                if (entry == null || string.IsNullOrEmpty(entry.ItemId))
                    return new[] { "false", "" };

                string token = GetGraphToken();
                using (var client = new System.Net.Http.HttpClient())
                {
                    client.DefaultRequestHeaders.Authorization =
                        new System.Net.Http.Headers.AuthenticationHeaderValue("Bearer", token);
                    string checkUrl = string.Format(
                        "https://graph.microsoft.com/v1.0/sites/{0}/drive/items/{1}?$select=lastModifiedDateTime",
                        _spSiteId, entry.ItemId);
                    string json = client.GetAsync(checkUrl).Result.Content.ReadAsStringAsync().Result;
                    dynamic result = JsonConvert.DeserializeObject<dynamic>(json);
                    string currentMod = result?.lastModifiedDateTime != null ? (string)result.lastModifiedDateTime : "";

                    bool changed = !string.IsNullOrEmpty(currentMod) &&
                                   !string.Equals(currentMod, entry.LastModified, StringComparison.OrdinalIgnoreCase);
                    if (changed)
                    {
                        entry.LastModified = currentMod; // update cache
                        _logger.Info(string.Format("CheckWordFileModified: addressId={0} changed={1}", addressId, currentMod));
                    }
                    return new[] { changed ? "true" : "false", currentMod };
                }
            }
            catch (Exception ex)
            {
                _logger.Error("CheckWordFileModified error: " + ex.Message);
                return new[] { "false", "" };
            }
        }

        public string[] UploadWordReportToSharePoint(int addressId, int userId)
        {
            try
            {
                _logger.Info(string.Format("---------UploadWordReportToSharePoint() addressId={0}------------", addressId));

                // Cache per 10-minute window so edits to the template are picked up quickly
                string cacheKey = string.Format("{0}_{1}", addressId, DateTime.Now.ToString("yyyyMMddHHmm").Substring(0, 11));
                WordSharePointCache cached;
                if (_wordSpCache.TryGetValue(cacheKey, out cached))
                    return new[] { cached.EmbedUrl, cached.EditUrl };

                if (!File.Exists(_wordTemplatePath))
                    throw new FileNotFoundException("Word template not found: " + _wordTemplatePath);

                // Get job number for the folder/file name
                DetailedReportWriter drrInfo = new DetailedReportWriter();
                drrInfo.FTR_UserID    = userId;
                drrInfo.FTR_AddressID = addressId;
                drrInfo.ToGenerateReport = false;
                drrInfo = GetDetailedReportWriter(drrInfo);

                string jobNumber      = drrInfo.FTR_JobNumber   ?? "Report";
                string taxYear        = DateTime.Now.Year.ToString();
                string remoteFileName = string.Format("{0} - Final Report.docx", jobNumber);
                // SharePoint path: 2026/TEST_0306/TEST_0306 - Final Report.docx
                string remotePath = string.Format("{0}/{1}/{2}",
                    Uri.EscapeDataString(taxYear),
                    Uri.EscapeDataString(jobNumber),
                    Uri.EscapeDataString(remoteFileName));

                // Fill property data into the Word template before uploading.
                // Note: the template has features (18 footer sections, complex fields)
                // that Word Online edit mode cannot handle — view-only mode works fine.
                byte[] fileBytes = FillWordTemplate(drrInfo);

                string token = GetGraphToken();
                using (var client = new System.Net.Http.HttpClient())
                {
                    client.DefaultRequestHeaders.Authorization =
                        new System.Net.Http.Headers.AuthenticationHeaderValue("Bearer", token);

                    // Upload the .docx to SharePoint
                    string uploadUrl = string.Format(
                        "https://graph.microsoft.com/v1.0/sites/{0}/drive/root:/{1}:/content",
                        _spSiteId, remotePath);
                    var uploadContent = new System.Net.Http.ByteArrayContent(fileBytes);
                    uploadContent.Headers.ContentType = new System.Net.Http.Headers.MediaTypeHeaderValue(
                        "application/vnd.openxmlformats-officedocument.wordprocessingml.document");
                    string uploadJson = client.PutAsync(uploadUrl, uploadContent).Result.Content.ReadAsStringAsync().Result;
                    dynamic uploadResult = JsonConvert.DeserializeObject<dynamic>(uploadJson);
                    string itemId   = (string)uploadResult.id;
                    string directUrl = (string)uploadResult.webUrl;

                    string linkApiUrl = string.Format(
                        "https://graph.microsoft.com/v1.0/sites/{0}/drive/items/{1}/createLink",
                        _spSiteId, itemId);

                    // ── Get SharePoint-specific IDs for embed URL and change polling ──
                    string siteUrl        = "";
                    string listItemUniqueId = "";
                    string lastModified   = "";
                    try
                    {
                        string spIdsUrl = string.Format(
                            "https://graph.microsoft.com/v1.0/sites/{0}/drive/items/{1}?$select=sharepointIds,lastModifiedDateTime",
                            _spSiteId, itemId);
                        string spIdsJson = client.GetAsync(spIdsUrl).Result.Content.ReadAsStringAsync().Result;
                        dynamic spIds = JsonConvert.DeserializeObject<dynamic>(spIdsJson);
                        siteUrl           = spIds?.sharepointIds?.siteUrl != null ? (string)spIds.sharepointIds.siteUrl : "";
                        listItemUniqueId  = spIds?.sharepointIds?.listItemUniqueId != null ? (string)spIds.sharepointIds.listItemUniqueId : "";
                        lastModified      = spIds?.lastModifiedDateTime != null ? (string)spIds.lastModifiedDateTime : "";
                        _logger.Info(string.Format("UploadWordReportToSharePoint: siteUrl={0} uniqueId={1}", siteUrl, listItemUniqueId));
                    }
                    catch (Exception spEx) { _logger.Error("sharepointIds fetch failed: " + spEx.Message); }

                    // Build embed URL using _layouts/15/embed.aspx — the official iframe-safe endpoint
                    // Falls back to directUrl if sharepointIds unavailable
                    string embedUrl = (!string.IsNullOrEmpty(siteUrl) && !string.IsNullOrEmpty(listItemUniqueId))
                        ? string.Format("{0}/_layouts/15/embed.aspx?UniqueId={1}&wdAr=1.7777777777",
                            siteUrl.TrimEnd('/'), Uri.EscapeDataString(listItemUniqueId))
                        : directUrl;
                    _logger.Info("UploadWordReportToSharePoint: embedUrl=" + embedUrl);

                    // Edit link — org-wide edit sharing link opens in Word Online for editing
                    string editUrl = directUrl;
                    var editBody = new System.Net.Http.StringContent(
                        "{\"type\":\"edit\",\"scope\":\"organization\"}",
                        System.Text.Encoding.UTF8, "application/json");
                    var editResp = client.PostAsync(linkApiUrl, editBody).Result;
                    if (editResp.IsSuccessStatusCode)
                    {
                        dynamic editResult = JsonConvert.DeserializeObject<dynamic>(
                            editResp.Content.ReadAsStringAsync().Result);
                        if (editResult != null && editResult.link != null && editResult.link.webUrl != null)
                            editUrl = (string)editResult.link.webUrl;
                    }
                    _logger.Info("UploadWordReportToSharePoint: editUrl=" + editUrl);

                    _wordSpCache[cacheKey] = new WordSharePointCache
                    {
                        EmbedUrl     = embedUrl,
                        EditUrl      = editUrl,
                        ItemId       = itemId,
                        LastModified = lastModified
                    };
                    return new[] { embedUrl, editUrl, lastModified };
                }
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------UploadWordReportToSharePoint()------" + ex.Message + " | " + ex.InnerException);
                throw; // re-throw so controller can show the real error message in the alert
            }
        }

        public string UploadReportToSharePoint(EditedContent editedInfo)
        {
            try
            {
                _logger.Info(string.Format("---------UploadReportToSharePoint() addressId={0}------------", editedInfo.AddressID));

                // Get job number and final report name from DB (same as DownloadEditedReport)
                DetailedReportWriter drrInfo = new DetailedReportWriter();
                drrInfo.FTR_UserID   = editedInfo.UserID;
                drrInfo.FTR_AddressID = editedInfo.AddressID;
                drrInfo.ToGenerateReport = false;
                drrInfo = GetDetailedReportWriter(drrInfo);

                string jobNumber       = drrInfo.FTR_JobNumber   ?? "Report";
                string finalReportName = drrInfo.FinalReportName ?? "FinalReport";
                string taxYear         = DateTime.Now.Year.ToString();

                // File name: "TEST_0306 - Final Report - Address.html"
                string remoteFileName = string.Format("{0} - Final Report - {1}.html", jobNumber, finalReportName);

                // SharePoint path: 2026/TEST_0306/TEST_0306 - Final Report - Address.html
                string remotePath = string.Format("{0}/{1}/{2}",
                    Uri.EscapeDataString(taxYear),
                    Uri.EscapeDataString(jobNumber),
                    Uri.EscapeDataString(remoteFileName));

                // Inject "Save to App" button.
                // Uses XMLHttpRequest with application/x-www-form-urlencoded — a CORS "simple request"
                // that requires no pre-flight, so it works cross-origin from SharePoint to localhost.
                // Angular polls /GetSharePointEdit every 3 seconds to pick up the saved HTML.
                string apiBase = FTRAPILink.TrimEnd('/');  // e.g. http://localhost:63506
                string addrId  = editedInfo.AddressID.ToString();

                // Use a <script> tag with addEventListener — avoids onclick attribute stripping by SharePoint CSP.
                // fetch with mode:'no-cors' bypasses HTTPS→HTTP CORS restrictions.
                // Angular polls /GetSharePointEdit every 3 seconds to pick up the saved HTML.
                string saveButtonScript = string.Format(
                    "<style>" +
                    "#ftr-sp-btn{{position:fixed;top:12px;right:14px;z-index:99999;" +
                    "background:#0078d4;color:#fff;border:none;padding:10px 20px;" +
                    "border-radius:7px;cursor:pointer;font-size:13px;font-weight:700;" +
                    "box-shadow:0 3px 10px rgba(0,120,212,.45);" +
                    "font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;}}" +
                    "#ftr-sp-btn:hover{{background:#005a9e;}}" +
                    "</style>" +
                    "<button id=\"ftr-sp-btn\">💾 Save to App</button>" +
                    "<script type=\"text/javascript\">" +
                    "(function(){{" +
                        "var btn=document.getElementById('ftr-sp-btn');" +
                        "if(!btn)return;" +
                        "btn.addEventListener('click',function(e){{" +
                            "e.stopPropagation();" +
                            "btn.disabled=true;" +
                            "btn.textContent='Sending...';" +
                            "var fd=new URLSearchParams();" +
                            "fd.append('html',document.documentElement.outerHTML);" +
                            "fetch('{0}/api/ReportWriter/SaveSharePointEdit?addressId={1}',{{method:'POST',mode:'no-cors',body:fd}})" +
                            ".then(function(){{" +
                                "btn.disabled=false;" +
                                "btn.textContent='✓ Sent to App!';" +
                                "btn.style.background='#16a34a';" +
                                "setTimeout(function(){{btn.textContent='💾 Save to App';btn.style.background='#0078d4';}},3000);" +
                            "}})" +
                            ".catch(function(err){{" +
                                "btn.disabled=false;" +
                                "btn.textContent='💾 Save to App';" +
                                "alert('Cannot reach FTR API at {0}. Error: '+err);" +
                            "}});" +
                        "}});" +
                    "}})();" +
                    "</script>",
                    apiBase, addrId);

                string htmlContent = editedInfo.HTMLContent ?? "<html><body><p>No content</p></body></html>";
                // Insert button before </body> (or append if no </body>)
                string htmlWithButton = htmlContent.IndexOf("</body>", StringComparison.OrdinalIgnoreCase) >= 0
                    ? System.Text.RegularExpressions.Regex.Replace(htmlContent, "</body>", saveButtonScript + "</body>", System.Text.RegularExpressions.RegexOptions.IgnoreCase)
                    : htmlContent + saveButtonScript;

                byte[] htmlBytes = System.Text.Encoding.UTF8.GetBytes(htmlWithButton);

                string token = GetGraphToken();
                using (var client = new System.Net.Http.HttpClient())
                {
                    client.DefaultRequestHeaders.Authorization =
                        new System.Net.Http.Headers.AuthenticationHeaderValue("Bearer", token);

                    // Upload HTML file — Graph creates year/jobNumber folders automatically
                    string uploadUrl = string.Format(
                        "https://graph.microsoft.com/v1.0/sites/{0}/drive/root:/{1}:/content",
                        _spSiteId, remotePath);
                    var uploadContent = new System.Net.Http.ByteArrayContent(htmlBytes);
                    uploadContent.Headers.ContentType =
                        new System.Net.Http.Headers.MediaTypeHeaderValue("text/html");
                    string uploadJson = client.PutAsync(uploadUrl, uploadContent).Result.Content.ReadAsStringAsync().Result;
                    dynamic uploadResult = JsonConvert.DeserializeObject<dynamic>(uploadJson);
                    string itemId = (string)uploadResult.id;
                    // Use the direct file URL — NOT a sharing link.
                    // Sharing links open SharePoint's viewer which sandboxes all JavaScript.
                    // The direct webUrl renders the HTML natively in the browser with JS enabled.
                    string webUrl = (string)uploadResult.webUrl;

                    // Cache for sync-back
                    _reportSpCache[editedInfo.AddressID] = new ReportSharePointEntry
                    {
                        ItemId = itemId, WebUrl = webUrl, SharePointPath = remotePath
                    };

                    _logger.Info("UploadReportToSharePoint: directUrl=" + webUrl);
                    return webUrl;
                }
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------UploadReportToSharePoint()------" + ex.Message + " " + ex.InnerException);
                return null;
            }
        }

        public string SyncReportFromSharePoint(int addressId)
        {
            try
            {
                _logger.Info(string.Format("---------SyncReportFromSharePoint() addressId={0}------------", addressId));

                ReportSharePointEntry entry;
                if (!_reportSpCache.TryGetValue(addressId, out entry))
                {
                    _logger.Info("SyncReportFromSharePoint: no cache entry.");
                    return null;
                }

                string token = GetGraphToken();
                using (var client = new System.Net.Http.HttpClient())
                {
                    client.DefaultRequestHeaders.Authorization =
                        new System.Net.Http.Headers.AuthenticationHeaderValue("Bearer", token);

                    // Use /content endpoint directly — always returns the latest saved version
                    // (avoids stale pre-auth downloadUrl caching issues)
                    string contentUrl = string.Format(
                        "https://graph.microsoft.com/v1.0/sites/{0}/drive/items/{1}/content",
                        _spSiteId, entry.ItemId);

                    var response = client.GetAsync(contentUrl).Result;
                    _logger.Info(string.Format("SyncReportFromSharePoint: GET /content status={0}", (int)response.StatusCode));

                    if (!response.IsSuccessStatusCode)
                    {
                        _logger.Error("SyncReportFromSharePoint: failed to download, status=" + (int)response.StatusCode);
                        return null;
                    }

                    byte[] bytes = response.Content.ReadAsByteArrayAsync().Result;
                    string html = System.Text.Encoding.UTF8.GetString(bytes);
                    _logger.Info(string.Format("SyncReportFromSharePoint: downloaded {0} bytes. Preview: {1}",
                        bytes.Length, html.Length > 200 ? html.Substring(0, 200) : html));
                    return html;
                }
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------SyncReportFromSharePoint()------" + ex.Message + " " + ex.InnerException);
                return null;
            }
        }

        public bool DeleteExcelFromSharePoint(int addressId, string excelFileName)
        {
            try
            {
                _logger.Info(string.Format("---------DeleteExcelFromSharePoint() addressId={0} file={1}------------", addressId, excelFileName));
                string cacheKey = string.Format("{0}_{1}", addressId, excelFileName);

                ExcelSharePointEntry entry;
                if (!_excelSpCache.TryGetValue(cacheKey, out entry))
                {
                    _logger.Info("DeleteExcelFromSharePoint: no cache entry — file was not opened in O365 this session.");
                    return false;
                }

                string token = GetGraphToken();
                using (var client = new System.Net.Http.HttpClient())
                {
                    client.DefaultRequestHeaders.Authorization =
                        new System.Net.Http.Headers.AuthenticationHeaderValue("Bearer", token);

                    bool deleted = false;

                    // Attempt 1: delete by itemId (most reliable)
                    if (!string.IsNullOrEmpty(entry.ItemId))
                    {
                        string deleteByIdUrl = string.Format(
                            "https://graph.microsoft.com/v1.0/sites/{0}/drive/items/{1}",
                            _spSiteId, entry.ItemId);
                        var resp = client.DeleteAsync(deleteByIdUrl).Result;
                        string body = resp.Content.ReadAsStringAsync().Result;
                        _logger.Info(string.Format("DeleteExcelFromSharePoint: itemId={0} status={1} body={2}",
                            entry.ItemId, (int)resp.StatusCode, body));

                        if (resp.IsSuccessStatusCode || resp.StatusCode == System.Net.HttpStatusCode.NoContent)
                            deleted = true;
                    }

                    // Attempt 2: delete by SharePoint path (fallback if itemId failed)
                    if (!deleted && !string.IsNullOrEmpty(entry.SharePointPath))
                    {
                        string encodedPath = string.Join("/",
                            entry.SharePointPath.Split('/').Select(Uri.EscapeDataString));
                        string deleteByPathUrl = string.Format(
                            "https://graph.microsoft.com/v1.0/sites/{0}/drive/root:/{1}:",
                            _spSiteId, encodedPath);
                        var resp2 = client.DeleteAsync(deleteByPathUrl).Result;
                        string body2 = resp2.Content.ReadAsStringAsync().Result;
                        _logger.Info(string.Format("DeleteExcelFromSharePoint (path fallback): path={0} status={1} body={2}",
                            entry.SharePointPath, (int)resp2.StatusCode, body2));

                        if (resp2.IsSuccessStatusCode || resp2.StatusCode == System.Net.HttpStatusCode.NoContent)
                            deleted = true;
                    }

                    if (deleted)
                    {
                        ExcelSharePointEntry removed;
                        _excelSpCache.TryRemove(cacheKey, out removed);
                        _logger.Info("DeleteExcelFromSharePoint: successfully deleted.");
                        return true;
                    }

                    _logger.Error("DeleteExcelFromSharePoint: both delete attempts failed.");
                    return false;
                }
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------DeleteExcelFromSharePoint()------" + ex.Message + " " + ex.InnerException);
                return false;
            }
        }
    }
}

