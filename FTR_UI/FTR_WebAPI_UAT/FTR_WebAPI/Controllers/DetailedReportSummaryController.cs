using FTR.BusinessObjects.ReportWriter;
using FTR.BusinessServices.Implementation;
using FTR.BusinessServices.Interfaces;
using log4net;
using System;
using System.Net;
using System.Net.Http;
using System.Threading.Tasks;
using System.Web.Http;

namespace FTR_WebAPI.Controllers
{
    public class DetailedReportSummaryController : ApiController
    {
        private readonly ILog _logger;
        private readonly IDetailedReportSummaryService _IDetailedReportSummaryService;
        public DetailedReportSummaryController()
        {
            _logger = LogManager.GetLogger("FTR_WebAPI Logger");
            _IDetailedReportSummaryService = new DetailedReportSummaryervice();
        }

        [HttpGet]
        public async Task<HttpResponseMessage> GetDetailedReportSummary(int UserId)
        {
            _logger.Info("---------GetDetailedReportSummary()-- Starts ------------");
            try
            {
                DetailedReportSummary result = _IDetailedReportSummaryService.GetDetailedReportSummary(UserId);
                if(result != null)
                {
                    return Request.CreateResponse(HttpStatusCode.OK, result);
                }
                return Request.CreateErrorResponse(HttpStatusCode.NotFound, "Error");
            }
            catch(Exception ex)
            {
                _logger.Info("Error:------GetDetailedReportSummary()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                throw ex;
            }
        }

    }
}
