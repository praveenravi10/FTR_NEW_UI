using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FTR.BusinessObjects
{
    [Serializable]
    public class Year1Summary_ListBO
    {
        public int? SNO { get; set; }
        public string Name { get; set; }
        public decimal? TotalBasis { get; set; }
        public int? Age { get; set; }
        public string Life { get; set; }
        public decimal? Acc_Depreciation { get; set; }
    }
}
