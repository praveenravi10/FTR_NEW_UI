using FTR.Ado.DataAccess.Interfaces;
using System.Collections;
using System.Data;

namespace FTR.Ado.DataAccess.Implementation
{
    public class OmsDataRepository : IOmsDataRepository
    {
        private readonly AdoConnections _adoConn;
        private const string ConType    = "testspartaxxdb";
        private const string SpName     = "usp_FTRRW_OmsData";
        private const string SpNameGet  = "usp_FTRRW_OmsData_Get";
        private const string TvpName    = "@OmsData";
        private const string TvpType    = "dbo.FTRRW_OmsDataType";

        public OmsDataRepository(AdoConnections adoConn)
        {
            _adoConn = adoConn;
        }

        // SELECT — uses a simple SP with no TVP parameter
        public DataTable GetOmsData()
        {
            return _adoConn.GetDataTableResults(
                SpNameGet, CommandType.StoredProcedure,
                new Hashtable(), ConType);
        }

        // TRUNCATE + INSERT — passes the full Excel DataTable as TVP
        public bool InsertOmsData(DataTable omsData)
        {
            _adoConn.ExecuteNonQueryWithTVP(
                SpName, CommandType.StoredProcedure,
                new Hashtable(), TvpName, TvpType,
                omsData, ConType);
            return true; // exception is thrown on failure; reaching here means success
        }
    }
}
