using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FTR.BusinessObjects
{
    public class UserDetailsBO
    {
        public int? UserID { get; set; }
        public string UserName { get; set; }
        public string Password { get; set; }
        public string Name { get; set; }
        public string Email { get; set; }
        public string PhoneNumber { get; set; }
        public DateTime? DateofBirth { get; set; }
        public string Address { get; set; }
        public int? StateID { get; set; }
        public int? CityID { get; set; }
        public int? Zip { get; set; }
        public bool? IsActive { get; set; }
        public string CreatedBy { get; set; }
        public DateTime? CreatedOn { get; set; }
        public string ModifiedBy { get; set; }
        public DateTime? ModifiedOn { get; set; }


        public string QueryType { get; set; }
        public string ChangedBy { get; set; }


        public string State { get; set; }
        public string City { get; set; }
    }
}
