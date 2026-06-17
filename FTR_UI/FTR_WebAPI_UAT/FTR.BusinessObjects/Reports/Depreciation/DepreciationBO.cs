using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FTR.BusinessObjects
{
    public class DepreciationBO
    {
        public DepreciationBO()
        {
            _MaxYearsDepreciation = new List<Depreciation_ListBO>();
            _39YearsDepreciation = new List<Depreciation_ListBO>();
            _31o5YearsDepreciation = new List<Depreciation_ListBO>();
            _27o5YearsDepreciation = new List<Depreciation_ListBO>();
            _15YearsDepreciation = new List<Depreciation_ListBO>();
            _7YearsDepreciation = new List<Depreciation_ListBO>();
            _5YearsDepreciation = new List<Depreciation_ListBO>();
            //ADS
            _9YearsDepreciation = new List<Depreciation_ListBO>();
            _12YearsDepreciation = new List<Depreciation_ListBO>();
            _20YearsDepreciation = new List<Depreciation_ListBO>();
            _40YearsDepreciation = new List<Depreciation_ListBO>();
            _30YearsDepreciation = new List<Depreciation_ListBO>();
        }

        public decimal? Depreciation_Max_Year { get; set; }
        public decimal? _MaxYearsBasis { get; set; }
        public List<Depreciation_ListBO> _MaxYearsDepreciation { get; set; }
        public decimal? _39YearsBasis { get; set; }
        public List<Depreciation_ListBO> _39YearsDepreciation { get; set; }
        public decimal? _31o5YearsBasis { get; set; }
        public List<Depreciation_ListBO> _31o5YearsDepreciation { get; set; }
        public decimal? _27o5YearsBasis { get; set; }
        public List<Depreciation_ListBO> _27o5YearsDepreciation { get; set; }
        public decimal? _15YearsBasis { get; set; }
        public List<Depreciation_ListBO> _15YearsDepreciation { get; set; }
        public decimal? _7YearsBasis { get; set; }
        public List<Depreciation_ListBO> _7YearsDepreciation { get; set; }
        public decimal? _5YearsBasis { get; set; }
        public List<Depreciation_ListBO> _5YearsDepreciation { get; set; }

        //ADS
        public decimal? _9YearsBasis { get; set; }
        public List<Depreciation_ListBO> _9YearsDepreciation { get; set; }
        public decimal? _12YearsBasis { get; set; }
        public List<Depreciation_ListBO> _12YearsDepreciation { get; set; }
        public decimal? _20YearsBasis { get; set; }
        public List<Depreciation_ListBO> _20YearsDepreciation { get; set; }
        public decimal? _40YearsBasis { get; set; }
        public List<Depreciation_ListBO> _40YearsDepreciation { get; set; }
        public decimal? _30YearsBasis { get; set; }
        public List<Depreciation_ListBO> _30YearsDepreciation { get; set; }
    }
}
