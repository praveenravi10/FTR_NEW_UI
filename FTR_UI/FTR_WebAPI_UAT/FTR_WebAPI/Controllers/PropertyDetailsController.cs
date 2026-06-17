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
    public class PropertyDetailsController : ApiController
    {
        public readonly IPropertyDetailsService _IPropertyMasterService;
        private readonly ILog _logger;

        public PropertyDetailsController()
        {
            _IPropertyMasterService = new PropertyDetailsService();
            _logger = LogManager.GetLogger("FTR_WebAPI Logger");
        }

        [HttpPost]
        public async Task<HttpResponseMessage> InsertPropertyDetails([FromBody]PropertyDetailsBO objPropertyDetails)
        {
            try
            {
                objPropertyDetails.QueryType = "INSERT";
                var result = _IPropertyMasterService.Property_InsertUpdate(objPropertyDetails);

                if (result)
                {
                    return Request.CreateResponse(HttpStatusCode.OK, result);
                }
                else
                {
                    return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, "Error In Property Insertion");
                }
            }
            catch (Exception ex)
            {
                _logger.Info("------InsertPropertyDetails()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                throw ex;
            }
        }

        [HttpPost]
        public async Task<HttpResponseMessage> UpdatePropertyDetails([FromBody]PropertyDetailsBO objPropertyDetails)
        {
            try
            {
                objPropertyDetails.QueryType = "UPDATE";
                var result = _IPropertyMasterService.Property_InsertUpdate(objPropertyDetails);

                if (result)
                {
                    return Request.CreateResponse(HttpStatusCode.OK, result);
                }
                else
                {
                    return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, "Error In Property Updation");
                }
            }
            catch (Exception ex)
            {
                _logger.Info("------UpdatePropertyDetails()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                throw ex;
            }
        }

        [HttpPost]
        public async Task<HttpResponseMessage> GetProperty([FromBody]int? PropertyId)
        {
            HttpResponseMessage message = Request.CreateResponse(HttpStatusCode.OK);
            try
            {
                var result = _IPropertyMasterService.GetProperty(PropertyId);

                if (result.Count > 0)
                {
                    return Request.CreateResponse(HttpStatusCode.OK, result);
                }
                else
                {
                    return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, "Error In GetProperty");
                }
            }
            catch (Exception ex)
            {
                _logger.Info("------GetProperty()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                throw ex;
            }
        }

        [HttpPost]
        public async Task<HttpResponseMessage> DeleteProperty([FromBody]int? PropertyId)
        {
            HttpResponseMessage message = Request.CreateResponse(HttpStatusCode.OK);
            try
            {
                var result = _IPropertyMasterService.DeleteProperty(PropertyId);

                if (result)
                {
                    return Request.CreateResponse(HttpStatusCode.OK, result);
                }
                else
                {
                    return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, "Error In Propertydelete");
                }
            }
            catch (Exception ex)
            {
                _logger.Info("------DeleteProperty()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                throw ex;
            }
        }
    }
}
