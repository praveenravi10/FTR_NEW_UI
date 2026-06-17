export class PrelimCoverModel {
    public Date: string;
    public Lt_ContactName: string;
    public Lt_CompanyName: string;
    public Lt_Address: string;
    public Lt_City: string;
    public Lt_State: string;
    public Lt_Zip: number;
    public Lt_PhoneNo: string;

    public PropertyAddress: string;
    public BodyText_First: string;
    public BodyText_Mid: string;
    public BodyText_Last: string;
    public Original_Deprecialble_Cost: number;
    public Reallocation_Deprecialble_Cost_5Year: number;
    public Reallocation_Deprecialble_Cost_7Year: number;
    public Reallocation_Deprecialble_Cost_15Year: number;
    public Reallocation_Deprecialble_Cost_MaxYear: number;

    public TaxYear: number;
    public Increased_Depreciation : number;
    public ImpactOfCostSegregation : number;
    
    public PreparedBy: string;
    public PreparedByTitle: string;

    // ADS 
    public Reallocation_Deprecialble_Cost_9Year: number;
    public Reallocation_Deprecialble_Cost_12Year: number;
    public Reallocation_Deprecialble_Cost_20Year: number;
}