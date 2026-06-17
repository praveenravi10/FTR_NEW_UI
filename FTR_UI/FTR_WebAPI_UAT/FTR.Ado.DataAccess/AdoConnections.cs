using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Data;
using System.Data.SqlClient;
using System.Collections;
using System.Configuration;

namespace FTR.Ado.DataAccess
{
    public class AdoConnections
    {
        public DataSet GetDataSetResults(string procName, CommandType cmdType, Hashtable parameters, string strConType)
        {
            SqlConnection sqlConn = null;
            SqlCommand sqlComm = null;
            SqlDataAdapter DA = null;
            DataSet ds = new DataSet();
            try
            {
                sqlConn = GetSqlConnection(strConType);
                sqlComm = GetSqlCommand(procName, cmdType, parameters, sqlConn);
                DA = new SqlDataAdapter(sqlComm);
                DA.Fill(ds);
                return ds;
            }
            catch (Exception ex)
            {
                throw ex;
            }
            finally
            {
                sqlConn.Close();
                sqlConn.Dispose();
                sqlComm.Dispose();
                DA.Dispose();
            }
        }

        public DataTable GetDataTableResults(string procName, CommandType cmdType, Hashtable parameters, string strConType)
        {
            SqlConnection sqlConn = null;
            SqlCommand sqlComm = null;
            SqlDataAdapter DA = null;
            DataTable dt = new DataTable();
            try
            {
                sqlConn = GetSqlConnection(strConType);
                sqlComm = GetSqlCommand(procName, cmdType, parameters, sqlConn);
                DA = new SqlDataAdapter(sqlComm);
                DA.Fill(dt);
                return dt;
            }
            catch (Exception ex)
            {
                throw ex;
            }
            finally
            {
                sqlConn.Close();
                sqlConn.Dispose();
                sqlComm.Dispose();
                DA.Dispose();
            }
        }

        public int ExecuteNonQuery(string procName, CommandType cmdType, Hashtable parameters, string strConType)
        {
            SqlConnection sqlConn = null;
            SqlCommand sqlComm = null;
            try
            {
                sqlConn = GetSqlConnection(strConType);

                sqlComm = GetSqlCommand(procName, cmdType, parameters, sqlConn);

                return sqlComm.ExecuteNonQuery();
            }
            catch (Exception ex)
            {
                throw ex;
            }
            finally
            {
                sqlConn.Close();
                sqlConn.Dispose();
                sqlComm.Dispose();
            }
        }

