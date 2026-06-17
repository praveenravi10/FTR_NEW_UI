import { Year1Summary_ListModel } from '../Year1Summary/Year1Summary_ListModel';

export class Year1SummaryModel {
    constructor() {
        this.Year1SummaryList = [];
        this.AdvisorFlag = false;
        this.BonusDepFlag = false;
        this.MidQuatFlag = false;
    }

    public Year1SummaryList: Year1Summary_ListModel[];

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

    public PropertyType: string;
    public Total_Improvements: number;
    public _5YearAssets: number;
    public _7YearAssets: number;
    public _15YearAssets: number;
    public _MaxYearAssets: number;
    public StartingMonth: number;
    public StartingYear: number;
    public EndingYear: number;
    public NumberOfYears: number;

    public AdvisorFlag: boolean;
    public BonusDepFlag: boolean;
    public MidQuatFlag: boolean;
   
    //ADS
    public _9YearAssets: number;
    public _12YearAssets: number;
    public _20YearAssets: number;  
}