using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using FTR.BusinessObjects;
using FTR.Ado.DataAccess;
using System.Collections;

namespace FTR.BusinessServices
{
   public class ClientDetailsService : IClientDetailsService
    {
        public readonly UnitOfWork _UnitOfWork;
        public ClientDetailsService()
        {
            _UnitOfWork = new UnitOfWork();
        }

        public bool Client_InsertUpdate(ClientDetailsBO ObjClientDetails)
        {
            return _UnitOfWork.ClientMasterDetailsRepocitory.Client_InsertUpdate(ObjClientDetails);
        }

        public List<ClientDetailsBO> GetClients(int? ClientID)
        {
            return _UnitOfWork.ClientMasterDetailsRepocitory.GetClients(ClientID);
        }

        public bool DeleteClients(int? ClientID)
        {
            return _UnitOfWork.ClientMasterDetailsRepocitory.DeleteClients(ClientID);
        }
    }
}
