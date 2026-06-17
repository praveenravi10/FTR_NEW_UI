using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FTR.BusinessObjects
{
    public class NPV_TotalListBO
    {
        public string Index { get; set; }
        public string StraightLine_Annual { get; set; }
        public string CostSeg_MaxYears { get; set; }
        public string CostSeg_15Years { get; set; }
        public string CostSeg_7Years { get; set; }
        public string CostSeg_5Years { get; set; }
        public string CostSeg_Total { get; set; }
        //ADS
        public string CostSeg_20Years { get; set; }
        public string CostSeg_12Years { get; set; }
        public string CostSeg_9Years { get; set; }
    }
}
