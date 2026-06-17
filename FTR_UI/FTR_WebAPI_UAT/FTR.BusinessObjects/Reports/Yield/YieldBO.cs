using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FTR.BusinessObjects
{
    public class YieldBO
    {
        public YieldBO()
        {
            YieldList = new List<Yield_ListBO>();
        }

        public List<Yield_ListBO> YieldList { get; set; }
        public string Lt_CompanyName { get; set; }
        public string Lt_Address { get; set; }
        public string Lt_City { get; set; }
        public string Lt_State { get; set; }
        public string Lt_Zip { get; set; }
        public string Lt_PhoneNo { get; set; }
        public string Date { get; set; }
        public string Rt_PreparedFor_Name { get; set; }
        public string Rt_PreparedFor_Company { get; set; }
        public string Rt_Property_Address { get; set; }
        public string Rt_Property_State { get; set; }
        public string Rt_Property_Extra { get; set; }
        public string Rt_PreparedBy_Name { get; set; }

        public decimal? PurchasePrice { get; set; }
        public decimal? CapRate { get; set; }
        public decimal? NetOperatingIncome { get; set; }
        public int? TaxYear { get; set; }
        public decimal? PercentageIncreaseInYield { get; set; }
        public decimal? DollarIncreaseInYield { get; set; }
    }
}
