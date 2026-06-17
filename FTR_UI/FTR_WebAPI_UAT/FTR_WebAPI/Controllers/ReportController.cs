using FTR.BusinessServices;
using log4net;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Threading.Tasks;
using System.Web.Http;
using FTR.BusinessObjects;
using System.Drawing;
using System.IO;

namespace FTR_WebAPI.Controllers
{
    public class ReportController : ApiController
    {
        public readonly IReportService _IReportService;
        private readonly ILog _logger;

        public ReportController()
        {
            _IReportService = new ReportService();
            _logger = LogManager.GetLogger("FTR_WebAPI Logger");
        }

        [HttpPost]
        public async Task<HttpResponseMessage> GenerateReports(ReportsBO objReports)
        {
            try
            {
                var val = _IReportService.GenerateReports(objReports);
                if (val != null)
                {
                    return Request.CreateResponse(HttpStatusCode.OK, val);
                }
                _logger.Info("Error in SaveUserGeneratedReports");
                return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, "Internal Server Error");
            }
            catch (Exception ex)
            {
                _logger.Info("Error in SaveUserGeneratedReports Exception: " + ex.Message + "Inner Exception:" + ex.InnerException);
                throw ex;
            }
        }

        [HttpPost]
        public async Task<HttpResponseMessage> SaveUserGeneratedReports(ReportsBO objReports)
        {
            try
            {
                var val = _IReportService.SaveUserGeneratedReports(objReports);
                if (val != null)
                {
                    return Request.CreateResponse(HttpStatusCode.OK, val);
                }
                _logger.Info("Error in SaveAllReports");
                return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, "Internal Server Error");
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }

        [HttpPost]
        public async Task<HttpResponseMessage> GenerateExcelReport(ReportsBO objReports)
        {
            try
            {
                var val = _IReportService.GenerateExcelReport(objReports);
                if (val != null)
                {
                    return Request.CreateResponse(HttpStatusCode.OK, val);
                }
                _logger.Info("Error in GenerateExcelReport");
                return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, "Internal Server Error");
            }
            catch (Exception ex)
            {
                _logger.Info("Error in GenerateExcelReport Exception: " + ex.Message + "Inner Exception:" + ex.InnerException);
                throw ex;
            }
        }


        [HttpPost]
        public async Task<HttpResponseMessage> GetUserGeneratedReport(ReportsBO objReports)
        {
            try
            {
                byte[] RepeortsData = _IReportService.UserGeneratedReport(objReports.PropertyAddress);

                string Base64formet = Convert.ToBase64String(RepeortsData);

                #region Bytes to PDF Download

    //            byte[] bytes = Convert.FromBase64String(Base64formet);

    //            if(File.Exists(@"C:\file.pdf"))
    //                File.Delete(@"C:\file.pdf");

    //            System.IO.FileStream stream =
    //new FileStream(@"C:\file.pdf", FileMode.CreateNew);
    //            System.IO.BinaryWriter writer =
    //                new BinaryWriter(stream);
    //            writer.Write(bytes, 0, bytes.Length);
    //            writer.Close();
                #endregion

                if (Base64formet != null)
                {
                    return Request.CreateResponse(HttpStatusCode.OK, Base64formet);
                }
                _logger.Info("Error in GetUserReport");
                return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, "Internal Server Error");
            }
            catch (Exception ex)
            {
                _logger.Info("Error in GetUserReport Exception: " + ex.Message + "Inner Exception:" + ex.InnerException);
                throw ex;
            }
        }
    }
}
