using System;
using System.Collections.Generic;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Web.Http;
using FTR.BusinessObjects;
using FTR.BusinessServices;
using System.Threading.Tasks;
using System.Collections;
using System.Data;
using System.Net.Http.Headers;
using log4net;

namespace FTR_WebAPI.Controllers
{
    public class ClientDetailsController : ApiController
    {

        public readonly ClientDetailsService _ClientDetailsService;
        private readonly ILog _logger;

        public ClientDetailsController()
        {
            _ClientDetailsService = new ClientDetailsService();
            _logger = LogManager.GetLogger("FTR_WebAPI Logger");
        }

        [HttpPost]
        public async Task<HttpResponseMessage> ClientCreation([FromBody]ClientDetailsBO ObjClientDetails)
        {
            try
            {
                ObjClientDetails.QueryType = "INSERT";
                var result = _ClientDetailsService.Client_InsertUpdate(ObjClientDetails);


                if (result)
                {
                    return Request.CreateResponse(HttpStatusCode.OK, result);
                }
                else
                {
                    return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, "Error In Client Creation");
                }
            }
            catch (Exception ex)
            {
                _logger.Info("------ClientCreation()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                throw ex;
            }
        }

        [HttpPost]
        public async Task<HttpResponseMessage> ClientUpdation([FromBody]ClientDetailsBO ObjClientDetails)
        {
            try
            {
                ObjClientDetails.QueryType = "UPDATE";
                var result = _ClientDetailsService.Client_InsertUpdate(ObjClientDetails);

                if (result)
                {
                    return Request.CreateResponse(HttpStatusCode.OK, result);
                }
                else
                {
                    return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, "Error In Client Updation");
                }
            }
            catch (Exception ex)
            {
                _logger.Info("------ClientUpdation()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                throw ex;
            }
        }

        [HttpPost]
        public async Task<HttpResponseMessage> GetClients([FromBody]int? ClientID)
        {
            try
            {
                var result = _ClientDetailsService.GetClients(ClientID);

                if (result.Count > 0)
                {
                    return Request.CreateResponse(HttpStatusCode.OK, result);
                }
                else
                {
                    return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, "Error In Selecting Client");
                }
            }
            catch (Exception ex)
            {
                _logger.Info("------GetClients()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                throw ex;
            }
        }

        [HttpPost]
        public async Task<HttpResponseMessage> DeleteClients([FromBody]int? ClientID)
        {
            HttpResponseMessage message = Request.CreateResponse(HttpStatusCode.OK);
            try
            {
                var result = _ClientDetailsService.DeleteClients(ClientID);

                if (result)
                {
                    return Request.CreateResponse(HttpStatusCode.OK, result);
                }
                else
                {
                    return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, "Error In Client Deletion");
                }
            }
            catch (Exception ex)
            {
                _logger.Info("------DeleteClients()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                throw ex;
            }
        }
    }
}
