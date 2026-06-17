using FTR.BusinessObjects;
using FTR.BusinessServices;
using log4net;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Threading.Tasks;
using System.Web.Http;
using FTR.BusinessObjects.ReportWriter;
using System.Web;
using System.Configuration;
using System.IO;
using System.Text.RegularExpressions;
using System.Drawing.Imaging;
using System.Drawing;

namespace FTR_WebAPI.Controllers
{
    public class ReportWriterController : ApiController
    {
        private readonly ILog _logger;
        private readonly IEventLogService _IEventLogService;
        private readonly IReportWriterService _IReportWriterService;

        string _Path = ConfigurationManager.AppSettings["UploadedFilesPath"].ToString();
        string _APILink = ConfigurationManager.AppSettings["UploadedFilesAPILink"].ToString();

        public ReportWriterController()
        {
            _IEventLogService = new EventLogService();
            _IReportWriterService = new ReportWriterService();

            _logger = LogManager.GetLogger("ReportWriterController");
        }

        [HttpPost]
        public async Task<HttpResponseMessage> AuthenticateUser(UserDetails objUser)
        {
            _logger.Info("---------AuthenticateUser()-- Starts ------------");

            try
            {
                var obj = _IReportWriterService.AuthenticateUser(objUser);
                if (obj != null)
                {
                    return Request.CreateResponse(HttpStatusCode.OK, obj);
                }
                return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, "Error");
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------AuthenticateUser()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                throw ex;
            }
        }

