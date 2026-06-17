using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using FTR.BusinessObjects;
using System.Collections;
using System.Data;

namespace FTR.Ado.DataAccess
{
    public class EventLogRepocitory : IEventLogRepocitory
    {
        private readonly AdoConnections _AdoConn;
        public EventLogRepocitory(AdoConnections AdoConn)
        {
            _AdoConn = AdoConn;
        }

        public bool EventLogs(EventLogBO objEventLog)
        {
            try
            {
                Hashtable hashtable = new Hashtable();
                hashtable.Add("@Date", objEventLog.Date);
                hashtable.Add("@HostName", objEventLog.HostName);
                hashtable.Add("@ProjectName", objEventLog.ProjectName);
                hashtable.Add("@UserID", objEventLog.UserID);
                hashtable.Add("@WebMethodName", objEventLog.WebMethodName);
                hashtable.Add("@APIMethodName", objEventLog.APIMethodName);
                hashtable.Add("@Description", objEventLog.Description);
                hashtable.Add("@ExceptionMessage", objEventLog.ExceptionMessage);
                hashtable.Add("@InnerException", objEventLog.InnerException);
                hashtable.Add("@ExceptionData", objEventLog.ExceptionData);
                var count = _AdoConn.ExecuteNonQuery("USP_EventLog", CommandType.StoredProcedure, hashtable, "testspartaxxdb");
                if (count > 0)
                {
                    return true;
                }
                return false;
            }
            catch (Exception ex)
            {

                throw;
            }
        }
    }
}
