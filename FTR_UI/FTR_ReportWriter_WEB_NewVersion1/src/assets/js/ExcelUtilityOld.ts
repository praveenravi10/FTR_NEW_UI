import $ from "jquery";
import * as jexcel from "jexcel";

import * as jspreadsheet from "jspreadsheet-ce";
import jSuites from 'jsuites';
import { DetailedReportWriter } from 'src/app/Models/DetailedReportWriter/DetailedReportWriter';

export module ExcelUtilityModule {
    let _mainExcelData = [];
    var _mainExcelSpreadsheet;
    var _5YearData = [];
    var DWRResult: DetailedReportWriter;
    let count: any = 0;
    export class ExcelUtilityClass {
        LoadAllExcel(dwrResult: any) {
            DWRResult = dwrResult;
            jexcel.fromSpreadsheet('../../../assets/F21-0122.xls', function (exlRes) {
                console.log("DWRResult : " + DWRResult.FTR_JobNumber);
                if (!exlRes.length) {
                    console.error('Jspreadsheet: Something went wrong.');
                } else {
                    // if (exlRes.length == 1) {
                    //     jexcel(document.getElementById('spreadsheet4'), exlRes[0]);
                    // } else {
                    //     jexcel.createTabs(document.getElementById('spreadsheet4'), exlRes);
                    // }

                    for (var i = 0; i <= 60; i++) {
                        try {
                            let _mainExcelDataarr: any = [];
                            _mainExcelDataarr = exlRes[0].data[i];
                            _mainExcelDataarr = _mainExcelDataarr.map(element => {
                                return element.trim().replaceAll("=\"", "==\"");
                            });
                            _mainExcelData.push(_mainExcelDataarr);
                        } catch (ex) {
                            console.log("_mainExcelData error : " + ex);
                        }
                    }

                    var changed = function (instance, cell, x, y, value) {
                        var cellName = jexcel.getColumnNameFromId([x, y]);
                        console.log('New change on cell ' + cellName + ' to: ' + value + '');
                        //$('#log').append('New change on cell ' + cellName + ' to: ' + value + '');
                    }

                    _mainExcelSpreadsheet = jexcel(document.getElementById('spreadsheet'), {
                        data: _mainExcelData,
                        columns: [
                            {
                                type: 'text',
                                title: '',
                                width: 300,
                                // //readOnly: true,
                                // editor: jexcelCustomColumn,
                                // customStartRow: 59,
                                // customEndRow: 65,
                                // customType: 'autocomplete'
                            },
                            {
                                type: 'text',
                                title: '',
                                width: 120,
                                // readOnly: true, 
                                //mask: '0,000'
                            },
                            {
                                type: 'text',
                                title: '',
                                width: 120,
                                // readOnly: true
                            },
                            {
                                type: 'text',
                                title: '',
                                width: 80,
                                // readOnly: true
                            },
                            {
                                type: 'text',
                                title: '',
                                width: 80,
                                // readOnly: true
                                //mask: '$ #,##0.00'
                            },
                            {
                                type: 'text',
                                title: '',
                                width: 80,
                                // readOnly: true
                            },
                            {
                                type: 'text',
                                title: '',
                                width: 80,
                                // readOnly: true
                            },
                            {
                                type: 'text',
                                title: '',
                                width: 80,
                                // readOnly: true
                            },
                            {
                                type: 'text',
                                title: '',
                                width: 80,
                                // readOnly: true
                            },
                            {
                                type: 'text',
                                title: '',
                                width: 80,
                                // readOnly: true
                            },
                            {
                                type: 'text',
                                title: '',
                                width: 80,
                                // readOnly: true
                            },
                            {
                                type: 'text',
                                title: '',
                                width: 80,
                                // readOnly: true
                            },
                            {
                                type: 'text',
                                title: '',
                                width: 200,
                                // readOnly: true
                            },
                            {
                                type: 'text',
                                title: '',
                                width: 220,
                                // readOnly: true
                            },
                            {
                                type: 'text',
                                title: '',
                                width: 80,
                                // readOnly: true
                            },
                            {
                                type: 'text',
                                title: '',
                                width: 80,
                                // readOnly: true
                            },
                            {
                                type: 'text',
                                title: '',
                                width: 80,
                                // readOnly: true
                            },
                            {
                                type: 'text',
                                title: '',
                                width: 50,
                                // readOnly: true
                            },
                            {
                                type: 'text',
                                title: '',
                                width: 150,

                                // readOnly: true
                            },
                            {
                                type: 'text',
                                title: '',
                                width: 50,
                                // readOnly: true
                            },
                            {
                                type: 'text',
                                title: '',
                                width: 70,
                                // readOnly: true
                            },
                            {
                                type: 'text',
                                title: '',
                                width: 70,
                                // readOnly: true
                            },
                            {
                                type: 'text',
                                title: '',
                                width: 70,
                                // readOnly: true
                            },
                            {
                                type: 'text',
                                title: '',
                                width: 70,
                                // readOnly: true
                            },
                            {
                                type: 'text',
                                title: '',
                                width: 70,
                                // readOnly: true
                            },
                            {
                                type: 'text',
                                title: '',
                                width: 70,
                                // readOnly: true
                            },
                            {
                                type: 'text',
                                title: '',
                                width: 70,
                                // readOnly: true
                            }
                        ],
                        mergeCells: {
                            N5: [0, 2],
                            N31: [0, 3],
                            M18: [5, 6],
                            M16: [5, 0]
                        },

                        // minDimensions: [20,50000],
                        // tableOverflow: true,
                        // lazyLoading: true,
                        // tableWidth: '600px',
                        // freezeColumns: 2,
                        // onchange: changed,
                        // fullscreen: true,
                        loadingSpin: true,

                        // Allow search
                        // search: true,

                        // Allow new rows
                        allowInsertRow: true,
                        // Allow new rows
                        allowManualInsertRow: true,
                        // Allow new columns
                        allowInsertColumn: true,
                        // Allow new rows
                        allowManualInsertColumn: true,
                        // Allow row delete
                        allowDeleteRow: true,
                        // Allow deleting of all rows
                        allowDeletingAllRows: false,
                        // Allow column delete
                        allowDeleteColumn: true
                    });


                    _mainExcelSpreadsheet.options.data[10][2] = DWRResult.FTR_YearBuilt;
                    _mainExcelSpreadsheet.options.data[12][2] = DWRResult.FTR_NoOfUnits;
                    _mainExcelSpreadsheet.options.data[1][13] = DWRResult.FTR_JobNumber;
                    _mainExcelSpreadsheet.options.data[2][13]
                        = DWRResult.FTR_SalutationName01 + "." + DWRResult.FTR_FirstName01 + " " + DWRResult.FTR_LastName01;
                    _mainExcelSpreadsheet.options.data[3][13] = DWRResult.FTR_Company;
                    _mainExcelSpreadsheet.options.data[4][13] = DWRResult.FTR_Address;


                    ExcelUtility.SetMainExcelStyle();

                    for (var i = 91; i <= 327; i++) {
                        try {
                            let arr: any = [];
                            arr = exlRes[0].data[i];
                            arr = arr.map(element => {
                                return element.trim().replaceAll("=\"", "==\"");
                            });
                            arr.unshift(false);
                            _5YearData.push(arr);
                        } catch (ex) {
                            console.log("arr error : " + ex);
                        }
                    }

                    jexcel(document.getElementById('spreadsheet_5Year'), {
                        data: _5YearData,
                        columns: [
                            {
                                type: 'checkbox',
                                title: '',
                                width: 50
                            },
                            {
                                type: 'text',
                                title: '',
                                width: 220
                            },
                            {
                                type: 'text',
                                title: '',
                                width: 120,
                            },
                            {
                                type: 'text',
                                title: '',
                                width: 120
                            },
                            {
                                type: 'text',
                                title: '',
                                width: 80
                            },
                            {
                                type: 'text',
                                title: '',
                                width: 80
                            },
                            {
                                type: 'text',
                                title: '',
                                width: 80
                            },
                            {
                                type: 'text',
                                title: '',
                                width: 80
                            },
                            {
                                type: 'text',
                                title: '',
                                width: 80
                            },
                            {
                                type: 'text',
                                title: '',
                                width: 80
                            },
                            {
                                type: 'text',
                                title: '',
                                width: 80
                            },
                            {
                                type: 'text',
                                title: '',
                                width: 80
                            },
                            {
                                type: 'text',
                                title: '',
                                width: 80
                            },
                            {
                                type: 'text',
                                title: '',
                                width: 200
                            },
                            {
                                type: 'text',
                                title: '',
                                width: 220
                            },
                            {
                                type: 'text',
                                title: '',
                                width: 80
                            },
                            {
                                type: 'text',
                                title: '',
                                width: 80
                            },
                            {
                                type: 'text',
                                title: '',
                                width: 80
                            },
                            {
                                type: 'text',
                                title: '',
                                width: 80
                            },
                            {
                                type: 'text',
                                title: '',
                                width: 80
                            },
                            {
                                type: 'text',
                                title: '',
                                width: 80
                            },
                            {
                                type: 'text',
                                title: '',
                                width: 80
                            },
                            {
                                type: 'text',
                                title: '',
                                width: 80
                            },
                            {
                                type: 'text',
                                title: '',
                                width: 80
                            },
                            {
                                type: 'text',
                                title: '',
                                width: 80
                            },
                            {
                                type: 'text',
                                title: '',
                                width: 80
                            },
                            {
                                type: 'text',
                                title: '',
                                width: 80
                            },
                            {
                                type: 'text',
                                title: '',
                                width: 80
                            },
                            {
                                type: 'text',
                                title: '',
                                width: 80
                            },
                            {
                                type: 'text',
                                title: '',
                                width: 80
                            },
                            {
                                type: 'text',
                                title: '',
                                width: 80
                            },
                            {
                                type: 'text',
                                title: '',
                                width: 80
                            },
                            {
                                type: 'text',
                                title: '',
                                width: 80
                            },
                            {
                                type: 'text',
                                title: '',
                                width: 80
                            },
                            {
                                type: 'text',
                                title: '',
                                width: 80
                            },
                            {
                                type: 'text',
                                title: '',
                                width: 80
                            },
                            {
                                type: 'text',
                                title: '',
                                width: 80
                            },
                            {
                                type: 'text',
                                title: '',
                                width: 80
                            }
                        ]
                    });

                    ExcelUtility.CellStyle("spreadsheet_5Year", "A2", "AG2", "background-color: #006666;border-color: #006666;color: white;");
                    ExcelUtility.CellStyle("spreadsheet_5Year", "A111", "AG111", "background-color: #006666;border-color: #006666;color: white;");
                    ExcelUtility.CellStyle("spreadsheet_5Year", "A135", "AG135", "background-color: #006666;border-color: #006666;color: white;");
                    ExcelUtility.CellStyle("spreadsheet_5Year", "A216", "AG216", "background-color: #006666;border-color: #006666;color: white;");

                    ExcelUtility.AppendSheet();
                }
            });
        }

