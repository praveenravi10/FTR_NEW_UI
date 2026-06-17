using FTR.BusinessObjects;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;


namespace FTR.Ado.DataAccess
{
    public interface IPropertyDetailsRepocitory
    {
        bool Property_InsertUpdate(PropertyDetailsBO objPropertyDetails);
        List<PropertyDetailsBO> GetProperty(int? PropertyId);
        bool DeleteProperty(int? PropertyId);
    }
}
