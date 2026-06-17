using FTR.BusinessObjects;
using System;
using System.Collections;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FTR.BusinessServices
{
    public interface IClientDetailsService
    {
        bool Client_InsertUpdate(ClientDetailsBO ObjClientDetails);
        List<ClientDetailsBO> GetClients(int? ClientID);
        bool DeleteClients(int? ClientID);
    }
}
