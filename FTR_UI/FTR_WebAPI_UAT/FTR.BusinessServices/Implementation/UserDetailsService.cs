using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using FTR.BusinessObjects;
using FTR.Ado.DataAccess;
using System.Net.Mail;
using System.Configuration;
using System.Net.Mime;
using System.IO;

namespace FTR.BusinessServices
{
    public class UserDetailsService : IUserDetailsService
    {
        public readonly UnitOfWork _UnitOfWork;
        public UserDetailsService()
        {
            _UnitOfWork = new UnitOfWork();
        }

        public UserDetailsBO AuthenticateUser(UserDetailsBO objUser)
        {
            return _UnitOfWork.UserDetailsRepocitory.AuthenticateUser(objUser);
        }

        public string User_InsertUpdate(UserDetailsBO objUserDetails)
        {
            return _UnitOfWork.UserDetailsRepocitory.User_InsertUpdate(objUserDetails);
        }

        public List<UserDetailsBO> GetUsers(int? UserID)
        {
            return _UnitOfWork.UserDetailsRepocitory.GetUsers(UserID);
        }

        public bool DeleteUser(int UserID)
        {
            return _UnitOfWork.UserDetailsRepocitory.DeleteUser(UserID);
        }

        public CountyDetailsBO GetCountryDetails()
        {
            return _UnitOfWork.UserDetailsRepocitory.GetCountryDetails();
        }

        public bool ValidateForgotPasssword(string EMailID, string baseUrl)
        {
            MailMessage mail = new MailMessage();
            SmtpClient client = new SmtpClient();
            try
            {
                var objUserDetails = _UnitOfWork.UserDetailsRepocitory.ValidateForgotPasssword(EMailID);
                if (objUserDetails != null)
                {
                    var Email = LoadMailDetails(objUserDetails, baseUrl);

                    mail.From = new MailAddress(Email.EmailFrom);
                    mail.To.Add(Email.EmailTo);

                    mail.Subject = Email.EmailSubject;
                    AlternateView avHtml = AlternateView.CreateAlternateViewFromString(Email.EmailBody, null, MediaTypeNames.Text.Html);
                    mail.AlternateViews.Add(avHtml);
                    mail.IsBodyHtml = true;
                    
                    client.Host = Email.SMTP_Host;
                    client.Port = Email.SMTP_Port;
                    client.Credentials = new System.Net.NetworkCredential(Email.SMTP_UserName, Email.SMTP_PassWord);
                    client.Send(mail);
                    return true;
                }
                return false;
            }
            catch (Exception ex)
            {
                throw;
            }
            finally
            {
                mail.Dispose();
            }
        }

        private EmailDetailsBO LoadMailDetails(UserDetailsBO objUserDetails, string baseUrl)
        {
            EmailDetailsBO objEmail = new EmailDetailsBO();
            string Parameter = "";
            try
            {
                objEmail.EmailFrom = ConfigurationManager.AppSettings["EmailFrom"];
                objEmail.EmailTo = objUserDetails.Email;
                objEmail.EmailSubject = "Federal Tax Reduction Advisor";

                Parameter = objUserDetails.Email + ":" + objUserDetails.UserID;
                Parameter = EncryptDecryptService.EncryptString(Parameter);

                StringBuilder sb = new StringBuilder();
                sb.Append("<html><body style=font-family:Calibri; font-size:11px;>");
                sb.Append("<p>");
                sb.Append("Hi " + objUserDetails.UserName + ",<br>");
                sb.Append("&nbsp;&nbsp;&nbsp;&nbsp; Please click below link to reset your passsword<br>");
                sb.Append("<br>");
                sb.Append("<a href='ftr.poconnor.com/ResetPassword/" + Parameter + "'>ftr.poconnor.com</a>");
                sb.Append("<br>");
                sb.Append("<br>");
                sb.Append("Thank You,<br>");
                sb.Append("O’Connor & Associates,<br>");
                sb.Append("2200 North Loop West, Suite 200,<br>");
                sb.Append("Houston, TX 77018<br>");
                sb.Append("(713) 290 9700 or Toll Free: 1 - 877 - 482 - 9288<br>");
                sb.Append("ftr@poconnor.com<br>");
                sb.Append("</p>");
                sb.Append("</body></html>");
                objEmail.EmailBody = sb.ToString();

                objEmail.SMTP_Host = ConfigurationManager.AppSettings["SMTPHostFalconide"];
                objEmail.SMTP_Port = Convert.ToInt32(ConfigurationManager.AppSettings["SMTPPort"]);
                objEmail.SMTP_UserName = ConfigurationManager.AppSettings["SMTPUserName"];
                objEmail.SMTP_PassWord = ConfigurationManager.AppSettings["SMTPPassWord"];
                return objEmail;
            }
            catch (Exception ex)
            {
                return null;
                //throw ex;
            }
        }

        public UserDetailsBO CheckResetPasswordFromLink(string EncryptedParameter)
        {
            UserDetailsBO objUser = new UserDetailsBO();
            try
            {
                string value = EncryptDecryptService.DecryptString(EncryptedParameter + "=");
                var arr = value.Split(':');
                objUser.Email = arr[0];
                objUser.UserID = Convert.ToInt32(arr[1]);
                return _UnitOfWork.UserDetailsRepocitory.CheckResetPasswordFromLink(objUser);
            }
            catch (Exception ex)
            {
                return null;
                //throw;
            }
        }

        public List<FormFieldsBO> GetMailingAddresses(string searchText, string filterBy)
        {
            try
            {
                return _UnitOfWork.UserDetailsRepocitory.GetMailingAddresses(searchText, filterBy);
            }
            catch (Exception ex)
            {
                return null;
            }
        }
    }
}
