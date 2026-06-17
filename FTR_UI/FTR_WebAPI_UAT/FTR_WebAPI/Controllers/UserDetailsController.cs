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
    public class UserDetailsController : ApiController
    {
        public readonly IUserDetailsService _IUserDetailsService;
        private readonly ILog _logger;

        public UserDetailsController()
        {
            _IUserDetailsService = new UserDetailsService();
            _logger = LogManager.GetLogger("FTR_WebAPI Logger");
        }

        [HttpPost]
        public async Task<HttpResponseMessage> AuthendicateUser([FromBody]UserDetailsBO objUserDetails)
        {
            try
            {
                var obj = _IUserDetailsService.AuthenticateUser(objUserDetails);
                if (obj != null)
                {
                    return Request.CreateResponse(HttpStatusCode.OK, obj);
                }
                return Request.CreateErrorResponse(HttpStatusCode.NotFound, "User Not Exists");
            }
            catch (Exception ex)
            {
                _logger.Info("------AuthendicateUser()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                throw ex;
            }
        }

        [HttpPost]
        public async Task<HttpResponseMessage> UserCreation([FromBody]UserDetailsBO objUserDetails)
        {
            try
            {
                objUserDetails.QueryType = "INSERT";
                var result = _IUserDetailsService.User_InsertUpdate(objUserDetails);
                if (result != null && result != "false")
                {
                    return Request.CreateResponse(HttpStatusCode.OK, result);
                }
                else
                {
                    return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, "Error In UserCreation");
                }
            }
            catch (Exception ex)
            {
                _logger.Info("------UserCreation()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                throw ex;
            }
        }

        [HttpPost]
        public async Task<HttpResponseMessage> UserUpdation([FromBody]UserDetailsBO objUserDetails)
        {
            try
            {
                objUserDetails.QueryType = "UPDATE";
                var result = _IUserDetailsService.User_InsertUpdate(objUserDetails);
                if (result != null && result != "false")
                {
                    return Request.CreateResponse(HttpStatusCode.OK, result);
                }
                else
                {
                    return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, "Error In UserUpdation");
                }
            }
            catch (Exception ex)
            {
                _logger.Info("------UserUpdation()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                throw ex;
            }
        }

        [HttpPost]
        public async Task<HttpResponseMessage> GetUsers([FromBody]int? UserID)
        {
            try
            {
                var result = _IUserDetailsService.GetUsers(UserID);
                if (result.Count > 0)
                {
                    return Request.CreateResponse(HttpStatusCode.OK, result);
                }
                else
                {
                    return Request.CreateErrorResponse(HttpStatusCode.InternalServerError, "Error In GetUsers");
                }
            }
            catch (Exception ex)
            {
                _logger.Info("------GetUsers()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                throw ex;
            }
        }

        [HttpGet]
        public async Task<HttpResponseMessage> ValidateForgotPasssword(string EMailID)
        {
            _logger.Info("---------ValidateForgotPasssword()-- Start ------------");
            try
            {
                var baseUrl = Request.RequestUri.GetLeftPart(UriPartial.Authority);
                var result = _IUserDetailsService.ValidateForgotPasssword(EMailID, baseUrl);
                if (result)
                {
                    return Request.CreateResponse(HttpStatusCode.OK, result);
                }
                else
                {
                    return Request.CreateResponse(HttpStatusCode.NotAcceptable, "Email Not Exists");
                }
            }
            catch (Exception ex)
            {
                _logger.Info("Error:------ValidateForgotPasssword()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                throw ex;
            }
        }

        [HttpGet]
        public async Task<HttpResponseMessage> CheckResetPasswordFromLink(string EncryptedParameter)
        {
            try
            {
                var result = _IUserDetailsService.CheckResetPasswordFromLink(EncryptedParameter);
                if (result != null)
                {
                    return Request.CreateResponse(HttpStatusCode.OK, result);
                }
                else
                {
                    return Request.CreateResponse(HttpStatusCode.NotAcceptable, "Error");
                }
            }
            catch (Exception ex)
            {
                _logger.Info("------CheckResetPasswordFromLink()--------------Message: " + ex.Message + " /r/n InnerException: " + ex.InnerException);
                throw ex;
            }
        }
    }
}
