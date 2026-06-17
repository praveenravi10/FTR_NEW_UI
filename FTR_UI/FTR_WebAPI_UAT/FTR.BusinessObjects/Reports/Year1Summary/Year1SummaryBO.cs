using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FTR.BusinessObjects
{
    public class Year1SummaryBO
    {
        public Year1SummaryBO()
        {
            Year1SummaryList = new List<Year1Summary_ListBO>();
        }

        public List<Year1Summary_ListBO> Year1SummaryList { get; set; }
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
        public string PropertyType { get; set; }
        public decimal? Total_Improvements { get; set; }
        public decimal? _5YearAssets { get; set; }
        public decimal? _7YearAssets { get; set; }
        public decimal? _15YearAssets { get; set; }
        public int? _MaxYearAssets { get; set; }
        public int? StartingMonth { get; set; }
        public int? StartingYear { get; set; }
        public int? EndingYear { get; set; }
        public int? NumberOfYears { get; set; }
        public bool AdvisorFlag { get; set; }
        public bool BonusDepFlag { get; set; }
        public bool MidQuatFlag { get; set; }

        //ADS
        public decimal? _9YearAssets { get; set; }
        public decimal? _12YearAssets { get; set; }
        public decimal? _20YearAssets { get; set; }
    }
}
