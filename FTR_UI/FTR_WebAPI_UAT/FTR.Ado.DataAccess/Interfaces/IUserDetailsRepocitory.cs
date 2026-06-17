using FTR.BusinessObjects;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FTR.Ado.DataAccess
{
    public interface IUserDetailsRepocitory
    {
        UserDetailsBO AuthenticateUser(UserDetailsBO objUser);
        string User_InsertUpdate(UserDetailsBO objUserDetails);
        List<UserDetailsBO> GetUsers(int? UserID);
        bool DeleteUser(int UserID);
        CountyDetailsBO GetCountryDetails();
        UserDetailsBO ValidateForgotPasssword(string EMailID);
        UserDetailsBO CheckResetPasswordFromLink(UserDetailsBO objUser);
        List<FormFieldsBO> GetMailingAddresses(string searchText, string filterBy);
    }
}
