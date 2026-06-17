import { ApplicationConstantsModel } from '../Models/ApplicationConstantsModel';
import { CalculativeFieldsModel } from './CalculativeFieldsModel';
import { CommonFieldsModel } from '../Models/CommonFieldsModel';
import { FormFieldsModel } from '../Models/FormFieldsModel';
import { NPVModel } from './NPV/NPVModel';
import { DepreciationModel } from './Depreciation/DepreciationModel';
import { CapitalGainsModel } from './CapitalGains/CapitalGainsModel';
import { YieldModel } from './Yield/YieldModel';
import { Year1SummaryModel } from './Year1Summary/Year1SummaryModel';
import { PrelimCoverModel } from './PrelimCover/PrelimCoverModel';

export class ReportsModel {
    constructor() {
        this.ApplicationConstants = new ApplicationConstantsModel();
        this.CalculativeFields = new CalculativeFieldsModel();
        this.CommonFields = new CommonFieldsModel();
        this.FormFields = new FormFieldsModel();
        this.NPV = new NPVModel();
        this.Depreciation = new DepreciationModel();
        this.CapitalGains = new CapitalGainsModel();
        this.Yield = new YieldModel;
        this.Year1Summary = new Year1SummaryModel;
    }

    public UserID: number;
    public ApplicationConstants: ApplicationConstantsModel;
    public CalculativeFields: CalculativeFieldsModel;
    public CommonFields: CommonFieldsModel;
    public FormFields: FormFieldsModel;
    public NPV: NPVModel;
    public Depreciation: DepreciationModel;
    public CapitalGains: CapitalGainsModel;
    public Yield: YieldModel;
    public Year1Summary: Year1SummaryModel;
    public PrelimCover: PrelimCoverModel;
    public IsDownloadOnlyY1SandNPV:boolean;
}