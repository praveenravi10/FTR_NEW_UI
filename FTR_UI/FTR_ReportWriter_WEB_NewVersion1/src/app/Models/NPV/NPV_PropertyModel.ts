export class NPV_PropertyModel {

    constructor() {
        this.AdvisorFlag = false;
        this.BonusDepFlag = false;
        this.MidQuatFlag = false;
    }

    public Lt_CompanyName: string;
    public Lt_Address: string;
    public Lt_City: string;
    public Lt_State: string;
    public Lt_Zip: number;
    public Lt_PhoneNo: string;
    public Date: string;
    public Rt_PreparedFor_Name: string;
    public Rt_PreparedFor_Company: string;
    public Rt_Property_Address: string;
    public Rt_Property_State: string;
    public Rt_Property_Extra: string;
    public Rt_PreparedBy_Name: string;
    public Month_Of_Purchase: number;
    public Year_Of_Purchase: number;
    public Year_Study_Applied: number;
    public Cost_Segregation_Study_Fee: number;
    public After_Tax_Cost_Of_Study: number;
    public _5yrs_200Percent_DB_Depreciation: number;
    public _7yrs_200Percent_DB_Depreciation: number;
    public _15yrs_200Percent_DB_Depreciation: number;
    public _Max_yrs_200Percent_DB_Depreciation: number;
    public Depreciable_Basis: number;
    public DiscountRate: any;
    public TaxRate: any;
    public PropertyType: string;

    public Cumulative_TaxSavings_1stTaxYear: number;
    public Cumulative_TaxSavings_5TaxYears: number;
    public Benefit_CostRatio_1stTaxYear: string;
    public Benefit_CostRatio_5TaxYears: string;

    public Depreciation_Max_Year: number;

    public AdvisorFlag: boolean;
    public BonusDepFlag: boolean;
    public MidQuatFlag: boolean;

    //ADS Calculation
    public _9yrs_200Percent_DB_Depreciation: number;
    public _12yrs_200Percent_DB_Depreciation: number;
    public _20yrs_200Percent_DB_Depreciation: number;
}