using FTR.BusinessServices.Implementation;
using FTR.BusinessServices.Interfaces;
using log4net;
using System;
using System.IO;
using System.Net;
using System.Net.Http;
using System.Threading.Tasks;
using System.Web.Http;

namespace FTR_WebAPI.Controllers
{
    public class OmsDataController : ApiController
    {
        private readonly IOmsDataService _omsDataService;
        private static readonly ILog _logger = LogManager.GetLogger(typeof(OmsDataController));

        public OmsDataController()
        {
            _omsDataService = new OmsDataService();
        }

        [HttpPost]
        public HttpResponseMessage GetOmsData()
        {
            try
            {
                var dt = _omsDataService.GetOmsData();
                return Request.CreateResponse(HttpStatusCode.OK, dt);
            }
            catch (Exception ex)
            {
                _logger.Error("OmsDataController.GetOmsData", ex);
                return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, ex.Message);
            }
        }

        [HttpPost]
        public async Task<HttpResponseMessage> UploadOmsData()
        {
            try
            {
                if (!Request.Content.IsMimeMultipartContent())
                    return Request.CreateErrorResponse(HttpStatusCode.UnsupportedMediaType, "Multipart content expected.");

                var provider = new MultipartMemoryStreamProvider();
                await Request.Content.ReadAsMultipartAsync(provider);

                Stream fileStream = null;
                foreach (var content in provider.Contents)
                {
                    if (content.Headers.ContentDisposition?.FileName != null)
                    {
                        fileStream = await content.ReadAsStreamAsync();
                        break;
                    }
                }

                if (fileStream == null)
                    return Request.CreateErrorResponse(HttpStatusCode.BadRequest, "No file found in request.");

                bool success = _omsDataService.UploadOmsData(fileStream);

                return success
                    ? Request.CreateResponse(HttpStatusCode.OK, new { message = "OMS data uploaded successfully." })
                    : Request.CreateErrorResponse(HttpStatusCode.InternalServerError, "Upload failed.");
            }
            catch (Exception ex)
            {
                _logger.Error("OmsDataController.UploadOmsData", ex);
                return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, ex.Message);
            }
        }
    }
}
