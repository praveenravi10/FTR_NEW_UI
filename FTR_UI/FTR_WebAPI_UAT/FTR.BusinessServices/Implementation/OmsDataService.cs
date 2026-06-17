using FTR.Ado.DataAccess;
using FTR.BusinessServices.Interfaces;
using OfficeOpenXml;
using System;
using System.Collections.Generic;
using System.Data;
using System.IO;
using System.Text.RegularExpressions;

namespace FTR.BusinessServices.Implementation
{
    public class OmsDataService : IOmsDataService
    {
        private readonly UnitOfWork _unitOfWork;

        public OmsDataService()
        {
            _unitOfWork = new UnitOfWork();
        }

        public DataTable GetOmsData()
        {
            return _unitOfWork.OmsDataRepository.GetOmsData();
        }

        public bool UploadOmsData(Stream fileStream)
        {
            DataTable dt = ParseExcel(fileStream);
            return _unitOfWork.OmsDataRepository.InsertOmsData(dt);
        }

        // Excel header text → TVP column name (case-insensitive)
        private static readonly Dictionary<string, string> ColumnMap =
            new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase)
            {
                { "LOAN / ORDER NUMBER",                          "ProposalId"                               },
                { "JOB NUMBER",                                   "JobNumber"                                },
                { "KEY MAP PAGE",                                 "KeyMap"                                   },
                { "YEAR BUILT",                                   "YearBuilt"                                },
                { "PROPERTY ADDRESS - NUMBER",                    "PropertyAddressNumber"                    },
                { "PROPERTY ADDRESS",                             "PropertyAddress"                          },
                { "PROPERTY CITY",                                "PropertyCity"                             },
                { "PROPERTY STATE",                               "PropertyState"                            },
                { "PROPERTY ZIP",                                 "PropertyZip"                              },
                { "UNITS",                                        "Units"                                    },
                { "PROPERTY NAME",                                "PropertyName"                             },
                { "PROPERTY TYPE",                                "PropertyType"                             },
                { "LAND USE CODE",                                "LandUseCode"                              },
                { "COMPANY NAME",                                 "CompanyName"                              },
                { "CLIENT'S FIRST NAME",                          "ClientFirstName"                          },
                { "CLIENT'S LAST NAME",                           "ClientLastName"                           },
                { "CLIENT ADDRESS",                               "ClientAddress"                            },
                { "CLIENT CITY",                                  "ClientCity"                               },
                { "CLIENT STATE",                                 "ClientState"                              },
                { "CLIENT ZIP",                                   "ClientZip"                                },
                { "CLIENT EMAIL",                                 "ClientEmail"                              },
                { "CLIENT PHONE",                                 "ClientPhone"                              },
                { "SALESPERSON",                                  "SalesPerson"                              },
                { "ORDER DATE FOR ASSIGNMENT",                    "OrderDateForAssignment"                   },
                { "INVOICE AMOUNT",                               "InvoiceAmount"                            },
                { "RETAINER  DATE",                               "RetainerDate"                             },
                { "RETAINER DATE",                                "RetainerDate"                             },
                { "DATE REPORT COMPLETION",                       "DateReportCompletion"                     },
                { "FINAL PAYMENT AMOUNT",                         "FinalPaymentAmount"                       },
                { "FINAL PAYMENT DATE",                           "FinalPaymentDate"                         },
                { "MANUALLY RECORDED PAYMENT RECEIVED W/NOTES",  "ManuallyRecordedPaymentReceivedWithNotes" },
                { "OUTSTANDING INVOICE BALANCE",                  "OutstandingInvoiceBalance"                },
                { "CLIENT",                                       "Client"                                   },
                { "DUE DATE",                                     "DueDate"                                  },
                { "APPRAISAL FEE",                                "AppraisalFee"                             },
                { "PAYMENT STATUS",                               "PaymentStatus"                            },
                { "ORDER STATUS",                                 "OrderStatus"                              },
                { "TAX ID NUMBER",                                "TaxIdNumber"                              },
                { "FLOOD ZONE",                                   "FloodZone"                                },
                { "SALE PRICE",                                   "SalePrice"                                },
                { "PRIMARY APPRAISER",                            "PrimaryAppraiser"                         },
                { "FLOOD MAP PANEL",                              "FloodMapPanel"                            },
                { "LAND SIZE",                                    "LandSize"                                 },
                { "COST SEGREGATION SPECIALIST",                  "CostSegregationSpecialist"                },
                { "INVOICE DATE",                                 "InvoiceDate"                              },
                { "INVOICE NUMBER(S)",                            "InvoiceNumbers"                           },
            };

