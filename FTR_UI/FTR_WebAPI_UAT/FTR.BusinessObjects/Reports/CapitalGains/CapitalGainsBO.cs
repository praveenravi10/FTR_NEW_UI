using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FTR.BusinessObjects
{
    public class CapitalGainsBO
    {
        public CapitalGainsBO()
        {
            Assumptions = new List<AssumptionsCapitalGainsBO>();
            TaxConsequence = new List<TaxConsequenceCapitalGainsBO>();
        }

        public List<AssumptionsCapitalGainsBO> Assumptions { get; set; }
        public List<TaxConsequenceCapitalGainsBO> TaxConsequence { get; set; }
        public string Lt_PreparedFor { get; set; }
        public string Lt_Property { get; set; }
        public string Lt_PreparedBy { get; set; }
        public string Lt_Date { get; set; }
        public string Rt_PurchaseDate { get; set; }
        public string Rt_PurchasePrice { get; set; }
        public string Rt_SaleDate { get; set; }
        public string Rt_SalePrice { get; set; }
        public decimal? SavingsFromCostSegregation { get; set; }
    }
}
