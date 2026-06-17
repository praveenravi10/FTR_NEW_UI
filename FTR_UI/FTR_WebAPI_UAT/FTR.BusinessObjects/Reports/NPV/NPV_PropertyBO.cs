using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FTR.BusinessObjects
{
    public class NPV_PropertyBO
    {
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
        public decimal? Month_Of_Purchase { get; set; }
        public int? Year_Of_Purchase { get; set; }
        public int? Year_Study_Applied { get; set; }
        public int? Cost_Segregation_Study_Fee { get; set; }
        public decimal? After_Tax_Cost_Of_Study { get; set; }
        public decimal? _5yrs_200Percent_DB_Depreciation { get; set; }
        public decimal? _7yrs_200Percent_DB_Depreciation { get; set; }
        public decimal? _15yrs_200Percent_DB_Depreciation { get; set; }
        public decimal? _Max_yrs_200Percent_DB_Depreciation { get; set; }
        public decimal? Depreciable_Basis { get; set; }
        public string DiscountRate { get; set; }
        public string TaxRate { get; set; }
        public string PropertyType { get; set; }
        public decimal? Cumulative_TaxSavings_1stTaxYear { get; set; }
        public decimal? Cumulative_TaxSavings_5TaxYears { get; set; }
        public string Benefit_CostRatio_1stTaxYear { get; set; }
        public string Benefit_CostRatio_5TaxYears { get; set; }
        public decimal? Depreciation_Max_Year { get; set; }
        public bool AdvisorFlag { get; set; }
        public bool BonusDepFlag { get; set; }
        public bool MidQuatFlag { get; set; }

        //ADS
        public decimal? _9yrs_200Percent_DB_Depreciation { get; set; }
        public decimal? _12yrs_200Percent_DB_Depreciation { get; set; }
        public decimal? _20yrs_200Percent_DB_Depreciation { get; set; }
    }
}
