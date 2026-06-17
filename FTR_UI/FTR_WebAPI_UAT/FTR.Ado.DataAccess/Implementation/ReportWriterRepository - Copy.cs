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
using System.Runtime.InteropServices;
using System.Web;
using System.Net;
using iTextSharpPdf = iTextSharp.text.pdf;

namespace FTR.Ado.DataAccess
{
    public class ReportWriterRepository : IReportWriterRepository
    {
        private readonly ILog _logger;
        private readonly AdoConnections _AdoConn;

        string FilesUploadedPath = ConfigurationManager.AppSettings["FilesUploadedPath"];
        string ExcelUtilPath = ConfigurationManager.AppSettings["GeneratedExcelFilesPath"];
        string ExcelTemplatePath = ConfigurationManager.AppSettings["ExcelTemplatePath"];
        string finalReportPath = ConfigurationManager.AppSettings["FinalReportPath"];
        string finalReportFolder = ConfigurationManager.AppSettings["FinalReportPath"];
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
        string ExcelSavePath = ConfigurationManager.AppSettings["GeneratedExcelFilesPath"];
        string ShortLifeItemsPdfPath = ConfigurationManager.AppSettings["ShortLifeItemsPdfPath"];
        string ExcelToPdfAPI = ConfigurationManager.AppSettings["ExcelToPdfAPI"];
        string ExcelToPdfAPIEndPoint = ConfigurationManager.AppSettings["ExcelToPdfAPIEndPoint"];
        string AppraisalTemplatePath = ConfigurationManager.AppSettings["AppraisalTemplatePath"];
        string NonAppraisalTemplatePath = ConfigurationManager.AppSettings["NonAppraisalTemplatePath"];
        string MainPath = ConfigurationManager.AppSettings["MainPath"].ToString();
        string UploadedFilesPath = ConfigurationManager.AppSettings["UploadedFilesPath"].ToString();
        string UploadedFilesAPILink = ConfigurationManager.AppSettings["UploadedFilesAPILink"].ToString();
        string URLLink = ConfigurationManager.AppSettings["URLLink"].ToString();
        string CoverPageTop = ConfigurationManager.AppSettings["CoverPageTop"].ToString();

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
                ExcelTemplatePath = ReportsPath + ExcelTemplatePath;
                finalReportPath = ReportsPath + finalReportPath;
                photoPagesFinalPath = ReportsPath + photoPagesFinalPath;
                AppraisalReportPath = ReportsPath + AppraisalReportPath;
                PhotoPagesPath = ReportsPath + PhotoPagesPath;
                NonAppraisalReportPath = ReportsPath + NonAppraisalReportPath;
                AddendaSectionPath = ReportsPath + AddendaSectionPath;
                MapAndSubjectSectionPath = ReportsPath + MapAndSubjectSectionPath;
                AppraisalCredentialsSectionPath = ReportsPath + AppraisalCredentialsSectionPath;
                IRSAddendaSectionPath = ReportsPath + IRSAddendaSectionPath;
                IRSAutoDealerAddendaPath = ReportsPath + IRSAutoDealerAddendaPath;
                IRSRestaurantAddendaPath = ReportsPath + IRSRestaurantAddendaPath;
                IRSAutoManufacturingAddendaPath = ReportsPath + IRSAutoManufacturingAddendaPath;
                IRSCasinosAddendaPath = ReportsPath + IRSCasinosAddendaPath;
                IRSPharmaceuticalsAndBiotechnologyAddendaPath = ReportsPath + IRSPharmaceuticalsAndBiotechnologyAddendaPath;
                ExcelSavePath = ReportsPath + ExcelSavePath;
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
                                          //AccessToDetailedReportWriter = items.Field<bool?>("AccessToDetailedReportWriter"),
                                          //AccessToPreliminaryReportWriter = items.Field<bool?>("AccessToPreliminaryReportWriter"),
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

                reportInfo.CreateFile = false;
                SaveExcelUtility(reportInfo);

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

                List<PhotoInfo> mainPhotos = JsonConvert.DeserializeObject<List<PhotoInfo>>(reportInfo.FTR_MainPhotos);

                mainPhotos.ForEach(s => s.Photo = new Uri(s.Photo).AbsolutePath);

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

                #region Old
                //if (!Directory.Exists(usrDir))
                //{
                //    Directory.CreateDirectory(usrDir);
                //}

                //string cvrPhDir = usrDir + "/COVER/";

                //if (!Directory.Exists(cvrPhDir))
                //{
                //    Directory.CreateDirectory(cvrPhDir);
                //}

                //DirectoryInfo dir = new DirectoryInfo(cvrPhDir);
                //foreach (FileInfo file in dir.GetFiles()) file.Delete();

                //string otherPhDir = usrDir + "/OTHERPHOTOS/";

                //if (!Directory.Exists(otherPhDir))
                //{
                //    Directory.CreateDirectory(otherPhDir);
                //}

                //DirectoryInfo dire = new DirectoryInfo(otherPhDir);
                //foreach (FileInfo file in dire.GetFiles()) file.Delete();

                //for (var i = 0; i < mainPhotos.Count; i++)
                //{
                //    string FileTypePath = mainPhotos[i].PhotoType == "COVER" ? cvrPhDir : otherPhDir;

                //    string extn = Path.GetExtension(mainPhotos[i].PhotoName);

                //    string fileName = string.Format("{0}_{1}{2}"
                //        , Path.GetFileNameWithoutExtension(mainPhotos[i].PhotoName)
                //        , DateTime.Now.ToString("yyyymmddhhmmssfff")
                //        , extn);

                //    string fullFilePath = string.Format("{0}{1}", FileTypePath, fileName);

                //    byte[] byteArr = GetBytesFromBase64String(mainPhotos[i].Photo);

                //    if (byteArr != null)
                //    {
                //        File.WriteAllBytes(fullFilePath, byteArr);
                //        mainPhotos[i].Photo = fullFilePath;
                //    }
                //}
                #endregion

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

                reportInfo.FTR_InvoiceEngagementLetter = new Uri(reportInfo.FTR_InvoiceEngagementLetter).AbsolutePath;

                DeleteUnusedFiles(reportInfo.FTR_InvoiceEngagementLetter);

                Hashtable Hashtable = new Hashtable();
                Hashtable.Add("@UserID", reportInfo.FTR_UserID);
                Hashtable.Add("@AddressId", reportInfo.FTR_AddressID);
                Hashtable.Add("@JobNumber", reportInfo.FTR_JobNumber);
                Hashtable.Add("@DateOfReport", reportInfo.FTR_DateOfReport);
                Hashtable.Add("@DateOfSitevisit", reportInfo.FTR_DateofSiteVisit);
                Hashtable.Add("@EffectiveDates", reportInfo.FTR_EffectiveDates);
                Hashtable.Add("@InvoiceEngagementLetterName", reportInfo.FTR_InvoiceEngagementLetterName);

                //string usrDir = FilesUploadedPath + reportInfo.FTR_AddressID;
                //string filePath = usrDir + "/" + "InvoiceEngagementLetter/" + reportInfo.FTR_InvoiceEngagementLetterName;
                //SaveDocuments(ref filePath, reportInfo.FTR_InvoiceEngagementLetter);

                Hashtable.Add("@InvoiceEngagementLetter", reportInfo.FTR_InvoiceEngagementLetter);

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

                reportInfo.FTR_AppraiserLicenseCopy = new Uri(reportInfo.FTR_AppraiserLicenseCopy).AbsolutePath;
                DeleteUnusedFiles(reportInfo.FTR_AppraiserLicenseCopy);

                reportInfo.FTR_AppraiserCredentials = new Uri(reportInfo.FTR_AppraiserCredentials).AbsolutePath;
                DeleteUnusedFiles(reportInfo.FTR_AppraiserCredentials);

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
                //Hashtable.Add("@SignatureType", reportInfo.FTR_SignatureType);

                //string usrDir = FilesUploadedPath + reportInfo.FTR_AddressID;
                //filePath = usrDir + "/" + "AppraiserLicenseCopy/" + reportInfo.FTR_AppraiserLicenseCopyName;
                //SaveDocuments(ref filePath, reportInfo.FTR_AppraiserLicenseCopy);
                Hashtable.Add("@AppraiserLicenseCopy", reportInfo.FTR_AppraiserLicenseCopy);
                DeleteUnusedFiles(reportInfo.FTR_AppraiserLicenseCopy);

                //filePath = usrDir + "/" + "AppraiserCredentials/" + reportInfo.FTR_AppraiserCredentialsName;
                //SaveDocuments(ref filePath, reportInfo.FTR_AppraiserCredentials);
                Hashtable.Add("@AppraiserCredentials", reportInfo.FTR_AppraiserCredentials);
                DeleteUnusedFiles(reportInfo.FTR_AppraiserCredentials);

                //Hashtable.Add("@SignatureCopyName", reportInfo.FTR_SignatureCopyName);

                //filePath = usrDir + "/" + "SignatureCopy/" + reportInfo.FTR_SignatureCopyName;
                //SaveDocuments(ref filePath, reportInfo.FTR_SignatureCopy);
                //Hashtable.Add("@SignatureCopy", filePath);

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

                _logger.Info("---------reportInfo.FTR_AreaMap--" + reportInfo.FTR_AreaMap + "------------");
                reportInfo.FTR_AreaMap = new Uri(reportInfo.FTR_AreaMap).AbsolutePath;
                _logger.Info("---------FTR_AreaMap AbsolutePath--" + reportInfo.FTR_AreaMap + "------------");
                DeleteUnusedFiles(reportInfo.FTR_AreaMap);

                reportInfo.FTR_FloodMap = new Uri(reportInfo.FTR_FloodMap).AbsolutePath;
                DeleteUnusedFiles(reportInfo.FTR_FloodMap);

                reportInfo.FTR_GISMap = new Uri(reportInfo.FTR_GISMap).AbsolutePath;
                DeleteUnusedFiles(reportInfo.FTR_GISMap);

                reportInfo.FTR_TaxRecord = new Uri(reportInfo.FTR_TaxRecord).AbsolutePath;
                DeleteUnusedFiles(reportInfo.FTR_TaxRecord);

                //reportInfo.FTR_IRSDividers = new Uri(reportInfo.FTR_IRSDividers).AbsolutePath;
                //DeleteUnusedFiles(reportInfo.FTR_IRSDividers);

                Hashtable Hashtable = new Hashtable();
                Hashtable.Add("@UserID", reportInfo.FTR_UserID);
                Hashtable.Add("@AddressId", reportInfo.FTR_AddressID);