        ChangeExchangeValue() {
            console.log("_mainExcelSpreadsheet : " + _mainExcelSpreadsheet.options.data[17][2]);
            _mainExcelSpreadsheet.options.data[17][2] = "=C18";
        }

        SetMainExcelStyle() {
            ExcelUtility.mergeCells("spreadsheet", "A1", "Q1", "text-align: center;");

            ExcelUtility.CellStyle("spreadsheet", "A2", "A57", "text-align: left");
            ExcelUtility.CellStyle("spreadsheet", "A2", "A6", "padding-left: 20px;");

            ExcelUtility.CellStyle("spreadsheet", "A1", "A1", "background-color: #006666; border-color: #006666;color: white;");
            ExcelUtility.CellStyle("spreadsheet", "A9", "Q9", "background-color: #006666;border-color: #006666;color: white;");
            ExcelUtility.CellStyle("spreadsheet", "A10", "A13", "text-decoration: underline; font-weight: bold;");
            ExcelUtility.CellStyle("spreadsheet", "A15", "Q15", "background-color: #006666;border-color: #006666;color: white;");
            ExcelUtility.CellStyle("spreadsheet", "A16", "C16", "font-weight: bold; color: blue !important;");
            ExcelUtility.CellStyle("spreadsheet", "A16", "A16", "text-decoration: underline;");
            ExcelUtility.CellStyle("spreadsheet", "B16", "B16", "font-style: italic;");
            ExcelUtility.CellStyle("spreadsheet", "A17", "A23", "text-decoration: underline; font-weight: bold;");
            ExcelUtility.CellStyle("spreadsheet", "A25", "Q25", "background-color: #006666;border-color: #006666;color: white;");
            ExcelUtility.CellStyle("spreadsheet", "A30", "Q30", "background-color: #006666;border-color: #006666;color: white;");
            ExcelUtility.CellStyle("spreadsheet", "A41", "Q41", "background-color: #006666;border-color: #006666;color: white;");

            ExcelUtility.CellStyle("spreadsheet", ("A307"), ("AE307"), "background-color: #006666; border-color: #006666;color: white;");

            ExcelUtility.CellStyle("spreadsheet", "B43", "B45", "text-align: right;background-color: chartreuse;");
            ExcelUtility.CellStyle("spreadsheet", "B46", "B46", "text-align: right;");
            ExcelUtility.CellStyle("spreadsheet", "B47", "B48", "text-align: right;background-color: chartreuse;");
            ExcelUtility.CellStyle("spreadsheet", "B49", "B53", "text-align: right;");
            ExcelUtility.CellStyle("spreadsheet", "B54", "B54", "text-align: right;background-color: chartreuse;");
            ExcelUtility.CellStyle("spreadsheet", "B55", "B55", "text-align: right;");
            ExcelUtility.CellStyle("spreadsheet", "B57", "B57", "text-align: right;background-color: chartreuse;");

            ExcelUtility.CellStyle("spreadsheet", "C32", "C33", "font-weight: bold;text-decoration: underline;font-size: 15px;");
            ExcelUtility.CellStyle("spreadsheet", "C10", "C13", "text-align: right;font-weight: bold;text-decoration: underline;");
            ExcelUtility.CellStyle("spreadsheet", "C10", "C12", "background-color: #90EE90;");
            ExcelUtility.CellStyle("spreadsheet", "C12", "C12", "font-style: italic;");
            ExcelUtility.CellStyle("spreadsheet", "C13", "C13", "background-color: red;");
            ExcelUtility.CellStyle("spreadsheet", "C17", "C21", "text-align: right;background-color: red;");
            ExcelUtility.CellStyle("spreadsheet", "C17", "C23", "font-weight: bold;");
            ExcelUtility.CellStyle("spreadsheet", "C22", "C23", "text-align: right; background-color: #FFFF00 !important;");
            ExcelUtility.CellStyle("spreadsheet", "C26", "C27", "text-align: right;background-color: chartreuse;");
            ExcelUtility.CellStyle("spreadsheet", "C28", "C28", "text-align: right; background-color: #FFFF00;");
            ExcelUtility.CellStyle("spreadsheet", "C34", "C37", "text-align: right;background-color: chartreuse;");
            ExcelUtility.CellStyle("spreadsheet", "C39", "C39", "text-align: right;background-color: chartreuse;");

            //ExcelUtility.mergeCells("spreadsheet", "M16", "Q16", "text-align: center;");
            ExcelUtility.CellStyle("spreadsheet", "M16", "M16", "border-color: #006666;");
            ExcelUtility.CellStyle("spreadsheet", "M17", "Q17", "border-top-color: #006666;border-bottom-color: #006666;");
            ExcelUtility.CellStyle("spreadsheet", "M17", "Q17", "border-top-color: #006666;border-bottom-color: #006666;");
            ExcelUtility.CellStyle("spreadsheet", "M17", "M17", "border-left-color: #006666;");

            ExcelUtility.CellStyle("spreadsheet", "N2", "N7", "background-color: chartreuse;");

            ExcelUtility.CellStyle("spreadsheet", "Q17", "Q17", "border-right-color: #006666;");
            //$("#spreadsheet .jexcel_content tbody td[data-y=17][data-x=12]").prop("rowSpan", "6").prop("colSpan", "5").css("border-color", "#006666");

            ExcelUtility.CellStyle("spreadsheet", "M2", "M5", "text-align: right");
            ExcelUtility.CellStyle("spreadsheet", "M33", "M33", "font-weight: bold;text-decoration: underline;font-size: 15px;");
            ExcelUtility.CellStyle("spreadsheet", "M34", "M37", "text-align: right;background-color: chartreuse;");
            ExcelUtility.CellStyle("spreadsheet", "M39", "M39", "text-align: right;background-color: chartreuse;");
            ExcelUtility.CellStyle("spreadsheet", "M43", "M47", "text-align: left");

            ExcelUtility.CellStyle("spreadsheet", "N2", "N6", "text-align: left");
            ExcelUtility.CellStyle("spreadsheet", "N31", "N33", "font-weight: bold;text-decoration: underline;font-size: 15px;");
            ExcelUtility.CellStyle("spreadsheet", "N34", "N37", "text-align: right;background-color: chartreuse;");
            ExcelUtility.CellStyle("spreadsheet", "N39", "N39", "text-align: right;background-color: chartreuse;");
            ExcelUtility.CellStyle("spreadsheet", "N43", "N47", "text-align: right;background-color: chartreuse;");

            ExcelUtility.mergeCells("spreadsheet", "F1", "G1", "text-align: center;");
            ExcelUtility.mergeCells("spreadsheet", "H1", "L1", "text-align: center;");
            ExcelUtility.CellStyle("spreadsheet", "F1", "H1", "background-color: #006666; border-color: #006666;color: white;");
            ExcelUtility.CellStyle("spreadsheet", "U2", "AA1", "background-color: #006666; border-color: #006666;color: white;");

            let no: any;
            no = _mainExcelData.indexOf(_mainExcelData.filter(x => x[0] == "Short-Life 5 year Items")[0]) + 1;
            if (no >= 1) {
                ExcelUtility.CellStyle("spreadsheet", ("A" + no), ("AE" + no), "background-color: #006666; border-color: #006666;color: white;");
            }
            no = _mainExcelData.indexOf(_mainExcelData.filter(x => x[0] == "Short-Life 7 year Items")[0]) + 1;
            if (no >= 1) {
                ExcelUtility.CellStyle("spreadsheet", ("A" + no), ("AE" + no), "background-color: #006666; border-color: #006666;color: white;");
            }
            no = _mainExcelData.indexOf(_mainExcelData.filter(x => x[0] == "Short-Life 15 year Items")[0]) + 1;
            if (no >= 1) {
                ExcelUtility.CellStyle("spreadsheet", ("A" + no), ("AE" + no), "background-color: #006666; border-color: #006666;color: white;");
            }
            // no = _mainExcelData.indexOf(_mainExcelData.filter(x => x[0] == "39 Year Depreciable Basis")[0]) + 1;
            // if (no >= 1) {
            //     ExcelUtility.CellStyle("spreadsheet", ("A" + no), ("AE" + no), "background-color: #006666; border-color: #006666;color: white;");
            // }
            ExcelUtility.CellStyle("spreadsheet", ("A307"), ("AE307"), "background-color: #006666; border-color: #006666;color: white;");

            _5YearData.filter(x => (x[0] !== true && x[1].trim() !== "")).forEach(x => {
                no = _mainExcelData.indexOf(_mainExcelData.filter(y => y[0] == x[1])[0]);
                if (_mainExcelData.filter(y => y[0] == x[1]).length == 1) {
                    if (no >= (92 + 1)) {
                        // _mainExcelSpreadsheet.hideRow(no);
                        // var num = parseInt(no) + 1;
                        // console.log("hideRow : " + num);
                    } else {
                        console.log(x[1]);
                    }
                }
            });
        }

