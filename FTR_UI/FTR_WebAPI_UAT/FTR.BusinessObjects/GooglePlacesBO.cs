using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FTR.BusinessObjects
{
    public class GooglePlacesBO
    {
        public string PropertyAddress_Full { get; set; }
        public string PropertyAddress { get; set; }
        public string City { get; set; }
        public string State { get; set; }
        public string Zip { get; set; }
        public bool IsFromTaxRoll { get; set; }
        public string CadCode { get; set; }
    }
}
