export class NPV_TotalListModel {

    constructor() {
        this.StraightLine_Annual = 0;
        this.CostSeg_MaxYears = 0;
        this.CostSeg_15Years = 0;
        this.CostSeg_7Years = 0;
        this.CostSeg_5Years = 0;
        this.CostSeg_Total = 0;
    }

    public Index: string;
    public StraightLine_Annual: any;
    public CostSeg_MaxYears: any;
    public CostSeg_15Years: any;
    public CostSeg_7Years: any;
    public CostSeg_5Years: any;
    public CostSeg_Total: any;    

    //ADS Calculation
    public CostSeg_20Years: any;
    public CostSeg_12Years: any;
    public CostSeg_9Years: any;
}