        AppendSheet() {
            let _5YearTempData = [];
            _5YearData.forEach(x => _5YearTempData.push(x.slice()));
            _5YearTempData.forEach(x => x.splice(0, 1));
            if (_mainExcelData.length > 0) {
                if (_mainExcelData[0].length < _5YearTempData[0].length) {
                    _mainExcelSpreadsheet.insertColumn((_5YearTempData[0].length - _mainExcelData[0].length), (_5YearTempData[0].length - 1), (_5YearTempData[0].length - 1), null);
                }
            }

            if (_mainExcelData.length < (92 - 1 + _5YearTempData.length)) {
                while (_mainExcelData.length < (92 - 1 + _5YearTempData.length)) {
                    _mainExcelData.push([]);
                }
            }
            for (var i = 0; i < _5YearTempData.length; i++) {
                _mainExcelData[(92 - 1 + i)] = _5YearTempData[i];
            }
            _mainExcelSpreadsheet.refresh();
            ExcelUtility.SetMainExcelStyle();
            //$("#addNewDepreciationModal").modal('hide');
            var elem = (document.getElementById('deprecTable') as HTMLButtonElement);
            elem.click();
        }

        mergeCells(id, from, to, style) {
            let i = 0;
            let row = 0;
            let col = 0;
            let colSpan = 0;
            let rowSpan = 0;

            let minrow = 0;
            let maxrow = 0;
            let mincol = 0;
            let maxcol = 0;
            let character = from[0].toLowerCase();
            let letters = ("a;b;c;d;e;f;g;h;i;j;k;l;m;n;o;p;q;r;s;t;u;v;w;x;y;z;aa;ab;ac;ad;ae;af;ag;ah;ai;aj;ak;al;am;an;ao;ap;aq;ar;as;at;au;av;aw;ax;ay;az").split(';');
            from = from.toLowerCase().replace(character, (letters.indexOf(character) + ':'));
            character = to[0].toLowerCase();
            to = to.toLowerCase().replace(character, (letters.indexOf(character) + ':'));
            from = from.split(':');
            to = to.split(':');

            if (parseInt(from[0]) === parseInt(to[0])) {
                colSpan = 0;
                mincol = parseInt(from[0]);
                maxcol = parseInt(to[0]);
            } else if (parseInt(from[0]) < parseInt(to[0])) {
                colSpan = parseInt(to[0]) - parseInt(from[0]) + 1;
                mincol = parseInt(from[0]);
                maxcol = parseInt(to[0]);
            } else if (parseInt(from[0]) > parseInt(to[0])) {
                colSpan = parseInt(from[0]) - parseInt(to[0]) + 1;
                mincol = parseInt(to[0]);
                maxcol = parseInt(from[0]);
            }

            from[1] = parseInt(from[1]) - 1;
            to[1] = parseInt(to[1]) - 1;
            if (parseInt(from[1]) === parseInt(to[1])) {
                rowSpan = 0;
                minrow = parseInt(from[1]);
                maxrow = parseInt(to[1]);
            } else if (parseInt(from[1]) < parseInt(to[1])) {
                rowSpan = parseInt(to[1]) - parseInt(from[1]) + 1;
                minrow = parseInt(from[1]);
                maxrow = parseInt(to[1]);
            } else if (parseInt(from[1]) > parseInt(to[1])) {
                rowSpan = parseInt(from[1]) - parseInt(to[1]) + 1;
                minrow = parseInt(to[1]);
                maxrow = parseInt(from[1]);
            }

            if (colSpan > 0) {
                //$(".jexcel-content #row-" + minrow + " #" + mincol + "-" + minrow + "").prop("colspan", colSpan);
                $("#" + id + " .jexcel_content tbody td[data-y=" + minrow + "][data-x=" + mincol + "]").prop("colspan", colSpan);
                if (style !== undefined) {
                    let split = style.split(';');
                    let style_split = [];
                    for (i = 0; i < split.length; i++) {
                        style_split = split[i].split(':');
                        //$(".jexcel-content #row-" + minrow + " #" + mincol + "-" + minrow + "").css(style_split[0], style_split[1]);
                        $("#" + id + " .jexcel_content tbody td[data-y=" + minrow + "][data-x=" + mincol + "]").css(style_split[0], style_split[1]);
                    }
                }
            }
            if (rowSpan > 0) {
                //$(".jexcel-content #row-" + minrow + " #" + mincol + "-" + minrow + "").prop("rowSpan", rowSpan);
                $("#" + id + " .jexcel_content tbody td[data-y=" + minrow + "][data-x=" + mincol + "]").prop("rowSpan", rowSpan);
            }
            mincol = mincol + 1;
            for (row = minrow; row <= maxrow; row++) {
                for (col = mincol; col <= maxcol; col++) {
                    //$(".jexcel-content #row-" + row + " #" + col + "-" + row + "").css("display", "none");
                    $("#" + id + " .jexcel_content tbody td[data-y=" + minrow + "][data-x=" + mincol + "]").css("display", "none");
                }
                if (row === minrow) {
                    mincol = mincol - 1;
                }
            }
        }

