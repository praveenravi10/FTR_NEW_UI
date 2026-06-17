using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FTR.Ado.DataAccess
{
    public interface IReportRepocitory
    {
        bool SaveUserGeneratedReports(int UserID, string InputData, byte[] RepeortsData, string ReportStatus,string PropertyAddress);
        byte[] GetUserSavedReports(string PropertyAddress);
    }
}
