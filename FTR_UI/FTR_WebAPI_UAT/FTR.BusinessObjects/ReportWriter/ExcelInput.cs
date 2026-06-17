using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FTR.BusinessObjects
{
    public class ExcelInput
    {
        public int UserID { get; set; }
        public int AddressID { get; set; }
        public string InServiceDate { get; set; }
        public string YearBuilt { get; set; }
        public string LandUse { get; set; }
        public string NoOfUnits{ get;set; }
        public decimal AssetClassLife { get; set; }
        public int Exchange { get; set; }
        public string Region { get; set; }
        public decimal LocalMultiplier { get; set; }
        public decimal RCNFactor { get; set; }
        public int TotalnumberofFloors { get; set; }
        public string BasementFootprint { get; set; }
        public string Garagefootprint { get; set; }
        public string UndevelopedLand { get; set; }
    }
}
