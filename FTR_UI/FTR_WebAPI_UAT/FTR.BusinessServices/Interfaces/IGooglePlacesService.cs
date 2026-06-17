using FTR.BusinessObjects;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FTR.BusinessServices
{
    public interface IGooglePlacesService
    {
        List<GooglePlacesBO> GetGooglePropertyAddressDetails(string Search);
    }
}
