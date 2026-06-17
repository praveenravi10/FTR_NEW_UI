using FTR.BusinessObjects;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Collections;
using System.Data;
using System.Data.SqlClient;

namespace FTR.Ado.DataAccess
{
    public class ClientDetailsRepocitory : IClientDetailsRepocitory
    {
        private readonly AdoConnections _AdoConn;

        public ClientDetailsRepocitory(AdoConnections AdoConn)
        {
            _AdoConn = AdoConn;
        }

        public bool Client_InsertUpdate(ClientDetailsBO ObjClientDetails)
        {         
            try
            {
                Hashtable hashtable = new Hashtable();
                hashtable.Add("@QueryType", ObjClientDetails.QueryType);
                hashtable.Add("@ClientName", ObjClientDetails.ClientName);
                hashtable.Add("@ClientCompany", ObjClientDetails.ClientCompany);
                hashtable.Add("@ClientAddress", ObjClientDetails.ClientAddress);
                hashtable.Add("@ClientState", ObjClientDetails.ClientState);
                hashtable.Add("@ClientCity", ObjClientDetails.ClientCity);
                hashtable.Add("@ClientZip", ObjClientDetails.ClientZip);
                hashtable.Add("@Createdby", ObjClientDetails.CreatedBy);
                hashtable.Add("@ClientID", ObjClientDetails.ClientID);
                var count = _AdoConn.ExecuteNonQuery("USP_ClientDetails_IU", CommandType.StoredProcedure, hashtable, "testspartaxxdb");
                if (count > 0)
                {
                    return true;
                }
                return false;
            }
            catch (Exception ex)
            {
                return false;
            }
        }

        public List<ClientDetailsBO> GetClients(int? ClientID)
        {
            var obj = new List<ClientDetailsBO>();
            try
            {
                DataTable dt = new DataTable();
                Hashtable hashtable = new Hashtable();
                hashtable.Add("@QueryType", "SELECT");
                hashtable.Add("@ClientID", ClientID);
                dt = _AdoConn.GetDataTableResults("USP_ClientDetails_SelDel", CommandType.StoredProcedure, hashtable, "testspartaxxdb");
                var myEnumerable = dt.AsEnumerable();
                obj = (from items in myEnumerable
                       select new ClientDetailsBO()
                       {
                           ClientID = items.Field<int?>("ClientID"),
                           ClientName = items.Field<string>("ClientName"),
                           ClientCompany = items.Field<string>("ClientCompany"),
                           ClientAddress = items.Field<string>("ClientAddress"),
                           ClientCityID = items.Field<int?>("ClientCity"),
                           ClientStateID = items.Field<int?>("ClientState"),
                           ClientZip = items.Field<int?>("ClientZip"),
                       }).ToList();
                return obj;
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }

        public bool DeleteClients(int? ClientID)
        {
            try
            {
                Hashtable hashtable = new Hashtable();
                hashtable.Add("@QueryType", "DELETE");
                hashtable.Add("@ClientID", ClientID);
                var count = _AdoConn.ExecuteNonQuery("USP_ClientDetails_SelDel", CommandType.StoredProcedure, hashtable, "testspartaxxdb");
                if (count > 0)
                {
                    return true;
                }
                return false;
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }
    }
}
