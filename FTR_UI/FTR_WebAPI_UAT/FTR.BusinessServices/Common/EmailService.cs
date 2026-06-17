//using DisasterSurveyService;
using System;
using System.Collections.Generic;
using System.Configuration;
using System.Linq;
using System.Net;
using System.Net.Mail;
using System.Net.Mime;
using System.Text;
using System.Threading.Tasks;

namespace FTR.BusinessServices
{
    public class Email
    {
        private static readonly string IsUseSendGridEventsAPI = ConfigurationManager.AppSettings["IsUseSendGridEventsAPI"];

        public bool SendEmail(EmailEntity eMail, out string errorMessage, out SendGridEventsAPI.SDK.ResponseEntity _response, bool isExternal = false)
        {
            _response = null;
            if (Convert.ToBoolean(IsUseSendGridEventsAPI) == false)
                return SendEmail_STMP(eMail, out errorMessage, isExternal);
            else
                return SendEmail_SDK(eMail, out errorMessage, out _response, isExternal);
        }

        public bool SendEmail_STMP(EmailEntity eMail, out string errorMessage, bool isExternal = false)
        {
            MailMessage mail = new MailMessage();
            errorMessage = string.Empty;
            try
            {
                if (!string.IsNullOrEmpty(eMail.emailSender))
                {
                    mail.From = new MailAddress(eMail.emailSender, eMail.emailSenderName);
                }
                else
                {
                    errorMessage = "The Sender Address can't be empty.";
                    return false;
                }

                if (!string.IsNullOrEmpty(eMail.emailRecipient))
                {
                    if (eMail.emailRecipient.Contains(";"))
                    {
                        string[] str = eMail.emailRecipient.Split(';');
                        for (int i = 0; i < str.Length; i++)
                        {
                            if (str[i] != string.Empty)
                            {
                                mail.To.Add(str[i]);
                            }
                        }
                    }
                    else
                    {
                        mail.To.Add(eMail.emailRecipient);
                    }
                }
                else
                {
                    errorMessage = "Recipient address can't be empty.";
                    return false;
                }

                if (!string.IsNullOrEmpty(eMail.emailBcc))
                {
                    if (eMail.emailBcc.Contains(";"))
                    {
                        string[] str = eMail.emailBcc.Split(';');
                        for (int i = 0; i < str.Length; i++)
                        {
                            if (str[i].Trim() != string.Empty)
                            {
                                mail.Bcc.Add(str[i].Trim());
                            }
                        }
                    }
                    else
                    {
                        mail.Bcc.Add(eMail.emailBcc);
                    }
                }

                if (!string.IsNullOrEmpty(eMail.emailCc))
                {
                    if (eMail.emailCc.Contains(";"))
                    {
                        string[] str = eMail.emailCc.Split(';');
                        for (int i = 0; i < str.Length; i++)
                        {
                            if (str[i].Trim() != string.Empty)
                            {
                                mail.CC.Add(str[i].Trim());
                            }
                        }
                    }
                    else
                    {
                        mail.CC.Add(eMail.emailCc);
                    }
                }

                if (!string.IsNullOrEmpty(eMail.emailSubject))
                {
                    mail.Subject = eMail.emailSubject;
                }
                else
                {
                    errorMessage = "The Subject can't be empty.";
                    return false;
                }

                if (!string.IsNullOrEmpty(eMail.emailMessage))
                {
                    mail.Body = eMail.emailMessage;
                }
                else
                {
                    errorMessage = "The Body can't be empty.";
                    return false;
                }

                mail.Subject = eMail.emailSubject;
                mail.Body = eMail.emailMessage;
                mail.IsBodyHtml = eMail.isBodyHtml;
                mail.Priority = eMail.emailPriority;

                if (eMail.attachmentFiles != null)
                {
                    foreach (string attachment in eMail.attachmentFiles)
                    {
                        mail.Attachments.Add(new Attachment(attachment, MediaTypeNames.Application.Octet));
                    }
                }
                if (eMail.InlineAttachements != null)
                {
                    foreach (Attachment attachment in eMail.InlineAttachements)
                    {
                        mail.Attachments.Add(attachment);
                    }
                }

                //The below two line will enable the Read receipt from Receipients uncommented by madha.v
                mail.DeliveryNotificationOptions = DeliveryNotificationOptions.OnFailure | DeliveryNotificationOptions.OnSuccess | DeliveryNotificationOptions.Delay;
                if (eMail.DispositionNotificationTo != null)
                {
                    mail.Headers.Add("Disposition-Notification-To", eMail.DispositionNotificationTo);
                }

                SmtpClient client = new SmtpClient();
                if (isExternal)
                {
                    client.Host = ConfigurationManager.AppSettings["SMTPHostExternal"];
                    if (ConfigurationManager.AppSettings["SMTPPortExternal"] != null)
                    {
                        client.Port = Convert.ToInt32(ConfigurationManager.AppSettings["SMTPPortExternal"]);
                    }

                    if (ConfigurationManager.AppSettings["SMTPUserNameExternal"] != null && ConfigurationManager.AppSettings["SMTPPassWordExternal"] != null)
                    {
                        client.Credentials = new System.Net.NetworkCredential(ConfigurationManager.AppSettings["SMTPUserNameExternal"], ConfigurationManager.AppSettings["SMTPPassWordExternal"]);

                        if (ConfigurationManager.AppSettings["FromMailID"] != null)
                        {
                            mail.From = new MailAddress(ConfigurationManager.AppSettings["FromMailID"]);
                        }

                    }
                }
                else
                {
                    client.Host = ConfigurationManager.AppSettings["FTRSMTPHost"];
                    if (ConfigurationManager.AppSettings["FTRSMTPPort"] != null)
                    {
                        client.Port = Convert.ToInt32(ConfigurationManager.AppSettings["FTRSMTPPort"]);
                    }

                    if (ConfigurationManager.AppSettings["FTRSMTPUserName"] != null && ConfigurationManager.AppSettings["FTRSMTPPassWord"] != null)
                    {
                        client.Credentials = new System.Net.NetworkCredential(ConfigurationManager.AppSettings["FTRSMTPUserName"], ConfigurationManager.AppSettings["FTRSMTPPassWord"]);

                        if (ConfigurationManager.AppSettings["FTRFromMailID"] != null)
                        {
                            mail.From = new MailAddress(ConfigurationManager.AppSettings["FTRFromMailID"]);
                        }
                    }
                }


                client.Send(mail);
                mail.Dispose();
                if (eMail.attachmentFiles != null && eMail.attachmentFiles.Count > 0)
                {
                    eMail.attachmentFiles.Clear();
                }

                if (eMail.InlineAttachements != null && eMail.InlineAttachements.Count > 0)
                {
                    eMail.InlineAttachements.Clear();
                }

                return true;
            }
            catch (Exception ex)
            {
                //Logger.WriteErrorLog(ex);
                mail.Dispose();
                return false;

            }
        }

