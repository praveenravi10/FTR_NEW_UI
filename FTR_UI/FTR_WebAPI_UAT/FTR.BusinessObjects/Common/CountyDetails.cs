using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FTR.BusinessObjects
{
    public class CountyDetailsBO
    {
        public CountyDetailsBO()
        {
            StateList = new List<StateDetailsBO>();
            CityList = new List<CityDetailsBO>();
        }

        public List<StateDetailsBO> StateList { get; set; }
        public List<CityDetailsBO> CityList { get; set; }
    }
}
