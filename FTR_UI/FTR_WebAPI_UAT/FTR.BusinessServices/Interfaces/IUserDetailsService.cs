using FTR.BusinessObjects;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FTR.BusinessServices
{
    public interface IUserDetailsService
    {
        UserDetailsBO AuthenticateUser(UserDetailsBO objUser);
        string User_InsertUpdate(UserDetailsBO objUserDetails);
        List<UserDetailsBO> GetUsers(int? UserID);
        bool DeleteUser(int UserID);
        CountyDetailsBO GetCountryDetails();
        bool ValidateForgotPasssword(string EMailID,string baseUrl);
        UserDetailsBO CheckResetPasswordFromLink(string EncryptedParameter);
        List<FormFieldsBO> GetMailingAddresses(string searchText, string filterBy);
    }
}
