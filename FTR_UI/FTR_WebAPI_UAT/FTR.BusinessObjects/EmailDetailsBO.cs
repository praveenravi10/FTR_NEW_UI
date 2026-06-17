using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FTR.BusinessObjects
{
    public class EmailDetailsBO
    {
        public string EmailFrom { get; set; }
        public string EmailTo { get; set; }
        public string EmailSubject { get; set; }
        public string EmailBody { get; set; }
        public string SMTP_Host { get; set; }
        public int SMTP_Port { get; set; }
        public string SMTP_UserName { get; set; }
        public string SMTP_PassWord { get; set; }
    }
}
