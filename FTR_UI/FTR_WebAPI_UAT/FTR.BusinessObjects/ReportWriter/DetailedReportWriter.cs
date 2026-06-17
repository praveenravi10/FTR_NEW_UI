using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FTR.BusinessObjects
{
    public class DetailedReportWriter
    {
        public int FTR_ID { get; set; }
        public int FTR_UserID { get; set; }
        public int FTR_AddressID { get; set; }
        public string FTR_JobNumber { get; set; }
        public string FTR_DateOfReport { get; set; }
        public string FTR_DateofSiteVisit { get; set; }
        public string FTR_EffectiveDates { get; set; }
        public string FTR_PrimaryEffectiveDate { get; set; }
        public string FTR_InvoiceEngagementLetter { get; set; }
        public string FTR_InvoiceEngagementLetterName { get; set; }
        public string EffectiveDate { get; set; }
        public int? FTR_ReportFormat { get; set; }
        public int? FTR_ReportType { get; set; }
        public int? FTR_TIYear { get; set; }
        public string HostingFilePath { get; set; }

        public int? FTR_Salution01 { get; set; }
        public string FTR_SalutationName01 { get; set; }
        public string FTR_FirstName01 { get; set; }
        public string FTR_LastName01 { get; set; }
        public int? FTR_Salution02 { get; set; }
        public string FTR_SalutationName02 { get; set; }
        public string FTR_FirstName02 { get; set; }
        public string FTR_LastName02 { get; set; }
        public string FTR_Company { get; set; }
        public string FTR_Address { get; set; }
        public int? FTR_City { get; set; }
        public int? FTR_State { get; set; }
        public string FTR_ClientStateName { get; set; }
        public string FTR_ClientCityName { get; set; }
        public int? FTR_Zip { get; set; }
        public string FTR_PointofContact { get; set; }
        public string FTR_PointofContactAccompanied { get; set; }
        public string ClientName1 { get; set; }
        public string ClientName2 { get; set; }
        public string ClientFullAddress { get; set; }
        public string PhysicalStateCityZip { get; set; }
        public string FTR_SalesPerson { get; set; }
        public string FTR_ProposalID { get; set; }
        public string FTR_NewProposalID { get; set; }

        public string FTR_Appraiser { get; set; }
        public string FTR_AppraiserState { get; set; }
        public string FTR_AppraiserName { get; set; }
        public string FTR_AppraiserLicenseNumber { get; set; }
        public string FTR_AppraiserTitle { get; set; }
        public int? FTR_AppraiserVistedthesite { get; set; }
        public string FTR_SignaturePath { get; set; }
        public string FTR_SignatureCopy { get; set; }
        public string FTR_SignatureCopyName { get; set; }

        public string FTR_AppraiserLicenseCopy { get; set; }
        public string FTR_AppraiserLicenseCopyPath { get; set; }
        public string FTR_AppraiserLicenseCopyName { get; set; }

        public string FTR_AppraiserCredentials { get; set; }
        public string FTR_AppraiserCredentialsPath { get; set; }
        public string FTR_AppraiserCredentialsName { get; set; }

        public string FTR_CostSegregationSpecialist { get; set; }
        public string FTR_OtherCostSegregationSpecialist { get; set; }

        public string FTR_SignatureType { get; set; }

        public string FTR_Reviewer { get; set; }
        public string FTR_ReviewerLicenseNumber { get; set; }
        public string FTR_ReviewerTitle { get; set; }
        public string FTR_SiteVisitedPersonName { get; set; }
        public string FTR_AppraiserProvidedAssistance { get; set; }

        public string SiteVisitDescription { get; set; }

        public string FTR_Name { get; set; }
        public string FTR_Assitance { get; set; }

        public string FTR_PropertyName { get; set; }
        public int? FTR_IRSIndustryType { get; set; }
        public string FTR_IRSIndustryTypeName { get; set; }
        public int? FTR_PropertyType { get; set; }
        public string FTR_PropertyTypeName { get; set; }
        public string FTR_PropertyTypeNameForReport { get; set; }
        public string FTR_OtherPropertyType { get; set; }
        public int? FTR_NoOfUnits { get; set; }
        public string FTR_BuildingDescription { get; set; }
        public string FTR_ParkingDescription { get; set; }
        public string FTR_SiteLocation { get; set; }
        public string FTR_SiteDescription { get; set; }
        public string FTR_PhysicalAddress { get; set; }
        public string FTR_CityStateName { get; set; }
        public string FTR_PropStateName { get; set; }
        public string FTR_PropertyTaxState { get; set; }
        public string FTR_PropCityName { get; set; }
        public int? FTR_StatePropInfo { get; set; }
        public int? FTR_CityPropInfo { get; set; }
        public string FTR_ZipPropInfo { get; set; }
        public string FTR_CountryorParish { get; set; }
        public string FTR_Tracks { get; set; }
        public string FTR_Source { get; set; }
        public string FTR_AccountNumber { get; set; }
        public double? FTR_LandAreaSqft { get; set; }
        public double? FTR_LandAreaAcres { get; set; }
        public double? FTR_BuildingAreaSqft { get; set; }
        public int? FTR_YearBuilt { get; set; }

        public string FTR_FloodMapPanel { get; set; }
        public string FTR_FloodMapdate { get; set; }
        public int? FTR_FloodMapZone { get; set; }
        public string FTR_FloodMapZoneName { get; set; }
        public string FTR_FloodZoneDescription { get; set; }
        public string FTR_FloodZoneDescriptionName { get; set; }

        public string FTR_PriorOwner { get; set; }
        public string FTR_OwnerofRecord { get; set; }
        public double? FTR_PurchasePrice { get; set; }
        public double? FTR_LandBasics { get; set; }
        public int? FTR_Estate { get; set; }
        public string FTR_EstateName { get; set; }
        public string FTR_WhoprovidedCurrentOwnerInformation { get; set; }

        public string FTR_AreaMap { get; set; }
        public string FTR_AreaMapPath { get; set; }
        public string FTR_AreaMapName { get; set; }
        public string FTR_FloodMap { get; set; }
        public string FTR_FloodMapPath { get; set; }
        public string FTR_FloodMapName { get; set; }
        public byte[] FloodMap { get; set; }
        public string FTR_GISMap { get; set; }
        public string FTR_GISMapPath { get; set; }
        public string FTR_GISMapName { get; set; }
        public byte[] GISMap { get; set; }
        public byte[] AreaMap { get; set; }
        public string FTR_TaxRecord { get; set; }
        public string FTR_TaxRecordName { get; set; }
        public string FTR_IRSDividers { get; set; }
        public string FTR_IRSDividersPath { get; set; }
        public string FTR_IRSDividersName { get; set; }
        public string FTR_ParcelDetails { get; set; }
        public string FTR_ParcelDetailsPath { get; set; }
        public string FTR_ParcelDetailsName { get; set; }
        public string FTR_ExcelUtility { get; set; }
        public string FTR_ExcelUtilityName { get; set; }
        public bool IsTIExcel { get; set; }
        public bool DownloadSingleType { get; set; }
        public byte[] IRSDividers { get; set; }
        public byte[] AppraiserLicense { get; set; }
        public byte[] AppraiserCredentials { get; set; }
        public byte[] ParcelDetails { get; set; }

        //public string FTR_CoverPagePhoto { get; set; }
        //public string FTR_CoverPagePhotoDesc { get; set; }
        public List<PhotoInfo> FTR_OtherPhotoInfo { get; set; }
        public string FTR_MainPhotos { get; set; }
        public string FTR_MultiTaxRecord { get; set; }
        public string FTR_MultiGISMap { get; set; }
        public string FTR_MultiFloodMap { get; set; }
        public string FTR_MultipleExcel { get; set; }

        public byte[] ExcelUtility { get; set; }
        public byte[] CoverPagePhoto { get; set; }
        public string CoverPagePhotoPath { get; set; }
        public byte[] SignatureCopy { get; set; }
        public string InvoiceEngagementLetter { get; set; }
        public string InvoiceEngagementLetterPath { get; set; }
        public byte[] TaxRecord { get; set; }
        public string FTR_TaxRecordPath { get; set; }
        public string FTR_GISMapsPath { get; set; }
        public string FTR_FloodMapsPath { get; set; }
        public string FTR_MultipleExcelPath { get; set; }
        public string Image { get; set; }
        public string FinalReportName { get; set; }
        public string PhysicalLocationAddress { get; set; }
        public string ClientNameAddress { get; set; }
        public string FullClientNameAddress { get; set; }
        public string ReportDate { get; set; }
        public string ReferenceDescription { get; set; }
        public string Paragraph1 { get; set; }
        public string Paragraph2 { get; set; }
        public string Paragraph3 { get; set; }
        public string Paragraph4 { get; set; }
        public string Paragraph5 { get; set; }
        public string ShortLifeDepreciation { get; set; }
        public string ShortLifeDepreciationNote { get; set; }
        public string FullAppraiserDetail { get; set; }
        public string ClientContactCompany { get; set; }
        public string SubjectPropertyLocation { get; set; }
        public string SiteDescription { get; set; }
        public string BuildingDescription { get; set; }
        public string ScopeofWork { get; set; }
        public string RetrospectiveDate { get; set; }
        public string FloodPlainDetails { get; set; }
        public string OwnershipHistory { get; set; }
        public string LegalDescription { get; set; }
        public string TaxDataDescription { get; set; }
        public string DateoftheAppraisal { get; set; }
        public string ScopeofWorkDetails { get; set; }
        public string IntendedUseandUsers { get; set; }
        public string DateoftheAppraisalReport { get; set; }
        public string EffectiveDateoftheAppraisal { get; set; }
        public string PropertyRightsAppraised { get; set; }
        public double Year5DepreValue { get; set; }
        public double Year7DepreValue { get; set; }
        public double Year15DepreValue { get; set; }

        public double FTR_Excel5YearValue { get; set; }
        public double FTR_Excel7YearValue { get; set; }
        public double FTR_Excel15YearValue { get; set; }

        public double? FTR_AssetClassLife { get; set; }
        public string FTR_Exchange { get; set; }
        public string FTR_Region { get; set; }
        public double? FTR_LocalMultiplier { get; set; }
        public double? FTR_RCNFactor { get; set; }
        public int? FTR_TotalnumberofFloors { get; set; }
        public double? FTR_BuildingFootprint { get; set; }
        public double? FTR_Garagefootprint { get; set; }
        public double? FTR_ClubhouseLeasingOfficeFootprint { get; set; }
        public double? FTR_UndevelopedLand { get; set; }
        public string UploadExcelResult { get; set; }
        public bool RequiredSquareFootage { get; set; }
        public string FTR_ExcelUpload { get; set; }
        public string FTR_ExcelUploadName { get; set; }
        public string FTR_TIExcelUpload { get; set; }
        public string FTR_TIExcelUploadName { get; set; }

        public bool FTR_UnHideFormatChk { get; set; }
        public bool FTR_ReviewFormatChk { get; set; }        
        public bool FTR_ClientFormatChk { get; set; }
        public bool FTR_ClientCopyChk { get; set; }

        public bool CreateFile { get; set; }

        public List<Salutation> AllSalutation { get; set; }
        public List<FloodZone> AllFloodZones { get; set; }
        public List<FloodZoneDescription> AllFloodZoneDescriptions { get; set; }

        public List<Estate> AllEstates { get; set; }

        public List<PropertyType> AllPropertyTypes { get; set; }
        public List<IRSIndustryTypes> AllIRSIndustryTypes { get; set; }
        public List<State> AllStates { get; set; }
        public List<AppraiserDetails> AllAppraiserStates { get; set; }
        public List<AppraiserDetails> AllAppraiserNames { get; set; }
        public List<CostSegregationSpecialists> AllCostSegregationSpecialist { get; set; }
        public List<string> ProposalIds { get; set; }


        public List<Cities> ClientCities { get; set; }
        public List<Cities> PropertyCities { get; set; }

        public ShortLifeItemsByYears ShortLifeItems { get; set; }

        public string FiveYearDepreciationItems { get; set; }
        public string SevenYearDepreciationItems { get; set; }
        public string FifteenYearDepreciationItems { get; set; }
        public string ThirtyNineYearDepreciationItems { get; set; }

        public bool ToGenerateReport { get; set; } = false;

        public int ReportFormat { get; set; }

        public string HTMLContent { get; set; }
        public bool IsEditedReport { get; set; }
        public EditedContent EditedContents { get; set; }

        public string TIEffectiveDate { get; set; }
        public string TIDepreciableBasis { get; set; }
        public bool IsTemplate { get; set; }

        public string TI_ExcelData { get; set; }
        public string ExcelDisplayData { get; set; }
    }

    public class PhotoInfo
    {
        public int UserID { get; set; }
        public int AddressId { get; set; }
        public string Photo { get; set; }
        public string PhotoPath { get; set; }
        public string PhotoBasePath { get; set; }
        public byte[] Image { get; set; }
        public string PhotoName { get; set; }
        public string PhotoDescription { get; set; }
        public string PhotoType { get; set; }
    }

    public class TaxRecordInfo
    {
        public int UserID { get; set; }
        public int AddressId { get; set; }
        public string TaxRecordSrc { get; set; }
        public string TaxRecordFileName { get; set; }
        public string UploadedDate { get; set; }
    }

    public class GISMapInfo
    {
        public string GISMapSrc { get; set; }
        public string GISMapFileName { get; set; }
        public string UploadedDate { get; set; }
    }

    public class FloodMapInfo
    {
        public string FloodMapSrc { get; set; }
        public string FloodMapFileName { get; set; }
        public string UploadedDate { get; set; }
    }

    public class ExcelInfo
    {
        public int UserID { get; set; }
        public int AddressId { get; set; }
        public string ExcelSrc { get; set; }
        public string ExcelFileName { get; set; }
        public string JobNo { get; set; }
        public string PreparedFor { get; set; }
        public string InServiceDate { get; set; }
        public string YearBuilt { get; set; }
        public double Excel5YearValue { get; set; }
        public double Excel7YearValue { get; set; }
        public double Excel15YearValue { get; set; }
        public string UploadedDate { get; set; }
    }

    public class ImageTest
    {
        public string PhotoPath { get; set; }
        public string PhotoDescription { get; set; }
        public string JobNumber { get; set; }
        public byte[] Image { get; set; }
    }

    public class Salutation
    {
        public int SalutationID { get; set; }
        public string SalutationName { get; set; }
    }

    public class FloodZone
    {
        public int FloodZoneID { get; set; }
        public string FloodZoneName { get; set; }
    }

    public class FloodZoneDescription
    {
        public int FloodZoneDescriptionID { get; set; }
        public string FloodZoneDescriptionName { get; set; }
    }

    public class Estate
    {
        public int EstateID { get; set; }
        public string EstateName { get; set; }
    }

    public class State
    {
        public int StateID { get; set; }
        public string StateName { get; set; }
    }

    public class Cities
    {
        public int CityID { get; set; }
        public string CityName { get; set; }
        public int StateID { get; set; }        
    }

    public class PropertyType
    {
        public int PropertyTypeID { get; set; }
        public string PropertyTypeName { get; set; }
    }

    public class SalesPerson
    {
        public int SalesPersonID { get; set; }
        public string SalesPersonName { get; set; }
    }

    public class IRSIndustryTypes
    {
        public int IRSIndustryTypeID { get; set; }
        public string IRSIndustryTypeName { get; set; }
    }

    public class ClientProposalId
    {
        public List<string> ProposalId { get; set; }
    }

    public class AppraiserDetails
    {
        public string AppraiserName { get; set; }
        public string AppraiserStateName { get; set; }
        public string AppraiserLicenseNumber { get; set; }
        public string AppraiserTitle { get; set; }
    }
    public class CostSegregationSpecialists
    {
        public string CostSegregationSpecialistID { get; set; }
        public string CostSegregationSpecialistName { get; set; }
    }

    public class ClientInformation
    {
        public string ProposalId { get; set; }
        public string JobNumber { get; set; }
        public string CompanyName { get; set; }
        public string FirstName { get; set; }
        public string LastName { get; set; }
        public string ClientAddress { get; set; }
        public string ClientEmail { get; set; }
        public string ClientPhone { get; set; }
    }


    public class OMSData
    {
        public string ProposalId { get; set; }
        public string JobNumber { get; set; }
        public string CompanyName { get; set; }
        public string FirstName { get; set; }
        public string LastName { get; set; }
        public string ClientAddress { get; set; }
        public string ClientEmail { get; set; }
        public string ClientPhone { get; set; }
        public string ClientCity { get; set; }
        public int? ClientCityID { get; set; }
        public string ClientState { get; set; }
        public int? ClientStateID { get; set; }
        public string ClientZip { get; set; }
        public string ClientFax { get; set; }
        public string PropertyAddressNumber { get; set; }
        public string PropertyAddress { get; set; }
        public string PropertyCity { get; set; }
        public string PropertyState { get; set; }
        public string PropertyZip { get; set; }
        public string PropertyName { get; set; }
        public string PropertyType { get; set; }
        public string YearBuilt { get; set; }
        public string SalesPerson { get; set; }
        public string Units { get; set; }
    }

    public class BasicInformation
    {
        public int SlNo { get; set; }
        public int ID { get; set; }
        public int UserID { get; set; }
        public string AppraiserName { get; set; }
        public string LicenseNumber { get; set; }
        public string AppraiserTitle { get; set; }
        public DateTime? ExpiryDate { get; set; }
        public string DateofExpiry { get; set; }
        public int? State { get; set; }
        public string StateName { get; set; }
        public string LicenseCopy { get; set; }
        public string LicenseCopyName { get; set; }
        public string SignatureCopy { get; set; }
        public string SignatureCopyName { get; set; }
    }

    public enum Status
    {
        MailSentSuccessfully = 1,
        MailSentFailed = 2,
        InvalidEmail = 3,
        ErrorOccured = 4,
        LinkNotValid = 5,
        Success = 6
    }

    public enum IRSIndustryType
    {
        Retail = 1,
        Restaurants = 2,
        AutoDealerships = 3,
        AutoManufacturing = 4,
        BiotechnologyAndPharmaceutical = 5,
        Casinos = 6,
        ResidentialRentalProperties = 7
    }

    public class EditedContent
    {
        public int ReportID { get; set; }
        public int ReportType { get; set; }
        public int AddressID { get; set; }
        public int UserID { get; set; }
        public string LocationInfo { get; set; }
        public string PurposeOfAppraisalInfo { get; set; }
        public string PurposeOfEvaluationInfo { get; set; }
        public string SiteDescriptionInfo { get; set; }
        public string ImprovementDescriptionInfo { get; set; }
        public string FloodPlainInfo { get; set; }
        public string OwnershipHistoryInfo { get; set; }
        public string HTMLContent { get; set; }
    }

    public class ReportInput
    {
        public int ReportID { get; set; }
        public int ReportType { get; set; }
        public int AddressID { get; set; }
        public int UserID { get; set; }
        public string SharedUserIDs { get; set; }
        public int StatusID { get; set; }
        public DateTime DueDate { get; set; }
        public string PropertyAddress { get; set; }
        public int City { get; set; }
        public int State { get; set; }
        public string Zip { get; set; }
        public int PropertyType { get; set; }
        public EditedContent EditedContents { get; set; }
        public bool IsEditedReport { get; set; }
        public string ReportPath { get; set; }
    }

    public class ShortLifeItem
    {
        public string CellID { get; set; }
        public string DepreciationItem { get; set; }
        public bool IsChecked { get; set; }
    }

    public class ShortLifeItemsByYears
    {
        public List<ShortLifeItem> FiveYearDepreciationItem { get; set; }
        public List<ShortLifeItem> SevenYearDepreciationItem { get; set; }
        public List<ShortLifeItem> FifteenYearDepreciationItem { get; set; }
        public List<ShortLifeItem> ThirtyNineYearDepreciationItem { get; set; }
    }

    public class DecpreciationList
    {
        public string ShortLifeYearItems { get; set; }
        public string Unit { get; set; }
        public string DepLife { get; set; }
        public string AdjRCNValue { get; set; }
        public string AdjRCNTotals { get; set; }
        public string AdjToMkt { get; set; }
        public string MktAdjTotals { get; set; }
        public string SecAndPage { get; set; }
    }

    public class CostIndexFactor
    {
        public string CostIndexFactorData { get; set; }
        public int UserID { get; set; }
    }

    public class Response
    {
        public string Status { get; set; }
        public string Mesage { get; set; }
        public string Message { get; set; }
        public string Data { get; set; }
    }

    public class ExcelSpreadsheet
    {
        public SummerySheetDataSet SummerySpreadsheetDataSet { get; set; }
        public PropertyDetailDataSet PropertyDetailsDataSet { get; set; }
        public CostBasisDataSet CostBasicDataSet { get; set; }
        public List<ResultsDataSet> ResultsDataSet { get; set; }
        public List<Dictionary<string, string>> SquareFootageDataSet1 { get; set; }
        public List<Dictionary<string, string>> SquareFootageDataSet2 { get; set; }
        public List<List<Dictionary<string, string>>> OtherDataSet { get; set; }
    }

    public class ResultsDataSet
    {
        public string Title { get; set; }
        public string AdjRCNValue { get; set; }
        public string PercentageofImps { get; set; }
        public string AllocationtoDepreciableBasis { get; set; }
    }

    public class CostBasisDataSet
    {

        public string CostBasisValue1 { get; set; }
        public string CostBasisText1 { get; set; }
        public string CostBasisValue2 { get; set; }
        public string CostBasisText2 { get; set; }
        public string CostBasisValue3 { get; set; }
        public string CostBasisText3 { get; set; }
    }

    public class PropertyDetailDataSet
    {
        public string InserviceDate { get; set; }
        public string YearBuilt { get; set; }
        public string LandUse { get; set; }
        public string NoofUnits { get; set; }
    }

    public class SummerySheetDataSet
    {
        public string Job { get; set; }
        public string PreparedFor { get; set; }
        public string Company { get; set; }
        public string PropertyAddress { get; set; }
        public string PropertyStateCityZip { get; set; }
    }

    public class SessionPhotoPages
    {
        public string FileName { get; set; }
        public string FilePath { get; set; }
    }
}
