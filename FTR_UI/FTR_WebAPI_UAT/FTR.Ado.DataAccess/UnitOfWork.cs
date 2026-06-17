using FTR.Ado.DataAccess;
using FTR.Ado.DataAccess.Implementation;
using FTR.Ado.DataAccess.Interfaces;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace FTR.Ado.DataAccess
{
    public class UnitOfWork
    {
        private IDetailedReportSummaryRepository _IDetailedReportSummaryRepository;

        private IUserDetailsRepocitory _IUserDetailsRepocitory;
        private IPropertyDetailsRepocitory _IPropertyDetailsRepocitory;
        private IClientDetailsRepocitory _IClientMasterDetailsRepocitory;
        private IPropertyDetailsRepocitory _IPropertyMasterRepocitory;
        private IReportRepocitory _IReportRepocitory;

        private IEventLogRepocitory _IEventLogRepocitory;

        private IReportWriterRepository _IReportWriterRepository;
        private IOmsDataRepository _IOmsDataRepository;

        private readonly AdoConnections _AdoConn;
        public UnitOfWork()
        {
            _AdoConn = new AdoConnections();
        }

        public IUserDetailsRepocitory UserDetailsRepocitory
        {
            get
            {
                if (this._IUserDetailsRepocitory == null)
                {
                    this._IUserDetailsRepocitory = new UserDetailsRepocitory(_AdoConn);
                }
                return _IUserDetailsRepocitory;
            }
        }

        public IPropertyDetailsRepocitory PropertyDetailsRepocitory
        {
            get
            {
                if (this._IPropertyDetailsRepocitory == null)
                {
                    this._IPropertyDetailsRepocitory = new PropertyDetailsRepocitory(_AdoConn);
                }
                return _IPropertyDetailsRepocitory;
            }
        }

        public IClientDetailsRepocitory ClientMasterDetailsRepocitory
        {
            get
            {
                if (this._IClientMasterDetailsRepocitory == null)
                {
                    this._IClientMasterDetailsRepocitory = new ClientDetailsRepocitory(_AdoConn);
                }
                return _IClientMasterDetailsRepocitory;
            }
        }

        public IPropertyDetailsRepocitory PropertyMasterRepocitory
        {
            get
            {
                if (this._IPropertyMasterRepocitory == null)
                {
                    this._IPropertyMasterRepocitory = new PropertyDetailsRepocitory(_AdoConn);
                }
                return _IPropertyMasterRepocitory;
            }
        }

        public IReportRepocitory ReportRepocitory
        {
            get
            {
                if (this._IReportRepocitory == null)
                {
                    this._IReportRepocitory = new ReportRepocitory(_AdoConn);
                }
                return _IReportRepocitory;
            }
        }

        public IEventLogRepocitory EventLogRepocitory
        {
            get
            {
                if (this._IEventLogRepocitory == null)
                {
                    this._IEventLogRepocitory = new EventLogRepocitory(_AdoConn);
                }
                return _IEventLogRepocitory;
            }
        }

        public IReportWriterRepository ReportWriterRepository
        {
            get
            {
                if (this._IReportWriterRepository == null)
                {
                    this._IReportWriterRepository = new ReportWriterRepository(_AdoConn);
                }
                return _IReportWriterRepository;
            }
        }

        public IDetailedReportSummaryRepository DetailedReportSummaryRepository
        {
            get
            {
                if (this._IDetailedReportSummaryRepository == null)
                {
                    this._IDetailedReportSummaryRepository = new DetailedReportSummaryRepository(_AdoConn);
                }
                return _IDetailedReportSummaryRepository;
            }
        }

        public IOmsDataRepository OmsDataRepository
        {
            get
            {
                if (this._IOmsDataRepository == null)
                {
                    this._IOmsDataRepository = new OmsDataRepository(_AdoConn);
                }
                return _IOmsDataRepository;
            }
        }

    }
}
