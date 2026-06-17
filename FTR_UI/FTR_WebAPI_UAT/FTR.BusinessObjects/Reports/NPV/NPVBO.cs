using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FTR.BusinessObjects
{
    public class NPVBO
    {
        public NPVBO()
        {
            NPV_List = new List<NPV_ListBO>();
            NPV_TotalList = new List<NPV_TotalListBO>();
        }

        public List<NPV_ListBO> NPV_List { get; set; }
        public List<NPV_TotalListBO> NPV_TotalList { get; set; }
        public NPV_PropertyBO NPV_Property { get; set; }
    }
}
