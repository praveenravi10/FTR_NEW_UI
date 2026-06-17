using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using log4net;
using System.Threading.Tasks;
using FTR.BusinessObjects;
using FTR.Ado.DataAccess;
using System.Configuration;
using System.Net.Mail;
using FTR.BusinessObjects.ReportWriter;

namespace FTR.BusinessServices
{
    public class ReportWriterService : IReportWriterService
    {
        private readonly ILog _logger;
        public readonly UnitOfWork _UnitOfWork;

        public ReportWriterService()
        {
            _UnitOfWork = new UnitOfWork();
            _logger = LogManager.GetLogger("ReportWriterService");
        }

        public int SaveDetailedReportWriter(DetailedReportWriter reportInfo)
        {
            return _UnitOfWork.ReportWriterRepository.SaveDetailedReportWriter(reportInfo);
        }

        public List<Salutation> GetAllSalutations()
        {
            return _UnitOfWork.ReportWriterRepository.GetAllSalutations();
        }

        public List<FloodZone> GetAllFloodZones()
        {
            return _UnitOfWork.ReportWriterRepository.GetAllFloodZones();
        }

        public List<Estate> GetAllEstates()
        {
            return _UnitOfWork.ReportWriterRepository.GetAllEstates();
        }

        public List<State> GetAllStates()
        {
            return _UnitOfWork.ReportWriterRepository.GetAllStates();
        }
        public List<AppraiserDetails> GetAppraiserState(string appraiserName)
        {
            return _UnitOfWork.ReportWriterRepository.GetAppraiserState(appraiserName);
        }
        public AppraiserDetails GetAppraiserDetails(string appraiserName, string appraiserState)
        {
            return _UnitOfWork.ReportWriterRepository.GetAppraiserDetails(appraiserName, appraiserState);
        }
        public OMSData GetClientInformationFromOMS(string ProposalId)
        {
            return _UnitOfWork.ReportWriterRepository.GetClientInformationFromOMS(ProposalId);
        }
        public List<PropertyType> GetAllPropertyTypes()
        {
            return _UnitOfWork.ReportWriterRepository.GetAllPropertyTypes();
        }
        public List<SalesPerson> GetAllSalesPersons()
        {
            return _UnitOfWork.ReportWriterRepository.GetAllSalesPersons();
        }
        public DetailedReportWriter GetDetailedReportWriter(DetailedReportWriter input)
        {
            return _UnitOfWork.ReportWriterRepository.GetDetailedReportWriter(input);
        }
        public List<BasicInformation> GetAllBasicInformation(string appraiserName, int state)
        {
            return _UnitOfWork.ReportWriterRepository.GetAllBasicInformation(appraiserName, state);
        }

        public string GenerateReport(ReportInput ReportInput)
        {
            return _UnitOfWork.ReportWriterRepository.GenerateReport(ReportInput);
        }

        public string PreviewReport(ReportInput ReportInput)
        {
            return _UnitOfWork.ReportWriterRepository.PreviewReport(ReportInput);
        }

        public string GenerateEditedReport(EditedContent ReportInput)
        {
            return _UnitOfWork.ReportWriterRepository.GenerateEditedReport(ReportInput);
        }

        public string DownloadEditedReport(EditedContent ReportInput)
        {
            return _UnitOfWork.ReportWriterRepository.DownloadEditedReport(ReportInput);
        }

        public int SaveAppraiserInformation(AppraiserInformation apprInfo)
        {
            return _UnitOfWork.ReportWriterRepository.SaveAppraiserInformation(apprInfo);
        }

        public UserDetails AuthenticateUser(UserDetails objUser)
        {
            return _UnitOfWork.ReportWriterRepository.AuthenticateUser(objUser);
        }

        public List<BasicInformation> GetAllAppraiserInformation()
        {
            return _UnitOfWork.ReportWriterRepository.GetAllAppraiserInformation();
        }

        public List<UserDetails> GetUserAccessDetails()
        {
            return _UnitOfWork.ReportWriterRepository.GetUserAccessDetails();
        }

        public int UpdateUserAccess(UserDetails usrDetail)
        {
            return _UnitOfWork.ReportWriterRepository.UpdateUserAccess(usrDetail);
        }

        public bool UpdateUserDetail(UserDetails usrDetail)
        {
            return _UnitOfWork.ReportWriterRepository.UpdateUserDetail(usrDetail);
        }

