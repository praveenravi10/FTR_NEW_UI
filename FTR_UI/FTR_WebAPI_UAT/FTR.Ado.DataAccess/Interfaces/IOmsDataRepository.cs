using System.Data;

namespace FTR.Ado.DataAccess.Interfaces
{
    public interface IOmsDataRepository
    {
        DataTable GetOmsData();
        bool InsertOmsData(DataTable omsData);
    }
}
