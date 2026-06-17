using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FTR.BusinessObjects
{
    public class NPV_ListBO
    {
        public int? YearNo { get; set; }
        public int? StraightLine_Year { get; set; }
        public decimal? StraightLine_Annual { get; set; }
        public decimal? StraightLine_Cumulative { get; set; }
        public decimal? CostSeg_27o5Years { get; set; }
        public decimal? CostSeg_39Years { get; set; }
        public decimal? CostSeg_31o5Years { get; set; }
        public decimal? CostSeg_MaxYears { get; set; }
        public decimal? CostSeg_15Years { get; set; }
        public decimal? CostSeg_7Years { get; set; }
        public decimal? CostSeg_5Years { get; set; }
        public decimal? CostSeg_Total { get; set; }
        public decimal? Difference_In_Depreciation { get; set; }
        public decimal? TaxSavingsAtSpecifiedRate { get; set; }
        public decimal? PresentValueOfTaxSavings { get; set; }
        public decimal? CumulativePresentValueOfTaxSavings { get; set; }
        //ADS
        public decimal? CostSeg_40Years { get; set; }
        public decimal? CostSeg_20Years { get; set; }
        public decimal? CostSeg_12Years { get; set; }
        public decimal? CostSeg_9Years { get; set; }
        public decimal? CostSeg_30Years { get; set; }
    }
}
