import { AssumptionsCapitalGainsModel } from '../CapitalGains/AssumptionsCapitalGainsModel';
import { TaxConsequenceCapitalGainsModel } from '../CapitalGains/TaxConsequenceCapitalGainsModel';

export class CapitalGainsModel {
    constructor() {
        this.Assumptions= [];
        this.TaxConsequence= [];
    }

    public Assumptions: AssumptionsCapitalGainsModel[];
    public TaxConsequence: TaxConsequenceCapitalGainsModel[];

    public Lt_PreparedFor:string;
    public Lt_Property:string;
    public Lt_PreparedBy:string;
    public Lt_Date:string;
    public Rt_PurchaseDate:string;
    public Rt_PurchasePrice:number;
    public Rt_SaleDate:string;
    public Rt_SalePrice:number;

    public SavingsFromCostSegregation:number;
}