        public bool SendEmail_SDK(EmailEntity eMail, out string errorMessage, out SendGridEventsAPI.SDK.ResponseEntity _response, bool isExternal = false)
        {
            _response = null;
            errorMessage = string.Empty;
            SendGridEventsAPI.SDK.EmailEntity _entity = new SendGridEventsAPI.SDK.EmailEntity();
            try
            {
                _entity.FromEmail = eMail.emailSender;
                _entity.FromEmailName = eMail.emailSenderName;
                _entity.ToEmail = new List<string>();
                if (!string.IsNullOrEmpty(eMail.emailRecipient))
                {
                    if (eMail.emailRecipient.Contains(";"))
                    {
                        string[] str = eMail.emailRecipient.Split(';');
                        for (int i = 0; i < str.Length; i++)
                        {
                            if (str[i] != string.Empty)
                            {
                                _entity.ToEmail.Add(str[i]);
                            }
                        }
                    }
                    else
                    {
                        _entity.ToEmail.Add(eMail.emailRecipient);
                    }
                }

                if (!string.IsNullOrEmpty(eMail.emailBcc))
                {
                    _entity.Bccs = new List<string>();
                    if (eMail.emailBcc.Contains(";"))
                    {
                        string[] str = eMail.emailBcc.Split(';');
                        for (int i = 0; i < str.Length; i++)
                        {
                            if (str[i].Trim() != string.Empty)
                            {
                                _entity.Bccs.Add(str[i].Trim());
                            }
                        }
                    }
                    else
                    {
                        _entity.Bccs.Add(eMail.emailBcc);
                    }
                }

                if (!string.IsNullOrEmpty(eMail.emailCc))
                {
                    _entity.Ccs = new List<string>();
                    if (eMail.emailCc.Contains(";"))
                    {
                        string[] str = eMail.emailCc.Split(';');
                        for (int i = 0; i < str.Length; i++)
                        {
                            if (str[i].Trim() != string.Empty)
                            {
                                _entity.Ccs.Add(str[i].Trim());
                            }
                        }
                    }
                    else
                    {
                        _entity.Ccs.Add(eMail.emailCc);
                    }
                }

                _entity.Subject = eMail.emailSubject;
                _entity.BodyContent = eMail.emailMessage;
                _entity.IsHtmlBodyContent = eMail.isBodyHtml;
                _entity.MailPriority = (SendGridEventsAPI.SDK.MailPriority)((int)eMail.emailPriority);

                if (eMail.attachmentFiles != null)
                {
                    _entity.Attachments = new List<string>();
                    foreach (string attachment in eMail.attachmentFiles)
                    {
                        _entity.Attachments.Add(attachment);
                    }
                }

                _entity.Attachments = new List<string>();
                _entity.AttachmentsData = new List<IDictionary<string, object>>();

                _response = SendGridEventsAPI.SDK.ApiEevents.SendMail(_entity);
                return true;
            }
            catch (Exception ex)
            {
                //Logger.WriteErrorLog(ex);
                errorMessage = ex.Message;
                return false;
            }
        }

