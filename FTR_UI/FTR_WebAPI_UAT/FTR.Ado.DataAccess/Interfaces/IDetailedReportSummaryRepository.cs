using FTR.BusinessObjects.ReportWriter;
using System.Collections.Generic;

namespace FTR.Ado.DataAccess.Interfaces
{
    public interface IDetailedReportSummaryRepository
    {
        DetailedReportSummary GetDetailedReportSummary(int UserId);
    }
}
