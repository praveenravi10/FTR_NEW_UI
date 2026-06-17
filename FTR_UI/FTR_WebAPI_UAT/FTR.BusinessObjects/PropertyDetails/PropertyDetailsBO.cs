using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FTR.BusinessObjects
{
    public class PropertyDetailsBO
    {
        public int? PropertyId { get; set; }
        public int? ClientID { get; set; }
        public string PropertyAddress { get; set; }
        public int? PropertyStateID { get; set; }
        public int? PropertyCityID { get; set; }
        public int? PropertyZip { get; set; }
        public string PropertyDescription { get; set; }
        public int? CreatedBy { get; set; }
        public string QueryType { get; set; }

        public string Password { get; set; }
        public string UserName { get; set; }

        public bool? IsActive { get; set; }

        public string PropertyState { get; set; }
        public string PropertyCity { get; set; }
    }
}
