using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FTR.BusinessObjects
{
    public class AppraiserInformation
    {
        public int UserID { get; set; }
        public int AddressID { get; set; }
        public int AppraiserID { get; set; }
        public string AppraiserName { get; set; }
        public string LicenseNumber { get; set; }
        public string AppraiserTitle { get; set; }
        public string ExpiryDate { get; set; }
        public string State { get; set; }
        public string AppraiserLicense { get; set; }
        public string AppraiserLicenseName { get; set; }
        public string AppraiserSignature { get; set; }
        public string AppraiserSignatureName { get; set; }
    }
}
