export class DetailedReportWriter {
    public UserID: number;
    public AddressID: number;
    public FTR_JobNumber: string;
    public FTR_DateOfReport: string;
    public FTR_DateofSiteVisit: string;
    public FTR_EffectiveDate: string;
    public FTR_EffectiveDates: string;
    public TIEffectiveDate: string;
    public TI_ExcelData: string;
    public FTR_InvoiceEngagementLetter: string;

    public FTR_Salution01: string;
    public FTR_SalutationName01: string
    public FTR_FirstName01: string;
    public FTR_LastName01: string;
    public FTR_Salution02: string;
    public FTR_SalutationName02: string
    public FTR_FirstName02: string;
    public FTR_LastName02: string;
    public FTR_Company: string;
    public FTR_Address: string;
    public FTR_City: string;
    public FTR_State: string;
    public FTR_Zip: number;
    public FTR_PointofContact: string;
    public FTR_PointofContactAccompanied: string;
    public FTR_NewProposalID: string;

    public FTR_Appraiser: string;
    public FTR_AppraiserName: string;
    public FTR_AppraiserState: string;
    public FTR_AppraiserLicenseNumber: string;
    public FTR_AppraiserTitle: string;
    public FTR_AppraiserVistedthesite: string;
    public FTR_PointofContactAppr: string;
    public FTR_Signature: string;
    public ProposalIds: string[] = [];

    public FTR_Reviewer: string;
    public FTR_ReviewerLicenseNumber: string;
    public FTR_ReviewerTitle: string;

    public FTR_Name: string;
    public FTR_Assitance: string;

    public FTR_PropertyName: string;
    public FTR_PropertyType: string;
    public FTR_NoOfUnits: number;
    public FTR_BuildingDescription: string;
    public FTR_ParkingDescription: string;
    public FTR_SiteLocation: string;
    public FTR_SiteDescription: string;
    public FTR_PhysicalAddress: string;
    public FTR_CityPropInfo: string;
    public FTR_StatePropInfo: string;
    public FTR_ZipPropInfo: number;
    public FTR_CountryorParish: string;
    public FTR_Tracts: string;
    public FTR_Source: string;
    public FTR_AccountNumber: string;
    public FTR_LandAreaSqft: number;
    public FTR_LandAreaAcres: number;
    public FTR_BuildingAreaSqft: number;
    public FTR_YearBuilt: string;

    public FTR_FloodMapPanel: string;
    public FTR_FloodMapdate: string;
    public FTR_FloodMapZone: string;
    public FTR_FloodZoneDescription: string;

    public FTR_PriorOwner: string;
    public FTR_OwnerofRecord: string;
    public FTR_PurchasePrice: number;
    public FTR_LandBasics: number;
    public FTR_Estate: number;
    public FTR_WhoprovidedCurrentOwnerInformation: string;

    public FTR_CoverPagePhoto: string;
    public FTR_CoverPagePhotoDescription: string;
    public FTR_OtherPhotoInfo: PhotoInfo[] = [];
    public FTR_MultiTaxRecordInfo: TaxRecordInfo[] = [];
    public FTR_MultiGISMapInfo: GISMapInfo[] = [];
    public FTR_MultiFloodMapInfo: FloodMapInfo[] = [];
    public FTR_MainPhotos: string;

    public AssetClassLife: string;
    public IsExchange1031: string;
    public Region: string;
    public LocalMultiplier: string;
    public RCNFactor: string;
    public TotalNumberOfFloors: string;
    public BasementFootprint: string;
    public GarageFootprint: string;
    public UndevelopedLand: string;

}

export class PhotoInfo {
    public UserID: number;
    public AddressId: number;
    public Photo: string;
    public PhotoName: string;
    public PhotoDescription: string;
    public PhotoType: string;
}

export class TaxRecordInfo {
    public UserID: number;
    public AddressId: number;
    public TaxRecordSrc: string;
    public TaxRecordFileName: string;
    public UploadedDate: string;
}

export class GISMapInfo {
    public UserID: number;
    public AddressId: number;
    public GISMapSrc: string;
    public GISMapFileName: string;
    public UploadedDate: string;
}

export class FloodMapInfo {
    public UserID: number;
    public AddressId: number;
    public FloodMapSrc: string;
    public FloodMapFileName: string;
    public UploadedDate: string;
}

