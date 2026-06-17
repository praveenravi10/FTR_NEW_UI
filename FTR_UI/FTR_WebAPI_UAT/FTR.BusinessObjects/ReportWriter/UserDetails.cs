using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FTR.BusinessObjects
{
    public class UserDetails
    {
        public int UserID { get; set; }
        public string UserName { get; set; }
        public string FirstName { get; set; }
        public string LastName { get; set; }
        public string Password { get; set; }
        public string EmailId { get; set; }
        public string Designation { get; set; }
        //public bool? AccessToDetailedReportWriter { get; set; }
        //public bool? AccessToPreliminaryReportWriter { get; set; }
        public bool? IsActive { get; set; }
        public string ProfilePic { get; set; }
        public string ProfilePicName { get; set; }
        public string SignatureCopy { get; set; }
        public string SignatureCopyName { get; set; }
        public string UserType { get; set; }
        public string PageType { get; set; }
        public string SlNo { get; set; }
        public string IsShared { get; set; }
        public Status Result { get; set; }
    }
}
