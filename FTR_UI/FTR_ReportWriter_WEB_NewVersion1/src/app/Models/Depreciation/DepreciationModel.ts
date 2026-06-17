import { Depreciation_ListModel } from '../Depreciation/Depreciation_ListModel';

export class DepreciationModel {

    constructor() {
        this._39YearsDepreciation = [];
        this._31o5YearsDepreciation = [];
        this._27o5YearsDepreciation = [];
        this._15YearsDepreciation = [];
        this._7YearsDepreciation = [];
        this._5YearsDepreciation = [];

        //ADS Calculation
        this._9YearsDepreciation = [];
        this._12YearsDepreciation = [];
        this._20YearsDepreciation = [];
        this._40YearsDepreciation = [];
        this._30YearsDepreciation = [];
    }

    public Depreciation_Max_Year: number;

    public _MaxYearsBasis: number;
    public _MaxYearsDepreciation: Depreciation_ListModel[];

    public _39YearsBasis: number;
    public _39YearsDepreciation: Depreciation_ListModel[];

    public _31o5YearsBasis: number;
    public _31o5YearsDepreciation: Depreciation_ListModel[];

    public _27o5YearsBasis: number;
    public _27o5YearsDepreciation: Depreciation_ListModel[];

    public _15YearsBasis: number;
    public _15YearsDepreciation: Depreciation_ListModel[];

    public _7YearsBasis: number;
    public _7YearsDepreciation: Depreciation_ListModel[];

    public _5YearsBasis: number;
    public _5YearsDepreciation: Depreciation_ListModel[];

    //ADS Calculation
    public _9YearsBasis: number;
    public _9YearsDepreciation: Depreciation_ListModel[];

    public _12YearsBasis: number;
    public _12YearsDepreciation: Depreciation_ListModel[];

    public _20YearsBasis: number;
    public _20YearsDepreciation: Depreciation_ListModel[];

    public _40YearsBasis: number;
    public _40YearsDepreciation: Depreciation_ListModel[];

    public _30YearsBasis: number;
    public _30YearsDepreciation: Depreciation_ListModel[];
}