using System;

namespace FTR.BusinessObjects.OmsData
{
    public class OmsDataBO
    {
        public int Id { get; set; }
        public string PropertyName { get; set; }
        public string Address { get; set; }
        public string County { get; set; }
        public int TaxYear { get; set; }
        public decimal AssessedValue { get; set; }
        public decimal MarketValue { get; set; }
        public string Status { get; set; }
        public int UploadedBy { get; set; }
    }
}
