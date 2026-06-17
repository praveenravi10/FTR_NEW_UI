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
    class PropertyDetailsRepocitory : IPropertyDetailsRepocitory
    {
        private readonly AdoConnections _AdoConn;

        public PropertyDetailsRepocitory(AdoConnections AdoConn)
        {
            _AdoConn = AdoConn;
        }

        public bool Property_InsertUpdate(PropertyDetailsBO objPropertyDetails)
        {
            try
            {
                Hashtable hashtable = new Hashtable();
                hashtable.Add("@QueryType", objPropertyDetails.QueryType);
                hashtable.Add("@ClientID", objPropertyDetails.ClientID);
                hashtable.Add("@PropertyAddress", objPropertyDetails.PropertyAddress);
                hashtable.Add("@PropertyCity", objPropertyDetails.PropertyCity);
                hashtable.Add("@PropertyState", objPropertyDetails.PropertyState);
                hashtable.Add("@PropertyZip", objPropertyDetails.PropertyZip);
                hashtable.Add("@PropertyDescription", objPropertyDetails.PropertyDescription);
                hashtable.Add("@ChangedBy", objPropertyDetails.CreatedBy);
                hashtable.Add("@PropertyId", objPropertyDetails.PropertyId);
                var count = _AdoConn.ExecuteNonQuery("USP_PropertyDetails_IU", CommandType.StoredProcedure, hashtable, "testspartaxxdb");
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

        public List<PropertyDetailsBO> GetProperty(int? PropertyId)
        {
            var obj = new List<PropertyDetailsBO>();
            try
            {
                DataTable dt = new DataTable();
                Hashtable hashtable = new Hashtable();
                hashtable.Add("@QueryType", "SELECT");
                hashtable.Add("@PropertyId", PropertyId);
                dt = _AdoConn.GetDataTableResults("USP_PropertyDetails_SelDel", CommandType.StoredProcedure, hashtable, "testspartaxxdb");
                var myEnumerable = dt.AsEnumerable();
                obj = (from items in myEnumerable
                       select new PropertyDetailsBO()
                       {
                           PropertyId = items.Field<int?>("PropertyID"),
                           PropertyAddress = items.Field<string>("PropertyAddress"),
                           PropertyStateID = items.Field<int?>("PropertyStateID"),
                           PropertyDescription = items.Field<string>("PropertyDescription"),
                           PropertyCityID = items.Field<int?>("PropertyCityID"),
                           IsActive = items.Field<bool?>("IsActive"),
                           PropertyZip = items.Field<int?>("PropertyZip"),

                       }).ToList();
                return obj;
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }

        public bool DeleteProperty(int? PropertyId)
        {
            try
            {
                Hashtable hashtable = new Hashtable();
                hashtable.Add("@QueryType", "DELETE");
                hashtable.Add("@PropertyID", PropertyId);
                var count = _AdoConn.ExecuteNonQuery("USP_PropertyDetails_SelDel", CommandType.StoredProcedure, hashtable, "testspartaxxdb");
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
