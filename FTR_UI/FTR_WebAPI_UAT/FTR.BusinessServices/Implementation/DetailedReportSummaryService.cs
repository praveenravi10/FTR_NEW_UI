using FTR.Ado.DataAccess;
using FTR.BusinessObjects.ReportWriter;
using FTR.BusinessServices.Interfaces;

namespace FTR.BusinessServices.Implementation
{
    public class DetailedReportSummaryervice : IDetailedReportSummaryService
    {
        public readonly UnitOfWork _UnitOfWork;

        public DetailedReportSummaryervice()
        {
            _UnitOfWork = new UnitOfWork();
        }

        public DetailedReportSummary GetDetailedReportSummary(int UserId)
        {
            return _UnitOfWork.DetailedReportSummaryRepository.GetDetailedReportSummary(UserId);
        }

    }
}
