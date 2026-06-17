using FTR.BusinessObjects;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FTR.Ado.DataAccess
{
    public interface IEventLogRepocitory
    {
        bool EventLogs(EventLogBO objEventLog);
    }
}
