using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FTR.BusinessObjects
{
    public class EventLogBO
    {
        public long ID { get; set; }
        public DateTime Date { get; set; }
        public string HostName { get; set; }
        public string ProjectName { get; set; }
        public int UserID { get; set; }
        public string WebMethodName { get; set; }
        public string APIMethodName { get; set; }
        public string Description { get; set; }
        public string ExceptionMessage { get; set; }
        public string InnerException { get; set; }
        public string ExceptionData { get; set; }

        
        public bool IsOnlyTextLog { get; set; }
    }
}