        private DataTable ParseExcel(Stream stream)
        {
            // All columns are string — SP handles type conversion on INSERT
            DataTable dt = new DataTable();
            dt.Columns.Add("ProposalId",                               typeof(string));
            dt.Columns.Add("JobNumber",                                typeof(string));
            dt.Columns.Add("KeyMap",                                   typeof(string));
            dt.Columns.Add("YearBuilt",                                typeof(string));
            dt.Columns.Add("YearBuilt1",                               typeof(string));  // split from same Excel cell
            dt.Columns.Add("PropertyAddressNumber",                    typeof(string));
            dt.Columns.Add("PropertyAddress",                          typeof(string));
            dt.Columns.Add("PropertyCity",                             typeof(string));
            dt.Columns.Add("PropertyState",                            typeof(string));
            dt.Columns.Add("PropertyZip",                              typeof(string));
            dt.Columns.Add("Units",                                    typeof(string));
            dt.Columns.Add("PropertyName",                             typeof(string));
            dt.Columns.Add("PropertyType",                             typeof(string));
            dt.Columns.Add("LandUseCode",                              typeof(string));
            dt.Columns.Add("CompanyName",                              typeof(string));
            dt.Columns.Add("ClientFirstName",                          typeof(string));
            dt.Columns.Add("ClientLastName",                           typeof(string));
            dt.Columns.Add("ClientAddress",                            typeof(string));
            dt.Columns.Add("ClientCity",                               typeof(string));
            dt.Columns.Add("ClientState",                              typeof(string));
            dt.Columns.Add("ClientZip",                                typeof(string));
            dt.Columns.Add("ClientEmail",                              typeof(string));
            dt.Columns.Add("ClientPhone",                              typeof(string));
            dt.Columns.Add("SalesPerson",                              typeof(string));
            dt.Columns.Add("OrderDateForAssignment",                   typeof(string));
            dt.Columns.Add("InvoiceAmount",                            typeof(string));
            dt.Columns.Add("RetainerDate",                             typeof(string));
            dt.Columns.Add("DateReportCompletion",                     typeof(string));
            dt.Columns.Add("FinalPaymentAmount",                       typeof(string));
            dt.Columns.Add("FinalPaymentDate",                         typeof(string));
            dt.Columns.Add("ManuallyRecordedPaymentReceivedWithNotes", typeof(string));
            dt.Columns.Add("OutstandingInvoiceBalance",                typeof(string));
            dt.Columns.Add("Client",                                   typeof(string));
            dt.Columns.Add("DueDate",                                  typeof(string));
            dt.Columns.Add("AppraisalFee",                             typeof(string));
            dt.Columns.Add("PaymentStatus",                            typeof(string));
            dt.Columns.Add("OrderStatus",                              typeof(string));
            dt.Columns.Add("TaxIdNumber",                              typeof(string));
            dt.Columns.Add("FloodZone",                                typeof(string));
            dt.Columns.Add("SalePrice",                                typeof(string));
            dt.Columns.Add("PrimaryAppraiser",                         typeof(string));
            dt.Columns.Add("FloodMapPanel",                            typeof(string));
            dt.Columns.Add("LandSize",                                 typeof(string));
            dt.Columns.Add("CostSegregationSpecialist",                typeof(string));
            dt.Columns.Add("InvoiceDate",                              typeof(string));
            dt.Columns.Add("InvoiceNumbers",                           typeof(string));
            dt.Columns.Add("PropertytaxState",                         typeof(string));
            dt.Columns.Add("stateID",                                  typeof(string));
            dt.Columns.Add("CityID",                                   typeof(string));

            using (var package = new ExcelPackage(stream))
            {
                var ws = package.Workbook.Worksheets[0];
                if (ws.Dimension == null) return dt;

                int totalRows = ws.Dimension.Rows;
                int totalCols = ws.Dimension.Columns;

                // Build header → excel column index map (1-based, case-insensitive)
                var headerIndex = new Dictionary<string, int>(StringComparer.OrdinalIgnoreCase);
                for (int col = 1; col <= totalCols; col++)
                {
                    string hdrText = ws.Cells[1, col].Text.Trim();
                    if (!string.IsNullOrEmpty(hdrText) && !headerIndex.ContainsKey(hdrText))
                        headerIndex[hdrText] = col;
                }

                // Resolve each known header to its column index once
                var colLookup = new Dictionary<string, int>(StringComparer.OrdinalIgnoreCase);
                foreach (var kvp in ColumnMap)
                {
                    int idx;
                    if (headerIndex.TryGetValue(kvp.Key, out idx))
                        colLookup[kvp.Key] = idx;
                }

                for (int row = 2; row <= totalRows; row++)
                {
                    // Skip fully empty rows
                    bool hasData = false;
                    for (int col = 1; col <= totalCols; col++)
                    {
                        if (!string.IsNullOrWhiteSpace(ws.Cells[row, col].Text)) { hasData = true; break; }
                    }
                    if (!hasData) continue;

                    // ── Transformed columns ───────────────────────────────────
                    string proposalId = ParseProposalId(CellText(ws, row, "LOAN / ORDER NUMBER", colLookup));

                    Tuple<string, string> yearBuilt = ParseYearBuilt(CellText(ws, row, "YEAR BUILT", colLookup));

                    string salesPerson = RemoveEmptyParens(CellText(ws, row, "SALESPERSON",                colLookup));
                    string costSeg     = RemoveEmptyParens(CellText(ws, row, "COST SEGREGATION SPECIALIST", colLookup));

                    dt.Rows.Add(
                        proposalId,
                        CellText(ws, row, "JOB NUMBER",                                 colLookup),
                        CellText(ws, row, "KEY MAP PAGE",                               colLookup),
                        yearBuilt.Item1,    // YearBuilt
                        yearBuilt.Item2,    // YearBuilt1
                        CellText(ws, row, "PROPERTY ADDRESS - NUMBER",                  colLookup),
                        CellText(ws, row, "PROPERTY ADDRESS",                           colLookup),
                        CellText(ws, row, "PROPERTY CITY",                              colLookup),
                        CellText(ws, row, "PROPERTY STATE",                             colLookup),
                        CellText(ws, row, "PROPERTY ZIP",                               colLookup),
                        CellText(ws, row, "UNITS",                                      colLookup),
                        CellText(ws, row, "PROPERTY NAME",                              colLookup),
                        CellText(ws, row, "PROPERTY TYPE",                              colLookup),
                        CellText(ws, row, "LAND USE CODE",                              colLookup),
                        CellText(ws, row, "COMPANY NAME",                               colLookup),
                        CellText(ws, row, "CLIENT'S FIRST NAME",                        colLookup),
                        CellText(ws, row, "CLIENT'S LAST NAME",                         colLookup),
                        CellText(ws, row, "CLIENT ADDRESS",                             colLookup),
                        CellText(ws, row, "CLIENT CITY",                                colLookup),
                        CellText(ws, row, "CLIENT STATE",                               colLookup),
                        CellText(ws, row, "CLIENT ZIP",                                 colLookup),
                        CellText(ws, row, "CLIENT EMAIL",                               colLookup),
                        CellText(ws, row, "CLIENT PHONE",                               colLookup),
                        salesPerson,
                        CellText(ws, row, "ORDER DATE FOR ASSIGNMENT",                  colLookup),
                        CellText(ws, row, "INVOICE AMOUNT",                             colLookup),
                        CellText(ws, row, "RETAINER  DATE",                             colLookup),
                        CellText(ws, row, "DATE REPORT COMPLETION",                     colLookup),
                        CellText(ws, row, "FINAL PAYMENT AMOUNT",                       colLookup),
                        CellText(ws, row, "FINAL PAYMENT DATE",                         colLookup),
                        CellText(ws, row, "MANUALLY RECORDED PAYMENT RECEIVED W/NOTES", colLookup),
                        CellText(ws, row, "OUTSTANDING INVOICE BALANCE",                colLookup),
                        CellText(ws, row, "CLIENT",                                     colLookup),
                        CellText(ws, row, "DUE DATE",                                   colLookup),
                        CellText(ws, row, "APPRAISAL FEE",                              colLookup),
                        CellText(ws, row, "PAYMENT STATUS",                             colLookup),
                        CellText(ws, row, "ORDER STATUS",                               colLookup),
                        CellText(ws, row, "TAX ID NUMBER",                              colLookup),
                        CellText(ws, row, "FLOOD ZONE",                                 colLookup),
                        CellText(ws, row, "SALE PRICE",                                 colLookup),
                        CellText(ws, row, "PRIMARY APPRAISER",                          colLookup),
                        CellText(ws, row, "FLOOD MAP PANEL",                            colLookup),
                        CellText(ws, row, "LAND SIZE",                                  colLookup),
                        costSeg,
                        CellText(ws, row, "INVOICE DATE",                               colLookup),
                        CellText(ws, row, "INVOICE NUMBER(S)",                          colLookup),
                        string.Empty,   // PropertytaxState
                        string.Empty,   // stateID
                        string.Empty    // CityID
                    );
                }
            }
            return dt;
        }