        public string CreateNewUser(UserDetails objUser)
        {
            return _UnitOfWork.ReportWriterRepository.CreateNewUser(objUser);
        }

        public DetailedReportWriter UploadExcelUtility(DetailedReportWriter input, bool IsTIExcel)
        {
            return _UnitOfWork.ReportWriterRepository.UploadExcelUtility(input, IsTIExcel);
        }

        public string ReplaceSpecialCharacters(string Input)
        {
            try
            {
                Input = Input.Replace(" ", "%20");
                Input = Input.Replace("!", "%21");
                Input = Input.Replace("“", "%22");
                Input = Input.Replace("#", "%23");
                Input = Input.Replace("$", "%24");
                Input = Input.Replace("%", "%25");
                Input = Input.Replace("&", "%26");
                Input = Input.Replace("‘", "%27");
                Input = Input.Replace("*", "%2A");
                Input = Input.Replace("+", "%2B");
                Input = Input.Replace(",", "%2C");
                Input = Input.Replace("/", "%2F");
                Input = Input.Replace("=", "%3D");
                Input = Input.Replace("?", "%3F");

                return Input;
            }
            catch (Exception ex)
            {
                _logger.Info(DateTime.Now.ToString() + "Error:------ReplaceSpecialCharacters()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                return Input;
            }
        }

        public string ReverseReplaceSpecialCharacters(string Input)
        {
            try
            {
                Input = Input.Replace("%20", " ");
                Input = Input.Replace("%21", "!");
                Input = Input.Replace("%22", "“");
                Input = Input.Replace("%23", "#");
                Input = Input.Replace("%24", "$");
                Input = Input.Replace("%25", "%");
                Input = Input.Replace("%26", "&");
                Input = Input.Replace("%27", "‘");
                Input = Input.Replace("%2A", "*");
                Input = Input.Replace("%2B", "+");
                Input = Input.Replace("%2C", ",");
                Input = Input.Replace("%2F", "/");
                Input = Input.Replace("%3D", "=");
                Input = Input.Replace("%3F", "?");

                return Input;
            }
            catch (Exception ex)
            {
                _logger.Info(DateTime.Now.ToString() + "Error:------ReplaceSpecialCharacters()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                return Input;
            }
        }

        public UserDetails ValidatePasswordResetLink(string Input)
        {
            _logger.Info(DateTime.Now.ToString() + "---------ValidatePasswordResetLink()-- Starts ------------");

            UserDetails usrDetail = new UserDetails();

            try
            {
                //Input = ReverseReplaceSpecialCharacters(Input);

                var res = EncryptDecryptService.DecryptString(Input);

                usrDetail.EmailId = res.Split('#')[0];

                usrDetail.UserID = Convert.ToInt32(res.Split('#')[1]);

                //DateTime dtTim = Convert.ToDateTime(res.Split('#')[2]);
                //int mins = Convert.ToInt32(ConfigurationManager.AppSettings["ResetPasswordLinkValidity"]);
                //if ((DateTime.Now.Subtract(dtTim)).TotalMinutes <= mins) {}

                usrDetail = _UnitOfWork.ReportWriterRepository.ValidateUser(usrDetail);
                usrDetail.Result = Status.Success;

                _logger.Info(DateTime.Now.ToString() + "---------ValidatePasswordResetLink()-- Ends ------------");
                return usrDetail;
            }
            catch (Exception ex)
            {
                _logger.Info(DateTime.Now.ToString() + "Error:------ValidatePasswordResetLink()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                UserDetails usrDetl = new UserDetails();
                usrDetl.Result = Status.LinkNotValid;
                return usrDetail;
            }
        }

        public Status ValidateEmailId(string EmailId, string baseUrl)
        {
            _logger.Info(DateTime.Now.ToString() + "---------ValidateEmailId()-- Starts ------------");

            MailMessage mail = new MailMessage();
            SmtpClient client = new SmtpClient();
            try
            {
                var objUserDetails = _UnitOfWork.ReportWriterRepository.ValidateEmailId(EmailId);
                if (objUserDetails != null)
                {
                    var EmailBody = ResetPasswordMailContent(objUserDetails, baseUrl);

                    EmailEntity emailEntity = new EmailEntity();
                    emailEntity.emailSender = ConfigurationManager.AppSettings["FTRFromMailID"].ToString();
                    emailEntity.emailSenderName = "POConnor";
                    emailEntity.emailRecipient = objUserDetails.EmailId;
                    emailEntity.emailSubject = "Password reset email";
                    emailEntity.emailMessage = EmailBody;
                    emailEntity.isBodyHtml = true;
                    emailEntity.UserName = ConfigurationManager.AppSettings["FTRSMTPUserName"].ToString();
                    emailEntity.Password = ConfigurationManager.AppSettings["FTRSMTPPassWord"].ToString();
                    //emailEntity.emailBcc = System.Configuration.ConfigurationManager.AppSettings["FTRBCCMailID"].ToString();
                    //emailEntity.emailCc = System.Configuration.ConfigurationManager.AppSettings["FTRBCCMailID"].ToString();

                    string ErrorMsg = string.Empty;

                    //SendGridEventsAPI.SDK.ResponseEntity _response = null;

                    Email eml = new Email();
                    //bool res = eml.SendEmail(emailEntity, out ErrorMsg, out _response);
                    bool res = eml.Send_Email(emailEntity, EmailBody);

                    if (res)
                    {
                        _logger.Info(DateTime.Now.ToString() + "---------ValidateEmailId()-- Ends -MailSentSuccessfully-----------");
                        return Status.MailSentSuccessfully;
                    }
                    else
                    {
                        _logger.Info(DateTime.Now.ToString() + "---------ValidateEmailId()-- Ends -MailSentFailed-----------");
                        return Status.MailSentFailed;
                    }
                }

                _logger.Info(DateTime.Now.ToString() + "---------ValidateEmailId()-- Ends -InvalidEmail-----------");
                return Status.InvalidEmail;
            }
            catch (Exception ex)
            {
                _logger.Info(DateTime.Now.ToString() + "Error:------ValidateEmailId()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                return Status.ErrorOccured;
            }
            finally
            {
                mail.Dispose();
            }
        }

        private string ResetPasswordMailContent(UserDetails userDetails, string baseUrl)
        {
            _logger.Info(DateTime.Now.ToString() + "---------ResetPasswordMailContent()-- Starts ------------");

            try
            {
                string parameters = userDetails.EmailId + "#" + userDetails.UserID;// + "#" + DateTime.Now;

                parameters = EncryptDecryptService.EncryptString(parameters);

                string Input = ReplaceSpecialCharacters(parameters);

                StringBuilder sb = new StringBuilder();

                string ResetLinkURL = ConfigurationManager.AppSettings["ResetLinkURL"].ToString();

                string resetLink = ResetLinkURL + "PasswordReset/" + Input;

                sb.Append("<html><body style=font-family:Calibri; font-size:11px;>");
                sb.Append("<p>");
                sb.Append("Hi " + userDetails.FirstName + " " + userDetails.LastName + ",<br><br>");
                sb.Append("&nbsp;&nbsp;&nbsp;&nbsp; Please click below link to reset your passsword.<br><br>");
                sb.Append("&nbsp;&nbsp;&nbsp;&nbsp; <a href='" + resetLink + "'>ftr.poconnor.com</a>");
                sb.Append("<br><br>");
                sb.Append("Thank You,<br>");
                sb.Append("O’Connor & Associates,<br>");
                sb.Append("2200 North Loop West, Suite 200,<br>");
                sb.Append("Houston, TX 77018<br>");
                sb.Append("(713) 290 9700 or Toll Free: 1 - 877 - 482 - 9288<br>");
                sb.Append("ftr@poconnor.com<br>");
                sb.Append("</p>");
                sb.Append("</body></html>");
                _logger.Info(DateTime.Now.ToString() + "---------ResetPasswordMailContent()-- Ends ------------");
                return sb.ToString();
            }
            catch (Exception ex)
            {
                _logger.Info(DateTime.Now.ToString() + "Error:------ResetPasswordMailContent()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                return null;
            }
        }

        public DetailedReportSummary GetDetailedReportSummary(int UserId)
        {
            return _UnitOfWork.ReportWriterRepository.GetDetailedReportSummary(UserId);
        }

        public int UpdateStatusInAddress(ReportInput input)
        {
            return _UnitOfWork.ReportWriterRepository.UpdateStatusInAddress(input);
        }

        public int UpdateDueDateInAddress(ReportInput input)
        {
            return _UnitOfWork.ReportWriterRepository.UpdateDueDateInAddress(input);
        }

        public int CreateDetailedReportAddress(DetailedReportWriter input)
        {
            return _UnitOfWork.ReportWriterRepository.CreateDetailedReportAddress(input);
        }

        public int DeleteDetailedReport(ReportInput input)
        {
            return _UnitOfWork.ReportWriterRepository.DeleteDetailedReport(input);
        }

        public List<Cities> GetCities(int stateID)
        {
            return _UnitOfWork.ReportWriterRepository.GetCities(stateID);
        }

        public string SaveExcelUtility(DetailedReportWriter input)
        {
            return _UnitOfWork.ReportWriterRepository.SaveExcelUtility(input, input.IsTIExcel);
        }

        public string GetDefaultExcelFile(DetailedReportWriter input)
        {
            return _UnitOfWork.ReportWriterRepository.GetDefaultExcelFile(input);
        }

        public List<UserDetails> GetSharedUsers(ReportInput input)
        {
            return _UnitOfWork.ReportWriterRepository.GetSharedUsers(input);
        }

        public int SaveSharedUsers(ReportInput input)
        {
            return _UnitOfWork.ReportWriterRepository.SaveSharedUsers(input);
        }

        public int SaveCostIndexFactorData(CostIndexFactor input)
        {
            return _UnitOfWork.ReportWriterRepository.SaveCostIndexFactorData(input);
        }

        public CostIndexFactor GetCostIndexFactor()
        {
            return _UnitOfWork.ReportWriterRepository.GetCostIndexFactor();
        }

        public void GhostscriptProcess(string source, string destination, string task)
        {
            _UnitOfWork.ReportWriterRepository.GhostscriptProcess(source, destination, task);
        }

        public string ReadValuesFromExcel(string ExcelPath, string ExcelUrlPath)
        {
            return _UnitOfWork.ReportWriterRepository.ReadValuesFromExcel(ExcelPath, ExcelUrlPath);
        }

        public string GetExcelTemplateByReportType(int? ReportTy, bool IsTI = false)
        {
            return _UnitOfWork.ReportWriterRepository.GetExcelTemplateByReportType(ReportTy, IsTI);
        }

        public List<State> GetStatebyCity(int stateId)
        {
            return _UnitOfWork.ReportWriterRepository.GetStatebyCity(stateId);
        }
        public List<Cities> GetAllCity(string cityname)
        {
            return _UnitOfWork.ReportWriterRepository.GetAllCity(cityname);
        }

        public string GetExcelOnlineUrl(int addressId, string excelFileName, string jobNumber = "")
        {
            return _UnitOfWork.ReportWriterRepository.GetExcelOnlineUrl(addressId, excelFileName, jobNumber);
        }

        public bool SyncExcelFromSharePoint(int addressId, string excelFileName)
        {
            return _UnitOfWork.ReportWriterRepository.SyncExcelFromSharePoint(addressId, excelFileName);
        }

        public bool DeleteExcelFromSharePoint(int addressId, string excelFileName)
        {
            return _UnitOfWork.ReportWriterRepository.DeleteExcelFromSharePoint(addressId, excelFileName);
        }

        public string UploadReportToSharePoint(EditedContent editedInfo)
        {
            return _UnitOfWork.ReportWriterRepository.UploadReportToSharePoint(editedInfo);
        }

        public string SyncReportFromSharePoint(int addressId)
        {
            return _UnitOfWork.ReportWriterRepository.SyncReportFromSharePoint(addressId);
        }

        public string[] UploadWordReportToSharePoint(int addressId, int userId)
        {
            return _UnitOfWork.ReportWriterRepository.UploadWordReportToSharePoint(addressId, userId);
        }

        public string[] CheckWordFileModified(int addressId)
        {
            return _UnitOfWork.ReportWriterRepository.CheckWordFileModified(addressId);
        }

        public void SaveSharePointEditHtml(int addressId, string html)
        {
            _UnitOfWork.ReportWriterRepository.SaveSharePointEditHtml(addressId, html);
        }

        public string GetSharePointEditHtml(int addressId)
        {
            return _UnitOfWork.ReportWriterRepository.GetSharePointEditHtml(addressId);
        }
    }
}
