using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FTR.BusinessObjects
{
    public class PrelimCoverBO
    {
        public string Date { get; set; }
        public string Lt_ContactName { get; set; }
        public string Lt_CompanyName { get; set; }
        public string Lt_Address { get; set; }
        public string Lt_City { get; set; }
        public string Lt_State { get; set; }
        public string Lt_Zip { get; set; }
        public string Lt_PhoneNo { get; set; }
        public string PropertyAddress { get; set; }
        public string BodyText_First { get; set; }
        public string BodyText_Mid { get; set; }
        public string BodyText_Last { get; set; }
        public decimal? Original_Deprecialble_Cost { get; set; }
        public decimal? Reallocation_Deprecialble_Cost_5Year { get; set; }
        public decimal? Reallocation_Deprecialble_Cost_7Year { get; set; }
        public decimal? Reallocation_Deprecialble_Cost_MaxYear { get; set; }
        public decimal? Reallocation_Deprecialble_Cost_15Year { get; set; }
        public int? TaxYear { get; set; }
        public decimal? Increased_Depreciation { get; set; }
        public decimal? ImpactOfCostSegregation { get; set; }
        public string PreparedBy { get; set; }
        public string PreparedByTitle { get; set; }

        //ADS
        public decimal? Reallocation_Deprecialble_Cost_9Year { get; set; }
        public decimal? Reallocation_Deprecialble_Cost_12Year { get; set; }
        public decimal? Reallocation_Deprecialble_Cost_20Year { get; set; }
    }
}
