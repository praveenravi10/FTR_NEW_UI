export class FormFieldsModel {
    public ClientInfo_ContactName: string;
    public ClientInfo_Company: string;
    public ClientInfo_MailingAddress: string;
    public ClientInfo_City: string;
    public ClientInfo_State: string;
    public ClientInfo_Zip: number;
    public PropertyInfo_PropertyAddress: string;
    public PropertyInfo_City: string;
    public PropertyInfo_State: string;
    public PropertyInfo_Zip: number;
    public PropertyInfo_AditionalDescription: string;
    public OConnorInfo_PreparedBy: string;
    public OConnorInfo_PreparedByTitle: string;
    public OConnorInfo_Address: string;
    public OConnorInfo_City: string;
    public OConnorInfo_State: string;
    public OConnorInfo_Zip: number;
    public OConnorInfo_Phone: string;
    public OConnorInfo_ReportDate: string;
    public Depreciable_DepreciableBasis: number;
    public MonthBuilding: number;
    public YearBuilding: number;
    public YearStudyApplied: number;
    public TaxRate: number;
    public DiscountRate: number;
    public CostSegregationStudyFee: number;
    public Building: number;
    public Flooring: number;
    public NumberOf_ACtons: number;
    public StorageAccessDoors: number;
    public LandSquareFootage: number;
    public EstimatedPercentOfLand: number;
    public LandscapingSquareFootage: number;
    public NumberOfStories: number;
    public NumberOfUnitsWithAppliances: number;
    public BonusDeprepreciationValue: number;
    public chkBonusDepr: boolean;
    public chkMidQuarter: boolean;
    public chkCapitalGains: boolean;
    public chkYield: boolean;
    
    public Specified_NPV5years: number;
    public Specified_NPV7years: number;
    public Specified_NPV15years: number;
    public Specified_NPVMaxyears: number;
    public Specified_NPV5years_Percent: number;
    public Specified_NPV7years_Percent: number;
    public Specified_NPV15years_Percent: number;
    public Specified_NPVMaxyears_Percent: number;
    public CalculatedPrelimResult_NPV5years: number;
    public CalculatedPrelimResult_NPV7years: number;
    public CalculatedPrelimResult_NPV15years: number;
    public CalculatedPrelimResult_NPVMaxyears: number;

    public PurchasePriceOfLand: number;
    public SalesPriceOfLand: number;
    public TotalSalesPrice: number;
    public MonthOfSale: number;
    public YearOfSale: number;
    public SalespriceOf_5YearProperty: any;
    public SalespriceOf_7YearProperty: any;
    public SalespriceOf_15YearProperty: any;
    
    public CapRate: number;
    public Projected_NOI: number;

    public PropertyType: string;
    
    public IsADScalculation: boolean;

    //ADS Calculation
    public Specified_NPV9years: number;
    public Specified_NPV12years: number;
    public Specified_NPV20years: number;
    public Specified_NPV9years_Percent: number;
    public Specified_NPV12years_Percent: number;
    public Specified_NPV20years_Percent: number;
    public SalespriceOf_9YearProperty: any;
    public SalespriceOf_12YearProperty: any;
    public SalespriceOf_20YearProperty: any;

    public chkSpecifiedNPVInputsType: string;
}