        // ── Transformation helpers ────────────────────────────────────

        // "Proposal ID: 123118-SQ1" → "123118-SQ1"
        // "N/A"                     → ""  (SP converts empty to NULL)
        private static string ParseProposalId(string raw)
        {
            if (string.IsNullOrWhiteSpace(raw)) return string.Empty;
            string val = Regex.Replace(raw.Trim(), @"(?i)^proposal\s*id\s*:\s*", string.Empty).Trim();
            if (string.Equals(val, "N/A", StringComparison.OrdinalIgnoreCase))
                return string.Empty;
            return val;
        }

        // Extracts up to 2 four-digit years from free-text Year Built cell.
        // "1974 estimated"  → ("1974", "")
        // "2005 & 2006"     → ("2005", "2006")
        // "1970, 1974 & 1983" → ("1970", "1974")   ← only first two
        // "Unknown"         → ("", "")
        private static Tuple<string, string> ParseYearBuilt(string raw)
        {
            if (string.IsNullOrWhiteSpace(raw) ||
                string.Equals(raw.Trim(), "Unknown", StringComparison.OrdinalIgnoreCase))
                return Tuple.Create(string.Empty, string.Empty);

            MatchCollection matches = Regex.Matches(raw, @"\b\d{4}\b");
            string y1 = matches.Count >= 1 ? matches[0].Value : string.Empty;
            string y2 = matches.Count >= 2 ? matches[1].Value : string.Empty;
            return Tuple.Create(y1, y2);
        }

        // "John Fisher ()"          → "John Fisher"
        // "Sari & Roger Quinlan ()" → "Sari & Roger Quinlan"
        // "  ()"                    → ""  (SP converts empty to NULL)
        private static string RemoveEmptyParens(string raw)
        {
            if (string.IsNullOrWhiteSpace(raw)) return string.Empty;
            return raw.Replace("()", string.Empty).Trim();
        }

        private static string CellText(ExcelWorksheet ws, int row, string header,
            Dictionary<string, int> colLookup)
        {
            int colIdx;
            if (colLookup.TryGetValue(header, out colIdx))
                return ws.Cells[row, colIdx].Text.Trim();
            return string.Empty;
        }
    }
}
