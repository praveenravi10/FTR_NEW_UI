using FTR.BusinessObjects.ReportWriter;

namespace FTR.BusinessServices.Interfaces
{
    public interface IDetailedReportSummaryService
    {
        DetailedReportSummary GetDetailedReportSummary(int UserId);
    }
}
