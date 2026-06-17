using System.Collections.Generic;
using System.Data;
using System.IO;

namespace FTR.BusinessServices.Interfaces
{
    public interface IOmsDataService
    {
        DataTable GetOmsData();
        bool UploadOmsData(Stream fileStream);
    }
}
