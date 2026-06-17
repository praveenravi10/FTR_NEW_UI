using FTR.Ado.DataAccess.Interfaces;
using FTR.BusinessObjects.ReportWriter;
using System;
using System.Collections;
using System.Data;

namespace FTR.Ado.DataAccess.Implementation
{
    public class DetailedReportSummaryRepository : IDetailedReportSummaryRepository
    {
        private readonly AdoConnections _AdoConn;

        public DetailedReportSummaryRepository(AdoConnections AdoConn)
        {
            _AdoConn = AdoConn;
        }

        public DetailedReportSummary GetDetailedReportSummary(int UserId)
        {
            try
            {
                DetailedReportSummary result = null;
                Hashtable hashtable = new Hashtable();
                hashtable.Add("@UserId", UserId);
                DataSet dt = _AdoConn.GetDataSetResults("FTRRW_GetDetailedReportSummary", CommandType.StoredProcedure, hashtable, "testspartaxxdb");
                if(dt != null && dt.Tables.Count == 5)
                {
                    
                }
                return result;
            }
            catch (Exception ex)
            {
                return null;
            }
        }
    }
}