        public int ExecuteNonQueryOutputParams(string procName, CommandType cmdType, out SqlCommand sqlComm, Hashtable parameters, string strConType)
        {
            SqlConnection sqlConn = null;
            try
            {
                sqlConn = GetSqlConnection(strConType);

                sqlComm = GetSqlCommandOutputParams(procName, cmdType, parameters, sqlConn);

                return sqlComm.ExecuteNonQuery();
            }
            catch (Exception ex)
            {
                throw ex;
            }
            finally
            {
                sqlConn.Close();
                sqlConn.Dispose();
            }
        }
        public SqlCommand GetSqlCommandOutputParams(string strcmdText, CommandType cmdType, Hashtable parameters, SqlConnection sqlConn)
        {
            try
            {
                SqlCommand sqlComm = new SqlCommand(strcmdText, sqlConn);
                sqlComm.CommandType = cmdType;

                foreach (DictionaryEntry parameter in parameters)
                {
                    if (parameter.Value != null)
                    {
                        if (Convert.ToString(parameter.Value) == "OUTPUT")
                        {
                            if (Convert.ToString(parameter.Key) == "@addrID")
                            {
                                sqlComm.Parameters.Add(Convert.ToString(parameter.Key), SqlDbType.Int, 32);
                                sqlComm.Parameters[Convert.ToString(parameter.Key)].Direction = ParameterDirection.Output;
                            }
                        }
                        else
                        {
                            sqlComm.Parameters.Add(new SqlParameter(Convert.ToString(parameter.Key), parameter.Value));
                        }
                    }
                    else
                    {
                        sqlComm.Parameters.Add(new SqlParameter(Convert.ToString(parameter.Key), DBNull.Value));
                    }
                }

                return sqlComm;
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }

        public string ExecuteScalar(string procName, CommandType cmdType, Hashtable parameters, string strConType)
        {
            SqlConnection sqlConn = null;
            SqlCommand sqlComm = null;
            try
            {
                sqlConn = GetSqlConnection(strConType);

                sqlComm = GetSqlCommand(procName, cmdType, parameters, sqlConn);

                return Convert.ToString(sqlComm.ExecuteScalar());
            }
            catch (Exception ex)
            {
                throw ex;
            }
            finally
            {
                sqlConn.Close();
                sqlConn.Dispose();
                sqlComm.Dispose();
            }
        }

        public SqlCommand GetSqlCommand(string strcmdText, CommandType cmdType, Hashtable parameters, SqlConnection sqlConn)
        {
            try
            {
                SqlCommand sqlComm = new SqlCommand(strcmdText, sqlConn);
                sqlComm.CommandType = cmdType;

                foreach (DictionaryEntry parameter in parameters)
                {
                    if (parameter.Value != null)
                    {
                        sqlComm.Parameters.Add(new SqlParameter(Convert.ToString(parameter.Key), parameter.Value));
                    }
                    else
                    {
                        sqlComm.Parameters.Add(new SqlParameter(Convert.ToString(parameter.Key), DBNull.Value));
                    }
                }

                return sqlComm;
            }
            catch (Exception ex)
            {
                throw ex;
            }
        }

        public DataTable GetDataTableWithTVP(string procName, CommandType cmdType, Hashtable parameters,
            string tvpParamName, string tvpTypeName, DataTable tvpData, string strConType)
        {
            SqlConnection sqlConn = null;
            SqlCommand sqlComm = null;
            SqlDataAdapter DA = null;
            DataTable dt = new DataTable();
            try
            {
                sqlConn = GetSqlConnection(strConType);
                sqlComm = GetSqlCommand(procName, cmdType, parameters, sqlConn);

                SqlParameter tvpParam = new SqlParameter(tvpParamName, SqlDbType.Structured);
                tvpParam.TypeName = tvpTypeName;
                tvpParam.Value = tvpData;
                sqlComm.Parameters.Add(tvpParam);

                DA = new SqlDataAdapter(sqlComm);
                DA.Fill(dt);
                return dt;
            }
            catch (Exception ex)
            {
                throw ex;
            }
            finally
            {
                sqlConn.Close();
                sqlConn.Dispose();
                if (sqlComm != null) sqlComm.Dispose();
                if (DA != null) DA.Dispose();
            }
        }

        public int ExecuteNonQueryWithTVP(string procName, CommandType cmdType, Hashtable parameters,
            string tvpParamName, string tvpTypeName, DataTable tvpData, string strConType)
        {
            SqlConnection sqlConn = null;
            SqlCommand sqlComm = null;
            try
            {
                sqlConn = GetSqlConnection(strConType);
                sqlComm = GetSqlCommand(procName, cmdType, parameters, sqlConn);

                SqlParameter tvpParam = new SqlParameter(tvpParamName, SqlDbType.Structured);
                tvpParam.TypeName = tvpTypeName;
                tvpParam.Value = tvpData;
                sqlComm.Parameters.Add(tvpParam);

                return sqlComm.ExecuteNonQuery();
            }
            catch (Exception ex)
            {
                throw ex;
            }
            finally
            {
                sqlConn.Close();
                sqlConn.Dispose();
                if (sqlComm != null) sqlComm.Dispose();
            }
        }

        private SqlConnection GetSqlConnection(string strConType)
        {
            try
            {
                strConType = ConfigurationManager.ConnectionStrings[strConType].ConnectionString.ToString();
                SqlConnection connection = new SqlConnection(strConType);
                connection.Open();
                return connection;
            }
            catch (Exception ex)
            {

                throw ex;
            }
        }
    }
}