        [HttpPost]
        public async Task<HttpResponseMessage> CreateNewUser(UserDetails objUser)
        {
            _logger.Info("---------CreateNewUser()-- Starts ------------");

            try
            {
                var obj = _IReportWriterService.CreateNewUser(objUser);
                if (obj != null)
                {
                    return Request.CreateResponse(HttpStatusCode.OK, obj);
                }
                return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, "Error");
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------CreateNewUser()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                throw ex;
            }
        }

        [HttpPost]
        public async Task<HttpResponseMessage> SaveSharedUsers(ReportInput input)
        {
            _logger.Info("---------SaveSharedUsers()-- Starts ------------");

            try
            {
                var obj = _IReportWriterService.SaveSharedUsers(input);
                if (obj == 1)
                {
                    return Request.CreateResponse(HttpStatusCode.OK, obj);
                }
                return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, "Error");
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------SaveSharedUsers()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                throw ex;
            }
        }

        [HttpPost]
        public async Task<HttpResponseMessage> FetchSharedUsers(ReportInput input)
        {
            _logger.Info("---------GetSharedUsers()-- Starts ------------");

            try
            {
                var obj = _IReportWriterService.GetSharedUsers(input);
                if (obj != null)
                {
                    return Request.CreateResponse(HttpStatusCode.OK, obj);
                }
                return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, "Error");
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------GetSharedUsers()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                throw ex;
            }
        }

        [HttpPost]
        public async Task<HttpResponseMessage> SaveDetailedReportWriter([FromBody]DetailedReportWriter reportInfo)
        {
            _logger.Info("---------SaveDetailedReportWriter()-- Starts ------------");

            try
            {
                var obj = _IReportWriterService.SaveDetailedReportWriter(reportInfo);
                if (obj != 0)
                {
                    return Request.CreateResponse(HttpStatusCode.OK, obj);
                }
                return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, "Error");
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------SaveDetailedReportWriter()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                throw ex;
            }
        }

        [HttpPost]
        public async Task<HttpResponseMessage> FetchDetailedReportWriter(DetailedReportWriter input)
        {
            _logger.Info("---------FetchDetailedReportWriter()-- Starts ------------");

            try
            {
                DetailedReportWriter obj = _IReportWriterService.GetDetailedReportWriter(input);
                if (obj != null)
                {
                    return Request.CreateResponse(HttpStatusCode.OK, obj);
                }
                return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, "Error");
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------FetchDetailedReportWriter()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                throw ex;
            }
        }

        [HttpGet]
        public async Task<HttpResponseMessage> GetAllSalutations()
        {
            _logger.Info("---------GetAllSalutations()-- Starts ------------");

            try
            {
                List<Salutation> obj = _IReportWriterService.GetAllSalutations();
                if (obj != null)
                {
                    return Request.CreateResponse(HttpStatusCode.OK, obj);
                }
                return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, "Error");
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------GetAllSalutations()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                throw ex;
            }
        }

        [HttpPost]
        public async Task<HttpResponseMessage> UpdateStatusInAddress(ReportInput input)
        {
            _logger.Info("---------UpdateStatusInAddress()-- Starts ------------");

            try
            {
                int obj = _IReportWriterService.UpdateStatusInAddress(input);

                if (obj == 1)
                {
                    return Request.CreateResponse(HttpStatusCode.OK, obj);
                }
                return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, "Error");
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------UpdateStatusInAddress()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                throw ex;
            }
        }

        [HttpPost]
        public async Task<HttpResponseMessage> UpdateDueDateInAddress(ReportInput input)
        {
            _logger.Info("---------UpdateDueDateInAddress()-- Starts ------------");

            try
            {
                int obj = _IReportWriterService.UpdateDueDateInAddress(input);

                if (obj == 1)
                {
                    return Request.CreateResponse(HttpStatusCode.OK, obj);
                }
                return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, "Error");
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------UpdateDueDateInAddress()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                throw ex;
            }
        }

        [HttpPost]
        public async Task<HttpResponseMessage> CreateDetailedReportAddress(DetailedReportWriter input)
        {
            _logger.Info("---------CreateDetailedReportAddress()-- Starts ------------");

            try
            {
                int obj = _IReportWriterService.CreateDetailedReportAddress(input);

                if (obj == 1)
                {
                    return Request.CreateResponse(HttpStatusCode.OK, obj);
                }
                return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, "Error");
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------CreateDetailedReportAddress()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                throw ex;
            }
        }

        [HttpPost]
        public async Task<HttpResponseMessage> DeleteDetailedReport(ReportInput input)
        {
            _logger.Info("---------DeleteDetailedReport()-- Starts ------------");

            try
            {
                int obj = _IReportWriterService.DeleteDetailedReport(input);

                if (obj > 0)
                {
                    return Request.CreateResponse(HttpStatusCode.OK, obj);
                }
                return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, "Error");
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------DeleteDetailedReport()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                throw ex;
            }
        }

        [HttpGet]
        public async Task<HttpResponseMessage> GetCities(int stateID)
        {
            try
            {
                List<Cities> obj = _IReportWriterService.GetCities(stateID);

                if (obj != null)
                {
                    return Request.CreateResponse(HttpStatusCode.OK, obj);
                }
                return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, "Error");
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------GetCities()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                throw ex;
            }
        }

        [HttpGet]
        public async Task<HttpResponseMessage> FetchAllBasicInformation(string appraiserName, int state)
        {
            _logger.Info("---------FetchAllBasicInformation()-- Starts ------------");

            try
            {
                List<BasicInformation> obj = _IReportWriterService.GetAllBasicInformation(appraiserName, state);
                if (obj != null)
                {
                    return Request.CreateResponse(HttpStatusCode.OK, obj);
                }
                return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, "Error");
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------FetchAllBasicInformation()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                throw ex;
            }
        }

        public async Task<HttpResponseMessage> GetAllCity(string cityname)
        {
            try
            {
                List<Cities> obj = _IReportWriterService.GetAllCity(cityname);

                if (obj != null)
                {
                    return Request.CreateResponse(HttpStatusCode.OK, obj);
                }
                return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, "Error");
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------GetCities()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                throw ex;
            }
        }

        public async Task<HttpResponseMessage> GetStatebyCity(int stateId)
        {
            _logger.Info("---------GetAllStates()-- Starts ------------");

            try
            {
                List<State> obj = _IReportWriterService.GetStatebyCity(stateId);
                if (obj != null)
                {
                    return Request.CreateResponse(HttpStatusCode.OK, obj);
                }
                return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, "Error");
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------GetAllStates()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                throw ex;
            }
        }

        [HttpPost]
        public async Task<HttpResponseMessage> GenerateReport([FromBody]ReportInput ReportInput)
        {
            _logger.Info("---------GenerateReport()-- Starts ------------");

            try
            {
                string obj = _IReportWriterService.GenerateReport(ReportInput);
                if (obj != null)
                {
                    return Request.CreateResponse(HttpStatusCode.OK, obj);
                }
                return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, "Error");
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------GenerateReport()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                throw ex;
            }
        }

        [HttpPost]
        public async Task<HttpResponseMessage> PreviewReport([FromBody]ReportInput ReportInput)
        {
            _logger.Info("---------PreviewReport()-- Starts ------------");

            try
            {
                string obj = _IReportWriterService.PreviewReport(ReportInput);
                if (obj != null)
                {
                    return Request.CreateResponse(HttpStatusCode.OK, obj);
                }

                return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, "Error");
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------PreviewReport()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                throw ex;
            }
        }

        [HttpPost]
        public async Task<HttpResponseMessage> GenerateEditedReport([FromBody]EditedContent editedContent)
        {
            _logger.Info("---------GenerateReport()-- Starts ------------");

            try
            {
                string obj = _IReportWriterService.GenerateEditedReport(editedContent);
                if (obj != null)
                {
                    return Request.CreateResponse(HttpStatusCode.OK, obj);
                }

                return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, "Error");
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------GenerateReport()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                throw ex;
            }
        }

        [HttpPost]
        public async Task<HttpResponseMessage> DownloadEditedReport([FromBody]EditedContent editedContent)
        {
            _logger.Info("---------GenerateReport()-- Starts ------------");

            try
            {
                string obj = _IReportWriterService.DownloadEditedReport(editedContent);
                if (obj != null)
                {
                    return Request.CreateResponse(HttpStatusCode.OK, obj);
                }

                return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, "Error");
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------DownloadEditedReport()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                throw ex;
            }
        }

        [HttpPost]
        public async Task<HttpResponseMessage> SaveAppraiserInformation([FromBody]AppraiserInformation reportInfo)
        {
            _logger.Info("---------SaveAppraiserInformation()-- Starts ------------");

            try
            {
                var obj = _IReportWriterService.SaveAppraiserInformation(reportInfo);
                if (obj != 0)
                {
                    return Request.CreateResponse(HttpStatusCode.OK, obj);
                }
                return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, "Error");
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------SaveAppraiserInformation()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                throw ex;
            }
        }

        [HttpPost]
        public async Task<HttpResponseMessage> UpdateUserAccess(UserDetails usrDetail)
        {
            _logger.Info("---------UpdateUserAccess()-- Starts ------------");

            try
            {
                var obj = _IReportWriterService.UpdateUserAccess(usrDetail);
                if (obj != 0)
                {
                    return Request.CreateResponse(HttpStatusCode.OK, obj);
                }
                return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, "Error");
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------UpdateUserAccess()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                throw ex;
            }
        }

        [HttpPost]
        public async Task<HttpResponseMessage> UpdateUserDetail(UserDetails usrDetail)
        {
            _logger.Info("---------UpdateUserDetail()-- Starts ------------");

            try
            {
                bool obj = _IReportWriterService.UpdateUserDetail(usrDetail);
                if (obj)
                {
                    return Request.CreateResponse(HttpStatusCode.OK, obj);
                }
                else
                {
                    return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, "Error");
                }
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------UpdateUserDetail()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                throw ex;
            }
        }

        [HttpGet]
        public async Task<HttpResponseMessage> GetUserAccessDetails()
        {
            _logger.Info("---------GetUserAccessDetails()-- Starts ------------");

            try
            {
                var obj = _IReportWriterService.GetUserAccessDetails();
                if (obj != null)
                {
                    return Request.CreateResponse(HttpStatusCode.OK, obj);
                }
                return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, "Error");
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------GetUserAccessDetails()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                throw ex;
            }
        }

        [HttpGet]
        public async Task<HttpResponseMessage> ValidateEmailId(string EmailId)
        {
            _logger.Info("---------ValidateEmailId()-- Starts ------------");

            try
            {
                var baseUrl = Request.RequestUri.GetLeftPart(UriPartial.Authority);
                Status? obj = _IReportWriterService.ValidateEmailId(EmailId, baseUrl);
                if (obj != null)
                {
                    return Request.CreateResponse(HttpStatusCode.OK, obj);
                }
                return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, "Error");
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------ValidateEmailId()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                throw ex;
            }
        }

        [HttpGet]
        public async Task<HttpResponseMessage> ValidatePasswordResetLink(string Input)
        {
            _logger.Info("---------ValidatePasswordResetLink()-- Starts ------------");

            try
            {
                UserDetails obj = _IReportWriterService.ValidatePasswordResetLink(Input);
                if (obj != null)
                {
                    return Request.CreateResponse(HttpStatusCode.OK, obj);
                }
                return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, "Error");
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------ValidatePasswordResetLink()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                throw ex;
            }
        }

        [HttpGet]
        public async Task<HttpResponseMessage> GetAllAppraiserInformation()
        {
            _logger.Info("---------GetAllAppraiserInformation()-- Starts ------------");

            try
            {
                List<BasicInformation> obj = _IReportWriterService.GetAllAppraiserInformation();
                if (obj != null)
                {
                    return Request.CreateResponse(HttpStatusCode.OK, obj);
                }
                return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, "Error");
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------GetAllAppraiserInformation()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                throw ex;
            }

        }

        [HttpGet]
        public async Task<HttpResponseMessage> GetAllStates()
        {
            _logger.Info("---------GetAllStates()-- Starts ------------");

            try
            {
                List<State> obj = _IReportWriterService.GetAllStates();
                if (obj != null)
                {
                    return Request.CreateResponse(HttpStatusCode.OK, obj);
                }
                return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, "Error");
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------GetAllStates()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                throw ex;
            }
        }

        [HttpGet]
        public async Task<HttpResponseMessage> GetAppraiserState(string appraiserName)
        {
            _logger.Info("---------GetAppraiserState()-- Starts ------------");

            try
            {
                List<AppraiserDetails> obj = _IReportWriterService.GetAppraiserState(appraiserName);
                if (obj != null)
                {
                    return Request.CreateResponse(HttpStatusCode.OK, obj);
                }
                return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, "Error");
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------GetAppraiserState()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                throw ex;
            }
        }

        [HttpGet]
        public async Task<HttpResponseMessage> GetAppraiserDetails(string appraiserName, string appraiserState)
        {
            _logger.Info("---------GetAppraiserDetails()-- Starts ------------");

            try
            {
                AppraiserDetails obj = _IReportWriterService.GetAppraiserDetails(appraiserName, appraiserState);
                if (obj != null)
                {
                    return Request.CreateResponse(HttpStatusCode.OK, obj);
                }
                return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, "Error");
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------GetAppraiserDetails()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                throw ex;
            }
        }

        [HttpGet]
        public async Task<HttpResponseMessage> GetClientinformationFromOMS(string proposalID)
        {
            _logger.Info("---------GetClientinformationFromOMS()-- Starts ------------");

            try
            {
                OMSData obj = _IReportWriterService.GetClientInformationFromOMS(proposalID);
                if (obj != null)
                {
                    return Request.CreateResponse(HttpStatusCode.OK, obj);
                }
                return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, "Error");
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------GetClientinformationFromOMS()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                throw ex;
            }
        }

        [HttpGet]
        public async Task<HttpResponseMessage> GetAllFloodZones()
        {
            _logger.Info("---------GetAllFloodZones()-- Starts ------------");

            try
            {
                List<FloodZone> obj = _IReportWriterService.GetAllFloodZones();
                if (obj != null)
                {
                    return Request.CreateResponse(HttpStatusCode.OK, obj);
                }
                return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, "Error");
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------GetAllFloodZones()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                throw ex;
            }
        }

        [HttpGet]
        public async Task<HttpResponseMessage> GetAllEstates()
        {
            _logger.Info("---------GetAllEstates()-- Starts ------------");

            try
            {
                List<Estate> obj = _IReportWriterService.GetAllEstates();
                if (obj != null)
                {
                    return Request.CreateResponse(HttpStatusCode.OK, obj);
                }
                return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, "Error");
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------GetAllEstates()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                throw ex;
            }
        }

        [HttpGet]
        public async Task<HttpResponseMessage> GetAllPropertyTypes()
        {
            _logger.Info("---------GetAllPropertyTypes()-- Starts ------------");

            try
            {
                List<PropertyType> obj = _IReportWriterService.GetAllPropertyTypes();
                if (obj != null)
                {
                    return Request.CreateResponse(HttpStatusCode.OK, obj);
                }
                return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, "Error");
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------GetAllPropertyTypes()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                throw ex;
            }
        }

        [HttpGet]
        public async Task<HttpResponseMessage> GetAllSalesPersons()
        {
            _logger.Info("---------GetAllSalesPersons()-- Starts ------------");

            try
            {
                List<SalesPerson> obj = _IReportWriterService.GetAllSalesPersons();
                if (obj != null)
                {
                    return Request.CreateResponse(HttpStatusCode.OK, obj);
                }
                return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, "Error");
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------GetAllSalesPersons()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                throw ex;
            }
        }

        [HttpGet]
        public async Task<HttpResponseMessage> GetDetailedReportSummary(int UserId)
        {
            _logger.Info("---------GetDetailedReportSummary()-- Starts ------------");
            try
            {
                DetailedReportSummary result = _IReportWriterService.GetDetailedReportSummary(UserId);
                if (result != null)
                {
                    return Request.CreateResponse(HttpStatusCode.OK, result);
                }
                return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, "Error");
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------GetDetailedReportSummary()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                throw ex;
            }
        }

        [HttpPost]
        public async Task<HttpResponseMessage> UploadExcelUtility(int UserId, int AddressId, string FileName, bool IsTIExcel)
        {
            _logger.Info("---------UploadExcelUtility()-- Starts ------------");

            try
            {
                DetailedReportWriter input = new DetailedReportWriter();
                input.FTR_UserID = UserId;
                input.FTR_AddressID = AddressId;
                input.FTR_ExcelUtilityName = FileName;
                input.IsTIExcel = IsTIExcel;

                var httpRequest = HttpContext.Current.Request;

                string _addrPath = _Path + AddressId;


                if (!Directory.Exists(_addrPath))
                {
                    Directory.CreateDirectory(_addrPath);
                }

                Random rnd = new Random();

                var _file = httpRequest.Files[0];
                var _fileName = _file.FileName;

                string _extn = Path.GetExtension(_fileName);
                string _flNm = Path.GetFileNameWithoutExtension(_fileName);

                string _savePath = "";

                string FileCategory = IsTIExcel ? "TIExcel" : "excel";

                string HostingFilePath = string.Format("{0}{1}/{2}/{3}", _APILink, AddressId, FileCategory, _fileName);

                if (IsTIExcel)
                {
                    string tiExcelfol = string.Format("{0}/TIExcel", _addrPath);

                    if (!Directory.Exists(tiExcelfol))
                    {
                        Directory.CreateDirectory(tiExcelfol);
                    }

                    _savePath = string.Format("{0}/{1}{2}", tiExcelfol, FileName, _extn);
                }
                else
                {
                    string _nwFlName = string.Format("{0}_{1}{2}", _flNm, rnd.Next().ToString(), _extn);

                    _savePath = string.Format("{0}/{1}", _addrPath, _nwFlName);
                }

                _file.SaveAs(_savePath);

                DetailedReportWriter result = new DetailedReportWriter();

                input.FTR_ExcelUtility = _savePath;
                result = _IReportWriterService.UploadExcelUtility(input, IsTIExcel);

                result.HostingFilePath = HostingFilePath;

                return Request.CreateResponse(HttpStatusCode.OK, result);
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------UploadExcelUtility()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                throw ex;
            }
        }

        [HttpPost]
        public async Task<HttpResponseMessage> DeleteExcelFile(DetailedReportWriter input, bool IsTIExcel)
        {
            _logger.Info("---------DeleteExcelFile()-- Starts ------------");

            try
            {
                string _addrPath = _Path + input.FTR_AddressID;

                if (input.FTR_ReportType == (int)ReportType.AcquisitionPlusTI && !IsTIExcel)
                {
                    input.FTR_ReportType = 1;
                }

                string TemplateFilePath = _IReportWriterService.GetExcelTemplateByReportType(input.FTR_ReportType, IsTIExcel);

                string FileName = string.Format("{0}_{1}", input.FTR_JobNumber, Path.GetFileName(TemplateFilePath));

                string FileCategory = IsTIExcel || input.FTR_ReportType == (int)ReportType.TenantImprovement ? "TIExcel" : "excel";

                string FilePath = string.Format("{0}/{1}/{2}", _addrPath, FileCategory, FileName);

                if (File.Exists(FilePath))
                    File.Delete(FilePath);

                return Request.CreateErrorResponse(HttpStatusCode.OK, "Success");
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------DeleteExcelFile()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                throw ex;
            }
        }

        [HttpPost]
        public async Task<HttpResponseMessage> SaveAndDownloadExcelUtility(DetailedReportWriter input)
        {
            _logger.Info("---------GenerateExcelUtility()-- Starts ------------");
            try
            {
                input.CreateFile = true;
                var result = _IReportWriterService.SaveExcelUtility(input);
                if (result != null)
                {
                    return Request.CreateResponse(HttpStatusCode.OK, result);
                }
                return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, "Error");
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------GenerateExcelUtility()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                throw ex;
            }
        }

        [HttpPost]
        public async Task<HttpResponseMessage> DownloadDefaultExcelFile(DetailedReportWriter input)
        {
            _logger.Info("---------DownloadDefaultExcelFile()-- Starts ------------");
            try
            {
                var result = _IReportWriterService.GetDefaultExcelFile(input);
                if (result != null)
                {
                    return Request.CreateResponse(HttpStatusCode.OK, result);
                }
                return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, "Error");
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------DownloadDefaultExcelFile()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                throw ex;
            }
        }

        [HttpPost]
        public async Task<HttpResponseMessage> SaveCostIndexFactorData(CostIndexFactor input)
        {
            _logger.Info("---------SaveCostIndexFactorData()-- Starts ------------");
            try
            {
                var result = _IReportWriterService.SaveCostIndexFactorData(input);
                if (result != 0)
                {
                    return Request.CreateResponse(HttpStatusCode.OK, result);
                }
                return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, "Error");
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------SaveCostIndexFactorData()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                throw ex;
            }
        }

        [HttpGet]
        public async Task<HttpResponseMessage> GetCostIndexFactor()
        {
            _logger.Info("---------GetCostIndexFactor()-- Starts ------------");
            try
            {
                var result = _IReportWriterService.GetCostIndexFactor();
                if (result != null)
                {
                    return Request.CreateResponse(HttpStatusCode.OK, result);
                }
                return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, "Error");
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------GetCostIndexFactor()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                throw ex;
            }
        }

        [HttpPost]
        public async Task<HttpResponseMessage> UploadPhotos(string AddressID, string FileCategory, string UploadedDate = "")
        {
            try
            {
                var httpRequest = HttpContext.Current.Request;

                string _addrPath = _Path + AddressID + "/" + FileCategory;

                if (!Directory.Exists(_addrPath))
                {
                    Directory.CreateDirectory(_addrPath);
                }

                Random rnd = new Random();

                var _file = httpRequest.Files[0];
                var _fileName = _file.FileName;

                string _extn = Path.GetExtension(_fileName);
                string _flNm = Path.GetFileNameWithoutExtension(_fileName);

                _flNm = Regex.Replace(_flNm, @"\s+", "");

                string _nwFlName = string.Format("{0}_{1}{2}"
                                                , _flNm
                                                , rnd.Next().ToString()
                                                , _extn);

                string _savePath = string.Format("{0}/{1}"
                                                , _addrPath
                                                , _nwFlName);

                _file.SaveAs(_savePath);

                string _destFileName = string.Format("{0}_{1}{2}"
                                                , _flNm
                                                , rnd.Next().ToString()
                                                , _extn);
                string _desti = string.Format("{0}/{1}"
                                                , _addrPath
                                                , _destFileName);

                string _destiFileName = "";
                string _imagePath = "";

                if (_extn == ".xls" || _extn == ".xlsx")
                {
                    _imagePath = string.Format("{0}{1}/{2}/{3}", _APILink, AddressID, FileCategory, _nwFlName);
                    _imagePath = _IReportWriterService.ReadValuesFromExcel(_savePath, _imagePath);
                    var _excelDetails = Newtonsoft.Json.JsonConvert.DeserializeAnonymousType(_imagePath, new { Error = string.Empty });
                    if (_excelDetails.Error == "Error")
                    {
                        File.Delete(_savePath);
                    }
                    // Return raw excel JSON — Angular code parses this directly via JSON.parse(Response)
                    return Request.CreateResponse(HttpStatusCode.OK, _imagePath);
                }
                else
                {
                    //if (_extn == ".pdf")
                    //{
                    //    _IReportWriterService.GhostscriptProcess(_savePath, _desti, "compress");
                    //}
                    //else
                    //{
                    //    //CompressImage(_savePath, _desti, 10);
                    //}

                    if (File.Exists(_desti))
                    {
                        _destiFileName = _destFileName;
                        File.Delete(_savePath);
                    }
                    else
                    {
                        _destiFileName = _nwFlName;
                    }
                    _imagePath = string.Format("{0}{1}/{2}/{3}", _APILink, AddressID, FileCategory, _destiFileName);
                }

                var _uploadDate = string.IsNullOrEmpty(UploadedDate) ? DateTime.Now.ToString("MM/dd/yyyy") : UploadedDate;
                return Request.CreateResponse(HttpStatusCode.OK, new { FilePath = _imagePath, UploadedDate = _uploadDate });
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------UploadPhotos()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, "Error");
            }
        }

        public bool CompressImage(string SourceFilePath, string DestFilePath, int quality)
        {
            try
            {
                string extn = Path.GetExtension(SourceFilePath).ToLower();

                ImageFormat _imgFormat = ImageFormat.Jpeg;

                using (Bitmap bmp1 = new Bitmap(SourceFilePath))
                {
                    //var imgInput = Image.FromFile(SourceFilePath);
                    //var imgFormat = imgInput.RawFormat;
                    ImageCodecInfo jpgEncoder = GetEncoder(_imgFormat);

                    Encoder QualityEncoder = Encoder.Quality;

                    EncoderParameters myEncoderParameters = new EncoderParameters(1);

                    EncoderParameter myEncoderParameter = new EncoderParameter(QualityEncoder, quality);

                    myEncoderParameters.Param[0] = myEncoderParameter;
                    bmp1.Save(DestFilePath, jpgEncoder, myEncoderParameters);
                    bmp1.Dispose();
                    return true;
                }
            }
            catch (Exception ex)
            {
                _logger.Error("Error occured in CompressImage. Error : " + ex);
                return false;
            }
        }

        private static ImageCodecInfo GetEncoder(ImageFormat format)
        {
            ImageCodecInfo[] codecs = ImageCodecInfo.GetImageDecoders();
            foreach (ImageCodecInfo codec in codecs)
            {
                if (codec.FormatID == format.Guid)
                {
                    return codec;
                }
            }
            return null;
        }

        [HttpGet]
        public HttpResponseMessage GetExcelOnlineUrl(int addressId, string excelFileName, string jobNumber = "")
        {
            _logger.Info(string.Format("---------GetExcelOnlineUrl()-- addressId={0} file={1} job={2}------------", addressId, excelFileName, jobNumber));
            try
            {
                string webUrl = _IReportWriterService.GetExcelOnlineUrl(addressId, excelFileName, jobNumber);
                if (!string.IsNullOrEmpty(webUrl))
                    return Request.CreateResponse(HttpStatusCode.OK, new { webUrl });
                return Request.CreateResponse(HttpStatusCode.OK, new { webUrl = (string)null, error = "Excel file not found or SharePoint upload failed." });
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------GetExcelOnlineUrl()------" + ex.Message + " Inner: " + ex.InnerException);
                return Request.CreateResponse(HttpStatusCode.OK, new { webUrl = (string)null, error = ex.Message });
            }
        }

        [HttpGet]
        public HttpResponseMessage SyncReportFromSharePoint(int addressId)
        {
            _logger.Info(string.Format("---------SyncReportFromSharePoint()-- addressId={0}------------", addressId));
            try
            {
                string html = _IReportWriterService.SyncReportFromSharePoint(addressId);
                if (!string.IsNullOrEmpty(html))
                    return Request.CreateResponse(HttpStatusCode.OK, new { html, success = true });
                return Request.CreateResponse(HttpStatusCode.OK, new { html = (string)null, success = false });
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------SyncReportFromSharePoint()------" + ex.Message);
                return Request.CreateResponse(HttpStatusCode.OK, new { html = (string)null, success = false });
            }
        }

        // Called by the "Save to App" button inside the SharePoint HTML — cross-origin from SharePoint
        [HttpPost]
        public HttpResponseMessage SaveSharePointEdit(int addressId)
        {
            try
            {
                string html = HttpContext.Current.Request.Form["html"];
                if (!string.IsNullOrEmpty(html))
                    _IReportWriterService.SaveSharePointEditHtml(addressId, html);

                var resp = Request.CreateResponse(HttpStatusCode.OK, new { success = true });
                resp.Headers.Add("Access-Control-Allow-Origin", "*");
                return resp;
            }
            catch (Exception ex)
            {
                _logger.Error("SaveSharePointEdit error: " + ex.Message);
                var resp = Request.CreateResponse(HttpStatusCode.OK, new { success = false });
                resp.Headers.Add("Access-Control-Allow-Origin", "*");
                return resp;
            }
        }

        // Polled by Angular — returns pending SharePoint edits and clears them
        [HttpGet]
        public HttpResponseMessage GetSharePointEdit(int addressId)
        {
            try
            {
                string html = _IReportWriterService.GetSharePointEditHtml(addressId);
                return Request.CreateResponse(HttpStatusCode.OK,
                    new { html, hasEdit = !string.IsNullOrEmpty(html) });
            }
            catch (Exception ex)
            {
                _logger.Error("GetSharePointEdit error: " + ex.Message);
                return Request.CreateResponse(HttpStatusCode.OK, new { html = (string)null, hasEdit = false });
            }
        }

        [HttpPost]
        public HttpResponseMessage UploadWordReportToSharePoint(int addressId, int userId)
        {
            _logger.Info(string.Format("---------UploadWordReportToSharePoint()-- addressId={0} userId={1}------------", addressId, userId));
            try
            {
                string[] urls = _IReportWriterService.UploadWordReportToSharePoint(addressId, userId);
                if (urls != null && urls.Length >= 2 && !string.IsNullOrEmpty(urls[1]))
                    return Request.CreateResponse(HttpStatusCode.OK, new {
                        embedUrl     = urls[0],
                        editUrl      = urls[1],
                        lastModified = urls.Length > 2 ? urls[2] : ""
                    });
                return Request.CreateResponse(HttpStatusCode.OK,
                    new { embedUrl = (string)null, editUrl = (string)null, lastModified = "",
                          error = "Word file upload returned no URLs. Check API logs for details." });
            }
            catch (Exception ex)
            {
                string msg = ex.Message + (ex.InnerException != null ? " | " + ex.InnerException.Message : "");
                _logger.Error("Error:------UploadWordReportToSharePoint()------" + msg);
                return Request.CreateResponse(HttpStatusCode.OK, new { embedUrl = (string)null, editUrl = (string)null, lastModified = "", error = msg });
            }
        }

        [HttpGet]
        public HttpResponseMessage CheckWordFileModified(int addressId)
        {
            try
            {
                string[] result = _IReportWriterService.CheckWordFileModified(addressId);
                return Request.CreateResponse(HttpStatusCode.OK, new {
                    modified     = result[0] == "true",
                    lastModified = result[1]
                });
            }
            catch (Exception ex)
            {
                _logger.Error("CheckWordFileModified error: " + ex.Message);
                return Request.CreateResponse(HttpStatusCode.OK, new { modified = false, lastModified = "" });
            }
        }

        [HttpPost]
        public HttpResponseMessage UploadReportToSharePoint(EditedContent editedInfo)
        {
            _logger.Info("---------UploadReportToSharePoint()-- Starts ------------");
            try
            {
                string webUrl = _IReportWriterService.UploadReportToSharePoint(editedInfo);
                if (!string.IsNullOrEmpty(webUrl))
                    return Request.CreateResponse(HttpStatusCode.OK, new { webUrl });
                return Request.CreateResponse(HttpStatusCode.OK, new { webUrl = (string)null, error = "Upload to SharePoint failed." });
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------UploadReportToSharePoint()------" + ex.Message);
                return Request.CreateResponse(HttpStatusCode.OK, new { webUrl = (string)null, error = ex.Message });
            }
        }

        [HttpGet]
        public HttpResponseMessage DeleteExcelFromSharePoint(int addressId, string excelFileName)
        {
            _logger.Info(string.Format("---------DeleteExcelFromSharePoint()-- addressId={0} file={1}------------", addressId, excelFileName));
            try
            {
                bool ok = _IReportWriterService.DeleteExcelFromSharePoint(addressId, excelFileName);
                return Request.CreateResponse(HttpStatusCode.OK, new { success = ok });
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------DeleteExcelFromSharePoint()------" + ex.Message);
                return Request.CreateResponse(HttpStatusCode.OK, new { success = false });
            }
        }

        [HttpGet]
        public HttpResponseMessage SyncExcelFromSharePoint(int addressId, string excelFileName)
        {
            _logger.Info(string.Format("---------SyncExcelFromSharePoint()-- addressId={0} file={1}------------", addressId, excelFileName));
            try
            {
                bool ok = _IReportWriterService.SyncExcelFromSharePoint(addressId, excelFileName);
                return Request.CreateResponse(HttpStatusCode.OK, new { success = ok });
            }
            catch (Exception ex)
            {
                _logger.Error("Error:------SyncExcelFromSharePoint()------" + ex.Message);
                return Request.CreateResponse(HttpStatusCode.OK, new { success = false });
            }
        }

    }
}
