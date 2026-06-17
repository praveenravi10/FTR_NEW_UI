using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FTR.BusinessObjects
{
    public class ReportsBO
    {
        public ReportsBO()
        {
            FormFields = new FormFieldsBO();
            NPV = new NPVBO();
            Depreciation = new DepreciationBO();
            CapitalGains = new CapitalGainsBO();
            Yield = new YieldBO();
            Year1Summary = new Year1SummaryBO();
            PrelimCover = new PrelimCoverBO();
        }

        public int UserID { get; set; }
        public FormFieldsBO FormFields { get; set; }
        public NPVBO NPV { get; set; }
        public DepreciationBO Depreciation { get; set; }
        public CapitalGainsBO CapitalGains { get; set; }
        public YieldBO Yield { get; set; }
        public Year1SummaryBO Year1Summary { get; set; }
        public PrelimCoverBO PrelimCover { get; set; }
        public CalculativeFieldsBO CalculativeFields { get; set; }
        public bool IsDownloadOnlyY1SandNPV { get; set; }
        public string PropertyAddress { get; set; }
    }
}