export class ExcelUploadInfo {
    public UserID: number;
    public AddressId: number;
    public ExcelSrc: string;
    public ExcelFileName: string;
    public JobNo: string;
    public PreparedFor: string;
    public InServiceDate: string;
    public YearBuilt: string;
    public Excel5YearValue: number;
    public Excel7YearValue: number;
    public Excel15YearValue: number;
    public ExcelTemplateType: string;
    public ExcelVersion: string;
    public UploadedDate: string;
}

export class Salutation {
    public SalutationID: number;
    public SalutationName: string;
}

export class FloodZones {
    public FloodZoneID: number;
    public FloodZoneName: string;
}

export class FloodZoneDescriptions {
    public FloodZoneDescriptionID: number;
    public FloodZoneDescriptionName: string;
}

export class Estate {
    public EstateID: number;
    public EstateName: string;
}

export class Cities {
    public CityID: number;
    public CityName: string;
    public StateID: number;
}

export class SalesPerson {
    public SalesPersonID: number;
    public SalesPerson: string;
}

export class State {
    public StateID: number;
    public StateName: string;
}

export class PropertyType {
    public PropertyTypeID: number;
    public PropertyTypeName: string;
}

export class CostSegregationSpecialist {
    public CostSegregationSpecialistID: number;
    public CostSegregationSpecialistName: string;
}

export class IRSIndustryType {
    public IRSIndustryTypeID: number;
    public IRSIndustryTypeName: string;
}

export class AppraiserDetails {
    public AppraiserName: string;
    public AppraiserStateName: string;
    public AppraiserLicenseNumber: string;
    public AppraiserTitle: string;
}

export class ClientInformation {
    public ProposalId: string;
    public JobNumber: string;
    public CompanyName: string;
    public FirstName: string;
    public LastName: string;
    public ClientAddress: string;
    public ClientEmail: string;
    public ClientPhone: string;
}

export class Users {
    public UserID: number;
    public EmailId: string;
    public UserType: string;
    public IsShared: string;
}

export class SignatureType {
    public Signature: string;
}

export class BasicInformation {
    public ID: number;
    public UserID: number;
    public AppraiserName: string;
    public LicenseNumber: string;
    public AppraiserTitle: string;
    public DateofExpiry: string;
    public State: number;
    public StateName: number;
    public LicenseCopy: string;
    public LicenseCopyName: string;
    public SignatureCopy: string;
    public SignatureCopyName: string;
}
export class DetailedReport {
    public Action: string;
    public AddressId: number;
    public Address: string;
    public JobNumber: string;
    public CompanyName: string;
    public PropertyType: string;
    public AdvisorName: string;
    public CostSegregationSpecialistName: string;
    public ReviewerName: string;
    public DueDate: string;
    public StatusId: number;
    public Status: string;
    public StatusName: string;
    public ReportDetails: string;
    public ClientDetails: string;
    public PreparerDetails: string;
    public ReportOwner: number;
}

export class SimpleChange {
    //constructor(previousValue: any, currentValue: any, firstChange: boolean)
    previousValue: any
    currentValue: any
    firstChange: boolean
    //isFirstChange(): boolean
}
export class ExcelInput {
    public FTR_UserID: number;
    public FTR_AddressID: number;
    public InServiceDate: string;
    public FTR_YearBuilt: string;
    public FTR_PropertyTypeName: string;
    public FTR_NoOfUnits: string;
    public FTR_AssetClassLife: string;
    public FTR_Exchange: string;
    public FTR_Region: string;
    public FTR_LocalMultiplier: string;
    public FTR_RCNFactor: string;
    public FTR_BuildingFootprint: string;
    public FTR_Garagefootprint: string;
    public FTR_UndevelopedLand: string;
    public FTR_TotalnumberofFloors: string;
    public FTR_PrimaryEffectiveDate: string;

    public FiveYearDepreciationItems: string;
    public SevenYearDepreciationItems: string;
    public FifteenYearDepreciationItems: string;
    public ThirtyNineYearDepreciationItems: string;
}

export class ShortLifeItem {
    public CellID: string;
    public DepreciationItem: string;
    public IsChecked: boolean;
}

export class AllShortLifeItems {
    public FiveYearDepreciationItem: ShortLifeItem[];
    public SevenYearDepreciationItem: ShortLifeItem[];
    public FifteenYearDepreciationItem: ShortLifeItem[];
    public ThirtyNineYearDepreciationItem: ShortLifeItem[];
}