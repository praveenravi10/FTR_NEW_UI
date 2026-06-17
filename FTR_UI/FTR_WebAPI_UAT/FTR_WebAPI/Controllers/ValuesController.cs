using FTR.BusinessObjects;
using FTR.BusinessServices;
using log4net;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Threading.Tasks;
using System.Web.Http;
using Newtonsoft.Json;

namespace FTR_WebAPI.Controllers
{
    public class ValuesController : ApiController
    {
        public readonly IUserDetailsService _IUserDetailsService;
        public readonly IGooglePlacesService _IGooglePlacesService;
        private readonly ILog _logger;
        private readonly IEventLogService _IEventLogService;
        string hostName = System.Net.Dns.GetHostName();

        public ValuesController()
        {
            _IUserDetailsService = new UserDetailsService();
            _IGooglePlacesService = new GooglePlacesService();
            _IEventLogService = new EventLogService();
            _logger = LogManager.GetLogger("FTR_WebAPI Logger");
        }

        [HttpGet]
        public async Task<HttpResponseMessage> GetCountryDetails()
        {
            try
            {
                var obj = _IUserDetailsService.GetCountryDetails();
                if (obj != null)
                {
                    return Request.CreateResponse(HttpStatusCode.OK, obj);
                }
                return Request.CreateErrorResponse(HttpStatusCode.NotFound, "Error");
            }
            catch (Exception ex)
            {
                _logger.Info("------GetCountryDetails()--------------Message: " + ex.Message+ " /r/n InnerException: " + ex.InnerException);
                throw ex;
            }
        }

        [HttpGet]
        public async Task<HttpResponseMessage> GetGooglePropertyAddressDetails(string SearchText)
        {
            try
            {
                var obj = _IGooglePlacesService.GetGooglePropertyAddressDetails(SearchText);
                if (obj != null)
                {
                    return Request.CreateResponse(HttpStatusCode.OK, obj);
                }
                return Request.CreateErrorResponse(HttpStatusCode.NotFound, "Error");
            }
            catch (Exception ex)
            {
                _logger.Info("------GetCountryDetails()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                throw ex;
            }
        }

        [HttpPost]
        public async Task<HttpResponseMessage> WebEventLogs(EventLogBO objEventLog)
        {
            ILog _loggerWeb = LogManager.GetLogger("FTR Logger");
            try
            {
                objEventLog.ProjectName = "FTR_Web";
                objEventLog.HostName = hostName;
                objEventLog.Date = DateTime.Now;

                if (objEventLog.IsOnlyTextLog)
                {
                    _loggerWeb.Info("------WebMethodName: " + objEventLog.WebMethodName + "-----------" + objEventLog + "------------------");
                    return Request.CreateResponse(HttpStatusCode.OK, "Log written successfully");
                }
                else
                {
                    var val = _IEventLogService.EventLog(objEventLog);
                    if (val)
                    {
                        return Request.CreateResponse(HttpStatusCode.OK, val);
                    }
                    _logger.Info("EventLog SP Error");
                    return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, "EventLog SP Error");
                }
            }
            catch (Exception ex)
            {
                _logger.Info("EventLog SP Error: -----------ExceptionMessage: " + ex.Message + " /r/n------------InnerException: " + ex.InnerException);
                throw ex;
            }
        }

        [HttpGet]
        public async Task<HttpResponseMessage> GetMailingAddressDetails(string searchText, string filterBy)
        {
            try
            {
                var obj = _IUserDetailsService.GetMailingAddresses(searchText, filterBy);
                if (obj != null)
                {
                    return Request.CreateResponse(HttpStatusCode.OK, obj);
                }
                return Request.CreateErrorResponse(HttpStatusCode.NotFound, "Error");
            }
            catch (Exception ex)
            {
                _logger.Info("------GetMailingAddresses()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                throw ex;
            }
        }
    }
}
