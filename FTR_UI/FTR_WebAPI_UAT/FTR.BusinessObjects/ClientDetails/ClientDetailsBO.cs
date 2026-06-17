using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FTR.BusinessObjects
{
    public class ClientDetailsBO
    {
        public int? ClientID { get; set; }
        public string ClientName { get; set; }
        public string ClientCompany { get; set; }
        public string ClientAddress { get; set; }
        public int? ClientCityID { get; set; }
        public int? ClientStateID { get; set; }
        public string ClientCity { get; set; }
        public string ClientState { get; set; }
        public int? ClientZip { get; set; }
        public bool? IsActive { get; set; }
        public DateTime? CreatedOn { get; set; }
        public int? CreatedBy { get; set; }
        public int? ModifiedBy { get; set; }
        public DateTime? ModifiedOn { get; set; }
        public int? UserID { get; set; }
        public string QueryType { get; set; }
    }
}