        CellStyle(id, from, to, style) {
            let row = 0;
            let col = 0;
            let i = 0;

            let colSpan = 0;
            let rowSpan = 0;

            let minrow = 0;
            let maxrow = 0;
            let mincol = 0;
            let maxcol = 0;
            let character = from.replaceAll(/[0-9]/g, '').toLowerCase();
            let letters = ("a;b;c;d;e;f;g;h;i;j;k;l;m;n;o;p;q;r;s;t;u;v;w;x;y;z;aa;ab;ac;ad;ae;af;ag;ah;ai;aj;ak;al;am;an;ao;ap;aq;ar;as;at;au;av;aw;ax;ay;az").split(';');
            from = from.toLowerCase().replace(character, (letters.indexOf(character) + ':'));
            character = to.replaceAll(/[0-9]/g, '').toLowerCase();
            to = to.toLowerCase().replace(character, (letters.indexOf(character) + ':'));
            from = from.split(':');
            to = to.split(':');

            if (parseInt(from[0]) === parseInt(to[0])) {
                colSpan = 0;
                mincol = parseInt(from[0]);
                maxcol = parseInt(to[0]);
            } else if (parseInt(from[0]) < parseInt(to[0])) {
                colSpan = parseInt(to[0]) - parseInt(from[0]) + 1;
                mincol = parseInt(from[0]);
                maxcol = parseInt(to[0]);
            } else if (parseInt(from[0]) > parseInt(to[0])) {
                colSpan = parseInt(from[0]) - parseInt(to[0]) + 1;
                mincol = parseInt(to[0]);
                maxcol = parseInt(from[0]);
            }

            from[1] = parseInt(from[1]) - 1;
            to[1] = parseInt(to[1]) - 1;
            if (parseInt(from[1]) === parseInt(to[1])) {
                rowSpan = 0;
                minrow = parseInt(from[1]);
                maxrow = parseInt(to[1]);
            } else if (parseInt(from[1]) < parseInt(to[1])) {
                rowSpan = parseInt(to[1]) - parseInt(from[1]) + 1;
                minrow = parseInt(from[1]);
                maxrow = parseInt(to[1]);
            } else if (parseInt(from[1]) > parseInt(to[1])) {
                rowSpan = parseInt(from[1]) - parseInt(to[1]) + 1;
                minrow = parseInt(to[1]);
                maxrow = parseInt(from[1]);
            }
            let split = style.split(';');
            let style_split = [];
            for (row = minrow; row <= maxrow; row++) {
                for (col = mincol; col <= maxcol; col++) {
                    for (i = 0; i < split.length; i++) {
                        style_split = split[i].split(':');
                        $("#" + id + " .jexcel_content tbody td[data-y=" + row + "][data-x=" + col + "]").css(style_split[0], style_split[1]);
                    }
                }
            }
        }
    }

