using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FTR.BusinessObjects
{
    public class TaxConsequenceCapitalGainsBO
    {
        public string TaxConsequence { get; set; }
        public string WOS_Land { get; set; }
        public string WOS_Building { get; set; }
        public string WOS_LandImp { get; set; }
        public string WOS_PeRProp { get; set; }
        public decimal? WOS_Total { get; set; }
        public string WS_Land { get; set; }
        public string WS_Building { get; set; }
        public decimal? WS_LandImp { get; set; }
        public string WS_PerProp { get; set; }
        public decimal? WS_Total { get; set; }
        public decimal? Change { get; set; }
        public decimal? cost_Segregation { get; set; }

    }
}