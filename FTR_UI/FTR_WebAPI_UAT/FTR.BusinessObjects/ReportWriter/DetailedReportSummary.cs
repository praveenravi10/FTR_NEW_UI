using System.Collections.Generic;

namespace FTR.BusinessObjects.ReportWriter
{
    public class DetailedReportSummary
    {
        public List<DetailedReport> DetailedReport { get; set; }
        public List<CityDetailsBO> City { get; set; }
        public List<State> States { get; set; }
        public List<PropertyType> PropertyType { get; set; }
        public List<DetailedReportStatus> ReportStatus { get; set; }
        public List<UserDetails> Users { get; set; }
    }

    public class DetailedReport
    {
        public string Action { get; set; } = "";
        public int AddressId { get; set; }
        public string Address { get; set; }
        public string JobNumber { get; set; }
        public string CompanyName { get; set; }
        public string PropertyType { get; set; }
        public string AdvisorName { get; set; }
        public string CostSegregationSpecialistName { get; set; }
        public string ReviewerName { get; set; }
        public string DueDate { get; set; }
        public int StatusId { get; set; }
        public int ReportOwner { get; set; }
    }

    public class DetailedReportStatus
    {
        public int Id { get; set; }
        public string Name { get; set; }
    }

    public class DetailedReportAddress
    {
        public int AddressId { get; set; }
        public string PropertyAddress { get; set; }
        public int CityId { get; set; }
        public int StateId { get; set; }
        public string ZipCode { get; set; }
        public int PropertyTypeId { get; set; }
        public int UserId { get; set; }
        public int CreatedBy { get; set; }
    }

    public class CommonResponseModel
    {
        public bool IsCompleted { get; set; }

        public string Message { get; set; }

        public object Results { get; set; }
    }

    public class AddAddress
    {
        public string Address { get; set; }

        public string City { get; set; }

        public int StateId { get; set; }

        public string ZipCode { get; set; }

        public int PropertyTypeId { get; set; }
    }

}