    var ExcelUtility = new ExcelUtilityClass();

    var jexcelCustomColumn = {
        // Methods
        closeEditor: function (cell, save) {
            var value = cell.children[0].value;
            cell.innerHTML = value;
            return value;
        },
        openEditor: function (cell, el, empty, e) {
            var obj_options = el.jexcel.options;
            // Get cell position
            var y = cell.getAttribute('data-y');
            var x = cell.getAttribute('data-x');

            // Create editor
            var createEditor = function (type) {
                // Cell information
                var info = cell.getBoundingClientRect();

                // Create dropdown
                var editor = document.createElement(type);
                editor.style.width = (info.width) + 'px';
                editor.style.height = (info.height - 2) + 'px';
                editor.style.minHeight = (info.height - 2) + 'px';

                // Edit cell
                cell.classList.add('editor');
                cell.innerHTML = '';
                cell.appendChild(editor);

                // On edition start
                // obj.dispatch('oncreateeditor', el, cell, x, y, editor);

                return editor;
            }

            if (obj_options.columns[x].customEndRow === undefined) {
                obj_options.columns[x].customEndRow = -1;
            }
            if ((obj_options.columns[x].customType == 'dropdown' || obj_options.columns[x].customType == 'autocomplete')
                && obj_options.columns[x].customStartRow <= (parseInt(y) + 1)
                && (obj_options.columns[x].customEndRow == -1 || obj_options.columns[x].customEndRow >= (parseInt(y) + 1))) {
                // Get current value
                var value = obj_options.data[y][x];
                if (obj_options.columns[x].customMultiple && !Array.isArray(value)) {
                    value = value.split(';');
                }

                // Create dropdown
                if (typeof (obj_options.columns[x].filter) == 'function') {
                    var source = obj_options.columns[x].filter(el, cell, x, y, obj_options.columns[x].source);
                } else {
                    var source = obj_options.columns[x].source;
                }
                source = ['as', 'fgf', 'iou'];

                // Do not change the original source
                var data = [];
                for (var j = 0; j < source.length; j++) {
                    data.push(source[j]);
                }

                // Create editor
                var editor = createEditor('div');
                let options: any = {
                    data: data,
                    multiple: obj_options.columns[x].customMultiple ? true : false,
                    autocomplete: obj_options.columns[x].autocomplete || obj_options.columns[x].customType == 'autocomplete' ? true : false,
                    opened: true,
                    value: value,
                    width: '100%',
                    height: editor.style.minHeight,
                    position: (obj_options.tableOverflow == true || obj_options.fullscreen == true) ? true : false,
                    onclose: function () {
                        _mainExcelSpreadsheet.closeEditor(cell, true);
                    }
                };
                if (obj_options.columns[x].options && obj_options.columns[x].options.customType) {
                    options.type = obj_options.columns[x].options.customType;
                }
                jSuites.dropdown(editor, options);
            } else {
                // Value
                var value = empty == true ? '' : obj_options.data[y][x];

                // Basic editor
                if (obj_options.columns[x].wordWrap != false && (obj_options.wordWrap == true || obj_options.columns[x].wordWrap == true)) {
                    var editor = createEditor('textarea');
                } else {
                    var editor = createEditor('input');
                }

                editor.focus();
                editor.value = value;

                editor.onblur = function () {
                    _mainExcelSpreadsheet.closeEditor(cell, true);
                };

                editor.scrollLeft = editor.scrollWidth;
            }
        },
        getValue: function (cell) {
            return cell.innerHTML;
        },
        setValue: function (cell, value) {
            cell.innerHTML = value;
        }
    }
}