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
    public class UserDetailsRepocitory : IUserDetailsRepocitory
    {
        private readonly AdoConnections _AdoConn;
        public UserDetailsRepocitory(AdoConnections AdoConn)
        {
            _AdoConn = AdoConn;
        }

        public UserDetailsBO AuthenticateUser(UserDetailsBO objUser)
        {
            var objUserDetails = new UserDetailsBO();
            try
            {
                Hashtable hashtable = new Hashtable();
                hashtable.Add("@UserName", objUser.UserName);
                hashtable.Add("@Password", objUser.Password);
                var dt = _AdoConn.GetDataTableResults("USP_AuthenticateUser", CommandType.StoredProcedure, hashtable, "testspartaxxdb");
                if (dt.Rows.Count > 0)
                {
                    var myEnumerable = dt.AsEnumerable();
                    objUserDetails = (from items in myEnumerable
                                      select new UserDetailsBO()
                                      {
                                          UserID = items.Field<int>("UserID"),
                                          UserName = items.Field<string>("UserName"),
                                          Password = items.Field<string>("Password"),
                                          Name = items.Field<string>("Name"),
                                          Email = items.Field<string>("Email"),
                                          DateofBirth = items.Field<DateTime?>("DateofBirth")
                                      }).FirstOrDefault();
                    return objUserDetails;
                }
                return null;
            }
            catch (Exception ex)
            {
                return null;
                //throw ex;
            }
        }

        public string User_InsertUpdate(UserDetailsBO objUserDetails)
        {
            try
            {
                Hashtable hashtable = new Hashtable();
                hashtable.Add("@QueryType", objUserDetails.QueryType);
                hashtable.Add("@UserName", objUserDetails.UserName);
                hashtable.Add("@Password", objUserDetails.Password);
                hashtable.Add("@Name", objUserDetails.Name);
                hashtable.Add("@Email", objUserDetails.Email);
                hashtable.Add("@DateofBirth", objUserDetails.DateofBirth);
                hashtable.Add("@Address", objUserDetails.Address);
                hashtable.Add("@State", objUserDetails.State);
                hashtable.Add("@City", objUserDetails.City);
                hashtable.Add("@Zip", objUserDetails.Zip);
                hashtable.Add("@ChangedBy", objUserDetails.ChangedBy);
                hashtable.Add("@UserID", objUserDetails.UserID);
                var count = _AdoConn.ExecuteScalar("USP_UserDetails_IU", CommandType.StoredProcedure, hashtable, "testspartaxxdb");
                return count;
            }
            catch (Exception ex)
            {
                return null;
                //throw ex;
            }
        }

        public List<UserDetailsBO> GetUsers(int? UserID)
        {
            var objUserDetails = new List<UserDetailsBO>();
            try
            {
                Hashtable hashtable = new Hashtable();
                hashtable.Add("@QueryType", "SELECT");
                hashtable.Add("@UserID", UserID);
                var dt = _AdoConn.GetDataTableResults("USP_UserDetails_SelDel", CommandType.StoredProcedure, hashtable, "testspartaxxdb");
                if (dt.Rows.Count > 0)
                {
                    var myEnumerable = dt.AsEnumerable();
                    objUserDetails = (from items in myEnumerable
                                      select new UserDetailsBO()
                                      {
                                          UserID = items.Field<int>("UserID"),
                                          UserName = items.Field<string>("UserName"),
                                          Password = items.Field<string>("Password"),
                                          Name = items.Field<string>("Name"),
                                          Email = items.Field<string>("Email"),
                                          DateofBirth = items.Field<DateTime?>("DateofBirth"),
                                          Address = items.Field<string>("Address"),
                                          StateID = items.Field<int?>("StateID"),
                                          CityID = items.Field<int?>("CityID"),
                                          Zip = items.Field<int?>("Zip")
                                      }).ToList();
                }
                return objUserDetails;
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }

        public bool DeleteUser(int UserID)
        {
            try
            {
                Hashtable hashtable = new Hashtable();
                hashtable.Add("@QueryType", "DELETE");
                hashtable.Add("@UserID", UserID);
                var count = _AdoConn.ExecuteNonQuery("USP_UserDetails_SelDel", CommandType.StoredProcedure, hashtable, "testspartaxxdb");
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

        public CountyDetailsBO GetCountryDetails()
        {
            Hashtable hashtable = new Hashtable();
            var objCounty = new CountyDetailsBO();
            try
            {
                var ds = _AdoConn.GetDataSetResults("Get_StateAndCity", CommandType.StoredProcedure, hashtable, "testspartaxxdb");
                if (ds.Tables.Count == 2)
                {
                    if (ds.Tables[0].Rows.Count > 0)
                    {
                        var myEnumerable = ds.Tables[0].AsEnumerable();
                        objCounty.StateList = (from items in myEnumerable
                                               select new StateDetailsBO()
                                               {
                                                   StateID = items.Field<int>("stateID"),
                                                   StateName = items.Field<string>("stateName"),
                                               }).ToList();
                    }
                    if (ds.Tables[1].Rows.Count > 0)
                    {
                        var myEnumerable = ds.Tables[1].AsEnumerable();
                        objCounty.CityList = (from items in myEnumerable
                                              select new CityDetailsBO()
                                              {
                                                  CityID = items.Field<int>("CityID"),
                                                  StateID = items.Field<int>("StateID"),
                                                  CityName = items.Field<string>("CityName"),
                                              }).ToList();
                    }
                }
                return objCounty;
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }

        public UserDetailsBO ValidateForgotPasssword(string EMailID)
        {
            UserDetailsBO objUserDetails = null;
            try
            {
                Hashtable hashtable = new Hashtable();
                hashtable.Add("@EMailID", EMailID);
                var dt = _AdoConn.GetDataTableResults("USP_ValidateForgotPasswordDetails", CommandType.StoredProcedure, hashtable, "testspartaxxdb");
                if (dt.Rows.Count > 0)
                {
                    objUserDetails = new UserDetailsBO();
                    var myEnumerable = dt.AsEnumerable();
                    objUserDetails = (from items in myEnumerable
                                      select new UserDetailsBO()
                                      {
                                          UserID = items.Field<int>("UserID"),
                                          UserName = items.Field<string>("UserName"),
                                          Email = items.Field<string>("Email"),
                                      }).FirstOrDefault();
                }
                return objUserDetails;
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }

        public UserDetailsBO CheckResetPasswordFromLink(UserDetailsBO objUser)
        {
            var objUserDetails = new UserDetailsBO();
            try
            {
                Hashtable hashtable = new Hashtable();
                hashtable.Add("@UserID", objUser.UserID);
                hashtable.Add("@Email", objUser.Email);
                var dt = _AdoConn.GetDataTableResults("USP_CheckResetPasswordFromLink", CommandType.StoredProcedure, hashtable, "testspartaxxdb");
                if (dt.Rows.Count > 0)
                {
                    var myEnumerable = dt.AsEnumerable();
                    objUserDetails = (from items in myEnumerable
                                      select new UserDetailsBO()
                                      {
                                          UserID = items.Field<int>("UserID"),
                                          UserName = items.Field<string>("UserName"),
                                          Password = items.Field<string>("Password"),
                                          Name = items.Field<string>("Name"),
                                          Email = items.Field<string>("Email"),
                                          PhoneNumber = items.Field<string>("PhoneNumber")
                                      }).FirstOrDefault();
                    return objUserDetails;
                }
                return null;
            }
            catch (Exception ex)
            {
                return null;
                //throw ex;
            }
        }

        public List<FormFieldsBO> GetMailingAddresses(string searchText, string filterBy)
        {
            try
            {
                var mlAddrD = new List<FormFieldsBO>();

                Hashtable hashtable = new Hashtable();
                hashtable.Add("@filterBy", filterBy);

                if (filterBy == "MAILADDR")
                {
                    hashtable.Add("@mailAddr", searchText);

                    var dtab = _AdoConn.GetDataTableResults("GetMailingAddressDetails", CommandType.StoredProcedure, hashtable, "testspartaxxdb");

                    if (dtab.Rows.Count > 0)
                    {
                        var myEnumerable = dtab.AsEnumerable();
                        mlAddrD = (from items in myEnumerable
                                   select new FormFieldsBO()
                                   {
                                       ClientInfo_MailingAddress = items.Field<string>("ClientInfo_MailingAddress")
                                   }).ToList();
                        return mlAddrD;
                    }
                }
                else
                {
                    hashtable.Add("@mailAddr", searchText);

                    var dt = _AdoConn.GetDataTableResults("GetMailingAddressDetails", CommandType.StoredProcedure, hashtable, "testspartaxxdb");

                    if (dt.Rows.Count > 0)
                    {
                        var myEnumerable = dt.AsEnumerable();
                        mlAddrD = (from items in myEnumerable
                                   select new FormFieldsBO()
                                   {
                                       ReportId = items.Field<int?>("ReportId"),
                                       UserID = items.Field<int?>("UserID"),
                                       IsActive = items.Field<bool>("IsActive"),
                                       ClientInfo_MailingAddress = items.Field<string>("ClientInfo_MailingAddress"),
                                       PropertyInfo_PropertyAddress = items.Field<string>("PropertyInfo_PropertyAddress"),
                                       ClientInfo_ContactName = items.Field<string>("ClientInfo_ContactName"),
                                       ClientInfo_Company = items.Field<string>("ClientInfo_Company"),
                                       ClientInfo_City = items.Field<string>("ClientInfo_City"),
                                       ClientInfo_State = items.Field<string>("ClientInfo_State"),
                                       ClientInfo_Zip = items.Field<string>("ClientInfo_Zip"),
                                       PropertyInfo_City = items.Field<string>("PropertyInfo_City"),
                                       PropertyInfo_State = items.Field<string>("PropertyInfo_State"),
                                       PropertyInfo_Zip = items.Field<int?>("PropertyInfo_Zip"),
                                       PropertyInfo_AditionalDescription = items.Field<string>("PropertyInfo_AditionalDescription"),
                                       OConnorInfo_PreparedBy = items.Field<string>("OConnorInfo_PreparedBy"),
                                       OConnorInfo_PreparedByTitle = items.Field<string>("OConnorInfo_PreparedByTitle"),
                                       OConnorInfo_Address = items.Field<string>("OConnorInfo_Address"),
                                       OConnorInfo_City = items.Field<string>("OConnorInfo_City"),
                                       OConnorInfo_State = items.Field<string>("OConnorInfo_State"),
                                       OConnorInfo_Zip = items.Field<string>("OConnorInfo_Zip"),
                                       OConnorInfo_Phone = items.Field<string>("OConnorInfo_Phone"),
                                       OConnorInfo_ReportDate = items.Field<string>("OConnorInfo_ReportDate"),
                                       Depreciable_DepreciableBasis = items.Field<decimal?>("Depreciable_DepreciableBasis"),
                                       MonthBuilding = items.Field<int?>("MonthBuilding"),
                                       YearBuilding = items.Field<int?>("YearBuilding"),
                                       YearStudyApplied = items.Field<decimal?>("YearStudyApplied"),
                                       TaxRate = items.Field<int?>("TaxRate"),
                                       DiscountRate = items.Field<decimal?>("DiscountRate"),
                                       CostSegregationStudyFee = items.Field<decimal?>("CostSegregationStudyFee"),
                                       Building = items.Field<decimal?>("Building"),
                                       Flooring = items.Field<decimal?>("Flooring"),
                                       NumberOf_ACtons = items.Field<decimal?>("NumberOf_ACtons"),
                                       StorageAccessDoors = items.Field<decimal?>("StorageAccessDoors"),
                                       LandSquareFootage = items.Field<decimal?>("LandSquareFootage"),
                                       EstimatedPercentOfLand = items.Field<decimal?>("EstimatedPercentOfLand"),
                                       LandscapingSquareFootage = items.Field<decimal?>("LandscapingSquareFootage"),
                                       NumberOfStories = items.Field<decimal?>("NumberOfStories"),
                                       NumberOfUnitsWithAppliances = items.Field<decimal?>("NumberOfUnitsWithAppliances"),
                                       Tons_Of_AC = items.Field<int?>("Tons_Of_AC"),
                                       BonusDeprepreciationValue = items.Field<decimal?>("BonusDeprepreciationValue"),
                                       chkBonusDepr = items.Field<bool>("chkBonusDepr"),
                                       chkMidQuarter = items.Field<bool>("chkMidQuarter"),
                                       chkCapitalGains = items.Field<bool>("chkCapitalGains"),
                                       chkYield = items.Field<bool>("chkYield"),
                                       PurchasePriceOfLand = items.Field<decimal?>("PurchasePriceOfLand"),
                                       SalesPriceOfLand = items.Field<decimal?>("SalesPriceOfLand"),
                                       TotalSalesPrice = items.Field<decimal?>("TotalSalesPrice"),
                                       MonthOfSale = items.Field<decimal?>("MonthOfSale"),
                                       YearOfSale = items.Field<int?>("YearOfSale"),
                                       SalespriceOf_5YearProperty = items.Field<string>("SalespriceOf_5YearProperty"),
                                       SalespriceOf_7YearProperty = items.Field<string>("SalespriceOf_7YearProperty"),
                                       SalespriceOf_15YearProperty = items.Field<string>("SalespriceOf_15YearProperty"),
                                       CapRate = items.Field<decimal?>("CapRate"),
                                       Projected_NOI = items.Field<decimal?>("Projected_NOI"),
                                       PropertyType = items.Field<string>("PropertyType"),
                                       GeneratedDate = items.Field<string>("GeneratedDate"),
                                       IsADScalculation = items.Field<bool?>("IsADScalculation"),
                                       chkSpecifiedNPVInputsType = items.Field<string>("chkSpecifiedNPVInputsType"),
                                       Specified_NPV5years_Percent = items.Field<string>("Specified_NPV5years_Percent"),
                                       Specified_NPV7years_Percent = items.Field<string>("Specified_NPV7years_Percent"),
                                       Specified_NPV15years_Percent = items.Field<string>("Specified_NPV15years_Percent"),
                                       Specified_NPV5years = items.Field<string>("Specified_NPV5years"),
                                       Specified_NPV7years = items.Field<string>("Specified_NPV7years"),
                                       Specified_NPV15years = items.Field<string>("Specified_NPV15years")
                                   }).ToList();
                        return mlAddrD;
                    }
                }
                return mlAddrD;
            }
            catch (Exception ex)
            {
                return null;
            }
        }
    }
}