        public bool Send_Email(EmailEntity objEmail, string EmailBody)
        {
            try
            {
                MailMessage message = new MailMessage();
                SmtpClient smtp = new SmtpClient();
                message.From = new MailAddress(objEmail.emailSender);
                message.To.Add(new MailAddress(objEmail.emailRecipient));
                message.Subject = objEmail.emailSubject;
                message.IsBodyHtml = true; //to make message body as html  
                message.Body = EmailBody;
                smtp.Port = Convert.ToInt32(ConfigurationManager.AppSettings["FTRSMTPPort"]);
                smtp.Host = ConfigurationManager.AppSettings["FTRSMTPHost"];
                smtp.EnableSsl = true;
                smtp.UseDefaultCredentials = false;
                smtp.Credentials = new NetworkCredential(objEmail.UserName, objEmail.Password);
                smtp.DeliveryMethod = SmtpDeliveryMethod.Network;
                smtp.Send(message);
                smtp.Dispose();
                return true;
            }
            catch (Exception ex)
            {
                return false;
            }
        }
    }

    public class EmailEntity
    {
        public List<string> attachmentFiles { get; set; }
        public string DispositionNotificationTo { get; set; }
        public string emailBcc { get; set; }
        public string emailCc { get; set; }
        public string emailEncoding { get; set; }
        public string emailMessage { get; set; }
        public MailPriority emailPriority { get; set; }
        public string emailRecipient { get; set; }
        public string emailSender { get; set; }
        public string emailSenderName { get; set; }
        public string emailSubject { get; set; }
        public bool isBodyHtml { get; set; }
        public string Password { get; set; }
        public string UserName { get; set; }
        public List<Attachment> InlineAttachements { get; set; }

        public int Id { get; set; }
    }
}