                Hashtable.Add("@AreaMapName", reportInfo.FTR_AreaMapName);
                //filePath = usrDir + "/" + "AreaMap/" + reportInfo.FTR_AreaMapName;
                //SaveDocuments(ref filePath, reportInfo.FTR_AreaMap);
                Hashtable.Add("@AreaMap", reportInfo.FTR_AreaMap);
                DeleteUnusedFiles(reportInfo.FTR_AreaMap);

                Hashtable.Add("@FloodMapName", reportInfo.FTR_FloodMapName);
                //filePath = usrDir + "/" + "FloodMap/" + reportInfo.FTR_FloodMapName;
                //SaveDocuments(ref filePath, reportInfo.FTR_FloodMap);
                Hashtable.Add("@FloodMap", reportInfo.FTR_FloodMap);
                DeleteUnusedFiles(reportInfo.FTR_FloodMap);

                Hashtable.Add("@GISMapName", reportInfo.FTR_GISMapName);
                //filePath = usrDir + "/" + "GISMap/" + reportInfo.FTR_GISMapName;
                //SaveDocuments(ref filePath, reportInfo.FTR_GISMap);
                Hashtable.Add("@GISMap", reportInfo.FTR_GISMap);
                DeleteUnusedFiles(reportInfo.FTR_GISMap);

                Hashtable.Add("@TaxRecordName", reportInfo.FTR_TaxRecordName);
                //filePath = usrDir + "/" + "TaxRecord/" + reportInfo.FTR_TaxRecordName;
                //SaveDocuments(ref filePath, reportInfo.FTR_TaxRecord);
                Hashtable.Add("@TaxRecord", reportInfo.FTR_TaxRecord);
                DeleteUnusedFiles(reportInfo.FTR_TaxRecord);

                //Hashtable.Add("@IRSDividersName", reportInfo.FTR_IRSDividersName);
                ////filePath = usrDir + "/" + "IRSDividers/" + reportInfo.FTR_IRSDividersName;
                ////SaveDocuments(ref filePath, reportInfo.FTR_IRSDividers);
                //Hashtable.Add("@IRSDividers", reportInfo.FTR_IRSDividers);
                //DeleteUnusedFiles(reportInfo.FTR_IRSDividers);

                //Hashtable.Add("@ParcelDetailsName", reportInfo.FTR_ParcelDetailsName);
                //filePath = usrDir + "/" + "ParcelDetails/" + reportInfo.FTR_ParcelDetailsName;
                //SaveDocuments(ref filePath, reportInfo.FTR_ParcelDetails);
                //Hashtable.Add("@ParcelDetails", filePath);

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
                            reportInfoOutput.FTR_EffectiveDates = items.Field<string>("EffectiveDates");

                            reportInfoOutput.InvoiceEngagementLetterPath = items.Field<string>("InvoiceEngagementLetter");
                            reportInfoOutput.FTR_InvoiceEngagementLetter = items.Field<string>("InvoiceEngagementLetter");
                            reportInfoOutput.FTR_InvoiceEngagementLetter = !string.IsNullOrEmpty(reportInfoOutput.FTR_InvoiceEngagementLetter)
                                                                           ? string.Format("{0}{1}", URLLink, reportInfoOutput.FTR_InvoiceEngagementLetter)
                                                                           : "";
                            reportInfoOutput.FTR_InvoiceEngagementLetterName = items.Field<string>("InvoiceEngagementLetterName");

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
                            //reportInfoOutput.FTR_SignatureType = items.Field<string>("SignatureType");

                            reportInfoOutput.FTR_AppraiserLicenseCopy = items.Field<string>("AppraiserLicenceCopy");
                            reportInfoOutput.FTR_AppraiserLicenseCopy = !string.IsNullOrEmpty(reportInfoOutput.FTR_AppraiserLicenseCopy)
                                                                        ? string.Format("{0}{1}", URLLink, reportInfoOutput.FTR_AppraiserLicenseCopy)
                                                                        : "";
                            reportInfoOutput.FTR_AppraiserLicenseCopyPath = items.Field<string>("AppraiserLicenceCopy");
                            reportInfoOutput.FTR_AppraiserLicenseCopyName = items.Field<string>("AppraiserLicenceCopyName");

                            reportInfoOutput.FTR_AppraiserCredentials = items.Field<string>("AppraiserCredentials");
                            reportInfoOutput.FTR_AppraiserCredentials = !string.IsNullOrEmpty(reportInfoOutput.FTR_AppraiserCredentials)
                                                                        ? string.Format("{0}{1}", URLLink, reportInfoOutput.FTR_AppraiserCredentials)
                                                                        : "";
                            reportInfoOutput.FTR_AppraiserCredentialsPath = items.Field<string>("AppraiserCredentials");
                            reportInfoOutput.FTR_AppraiserCredentialsName = items.Field<string>("AppraiserCredentialsName");

                            reportInfoOutput.FTR_CostSegregationSpecialist = items.Field<string>("CostSegregationSpecialist");
                            reportInfoOutput.FTR_OtherCostSegregationSpecialist = items.Field<string>("OtherCostSegregationSpecialist");

                            //reportInfoOutput.FTR_SignaturePath = items.Field<string>("SignatureCopy");
                            //reportInfoOutput.FTR_SignatureCopyName = items.Field<string>("SignatureCopyName");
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
                            reportInfoOutput.FTR_PropStateName = items.Field<string>("PropStateName");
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
                            reportInfoOutput.FTR_WhoprovidedCurrentOwnerInformation = string.IsNullOrEmpty(_cOI) ? "Client" : _cOI;
                            #endregion

                            #region GetPropertyInformationDocuments
                            reportInfoOutput.FTR_AreaMap = items.Field<string>("AreaMap");
                            reportInfoOutput.FTR_AreaMap = !string.IsNullOrEmpty(reportInfoOutput.FTR_AreaMap)
                                                            ? string.Format("{0}{1}", URLLink, reportInfoOutput.FTR_AreaMap)
                                                            : "";
                            reportInfoOutput.FTR_AreaMapPath = items.Field<string>("AreaMap");
                            reportInfoOutput.FTR_AreaMapName = items.Field<string>("AreaMapName");

                            reportInfoOutput.FTR_FloodMap = items.Field<string>("FloodMap");
                            reportInfoOutput.FTR_FloodMap = !string.IsNullOrEmpty(reportInfoOutput.FTR_FloodMap)
                                                            ? string.Format("{0}{1}", URLLink, reportInfoOutput.FTR_FloodMap)
                                                            : "";
                            reportInfoOutput.FTR_FloodMapPath = items.Field<string>("FloodMap");
                            reportInfoOutput.FTR_FloodMapName = items.Field<string>("FloodMapName");

                            reportInfoOutput.FTR_GISMap = items.Field<string>("GISMap");
                            reportInfoOutput.FTR_GISMap = !string.IsNullOrEmpty(reportInfoOutput.FTR_GISMap)
                                                          ? string.Format("{0}{1}", URLLink, reportInfoOutput.FTR_GISMap)
                                                          : "";
                            reportInfoOutput.FTR_GISMapPath = items.Field<string>("GISMap");
                            reportInfoOutput.FTR_GISMapName = items.Field<string>("GISMapName");

                            reportInfoOutput.FTR_TaxRecord = items.Field<string>("TaxRecord");
                            reportInfoOutput.FTR_TaxRecord = !string.IsNullOrEmpty(reportInfoOutput.FTR_TaxRecord)
                                                             ? string.Format("{0}{1}", URLLink, reportInfoOutput.FTR_TaxRecord)
                                                             : "";
                            reportInfoOutput.FTR_TaxRecordPath = items.Field<string>("TaxRecord");
                            reportInfoOutput.FTR_TaxRecordName = items.Field<string>("TaxRecordName");

                            //reportInfoOutput.FTR_IRSDividers = items.Field<string>("IRSDividers");
                            //reportInfoOutput.FTR_IRSDividers = !string.IsNullOrEmpty(reportInfoOutput.FTR_IRSDividers)
                            //                                   ? string.Format("{0}{1}", URLLink, reportInfoOutput.FTR_IRSDividers)
                            //                                   : "";
                            //reportInfoOutput.FTR_IRSDividersPath = items.Field<string>("IRSDividers");
                            //reportInfoOutput.FTR_IRSDividersName = items.Field<string>("IRSDividersName");

                            //reportInfoOutput.FTR_ParcelDetailsPath = items.Field<string>("ParcelDetails");
                            //reportInfoOutput.FTR_ParcelDetailsName = items.Field<string>("ParcelDetailsName");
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
                                        base64Str = "";

                                        string _filePath = URLLink + mainPhotos[i].Photo;
                                        string _photoPath = mainPhotos[i].Photo;

                                        if (mainPhotos[i].Photo.Contains("FTRRW_API/"))
                                        {
                                            _photoPath = mainPhotos[i].Photo.Replace("FTRRW_API/", "");
                                        }

                                        string _PgPath = string.Format("{0}{1}", MainPath, _photoPath);

                                        GetDocuments(_PgPath, out base64Str);

