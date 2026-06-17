import { Yield_ListModel } from '../Yield/Yield_ListModel';

export class YieldModel {
    constructor() {
        this.YieldList = [];
    }

    public YieldList: Yield_ListModel[];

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

    public PurchasePrice: number;
    public CapRate: any;
    public NetOperatingIncome: number;
    public TaxYear: number;

    public PercentageIncreaseInYield: any;
    public DollarIncreaseInYield: number;


}