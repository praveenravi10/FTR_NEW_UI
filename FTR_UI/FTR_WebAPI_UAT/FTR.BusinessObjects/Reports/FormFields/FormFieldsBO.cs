using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FTR.BusinessObjects
{
    public class FormFieldsBO
    {
        public string ClientInfo_ContactName { get; set; }
        public string ClientInfo_Company { get; set; }
        public string ClientInfo_MailingAddress { get; set; }
        public string ClientInfo_City { get; set; }
        public string ClientInfo_State { get; set; }
        public string ClientInfo_Zip { get; set; }
        public string PropertyInfo_PropertyAddress { get; set; }
        public string PropertyInfo_City { get; set; }
        public string PropertyInfo_State { get; set; }
        public int? PropertyInfo_Zip { get; set; }
        public string PropertyInfo_AditionalDescription { get; set; }
        public string OConnorInfo_PreparedBy { get; set; }
        public string OConnorInfo_PreparedByTitle { get; set; }
        public string OConnorInfo_Address { get; set; }
        public string OConnorInfo_City { get; set; }
        public string OConnorInfo_State { get; set; }
        public string OConnorInfo_Zip { get; set; }
        public string OConnorInfo_Phone { get; set; }
        public string OConnorInfo_ReportDate { get; set; }
        public decimal? Depreciable_DepreciableBasis { get; set; }
        public int? MonthBuilding { get; set; }
        public int? YearBuilding { get; set; }
        public decimal? YearStudyApplied { get; set; }
        public int? TaxRate { get; set; }
        public decimal? DiscountRate { get; set; }
        public decimal? CostSegregationStudyFee { get; set; }
        public decimal? Building { get; set; }
        public decimal? Flooring { get; set; }
        public decimal? NumberOf_ACtons { get; set; }
        public decimal? StorageAccessDoors { get; set; }
        public decimal? LandSquareFootage { get; set; }
        public decimal? EstimatedPercentOfLand { get; set; }
        public decimal? LandscapingSquareFootage { get; set; }
        public decimal? NumberOfStories { get; set; }
        public decimal? NumberOfUnitsWithAppliances { get; set; }
        public decimal? Tons_Of_AC { get; set; }
        public decimal? BonusDeprepreciationValue { get; set; }
        public bool chkBonusDepr { get; set; }
        public bool chkMidQuarter { get; set; }
        public bool chkCapitalGains { get; set; }
        public bool chkYield { get; set; }
        public decimal? PurchasePriceOfLand { get; set; }
        public decimal? SalesPriceOfLand { get; set; }
        public decimal? TotalSalesPrice { get; set; }
        public decimal? MonthOfSale { get; set; }
        public int? YearOfSale { get; set; }
        public string SalespriceOf_5YearProperty { get; set; }
        public string SalespriceOf_7YearProperty { get; set; }
        public string SalespriceOf_15YearProperty { get; set; }
        public string chkSpecifiedNPVInputsType { get; set; }
        public string Specified_NPV5years_Percent { get; set; }
        public string Specified_NPV7years_Percent { get; set; }
        public string Specified_NPV15years_Percent { get; set; }
        public string Specified_NPV5years { get; set; }
        public string Specified_NPV7years { get; set; }
        public string Specified_NPV15years { get; set; }
        public bool? IsADScalculation { get; set; }
        public decimal? CapRate { get; set; }
        public decimal? Projected_NOI { get; set; }
        public string PropertyType { get; set; }
        public string GeneratedDate { get; set; }
        public int? ReportId { get; set; }
        public int? UserID { get; set; }
        public bool IsActive { get; set; }
    }
}