                                        mainPhotos[i].PhotoBasePath = _photoPath;
                                        mainPhotos[i].PhotoPath = _filePath;
                                        mainPhotos[i].Photo = base64Str;
                                    }
                                }

                                reportInfoOutput.FTR_MainPhotos = JsonConvert.SerializeObject(mainPhotos);
                            }
                            #endregion

                            #region GetExcelData

                            reportInfoOutput.FTR_AssetClassLife = items.Field<double?>("AssetClassLife") == null ? 0 : items.Field<double>("AssetClassLife");
                            reportInfoOutput.FTR_Exchange = items.Field<string>("IsExchange1031");
                            reportInfoOutput.FTR_Region = items.Field<string>("Region");
                            reportInfoOutput.FTR_LocalMultiplier = items.Field<double?>("LocalMultiplier") == null ? 0 : items.Field<double>("LocalMultiplier");
                            reportInfoOutput.FTR_RCNFactor = items.Field<double?>("RCNFactor") == null ? 0 : items.Field<double>("RCNFactor");
                            reportInfoOutput.FTR_TotalnumberofFloors = items.Field<int?>("TotalNumberOfFloors") == null ? 0 : items.Field<int>("TotalNumberOfFloors");
                            reportInfoOutput.FTR_BasementFootprint = items.Field<double?>("BasementFootprint");
                            reportInfoOutput.FTR_Garagefootprint = items.Field<double?>("GarageFootprint");
                            reportInfoOutput.FTR_UndevelopedLand = items.Field<double?>("UndevelopedLand");
                            reportInfoOutput.FiveYearDepreciationItems = items.Field<string>("FiveYearDepreciationItems");
                            reportInfoOutput.SevenYearDepreciationItems = items.Field<string>("SevenYearDepreciationItems");
                            reportInfoOutput.FifteenYearDepreciationItems = items.Field<string>("FifteenYearDepreciationItems");
                            reportInfoOutput.ThirtyNineYearDepreciationItems = items.Field<string>("ThirtyNineYearDepreciationItems");

                            #region ShortLifeItems
                            //ShortLifeItemsByYears _shortLifeItems = new ShortLifeItemsByYears();

                            //_shortLifeItems = GetDepreciationItems();

                            //if (reportInfoOutput.FiveYearDepreciationItems != null)
                            //{
                            //    string[] fivYre = reportInfoOutput.FiveYearDepreciationItems.Split(',');

                            //    _shortLifeItems.FiveYearDepreciationItem = (from s in _shortLifeItems.FiveYearDepreciationItem
                            //                                                join a in fivYre on s.CellID equals a into resu
                            //                                                from re in resu.DefaultIfEmpty()
                            //                                                select new ShortLifeItem
                            //                                                {
                            //                                                    CellID = s.CellID,
                            //                                                    DepreciationItem = s.DepreciationItem,
                            //                                                    IsChecked = s.CellID == re
                            //                                                }).OrderBy(s => s.DepreciationItem).ToList();
                            //}

                            //if (reportInfoOutput.SevenYearDepreciationItems != null)
                            //{
                            //    string[] svnYre = reportInfoOutput.SevenYearDepreciationItems.Split(',');

                            //    _shortLifeItems.SevenYearDepreciationItem = (from s in _shortLifeItems.SevenYearDepreciationItem
                            //                                                 join a in svnYre on s.CellID equals a into resu
                            //                                                 from re in resu.DefaultIfEmpty()
                            //                                                 select new ShortLifeItem
                            //                                                 {
                            //                                                     CellID = s.CellID,
                            //                                                     DepreciationItem = s.DepreciationItem,
                            //                                                     IsChecked = s.CellID == re
                            //                                                 }).OrderBy(s => s.DepreciationItem).ToList();
                            //}

                            //if (reportInfoOutput.FifteenYearDepreciationItems != null)
                            //{
                            //    string[] fiftnYre = reportInfoOutput.FifteenYearDepreciationItems.Split(',');

                            //    _shortLifeItems.FifteenYearDepreciationItem = (from s in _shortLifeItems.FifteenYearDepreciationItem
                            //                                                   join a in fiftnYre on s.CellID equals a into resu
                            //                                                   from re in resu.DefaultIfEmpty()
                            //                                                   select new ShortLifeItem
                            //                                                   {
                            //                                                       CellID = s.CellID,
                            //                                                       DepreciationItem = s.DepreciationItem,
                            //                                                       IsChecked = s.CellID == re
                            //                                                   }).OrderBy(s => s.DepreciationItem).ToList();
                            //}

                            //if (reportInfoOutput.ThirtyNineYearDepreciationItems != null)
                            //{
                            //    string[] thirNinYear = reportInfoOutput.ThirtyNineYearDepreciationItems.Split(',');

                            //    _shortLifeItems.ThirtyNineYearDepreciationItem = (from s in _shortLifeItems.ThirtyNineYearDepreciationItem
                            //                                                      join a in thirNinYear on s.CellID equals a into resu
                            //                                                      from re in resu.DefaultIfEmpty()
                            //                                                      select new ShortLifeItem
                            //                                                      {
                            //                                                          CellID = s.CellID,
                            //                                                          DepreciationItem = s.DepreciationItem,
                            //                                                          IsChecked = s.CellID == re
                            //                                                      }).OrderBy(s => s.DepreciationItem).ToList();
                            //}

                            //reportInfoOutput.ShortLifeItems = _shortLifeItems;
                            #endregion

                            #endregion

                            #region ForDetailedReportPage
                            //if (!reportInfoOutput.ToGenerateReport)
                            //{
                            //    base64Str = "";
                            //    GetDocuments(reportInfoOutput.InvoiceEngagementLetterPath, out base64Str);
                            //    reportInfoOutput.FTR_InvoiceEngagementLetter = base64Str;

                            //    base64Str = "";
                            //    GetDocuments(reportInfoOutput.FTR_AppraiserLicenseCopyPath, out base64Str);
                            //    reportInfoOutput.FTR_AppraiserLicenseCopy = base64Str;

                            //    base64Str = "";
                            //    GetDocuments(reportInfoOutput.FTR_AppraiserCredentialsPath, out base64Str);
                            //    reportInfoOutput.FTR_AppraiserCredentials = base64Str;

                            //    //base64Str = "";
                            //    //GetDocuments(reportInfoOutput.FTR_SignaturePath, out base64Str);
                            //    //reportInfoOutput.FTR_SignatureCopy = base64Str;

                            //    base64Str = "";
                            //    GetDocuments(reportInfoOutput.FTR_AreaMapPath, out base64Str);
                            //    reportInfoOutput.FTR_AreaMap = base64Str;

                            //    base64Str = "";
                            //    GetDocuments(reportInfoOutput.FTR_FloodMapPath, out base64Str);
                            //    reportInfoOutput.FTR_FloodMap = base64Str;

                            //    base64Str = "";
                            //    GetDocuments(reportInfoOutput.FTR_GISMapPath, out base64Str);
                            //    reportInfoOutput.FTR_GISMap = base64Str;

                            //    base64Str = "";
                            //    GetDocuments(reportInfoOutput.TaxRecordPath, out base64Str);
                            //    reportInfoOutput.FTR_TaxRecord = base64Str;

                            //    base64Str = "";
                            //    GetDocuments(reportInfoOutput.FTR_IRSDividersPath, out base64Str);
                            //    reportInfoOutput.FTR_IRSDividers = base64Str;

                            //    //base64Str = "";
                            //    //GetDocuments(reportInfoOutput.FTR_ParcelDetailsPath, out base64Str);
                            //    //reportInfoOutput.FTR_ParcelDetails = base64Str;
                            //}
                            #endregion

                            #region ForReports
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

                    #region ClientCities
                    //if (dt.Tables[6].Rows.Count > 0)
                    //{
                    //    var myEnumerable = dt.Tables[6].AsEnumerable();
                    //    reportInfoOutput.ClientCities = (from items in myEnumerable
                    //                                  select new Cities()
                    //                                  {
                    //                                      CityID = items.Field<int>("CityID"),
                    //                                      CityName = items.Field<string>("CityName")
                    //                                  }).ToList();
                    //}
                    #endregion

                    #region PropertyCities
                    //if (dt.Tables[7].Rows.Count > 0)
                    //{
                    //    var myEnumerable = dt.Tables[7].AsEnumerable();
                    //    reportInfoOutput.PropertyCities = (from items in myEnumerable
                    //                                     select new Cities()
                    //                                     {
                    //                                         CityID = items.Field<int>("CityID"),
                    //                                         CityName = items.Field<string>("CityName")
                    //                                     }).ToList();
                    //}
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
                if (usrDetail.PageType == "DETAIL")
                {
                    //apprSaveHashtable.Add("@AccessToDetailedReportWriter", usrDetail.AccessToDetailedReportWriter);
                }
                else
                {
                    //apprSaveHashtable.Add("@AccessToPreliminaryReportWriter", usrDetail.AccessToPreliminaryReportWriter);
                }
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
                //Hashtable.Add("@AccessToDetailedReportWriter", usrDetail.AccessToDetailedReportWriter);
                //Hashtable.Add("@AccessToPreliminaryReportWriter", usrDetail.AccessToPreliminaryReportWriter);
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
                //Hashtable.Add("@AccessToDetailedReportWriter", usrDetail.AccessToDetailedReportWriter);
                //Hashtable.Add("@AccessToPreliminaryReportWriter", usrDetail.AccessToPreliminaryReportWriter);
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
                                          //AccessToDetailedReportWriter = items.Field<bool?>("AccessToDetailedReportWriter"),
                                          //AccessToPreliminaryReportWriter = items.Field<bool?>("AccessToPreliminaryReportWriter"),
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
                           LastName = items.Field<string>("LastName"),
                           //AccessToDetailedReportWriter = items.Field<bool?>("AccessToDetailedReportWriter"),
                           //AccessToPreliminaryReportWriter = items.Field<bool?>("AccessToPreliminaryReportWriter")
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

        public static DataTable ToDataTable<T>(T items)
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

            var values = new object[Props.Length];
            for (int i = 0; i < Props.Length; i++)
            {
                if (Props[i].PropertyType.Name != "List`1")
                {
                    //inserting property values to datatable rows
                    values[i] = Props[i].GetValue(items, null);
                }
                else
                {
                    values[i] = null;
                }
            }
            dataTable.Rows.Add(values);
            //put a breakpoint here and check datatable
            return dataTable;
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

                    #region Users
                    //if (dt.Tables[4].Rows.Count > 0)
                    //{
                    //    var myEnumerable = dt.Tables[4].AsEnumerable();
                    //    result.Users = (from items in myEnumerable
                    //                    select new UserDetails()
                    //                    {
                    //                        UserID = items.Field<int>("UserID"),
                    //                        EmailId = items.Field<string>("EmailId"),
                    //                        UserType = items.Field<string>("UserType")
                    //                    }).ToList();
                    //}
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
                //execute find and replace
                doc.Selection.Find.Execute(ref findText, ref matchCase, ref matchWholeWord,
                    ref matchWildCards, ref matchSoundsLike, ref matchAllWordForms, ref forward, ref wrap, ref format, ref replaceWithText, ref replace,
                    ref matchKashida, ref matchDiacritics, ref matchAlefHamza, ref matchControl);
            }
            catch (Exception ex)
            {
                _logger.Error("---Error:------FindAndReplace()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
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

                string ExcelSavePath = ExcelUtilPath;

                //string repFilePath = string.Empty;

                double Yr5Val, Yr7Val, Yr15Val;
                string ExcelPage1 = string.Empty, ExcelPage2 = string.Empty;

                GetDepreciationValues(drr, out Yr5Val, out Yr7Val, out Yr15Val, ref ExcelSavePath);

                drr.Year5DepreValue = Yr5Val;
                drr.Year7DepreValue = Yr7Val;
                drr.Year15DepreValue = Yr15Val;

                _logger.Info("Fetched Depreciation Values");

                if (drr.FTR_EffectiveDates != null && drr.FTR_EffectiveDates.Trim() != "")
                {
                    drr.EffectiveDate = drr.FTR_EffectiveDates.Split(',')[0].Replace("[", "").Replace("]", "").Replace("\"", "");
                }

                drr.FTR_LastName01 = string.Format("{0} {1}", drr.FTR_SalutationName01, drr.FTR_LastName01);

                //drr.SignatureCopy = GetBytesFromBase64String(drr.FTR_SignatureCopy);                

                #region PhotoPages

                DataTable dt = new DataTable();
                DataSet1 ds = new DataSet1();
                List<ImageTest> imgTst = new List<ImageTest>();

                if (drr.FTR_MainPhotos != null)
                {
                    List<PhotoInfo> mainPhotos = JsonConvert.DeserializeObject<List<PhotoInfo>>(drr.FTR_MainPhotos);

                    for (int i = 0; i < mainPhotos.Count; i++)
                    {
                        DataRow dr = ds.PhotoPages.NewRow();

                        if (mainPhotos[i].Photo != "" && mainPhotos[i].Photo != null)
                        {
                            byte[] imgBytes = GetBytesFromBase64String(mainPhotos[i].Photo);
                            imgTst.Add(new ImageTest
                            {
                                Image = imgBytes,
                                PhotoDescription = mainPhotos[i].PhotoDescription
                            });
                        }
                    }

                    var CoverPage = mainPhotos.Where(X => X.PhotoType == "COVER").ToList();

                    drr.CoverPagePhotoPath = CoverPage.Count == 1 ? CoverPage.FirstOrDefault().PhotoBasePath : "";

                    //var cvrPage = mainPhotos.Where(X => X.PhotoType == "COVER").FirstOrDefault().Photo;
                    //drr.CoverPagePhoto = GetBytesFromBase64String(cvrPage);
                }
                _logger.Info("Photo pages values fetched");

                #endregion

                string AppraisalReportBase = AssignValuesToReport(drr);
               
                string base64 = "";

                if (!string.IsNullOrEmpty(AppraisalReportBase))
                {
                    _logger.Info("Appraisal base report created");

                    if (ReportInput.ReportID == 1)
                    {
                        #region AppraisalReport                                               

                        #region ExcelFirstPage
                        _logger.Info("Excel utility first page");
                        Excel.Application oExcel = new Excel.Application();
                        Excel.Workbook wb = oExcel.Workbooks.Open(ExcelSavePath);
                        Excel.Sheets sheets = wb.Worksheets as Excel.Sheets;
                        Excel.Worksheet sheet = sheets[1];

                        _logger.Info("Before try func");
                        try
                        {
                            _logger.Info("Inside try func");
                            _logger.Info("sheet.PageSetup.Orientation : " + sheet.PageSetup.Orientation);
                            _logger.Info("Excel.XlPageOrientation.xlPortrait : " + Excel.XlPageOrientation.xlPortrait);
                            sheet.PageSetup.Orientation = Excel.XlPageOrientation.xlPortrait;
                            _logger.Info("After Orientation");
                            sheet.PageSetup.PaperSize = Excel.XlPaperSize.xlPaperA4;
                            _logger.Info("After PaperSize");
                            // Zoom property must be false, otherwise the "FitToPages" properties are ignored.
                            sheet.PageSetup.Zoom = false;
                            _logger.Info("After Zoom");
                            // these set the number of pages tall or wide the worksheet will be scaled to when printed.
                            sheet.PageSetup.FitToPagesTall = 1;
                            _logger.Info("After FitToPagesTall");
                            sheet.PageSetup.FitToPagesWide = 1;
                            _logger.Info("After FitToPagesWide");

                            ExcelPage1 = ExcelUtilPath + "\\" + drr.FTR_JobNumber + "_ExcelPage1.pdf";
                            if (File.Exists(ExcelPage1)) File.Delete(ExcelPage1);

                            _logger.Info("Before ExportAsFixedFormat");

                            sheet.Range["A1:Q60"].ExportAsFixedFormat(Excel.XlFixedFormatType.xlTypePDF
                                                                     , ExcelPage1
                                                                     , Excel.XlFixedFormatQuality.xlQualityStandard
                                                                     , false, true, 1, 1, false);

                            _logger.Info("After ExportAsFixedFormat");

                            _logger.Info("ExcelPage1 : " + ExcelPage1);
                            wb.Save();
                        }
                        catch (Exception ex)
                        {
                            _logger.Error("Error occured while generating pdf for first page excel utility. Message : " + ex);
                        }
                        finally
                        {
                            wb.Close(false);
                            oExcel.Quit();

                            Marshal.ReleaseComObject(sheet);
                            Marshal.ReleaseComObject(wb);
                            Marshal.ReleaseComObject(oExcel);
                        }
                        #endregion

                        string DepreciationListPage = GenerateDepreciationListPage(ExcelSavePath);

                        if (string.IsNullOrEmpty(DepreciationListPage))
                        {
                            _logger.Info("Unable to generate Pdf for excel utility");
                        }
                        else
                        {
                            _logger.Info("Pdf for excel utility created");
                        }

                        #region PhotoPages
                        photoPagesFinalPath = string.Format("{0}PhotoPages_{1}_{2}.pdf"
                                                            , photoPagesFinalPath
                                                            , drr.FTR_JobNumber
                                                            , Guid.NewGuid().ToString());

                        _logger.Info("photoPagesFinalPath : " + photoPagesFinalPath);
                        _logger.Info("PhotoPages Crystal RPT Path : " + PhotoPagesPath);

                        using (ReportDocument repphtoPages = new ReportDocument())
                        {
                            DataSet1 ds1 = new DataSet1();
                            ds1.Tables["PhotoPages"].Merge(ToDataTable(imgTst));
                            repphtoPages.Load(PhotoPagesPath);
                            repphtoPages.SetDataSource(ds1);
                            repphtoPages.ExportToDisk(CrystalDecisions.Shared.ExportFormatType.PortableDocFormat, photoPagesFinalPath);
                            _logger.Info("Photo Pages Report Exported To Disk");
                        }
                        #endregion

                        #region MergeDocuments
                        _logger.Info("Merging documents starts");
                        using (PdfDocument outPdff = new PdfDocument())
                        {
                            PdfDocument outPdf = outPdff;
                            
                            MergePdf(AppraisalReportBase, ref outPdf);

                            MergeDocuments(MapAndSubjectSectionPath, ref outPdf);
                            _logger.Info("Map and Subject Section Merged");

                            string _PhyPath = "";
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

                            if (File.Exists(photoPagesFinalPath))
                            {
                                MergeDocuments(photoPagesFinalPath, ref outPdf);
                                _logger.Info("Photo Pages Merged");
                                File.Delete(photoPagesFinalPath);
                            }
                            else
                            {
                                _logger.Info("Unable to Merge Photo Pages");
                            }

                            MergeDocuments(AddendaSectionPath, ref outPdf);
                            _logger.Info("Addenda Section Merged");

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

                            //if (ExcelPage1 != "" && File.Exists(ExcelPage1))
                            //{
                            //    MergeDocuments(ExcelPage1, ref outPdf);
                            //    _logger.Info("Summary page spread sheet merged");
                            //    File.Delete(ExcelPage1);
                            //} 

                            if (DepreciationListPage != "" && File.Exists(DepreciationListPage))
                            {
                                MergeDocuments(DepreciationListPage, ref outPdf);
                                _logger.Info("Depreciation page spread sheet merged");
                                File.Delete(DepreciationListPage);
                            }
                            else
                            {
                                _logger.Info("Unable to Merge Spread Sheet");
                            }

                            _logger.Info("--------------drr.FTR_TaxRecordPath--------------" + drr.FTR_GISMapPath);
                            GetPhysicalPath(drr.FTR_TaxRecordPath, ref _PhyPath);
                            _logger.Info("--------------_PhyPath--------------" + _PhyPath);
                            if (_PhyPath != "" && File.Exists(_PhyPath))
                            {
                                MergeDocuments(_PhyPath, ref outPdf);
                                _logger.Info("Tax Record Merged");
                            }
                            else
                            {
                                _logger.Info("Unable to Merge Tax Record");
                            }

                            _logger.Info("--------------drr.FTR_GISMapPath--------------" + drr.FTR_GISMapPath);
                            GetPhysicalPath(drr.FTR_GISMapPath, ref _PhyPath);
                            _logger.Info("--------------_PhyPath--------------" + _PhyPath);
                            if (_PhyPath != "" && File.Exists(_PhyPath))
                            {
                                MergeDocuments(_PhyPath, ref outPdf);
                                _logger.Info("GIS Map Merged");
                            }
                            else
                            {
                                _logger.Info("Unable to Merge GIS Map");
                            }

                            _logger.Info("--------------drr.FTR_FloodMapPath--------------" + drr.FTR_FloodMapPath);
                            GetPhysicalPath(drr.FTR_FloodMapPath, ref _PhyPath);
                            _logger.Info("--------------_PhyPath--------------" + _PhyPath);
                            if (_PhyPath != "" && File.Exists(_PhyPath))
                            {
                                MergeDocuments(_PhyPath, ref outPdf);
                                _logger.Info("Flood Map Merged");
                            }
                            else
                            {
                                _logger.Info("Unable to Merge Flood Map");
                            }

                            if (drr.FTR_IRSIndustryType == 3)//Auto Dealerships
                            {
                                MergePdf(IRSAutoDealerAddendaPath, ref outPdf);
                            }
                            else if (drr.FTR_IRSIndustryType == 2)//Restaurants
                            {
                                MergePdf(IRSRestaurantAddendaPath, ref outPdf);
                            }
                            else if (drr.FTR_IRSIndustryType == 1)//Retail
                            {
                                MergePdf(IRSAddendaSectionPath, ref outPdf);
                            }
                            else if (drr.FTR_IRSIndustryType == 4)//Auto Manufacturing
                            {
                                MergePdf(IRSAutoManufacturingAddendaPath, ref outPdf);
                            }
                            else if (drr.FTR_IRSIndustryType == 6)//Casinos
                            {
                                MergePdf(IRSCasinosAddendaPath, ref outPdf);
                            }
                            else if (drr.FTR_IRSIndustryType == 5)//Biotechnology & Pharmaceutical
                            {
                                MergePdf(IRSPharmaceuticalsAndBiotechnologyAddendaPath, ref outPdf);
                            }

                            _logger.Info("IRSAddenda for property Merged");

                            MergeDocuments(AppraisalCredentialsSectionPath, ref outPdf);
                            _logger.Info("Appraisal Credentials Section Merged");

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

                            outPdf.Save(AppraisalReportBase);
                        }
                        _logger.Info("Merging documents ends");

                        #endregion

                        #endregion
                    }                    

                    using (Stream stream = new FileStream(AppraisalReportBase, FileMode.Open, FileAccess.Read))
                    {
                        byte[] bytes = new byte[stream.Length];
                        stream.Read(bytes, 0, Convert.ToInt32(stream.Length));
                        base64 = "data:application/pdf;base64," + Convert.ToBase64String(bytes);
                    }

                    File.Delete(AppraisalReportBase);
                }
                else
                {
                    _logger.Info("Unable to generate report");
                }

                _logger.Info("---------GenerateReport()-- Ends ------------");

                return base64;
            }
            catch (Exception ex)
            {
                _logger.Error("----Error:------GenerateReport()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                return null;
            }
        }

        public void GetPhysicalPath(string _Path, ref string _PhyPath)
        {
            if (_Path.Contains("FTRRW_API/"))
            {
                _Path = _Path.Replace("FTRRW_API/", "");
            }
            _PhyPath = string.Format("{0}{1}", MainPath, _Path);
        }

        private string AssignValuesToReport(DetailedReportWriter drr)
        {
            _logger.Info("---------AssignValuesToReport()-- Starts ------------");

            string Template = string.Empty;

            string _dOfSVisit = drr.FTR_DateofSiteVisit;
            DateTime _stdtime = DateTime.ParseExact(_dOfSVisit, "MM-dd-yyyy", System.Globalization.CultureInfo.InvariantCulture);
            _dOfSVisit = _stdtime.ToString("MMMM d, yyyy");

            _logger.Info("---------ReportFormat-----" + drr.ReportFormat.ToString());

            if (drr.ReportFormat == 1)
            {
                Template = AppraisalTemplatePath;
            }
            else
            {
                Template = NonAppraisalTemplatePath;
                drr.SiteVisitDescription = drr.ReportFormat == 2 ?
                                           "The date of a site visit to the property was " + _dOfSVisit + "." :
                                           "";
            }

            _logger.Info("---------Template Copied ------------");

            string _SourceFileName = string.Format("{0}_{1}{2}"
                                                  , Path.GetFileNameWithoutExtension(Template)
                                                  , DateTime.Now.ToString("yyyyMMddHHmmssfff")
                                                  , Path.GetExtension(Template));

            string _SourceTemplate = string.Format("{0}/{1}", finalReportFolder, _SourceFileName);

            File.Copy(Template, _SourceTemplate);

            _logger.Info("---------Template Source ------------" + Template);
            _logger.Info("---------_SourceTemplate ------------" + _SourceTemplate);
            _logger.Info("---------Template Copied ------------");

            string _FinalFileName = string.Format("{0}_FinalReport_{1}.pdf"
                                                  , Path.GetFileNameWithoutExtension(Template)
                                                  , DateTime.Now.ToString("yyyyMMddHHmmssfff"));

            string _FinalReport = string.Format("{0}/{1}", finalReportFolder, _FinalFileName);

            _logger.Info("---------_FinalReport ------------" + _FinalReport);

            object fileName = Path.Combine(System.Windows.Forms.Application.StartupPath, _SourceTemplate);
            Microsoft.Office.Interop.Word.Application wordApp = new Microsoft.Office.Interop.Word.Application();
            Microsoft.Office.Interop.Word.Document aDoc = wordApp.Documents.Open(fileName);

            try
            {
                aDoc.Activate();

                _logger.Info("---------Word Activated ------------");

                #region ValuesAssigning
                FindAndReplace(wordApp, "<JBNU>", drr.FTR_JobNumber);
                FindAndReplace(wordApp, "<JobNumber>", drr.FTR_JobNumber);

                string _dOfRpt = drr.FTR_DateOfReport;
                DateTime _dtime = DateTime.ParseExact(_dOfRpt, "MM-dd-yyyy", System.Globalization.CultureInfo.InvariantCulture);
                _dOfRpt = _dtime.ToString("MMMM d, yyyy");
                FindAndReplace(wordApp, "<ReportDate>", _dOfRpt);

                string _dOfStVis = drr.FTR_DateofSiteVisit;
                _dtime = DateTime.ParseExact(_dOfStVis, "MM-dd-yyyy", System.Globalization.CultureInfo.InvariantCulture);
                _dOfStVis = _dtime.ToString("MMMM d, yyyy");

                FindAndReplace(wordApp, "<SiteVisitDate>", _dOfStVis);
                FindAndReplace(wordApp, "<ClientName1>", drr.ClientName1);
                FindAndReplace(wordApp, "<ClientLastName>", drr.FTR_LastName01);
                FindAndReplace(wordApp, "<ClientCompany>", drr.FTR_Company);
                FindAndReplace(wordApp, "<ClientAddress>", drr.FTR_Address);
                FindAndReplace(wordApp, "<ClientFullAddress>", drr.ClientFullAddress);
                FindAndReplace(wordApp, "<ClientCityStateZip>", drr.FTR_ClientCityName + ", " + drr.FTR_ClientStateName + " " + drr.FTR_Zip);
                FindAndReplace(wordApp, "<PropertyName>", drr.FTR_PropertyName);
                FindAndReplace(wordApp, "<PropertyTypeName>", drr.FTR_PropertyTypeName);

                string _bldgSqft = drr.FTR_BuildingAreaSqft > 0 ? drr.FTR_BuildingAreaSqft.ToString() : "0";
                _bldgSqft = FormatCellValue(_bldgSqft);

                FindAndReplace(wordApp, "<BuildingArea>", _bldgSqft);
                FindAndReplace(wordApp, "<Tract>", drr.FTR_Tracks);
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

                FindAndReplace(wordApp, "<DateOfSiteVisit>", _dOfSVisit);

                string _effDate = drr.EffectiveDate;
                _dtime = DateTime.ParseExact(_effDate, "MM-dd-yyyy", System.Globalization.CultureInfo.InvariantCulture);
                _effDate = _dtime.ToString("MMMM d, yyyy");

                FindAndReplace(wordApp, "<EffectiveDate>", _effDate);
                FindAndReplace(wordApp, "<FloodMapPanel>", drr.FTR_FloodMapPanel);

                string _flMapDt = drr.FTR_FloodMapdate;
                _dtime = DateTime.ParseExact(_flMapDt, "MM-dd-yyyy", System.Globalization.CultureInfo.InvariantCulture);
                _flMapDt = _dtime.ToString("MMMM d, yyyy");

                FindAndReplace(wordApp, "<FloodMapDate>", _flMapDt);
                FindAndReplace(wordApp, "<FloodMapZoneName>", drr.FTR_FloodMapZoneName);
                FindAndReplace(wordApp, "<FloodZoneDescription>", drr.FTR_FloodZoneDescriptionName);
                FindAndReplace(wordApp, "<WhoprovidedCurrentOwnerInformation>", drr.FTR_WhoprovidedCurrentOwnerInformation);
                FindAndReplace(wordApp, "<OwnerOfRecord>", drr.FTR_OwnerofRecord);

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
                #endregion

                _logger.Info("---------Values assigned to Word------------");

                if (drr.ReportFormat == 1)
                {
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

                    if (drr.CoverPagePhotoPath != "")
                    {
                        _logger.Info("---------drr.CoverPagePhotoPath--------" + drr.CoverPagePhotoPath + "----");

                        //string _filePath = new Uri(drr.CoverPagePhotoPath).AbsolutePath;
                        //string _CoverPgPath = string.Format("{0}{1}", UploadedFilesPath, _filePath);
                        string _CoverPgPath = MainPath + drr.CoverPagePhotoPath;

                        _logger.Info("---------MainPath--------" + MainPath + "----");
                        _logger.Info("---------_CoverPgPath--------" + _CoverPgPath + "----");

                        wordApp.Selection.MoveStart(Microsoft.Office.Interop.Word.WdUnits.wdParagraph, 1);
                        aDoc.Shapes.AddPicture(_CoverPgPath, ref LinkToFile, ref saveWithObject, ref Left, ref Top, ref Width, ref Height, ref vk_missing);
                    }
                }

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
                    //foreach (var process in Process.GetProcessesByName(_SourceFileName))
                    //{
                    //    //process.Kill();
                    //}
                    throw exx;
                }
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
                    var document = new iTextSharp.text.Document(iTextSharp.text.PageSize.A4); //new iTextSharp.text.Document(pageSize, 0, 0, 0, 0);
                    iTextSharp.text.pdf.PdfWriter.GetInstance(document, ms).SetFullCompression();
                    document.Open();
                    var image = iTextSharp.text.Image.GetInstance(srcFilename);

                    image.SetAbsolutePosition(0, 0);
                    image.ScaleAbsoluteHeight(document.PageSize.Height);
                    image.ScaleAbsoluteWidth(document.PageSize.Width);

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

        private void GetDepreciationValues(DetailedReportWriter reportInfo, out double Yr5Val, out double Yr7Val, out double Yr15Val, ref string ExcelSavePath)
        {
            _logger.Info("---------GetDepreciationValues()-- Starts ------------");

            Yr5Val = 0;
            Yr7Val = 0;
            Yr15Val = 0;
            string fileOutput = string.Empty;

            try
            {
                ExcelWorksheet newexcelWorksheet = null;

                GenerateExcelUtility(reportInfo, out fileOutput, ref ExcelSavePath, out newexcelWorksheet);

                _logger.Info("Cells['C34'].Value : " + newexcelWorksheet.Cells["C34"].Value);

                try
                {
                    newexcelWorksheet.Cells["C34"].Calculate();//5Yr$Value
                }
                catch (Exception exx)
                {
                    _logger.Info("Error in Cells['C34'].Value. Message : " + exx);
                }

                _logger.Info("After Cells['C34'].Value");

                if (newexcelWorksheet.Cells["C34"].Value.ToString() != "#NUM!")
                {
                    _logger.Info("Cells['C34'].Value : " + newexcelWorksheet.Cells["C34"].Value);

                    Yr5Val = Convert.ToDouble(newexcelWorksheet.Cells["C34"].Value);
                    Yr5Val = Math.Round(Yr5Val);
                }


                _logger.Info("Cells['C35'].Value : " + newexcelWorksheet.Cells["C35"].Value);
                newexcelWorksheet.Cells["C35"].Calculate();//7Yr$Value
                if (newexcelWorksheet.Cells["C35"].Value.ToString() != "#NUM!")
                {
                    Yr7Val = Convert.ToDouble(newexcelWorksheet.Cells["C35"].Value);
                    Yr7Val = Math.Round(Yr7Val);
                }

                _logger.Info("Cells['C36'].Value : " + newexcelWorksheet.Cells["C36"].Value);
                newexcelWorksheet.Cells["C36"].Calculate();//15Yr$Value
                if (newexcelWorksheet.Cells["C36"].Value.ToString() != "#NUM!")
                {
                    Yr15Val = Convert.ToDouble(newexcelWorksheet.Cells["C36"].Value);
                    Yr15Val = Math.Round(Yr15Val);
                }
                newexcelWorksheet.Dispose();

                _logger.Info("---------GetDepreciationValues()-- Ends ------------");
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------GetDepreciationValues()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
            }
        }

        private string GenerateDepreciationListPage(string ExcelSavePath)
        {
            _logger.Info("---------GenerateDepreciationListPage()-- Starts ------------");

            try
            {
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

                var file = new FileInfo(ExcelSavePath);
                ExcelPackage excelPackage = new ExcelPackage(file);
                ExcelWorkbook excelWorkBook = excelPackage.Workbook;
                ExcelWorksheet excelWorksheet = excelWorkBook.Worksheets.First();
                var _lastRow = excelWorksheet.Dimension.End.Row;

                #region SummaryPage

                //_logger.Info("---------Excel Data Log 2------------");

                //var _cellValue = excelWorksheet.Cells[2, 14].Value;
                //_excelData.SummerySpreadsheetDataSet.Job = _cellValue != null ? _cellValue.ToString() : "";
                //_cellValue = excelWorksheet.Cells[3, 14].Value;
                //_excelData.SummerySpreadsheetDataSet.PreparedFor = _cellValue != null ? _cellValue.ToString() : "";
                //_cellValue = excelWorksheet.Cells[4, 14].Value;
                //_excelData.SummerySpreadsheetDataSet.Company = _cellValue != null ? _cellValue.ToString() : "";
                //_cellValue = excelWorksheet.Cells[5, 14].Value;
                //var _propAddr = _cellValue != null ? _cellValue.ToString() : "";
                //var _cityStateZip = excelWorksheet.Cells[6, 14].Value;
                //_excelData.SummerySpreadsheetDataSet.PropertyAddress = _propAddr;
                //_excelData.SummerySpreadsheetDataSet.PropertyStateCityZip = _cityStateZip != null ? _cityStateZip.ToString() : "";

                //_logger.Info("---------Excel Data Log 3------------");

                //_cellValue = excelWorksheet.Cells[10, 3].Value;
                //_excelData.PropertyDetailsDataSet.InserviceDate = _cellValue != null ? _cellValue.ToString() : "";
                //_cellValue = excelWorksheet.Cells[11, 3].Value;
                //_excelData.PropertyDetailsDataSet.YearBuilt = _cellValue != null ? _cellValue.ToString() : "";
                //_cellValue = excelWorksheet.Cells[12, 3].Value;
                //_excelData.PropertyDetailsDataSet.LandUse = _cellValue != null ? _cellValue.ToString() : "";
                //_cellValue = excelWorksheet.Cells[13, 3].Value;
                //_excelData.PropertyDetailsDataSet.NoofUnits = _cellValue != null ? _cellValue.ToString() : "";

                //_logger.Info("---------Excel Data Log 3------------");

                //_cellValue = excelWorksheet.Cells[26, 3].Value;
                //_excelData.CostBasicDataSet.TotalCostBasis = _cellValue != null ? FormatCellValue(_cellValue.ToString()) : "";
                //_cellValue = excelWorksheet.Cells[27, 3].Value;
                //_excelData.CostBasicDataSet.LessLandBasis = _cellValue != null ? FormatCellValue(_cellValue.ToString()) : "";
                //excelWorksheet.Cells[28, 3].Calculate();
                //_cellValue = excelWorksheet.Cells[28, 3].Value;
                //_excelData.CostBasicDataSet.ImprovementBasis = _cellValue != null ? FormatCellValue(_cellValue.ToString()) : "";

                //_logger.Info("---------Excel Data Log 4------------");

                //for (var rw = 34; rw <= 39; rw++)
                //{
                //    if (rw != 38)
                //    {
                //        ResultsDataSet _dtSet = new ResultsDataSet();
                //        _cellValue = excelWorksheet.Cells[rw, 1].Value;
                //        _dtSet.Title = _cellValue != null ? _cellValue.ToString() : "";
                //        _logger.Info("---------Excel Data Log _dtSet.Title---" + _dtSet.Title + "---------");
                //        excelWorksheet.Cells[rw, 3].Calculate();
                //        _cellValue = excelWorksheet.Cells[rw, 3].Value;
                //        _dtSet.AdjRCNValue = _cellValue != null ? FormatCellValue(_cellValue.ToString(), true) : "";
                //        _logger.Info("---------Excel Data Log _dtSet.AdjRCNValue---" + _dtSet.AdjRCNValue + "---------");
                //        excelWorksheet.Cells[rw, 13].Calculate();
                //        _cellValue = excelWorksheet.Cells[rw, 13].Value;
                //        _logger.Info("---------Excel Data Log [rw, 13]---" + _cellValue + "---------");
                //        _dtSet.PercentageofImps = _cellValue != null ? Math.Round(Convert.ToDecimal(_cellValue) * 100, 2).ToString() + "%" : "";
                //        _logger.Info("---------Excel Data Log _dtSet.PercentageofImps---" + _dtSet.PercentageofImps + "---------");
                //        excelWorksheet.Cells[rw, 14].Calculate();
                //        _cellValue = excelWorksheet.Cells[rw, 14].Value;
                //        _dtSet.AllocationtoDepreciableBasis = _cellValue != null ? FormatCellValue(_cellValue.ToString(), true) : "";
                //        _logger.Info("---------Excel Data Log _dtSet.AllocationtoDepreciableBasis---" + _dtSet.AllocationtoDepreciableBasis + "---------");
                //        _excelData.ResultsDataSet.Add(_dtSet);
                //    }
                //}

                //Dictionary<string, string> set1 = new Dictionary<string, string>();

                //for (var rw = 43; rw <= 55; rw++)
                //{
                //    //if (rw != 56)
                //    //{
                //    excelWorksheet.Cells[rw, 1].Calculate();
                //    _cellValue = excelWorksheet.Cells[rw, 1].Value;
                //    string key = _cellValue != null ? _cellValue.ToString() : "";
                //    excelWorksheet.Cells[rw, 2].Calculate();
                //    _cellValue = excelWorksheet.Cells[rw, 2].Value;
                //    string value = _cellValue != null ? FormatCellValue(_cellValue.ToString()) : "";
                //    set1.Add(key, value);
                //    //}

                //}
                //_excelData.SquareFootageDataSet1.Add(set1);

                //Dictionary<string, string> set2 = new Dictionary<string, string>();
                //for (var rw = 43; rw <= 47; rw++)
                //{
                //    excelWorksheet.Cells[rw, 13].Calculate();
                //    _cellValue = excelWorksheet.Cells[rw, 13].Value;
                //    string key = _cellValue != null ? _cellValue.ToString() : "";
                //    excelWorksheet.Cells[rw, 14].Calculate();
                //    _cellValue = excelWorksheet.Cells[rw, 14].Value;
                //    string value = _cellValue != null ? FormatCellValue(_cellValue.ToString()) : "";
                //    set2.Add(key, value);
                //}
                //_excelData.SquareFootageDataSet2.Add(set2);

                #endregion

                #region DepreciationPage
                ShortLifeItemsByYears _lflist = new ShortLifeItemsByYears();

                List<List<Dictionary<string, string>>> _allshortLife = new List<List<Dictionary<string, string>>>();

                List<Dictionary<string, string>> _depshortLife = new List<Dictionary<string, string>>();

                string _shortLifeHeader = string.Empty;

                int _shrtLfHeadCount = 0;

                for (int r = 93; r <= _lastRow; r++)
                {
                    var check = excelWorksheet.Cells["M" + r].Value;
                    string _adjRCNVal = check != null ? check.ToString().Trim() : "";
                    _adjRCNVal = FormatCellValue(_adjRCNVal, true);

                    if (!_adjRCNVal.ToLower().Contains("year"))
                    {
                        var _quan = excelWorksheet.Cells["D" + r].Value;
                        bool _res = _quan != null && _quan.ToString() != "0" && _quan.ToString().Trim() != "";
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

                    check = excelWorksheet.Cells["N" + r].Value;
                    string _adjRCNTot = check != null ? check.ToString().Trim() : "";
                    _adjRCNTot = FormatCellValue(_adjRCNTot, true);

                    check = excelWorksheet.Cells["O" + r].Value;
                    string _adjToMkt = check != null ? check.ToString().Trim() : "";
                    _adjToMkt = FormatCellValue(_adjToMkt, true);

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
            finally
            {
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

        public string SaveExcelUtility(DetailedReportWriter reportInfo)
        {
            _logger.Info("---------SaveExcelUtility()-- Starts ------------");

            try
            {
                Hashtable Hashtable = new Hashtable();

                Hashtable.Add("@UserID", reportInfo.FTR_UserID);
                Hashtable.Add("@AddressId", reportInfo.FTR_AddressID);
                Hashtable.Add("@AssetClassLife", reportInfo.FTR_AssetClassLife);
                Hashtable.Add("@IsExchange1031", reportInfo.FTR_Exchange);
                Hashtable.Add("@Region", reportInfo.FTR_Region);
                Hashtable.Add("@LocalMultiplier", reportInfo.FTR_LocalMultiplier);
                Hashtable.Add("@RCNFactor", reportInfo.FTR_RCNFactor);
                Hashtable.Add("@TotalNumberOfFloors", reportInfo.FTR_TotalnumberofFloors);
                Hashtable.Add("@BasementFootprint", reportInfo.FTR_BasementFootprint);
                Hashtable.Add("@GarageFootprint", reportInfo.FTR_Garagefootprint);
                Hashtable.Add("@UndevelopedLand", reportInfo.FTR_UndevelopedLand);
                //Hashtable.Add("@FiveYearDepreciationItems", reportInfo.FiveYearDepreciationItems);
                //Hashtable.Add("@SevenYearDepreciationItems", reportInfo.SevenYearDepreciationItems);
                //Hashtable.Add("@FifteenYearDepreciationItems", reportInfo.FifteenYearDepreciationItems);
                //Hashtable.Add("@ThirtyNineYearDepreciationItems", reportInfo.ThirtyNineYearDepreciationItems);
                Hashtable.Add("@JobNumber", reportInfo.FTR_JobNumber);
                Hashtable.Add("@EffectiveDates", reportInfo.FTR_EffectiveDates);
                Hashtable.Add("@FirstName1", reportInfo.FTR_FirstName01);
                Hashtable.Add("@LastName1", reportInfo.FTR_LastName01);
                Hashtable.Add("@Salutation1", reportInfo.FTR_Salution01);
                Hashtable.Add("@Company", reportInfo.FTR_Company);
                Hashtable.Add("@PurchasePrice", reportInfo.FTR_PurchasePrice);
                Hashtable.Add("@LandBasics", reportInfo.FTR_LandBasics);
                Hashtable.Add("@LandAreaInSqFt", reportInfo.FTR_LandAreaSqft);
                Hashtable.Add("@BuildingAreaInSqFt", reportInfo.FTR_BuildingAreaSqft);
                Hashtable.Add("@YearBuilt", reportInfo.FTR_YearBuilt);
                Hashtable.Add("@PropertyAddress", reportInfo.FTR_PhysicalAddress);
                Hashtable.Add("@PropertyState", reportInfo.FTR_StatePropInfo);
                Hashtable.Add("@PropertyZipCode", reportInfo.FTR_ZipPropInfo);
                Hashtable.Add("@propertyType", reportInfo.FTR_PropertyType);
                Hashtable.Add("@PropertyCity", reportInfo.FTR_CityPropInfo);
                Hashtable.Add("@NoOfUnits", reportInfo.FTR_NoOfUnits);

                var result = _AdoConn.ExecuteNonQuery("FTRRW_SaveExcelDetails_IU", CommandType.StoredProcedure, Hashtable, "testspartaxxdb");

                string fileOutput = "Success";

                ExcelWorksheet excelWorksheet = null;

                bool ToCreateFile = reportInfo.CreateFile;

                if (result > 0)
                {
                    reportInfo = GetDetailedReportWriter(reportInfo);
                    GenerateExcelUtility(reportInfo, out fileOutput, ref ExcelSavePath, out excelWorksheet);

                    fileOutput = ToCreateFile ? "data:application/xlsx;base64," + fileOutput : "Success";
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

        public DetailedReportWriter UploadExcelUtility(DetailedReportWriter input)
        {
            DetailedReportWriter reportInfo = new DetailedReportWriter();

            try
            {
                _logger.Info("---------UploadExcelUtility()-- Starts ------------");

                ErrorMessages = new List<string>();

                reportInfo = GetDetailedReportWriter(input);

                string extn = Path.GetExtension(input.FTR_ExcelUtilityName);

                string fullFilePath = string.Format("{0}{1}{2}"
                                                    , ExcelUtilPath
                                                    , reportInfo.FTR_JobNumber
                                                    , extn);

                //string fullFilePath = input.FTR_ExcelUtility;

                if (File.Exists(fullFilePath))
                {
                    File.Delete(fullFilePath);
                }

                File.Copy(input.FTR_ExcelUtility, fullFilePath);

                //byte[] byteArr = GetBytesFromBase64String(input.FTR_ExcelUtility);

                //if (byteArr != null)
                //{
                //    File.WriteAllBytes(fullFilePath, byteArr);
                //}

                var file = new FileInfo(fullFilePath);
                ExcelPackage excelPackage = new ExcelPackage(file);
                ExcelWorkbook excelWorkBook = excelPackage.Workbook;
                ExcelWorksheet excelWorksheet = excelWorkBook.Worksheets.First();

                //reportInfo.FTR_JobNumber = excelWorksheet.Cells[2, 14].Value.ToString();
                //reportInfo.ClientName1 = excelWorksheet.Cells[3, 14].Value.ToString();
                //reportInfo.FTR_Company = excelWorksheet.Cells[4, 14].Value.ToString();
                //reportInfo.FTR_PhysicalAddress = excelWorksheet.Cells[5, 14].Value.ToString();
                //reportInfo.PhysicalStateCityZip = excelWorksheet.Cells[6, 14].Value.ToString();
                //reportInfo.FTR_EffectiveDates = excelWorksheet.Cells[10, 3].Value.ToString();
                //effDates.Length > 0 ? effDates[0].Replace("[", "").Replace("]", "").Replace("\"", "") : "";//In-service Date
                //reportInfo.FTR_PropertyTypeName = excelWorksheet.Cells[12, 3].Value.ToString();//Land Use

                //bool res = Int32.TryParse(excelWorksheet.Cells[11, 3].Value.ToString(), out resultt);

                reportInfo.FTR_YearBuilt = ValidateInput(excelWorksheet.Cells[11, 3].Value, "INT", "Year Built");// Convert.ToInt32(excelWorksheet.Cells[11, 3].Value);//Year Built
                reportInfo.FTR_NoOfUnits = ValidateInput(excelWorksheet.Cells[13, 3].Value, "INT", "No. of Units");// Convert.ToInt32(excelWorksheet.Cells[13, 3].Value);//No. of Units
                reportInfo.FTR_AssetClassLife = ValidateInput(excelWorksheet.Cells[17, 3].Value, "DOUBLE", "Asset Class Life (27.5 / 31.5 / 39)");//Convert.ToDouble(excelWorksheet.Cells[17, 3].Value);//Asset Class Life (27.5 / 31.5 / 39)
                reportInfo.FTR_LocalMultiplier = ValidateInput(excelWorksheet.Cells[20, 3].Value, "DOUBLE", "Local Multiplier");//Convert.ToInt32(excelWorksheet.Cells[20, 3].Value);//Local Multiplier
                reportInfo.FTR_RCNFactor = ValidateInput(excelWorksheet.Cells[21, 3].Value, "DOUBLE", "RCN Factor");//Convert.ToInt32(excelWorksheet.Cells[21, 3].Value);//RCN Factor
                reportInfo.FTR_TotalnumberofFloors = ValidateInput(excelWorksheet.Cells[45, 2].Value, "INT", "Total number of floors");//Convert.ToInt32(excelWorksheet.Cells[45, 2].Value);//Total number of floors

                reportInfo.FTR_PurchasePrice = ValidateInput(excelWorksheet.Cells[26, 3].Value, "DOUBLE", "Total Cost Basis");//Convert.ToDouble(excelWorksheet.Cells[26, 3].Value);//Total Cost Basis
                reportInfo.FTR_LandBasics = ValidateInput(excelWorksheet.Cells[27, 3].Value, "DOUBLE", "Less Land Basis");//Convert.ToDouble(excelWorksheet.Cells[27, 3].Value);//Less Land Basis
                reportInfo.FTR_LandAreaSqft = ValidateInput(excelWorksheet.Cells[43, 2].Value, "DOUBLE", "Total land area");//Convert.ToDouble(excelWorksheet.Cells[43, 2].Value);//Total land area
                reportInfo.FTR_BuildingAreaSqft = ValidateInput(excelWorksheet.Cells[44, 2].Value, "DOUBLE", "Total building");//Convert.ToDouble(excelWorksheet.Cells[44, 2].Value);//Total building
                reportInfo.FTR_BasementFootprint = ValidateInput(excelWorksheet.Cells[46, 2].Value, "DOUBLE", "Building footprint");
                //reportInfo.FTR_BasementFootprint = ValidateInput(excelWorksheet.Cells[48, 2].Value, "DOUBLE", "Basement footprint");//Convert.ToDouble(excelWorksheet.Cells[47, 2].Value);//Basement footprint
                reportInfo.FTR_Garagefootprint = ValidateInput(excelWorksheet.Cells[47, 2].Value, "DOUBLE", "Garage footprint");//Convert.ToDouble(excelWorksheet.Cells[48, 2].Value);//Garage footprint
                reportInfo.FTR_UndevelopedLand = ValidateInput(excelWorksheet.Cells[54, 2].Value, "DOUBLE", "Undeveloped land");//Convert.ToDouble(excelWorksheet.Cells[54, 2].Value);//Undeveloped land

                reportInfo.FTR_Exchange = excelWorksheet.Cells[18, 3].Value.ToString();//1031 Exchange?
                reportInfo.FTR_Region = excelWorksheet.Cells[19, 3].Value.ToString();//Region

                string _output = string.Empty;

                if (ErrorMessages.Count > 0)
                {
                    _output = JsonConvert.SerializeObject(ErrorMessages);
                    reportInfo.UploadExcelResult = _output = _output.Replace("[", "").Replace("]", "").Replace("\"", "").Replace(",", "<br />");
                    File.Delete(fullFilePath);
                }
                else
                {
                    reportInfo.CreateFile = false;
                    reportInfo.UploadExcelResult = SaveExcelUtility(reportInfo);
                }

                _logger.Info("---------UploadExcelUtility()-- Ends ------------");

                return reportInfo;
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------UploadExcelUtility()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                reportInfo.UploadExcelResult = "ErrorOccured";
                return reportInfo;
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

        public void GenerateExcelUtility(DetailedReportWriter reportInfo, out string fileOutput, ref string ExcelSavePath, out ExcelWorksheet excelWorksheet)
        {

            try
            {
                _logger.Info("---------GenerateExcelUtility()-- Starts ------------");

                string FileName = reportInfo.FTR_JobNumber;
                string Extension = Path.GetExtension(ExcelTemplatePath);

                ExcelSavePath = ExcelSavePath + "\\" + FileName + Extension;

                //string _filePath = ExcelTemplatePath;
                string _filePath = File.Exists(ExcelSavePath) ? ExcelSavePath : ExcelTemplatePath;

                var file = new FileInfo(_filePath);
                ExcelPackage excelPackage = new ExcelPackage(file);

                AssignValuesToExcel(reportInfo, ref excelPackage, out excelWorksheet);

                excelPackage.SaveAs(new FileInfo(ExcelSavePath));

                byte[] bytes = File.ReadAllBytes(ExcelSavePath);
                fileOutput = Convert.ToBase64String(bytes);

                _logger.Info("---------GenerateExcelUtility()-- Ends ------------");
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------GenerateExcelUtility()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                fileOutput = string.Empty;
                excelWorksheet = null;
            }
        }

        public void AssignValuesToExcel(DetailedReportWriter reportInfo, ref ExcelPackage excelPackage, out ExcelWorksheet excelWorksheet)
        {
            try
            {
                _logger.Info("---------AssignValuesToExcel()-- Starts ------------");

                #region BindDataToExcel

                ExcelWorkbook excelWorkBook = excelPackage.Workbook;
                excelWorksheet = excelWorkBook.Worksheets.First();

                string[] effDates = { };
                if (reportInfo.FTR_EffectiveDates != null && reportInfo.FTR_EffectiveDates.Trim() != "")
                {
                    effDates = reportInfo.FTR_EffectiveDates.Split(',');
                }

                excelWorksheet.Cells[2, 14].Value = reportInfo.FTR_JobNumber;
                excelWorksheet.Cells[3, 14].Value = reportInfo.ClientName1;
                excelWorksheet.Cells[4, 14].Value = reportInfo.FTR_Company;
                excelWorksheet.Cells[5, 14].Value = reportInfo.FTR_PhysicalAddress;
                excelWorksheet.Cells[6, 14].Value = reportInfo.PhysicalStateCityZip;
                excelWorksheet.Cells[10, 3].Value = effDates.Length > 0
                                                    ? effDates[0]
                                                    .Replace("[", "")
                                                    .Replace("]", "")
                                                    .Replace("\"", "")
                                                    : "";//In-service Date
                excelWorksheet.Cells[10, 3].Style.HorizontalAlignment = ExcelHorizontalAlignment.Right;
                excelWorksheet.Cells[11, 3].Value = reportInfo.FTR_YearBuilt;//Year Built
                excelWorksheet.Cells[12, 3].Value = reportInfo.FTR_PropertyTypeName;//Land Use
                excelWorksheet.Cells[12, 3].Style.HorizontalAlignment = ExcelHorizontalAlignment.Right;
                excelWorksheet.Cells[13, 3].Value = reportInfo.FTR_NoOfUnits;//No. of Units
                excelWorksheet.Cells[17, 3].Value = reportInfo.FTR_AssetClassLife;//Asset Class Life (27.5 / 31.5 / 39)
                excelWorksheet.Cells[17, 3].Style.HorizontalAlignment = ExcelHorizontalAlignment.Right;
                excelWorksheet.Cells[18, 3].Value = reportInfo.FTR_Exchange;//1031 Exchange?
                excelWorksheet.Cells[19, 3].Value = reportInfo.FTR_Region;//Region
                excelWorksheet.Cells[20, 3].Value = reportInfo.FTR_LocalMultiplier;//Local Multiplier
                excelWorksheet.Cells[20, 3].Style.HorizontalAlignment = ExcelHorizontalAlignment.Right;
                excelWorksheet.Cells[21, 3].Value = reportInfo.FTR_RCNFactor;//RCN Factor
                excelWorksheet.Cells[21, 3].Style.HorizontalAlignment = ExcelHorizontalAlignment.Right;

                excelWorksheet.Cells[26, 3].Value = reportInfo.FTR_PurchasePrice;//Total Cost Basis
                excelWorksheet.Cells[27, 3].Value = reportInfo.FTR_LandBasics;//Less Land Basis

                excelWorksheet.Cells[43, 2].Value = reportInfo.FTR_LandAreaSqft;//Total land area
                excelWorksheet.Cells[43, 2].Style.HorizontalAlignment = ExcelHorizontalAlignment.Right;
                excelWorksheet.Cells[44, 2].Value = reportInfo.FTR_BuildingAreaSqft;//Total building
                excelWorksheet.Cells[44, 2].Style.HorizontalAlignment = ExcelHorizontalAlignment.Right;
                excelWorksheet.Cells[45, 2].Value = reportInfo.FTR_TotalnumberofFloors;//Total number of floors
                excelWorksheet.Cells[45, 2].Style.HorizontalAlignment = ExcelHorizontalAlignment.Right;
                excelWorksheet.Cells[47, 2].Value = reportInfo.FTR_BasementFootprint;//Basement footprint
                excelWorksheet.Cells[47, 2].Style.HorizontalAlignment = ExcelHorizontalAlignment.Right;
                excelWorksheet.Cells[48, 2].Value = reportInfo.FTR_Garagefootprint;//Garage footprint
                excelWorksheet.Cells[48, 2].Style.HorizontalAlignment = ExcelHorizontalAlignment.Right;
                excelWorksheet.Cells[54, 2].Value = reportInfo.FTR_UndevelopedLand;//Undeveloped land
                excelWorksheet.Cells[54, 2].Style.HorizontalAlignment = ExcelHorizontalAlignment.Right;

                #region BindCostIndexFactorData
                //CostIndexFactor costIndxFact = GetCostIndexFactor();

                //List<List<string>> deSerCostIndxFact = JsonConvert.DeserializeObject<List<List<string>>>(costIndxFact.CostIndexFactorData);

                //int _row = 3;

                //for (int i = 0; i < deSerCostIndxFact.Count; i++)
                //{
                //    int _col = 21;

                //    for (int j = 0; j < deSerCostIndxFact[i].Count; j++)
                //    {
                //        excelWorksheet.Cells[_row, _col].Value = string.IsNullOrEmpty(deSerCostIndxFact[i][j])
                //                                                ? ""
                //                                                : Convert.ToDecimal(deSerCostIndxFact[i][j]).ToString();

                //        excelWorksheet.Cells[_row, _col].Calculate();
                //        _col++;
                //    }
                //    _row++;
                //}

                #endregion

                #endregion

                #region FiveYear
                //bool DataSelected = reportInfo.FiveYearDepreciationItems != null ? true : false;
                //string[] yrDepreResult = null; int[] rows;
                //if (DataSelected)
                //{
                //    yrDepreResult = reportInfo.FiveYearDepreciationItems.Split(',');
                //}
                //rows = Enumerable.Range(94, 104).ToArray();
                //ShowHideRows(rows, yrDepreResult, excelWorksheet, DataSelected);
                #endregion

                #region SevenYear
                //DataSelected = reportInfo.SevenYearDepreciationItems != null ? true : false;
                //if (DataSelected)
                //{
                //    yrDepreResult = reportInfo.SevenYearDepreciationItems.Split(',');
                //}
                //rows = Enumerable.Range(203, 20).ToArray();
                //ShowHideRows(rows, yrDepreResult, excelWorksheet, DataSelected);
                #endregion

                #region FifteenYear
                //DataSelected = reportInfo.FifteenYearDepreciationItems != null ? true : false;
                //if (DataSelected)
                //{
                //    yrDepreResult = reportInfo.FifteenYearDepreciationItems.Split(',');
                //}
                //rows = Enumerable.Range(227, 77).ToArray();
                //ShowHideRows(rows, yrDepreResult, excelWorksheet, DataSelected);
                #endregion

                #region ThirtyNineYear
                //DataSelected = reportInfo.ThirtyNineYearDepreciationItems != null ? true : false;
                //if (DataSelected)
                //{
                //    yrDepreResult = reportInfo.ThirtyNineYearDepreciationItems.Split(',');
                //}
                //rows = Enumerable.Range(308, 14).ToArray();
                //ShowHideRows(rows, yrDepreResult, excelWorksheet, DataSelected);
                #endregion

                _logger.Info("---------AssignValuesToExcel()-- Ends ------------");
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------AssignValuesToExcel()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                excelWorksheet = null;
            }
        }

        public void ShowHideRows(int[] rows, string[] yrDepreResult, ExcelWorksheet excelWorksheet, bool DataSelected)
        {
            _logger.Info("---------ShowHideRows()-- Starts ------------");

            try
            {
                if (DataSelected)
                {
                    var resu = (from s in rows
                                join a in yrDepreResult on s equals Convert.ToInt32(a.Substring(1, a.Length - 1)) into ress
                                from z in ress.DefaultIfEmpty()
                                select new ShortLifeItem
                                {
                                    CellID = s.ToString(),
                                    IsChecked = z != null && s == Convert.ToInt32(z.Substring(1, z.Length - 1)) ? true : false
                                }).ToArray();

                    //resu.Where(s => s.IsChecked)
                    //    .ToList()
                    //    .ForEach(a => excelWorksheet.Row(Convert.ToInt32(a.CellID)).Hidden = false);

                    //resu.Where(s => !s.IsChecked)
                    //    .ToList()
                    //    .ForEach(a => excelWorksheet.Row(Convert.ToInt32(a.CellID)).Hidden = true);

                    for (int r = 0; r < resu.Length; r++)
                    {
                        int _rowNo = Convert.ToInt32(resu[r].CellID);

                        excelWorksheet.Row(_rowNo).Hidden = resu[r].IsChecked ? false : true;
                    }
                }
                else
                {
                    for (int i = 0; i < rows.Count(); i++)
                    {
                        excelWorksheet.Row(rows[i]).Hidden = true;
                    }
                }

                _logger.Info("---------ShowHideRows()-- Ends ------------");
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------ShowHideRows()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
            }
        }

        public ShortLifeItemsByYears GetDepreciationItems()
        {
            try
            {
                _logger.Info("---------GetDepreciationItems()-- Starts ------------");

                _logger.Info("ExcelTemplatePath : " + ExcelTemplatePath);

                var file = new FileInfo(ExcelTemplatePath);
                string FileName = Path.GetFileNameWithoutExtension(ExcelTemplatePath);
                string Extension = Path.GetExtension(ExcelTemplatePath);
                ExcelPackage excelPackage = new ExcelPackage(file);
                ExcelWorkbook excelWorkBook = excelPackage.Workbook;
                ExcelWorksheet excelWorksheet = excelWorkBook.Worksheets.First();

                ShortLifeItemsByYears allShortLifeItems = new ShortLifeItemsByYears();

                List<ShortLifeItem> ShortLifeItems = new List<ShortLifeItem>();

                for (var i = 94; i <= 197; i++)
                {
                    string _cellID = "A" + i;
                    string _deprecItem = excelWorksheet.Cells[_cellID].Value.ToString();
                    ShortLifeItems.Add(new ShortLifeItem { CellID = _cellID, DepreciationItem = _deprecItem.Trim(), IsChecked = false });
                }

                allShortLifeItems.FiveYearDepreciationItem = ShortLifeItems.OrderBy(s => s.DepreciationItem).ToList();

                ShortLifeItems = new List<ShortLifeItem>();

                for (var i = 203; i <= 222; i++)
                {
                    string _cellID = "A" + i;
                    string _deprecItem = excelWorksheet.Cells[_cellID].Value.ToString();
                    ShortLifeItems.Add(new ShortLifeItem { CellID = _cellID, DepreciationItem = _deprecItem.Trim(), IsChecked = false });
                }

                allShortLifeItems.SevenYearDepreciationItem = ShortLifeItems.OrderBy(s => s.DepreciationItem).ToList(); ;

                ShortLifeItems = new List<ShortLifeItem>();

                for (var i = 227; i <= 303; i++)
                {
                    string _cellID = "A" + i;
                    string _deprecItem = excelWorksheet.Cells[_cellID].Value.ToString();
                    ShortLifeItems.Add(new ShortLifeItem { CellID = _cellID, DepreciationItem = _deprecItem.Trim(), IsChecked = false });
                }

                allShortLifeItems.FifteenYearDepreciationItem = ShortLifeItems.OrderBy(s => s.DepreciationItem).ToList(); ;

                ShortLifeItems = new List<ShortLifeItem>();

                for (var i = 308; i <= 321; i++)
                {
                    string _cellID = "A" + i;
                    string _deprecItem = excelWorksheet.Cells[_cellID].Value.ToString();
                    ShortLifeItems.Add(new ShortLifeItem { CellID = _cellID, DepreciationItem = _deprecItem.Trim(), IsChecked = false });
                }

                allShortLifeItems.ThirtyNineYearDepreciationItem = ShortLifeItems.OrderBy(s => s.DepreciationItem).ToList(); ;

                _logger.Info("---------GetDepreciationItems()-- Ends ------------");

                return allShortLifeItems;
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------GetDepreciationItems()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                return null;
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
    }
}

