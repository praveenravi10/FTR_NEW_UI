using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using FTR.BusinessObjects;
using FTR.BusinessObjects.ReportWriter;

namespace FTR.Ado.DataAccess
{
    public interface IReportWriterRepository
    {
        int SaveDetailedReportWriter(DetailedReportWriter reportInfo);
        List<Salutation> GetAllSalutations();
        List<FloodZone> GetAllFloodZones();
        List<Estate> GetAllEstates();
        List<PropertyType> GetAllPropertyTypes();
        List<SalesPerson> GetAllSalesPersons();
        DetailedReportWriter GetDetailedReportWriter(DetailedReportWriter input);
        List<BasicInformation> GetAllBasicInformation(string appraiserName, int state);
        string GenerateReport(ReportInput ReportInput);
        string PreviewReport(ReportInput ReportInput);
        string GenerateEditedReport(EditedContent ReportInput);
        string DownloadEditedReport(EditedContent _content);
        int SaveAppraiserInformation(FTR.BusinessObjects.AppraiserInformation apprInfo);
        UserDetails AuthenticateUser(UserDetails objUser);
        List<State> GetAllStates();
        List<AppraiserDetails> GetAppraiserState(string appraiserName);
        AppraiserDetails GetAppraiserDetails(string appraiserName, string stateName);
        OMSData GetClientInformationFromOMS(string ProposalId);
        List<BasicInformation> GetAllAppraiserInformation();
        List<UserDetails> GetUserAccessDetails();
        int UpdateUserAccess(UserDetails usrDetail);
        UserDetails ValidateEmailId(string EmailId);
        UserDetails ValidateUser(UserDetails userDetail);
        bool UpdateUserDetail(UserDetails usrDetail);
        string CreateNewUser(UserDetails objUser);
        DetailedReportSummary GetDetailedReportSummary(int UserId);
        int UpdateStatusInAddress(ReportInput input);
        int UpdateDueDateInAddress(ReportInput input);
        int CreateDetailedReportAddress(DetailedReportWriter input);
        int DeleteDetailedReport(ReportInput input);
        List<Cities> GetCities(int stateID);
        string SaveExcelUtility(DetailedReportWriter input, bool IsTIExcel);
        string GetDefaultExcelFile(DetailedReportWriter input);
        List<UserDetails> GetSharedUsers(ReportInput input);
        int SaveSharedUsers(ReportInput input);
        int SaveCostIndexFactorData(CostIndexFactor input);
        CostIndexFactor GetCostIndexFactor();
        DetailedReportWriter UploadExcelUtility(DetailedReportWriter input, bool IsTIExcel);
        void GhostscriptProcess(string source, string destination, string task);
        string ReadValuesFromExcel(string ExcelPath, string ExcelUrlPath);
        string GetExcelTemplateByReportType(int? ReportTy, bool IsTI = false);
        List<Cities> GetAllCity(string cityname);
        List<State> GetStatebyCity(int stateId);
        string GetExcelOnlineUrl(int addressId, string excelFileName, string jobNumber = "");
        bool SyncExcelFromSharePoint(int addressId, string excelFileName);
        bool DeleteExcelFromSharePoint(int addressId, string excelFileName);
        string UploadReportToSharePoint(EditedContent editedInfo);
        string SyncReportFromSharePoint(int addressId);
        string[] UploadWordReportToSharePoint(int addressId, int userId);
        string[] CheckWordFileModified(int addressId);
        void SaveSharePointEditHtml(int addressId, string html);
        string GetSharePointEditHtml(int addressId);
    }
}
