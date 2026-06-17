using FTR.BusinessObjects;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FTR.BusinessServices
{
    public interface IReportService
    {
        ReportStreamBO GenerateReports(ReportsBO objReports);
        string SaveUserGeneratedReports(ReportsBO objReports);
        string GenerateExcelReport(ReportsBO objReports);
        byte[] UserGeneratedReport(string PropertyAddress);
    }
}
