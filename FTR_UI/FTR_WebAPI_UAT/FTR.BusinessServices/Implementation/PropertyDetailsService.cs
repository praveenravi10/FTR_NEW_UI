using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using FTR.BusinessObjects;
using FTR.Ado.DataAccess;

namespace FTR.BusinessServices
{
    public class PropertyDetailsService : IPropertyDetailsService
    {
        public readonly UnitOfWork _UnitOfWork;
        public PropertyDetailsService()
        {
            _UnitOfWork = new UnitOfWork();
        }

        public bool Property_InsertUpdate(PropertyDetailsBO objPropertyDetails)
        {
            return _UnitOfWork.PropertyDetailsRepocitory.Property_InsertUpdate(objPropertyDetails);
        }

        public List<PropertyDetailsBO> GetProperty(int? PropertyId)
        {
            return _UnitOfWork.PropertyDetailsRepocitory.GetProperty(PropertyId);
        }

        public bool DeleteProperty(int? PropertyId)
        {
            return _UnitOfWork.PropertyDetailsRepocitory.DeleteProperty(PropertyId);
        }
    }
}
