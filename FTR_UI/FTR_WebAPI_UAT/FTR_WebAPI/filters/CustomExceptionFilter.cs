using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Net;
using System.Net.Http;
using System.Web.Http.Filters;
using log4net;
using FTR.BusinessServices;
using FTR.BusinessObjects;

namespace FTR_WebAPI.filters
{
    public class CustomExceptionFilter : ExceptionFilterAttribute, IExceptionFilter
    {
        private readonly ILog _logger = LogManager.GetLogger("FTR_WebAPI Logger");
        private readonly IEventLogService _IEventLogService = new EventLogService();
        string hostName = System.Net.Dns.GetHostName();

        public override void OnException(HttpActionExecutedContext filterContext)
        {
            var controllerName = filterContext.ActionContext.ControllerContext.ControllerDescriptor.ControllerName;
            var actionName = filterContext.ActionContext.ActionDescriptor.ActionName;

            var response = new HttpResponseMessage(HttpStatusCode.InternalServerError)
            {
                Content = new StringContent("An unhandled exception was thrown by service."),
                ReasonPhrase = "Internal Server Error.Please Contact your Administrator."
            };
            _logger.Error(" ControllerName: " + controllerName + " ActionName: " + actionName, filterContext.Exception);
            EventLogs("/"+ controllerName + "/"+ actionName + "", filterContext.Exception.Message, filterContext.Exception.InnerException == null ? "" : filterContext.Exception.InnerException.ToString());
            filterContext.Response = response;
        }

        public void EventLogs(string APIMethodName, string ExceptionMessage, string InnerException)
        {
            EventLogBO objEventLog = new EventLogBO();
            try
            {
                objEventLog.ProjectName = "FTR_Web";
                objEventLog.HostName = hostName;
                objEventLog.Date = DateTime.Now;
                objEventLog.ProjectName = "FTR_WebAPI";
                objEventLog.Description = "API Custom Exception Error";
                objEventLog.APIMethodName = APIMethodName;
                objEventLog.ExceptionMessage = ExceptionMessage;
                objEventLog.InnerException = InnerException;

                _IEventLogService.EventLog(objEventLog);
            }
            catch (Exception ex)
            {
                _logger.Info("Error in EventLog method in CustomExceptionFilter");
            }
        }
    }
}