using FTR.Ado.DataAccess;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using FTR.BusinessObjects;

namespace FTR.BusinessServices
{
    public class EventLogService: IEventLogService
    {
        public readonly UnitOfWork _UnitOfWork;
        public EventLogService()
        {
            _UnitOfWork = new UnitOfWork();
        }

        public bool EventLog(EventLogBO objEventLog)
        {
            return _UnitOfWork.EventLogRepocitory.EventLogs(objEventLog);
        }
    }
}
