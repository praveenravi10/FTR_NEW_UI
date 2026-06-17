using FTR.BusinessObjects;
using System;
using System.Collections;
using System.Collections.Generic;
using System.Data;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FTR.Ado.DataAccess
{
    public class ReportRepocitory : IReportRepocitory
    {
        private readonly AdoConnections _AdoConn;

        public ReportRepocitory(AdoConnections AdoConn)
        {
            _AdoConn = AdoConn;
        }

        public bool SaveUserGeneratedReports(int UserID, string InputData, byte[] RepeortsData, string ReportStatus,string PropertyAddress)
        {
            Hashtable hashtable = new Hashtable();
            try
            {
                hashtable.Add("@UserID", UserID);
                hashtable.Add("@InputData", InputData);
                hashtable.Add("@RepeortsData", RepeortsData);
                hashtable.Add("@ReportStatus", ReportStatus);
                hashtable.Add("@PropertyAddress", PropertyAddress);
                var count = _AdoConn.ExecuteNonQuery("USP_UserGeneratedReports_I", CommandType.StoredProcedure, hashtable, "testspartaxxdb");
                if (count > 0)
                {
                    return true;
                }
                return false;
            }
            catch (Exception ex)
            {
                return false;
            }
        }
        public byte[] GetUserSavedReports(string PropertyAddress)
        {
            Hashtable hashtable = new Hashtable();
            try
            {
                byte[] RepeortsData = { };

                hashtable.Add("@PropertyAddress", PropertyAddress);
                DataTable dt  = _AdoConn.GetDataTableResults("USP_Get_FTR_Report", CommandType.StoredProcedure, hashtable, "testspartaxxdb");
                if (dt.Rows.Count > 0)
                {
                    //RepeortsData = Convert.ToByte(dt.Rows[0]["RepeortsData"].ToString());
                    //RepeortsData = Encoding.ASCII.GetBytes(dt.Rows[0]["RepeortsData"].ToString());
                    RepeortsData = (byte[])(dt.Rows[0]["RepeortsData"]);
                }

                return RepeortsData;
            }
            catch (Exception ex)
            {
                return null;
            }
        }
    }
}
