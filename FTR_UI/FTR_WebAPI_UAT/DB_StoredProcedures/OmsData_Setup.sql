-- ============================================================
-- FTRRW OMS Data Setup
-- Run each GO block in order on the FTR database
-- ============================================================


-- ── STEP 1 : User-Defined Table Type (TVP) ──────────────────
-- Drop first (type cannot be altered)
IF EXISTS (SELECT 1 FROM sys.types WHERE name = 'FTRRW_OmsDataType' AND is_table_type = 1)
    DROP TYPE [dbo].[FTRRW_OmsDataType];
GO

-- All columns are NVARCHAR so C# can send raw text from Excel.
-- The SP converts to the target types (float / datetime / money) on INSERT.
CREATE TYPE [dbo].[FTRRW_OmsDataType] AS TABLE
(
    [ProposalId]                               NVARCHAR(400)  NULL,
    [JobNumber]                                NVARCHAR(400)  NULL,
    [KeyMap]                                   NVARCHAR(400)  NULL,
    [YearBuilt]                                NVARCHAR(510)  NULL,
    [YearBuilt1]                               NVARCHAR(510)  NULL,
    [PropertyAddressNumber]                    NVARCHAR(100)  NULL,
    [PropertyAddress]                          NVARCHAR(MAX)  NULL,
    [PropertyCity]                             NVARCHAR(MAX)  NULL,
    [PropertyState]                            NVARCHAR(MAX)  NULL,
    [PropertyZip]                              NVARCHAR(MAX)  NULL,
    [Units]                                    NVARCHAR(MAX)  NULL,
    [PropertyName]                             NVARCHAR(MAX)  NULL,
    [PropertyType]                             NVARCHAR(MAX)  NULL,
    [LandUseCode]                              NVARCHAR(100)  NULL,
    [CompanyName]                              NVARCHAR(MAX)  NULL,
    [ClientFirstName]                          NVARCHAR(MAX)  NULL,
    [ClientLastName]                           NVARCHAR(MAX)  NULL,
    [ClientAddress]                            NVARCHAR(MAX)  NULL,
    [ClientCity]                               NVARCHAR(510)  NULL,
    [ClientState]                              NVARCHAR(510)  NULL,
    [ClientZip]                                NVARCHAR(510)  NULL,
    [ClientEmail]                              NVARCHAR(400)  NULL,
    [ClientPhone]                              NVARCHAR(400)  NULL,
    [SalesPerson]                              NVARCHAR(510)  NULL,
    [OrderDateForAssignment]                   NVARCHAR(100)  NULL,
    [InvoiceAmount]                            NVARCHAR(100)  NULL,
    [RetainerDate]                             NVARCHAR(510)  NULL,
    [DateReportCompletion]                     NVARCHAR(100)  NULL,
    [FinalPaymentAmount]                       NVARCHAR(510)  NULL,
    [FinalPaymentDate]                         NVARCHAR(510)  NULL,
    [ManuallyRecordedPaymentReceivedWithNotes] NVARCHAR(100)  NULL,
    [OutstandingInvoiceBalance]                NVARCHAR(100)  NULL,
    [Client]                                   NVARCHAR(510)  NULL,
    [DueDate]                                  NVARCHAR(100)  NULL,
    [AppraisalFee]                             NVARCHAR(100)  NULL,
    [PaymentStatus]                            NVARCHAR(510)  NULL,
    [OrderStatus]                              NVARCHAR(510)  NULL,
    [TaxIdNumber]                              NVARCHAR(510)  NULL,
    [FloodZone]                                NVARCHAR(510)  NULL,
    [SalePrice]                                NVARCHAR(510)  NULL,
    [PrimaryAppraiser]                         NVARCHAR(510)  NULL,
    [FloodMapPanel]                            NVARCHAR(510)  NULL,
    [LandSize]                                 NVARCHAR(510)  NULL,
    [CostSegregationSpecialist]                NVARCHAR(510)  NULL,
    [InvoiceDate]                              NVARCHAR(100)  NULL,
    [InvoiceNumbers]                           NVARCHAR(510)  NULL,
    [PropertytaxState]                         NVARCHAR(100)  NULL,
    [stateID]                                  NVARCHAR(50)   NULL,
    [CityID]                                   NVARCHAR(50)   NULL
);
GO


-- ── STEP 2 : Stored Procedure ────────────────────────────────
IF OBJECT_ID('dbo.usp_FTRRW_OmsData', 'P') IS NOT NULL
    DROP PROCEDURE [dbo].[usp_FTRRW_OmsData];
GO

/*
  Parameters
  ----------
  @Action  0  → SELECT all rows from FTRRW_OMSData
           1  → TRUNCATE FTRRW_OMSData then INSERT from @OmsData TVP

  Usage from C#
  -------------
  Action 0 : pass an empty DataTable for @OmsData
  Action 1 : pass the DataTable built from the uploaded Excel file
*/
CREATE PROCEDURE [dbo].[usp_FTRRW_OmsData]
    @Action  INT,
    @OmsData [dbo].[FTRRW_OmsDataType] READONLY
AS
BEGIN
    SET NOCOUNT ON;

    -- ── Action 0 : SELECT ──────────────────────────────────────
    IF @Action = 0
    BEGIN
        SELECT
            [ID],
            [SNO],
            [ProposalId],
            [OrderDate],
            [JobNumber],
            [KeyMap],
            [YearBuilt],
            [YearBuilt1],
            [PropertyAddressNumber],
            [PropertyAddress],
            [PropertyCity],
            [PropertyState],
            [PropertyZip],
            [Units],
            [PropertyName],
            [PropertyType],
            [LandUseCode],
            [CompanyName],
            [ClientFirstName],
            [ClientLastName],
            [ClientAddress],
            [ClientCity],
            [ClientState],
            [ClientZip],
            [ClientEmail],
            [ClientPhone],
            [ClientFax],
            [SalesPerson],
            [OrderDateForAssignment],
            [InvoiceAmount],
            [RetainerDate],
            [DateReportCompletion],
            [FinalPaymentAmount],
            [FinalPaymentDate],
            [ManuallyRecordedPaymentReceivedWithNotes],
            [OutstandingInvoiceBalance],
            [Client],
            [DueDate],
            [AppraisalFee],
            [PaymentStatus],
            [OrderStatus],
            [TaxIdNumber],
            [FloodZone],
            [SalePrice],
            [PrimaryAppraiser],
            [FloodMapPanel],
            [LandSize],
            [CostSegregationSpecialist],
            [InvoiceDate],
            [InvoiceNumbers],
            [PropertytaxState],
            [stateID],
            [CityID]
        FROM [dbo].[FTRRW_OMSData]
        ORDER BY [ID];
    END

    -- ── Action 1 : TRUNCATE + INSERT ──────────────────────────
    ELSE IF @Action = 1
    BEGIN
        TRUNCATE TABLE [dbo].[FTRRW_OMSData];

        INSERT INTO [dbo].[FTRRW_OMSData]
        (
            [ProposalId],
            [JobNumber],
            [KeyMap],
            [YearBuilt],
            [YearBuilt1],
            [PropertyAddressNumber],
            [PropertyAddress],
            [PropertyCity],
            [PropertyState],
            [PropertyZip],
            [Units],
            [PropertyName],
            [PropertyType],
            [LandUseCode],
            [CompanyName],
            [ClientFirstName],
            [ClientLastName],
            [ClientAddress],
            [ClientCity],
            [ClientState],
            [ClientZip],
            [ClientEmail],
            [ClientPhone],
            [SalesPerson],
            [OrderDateForAssignment],
            [InvoiceAmount],
            [RetainerDate],
            [DateReportCompletion],
            [FinalPaymentAmount],
            [FinalPaymentDate],
            [ManuallyRecordedPaymentReceivedWithNotes],
            [OutstandingInvoiceBalance],
            [Client],
            [DueDate],
            [AppraisalFee],
            [PaymentStatus],
            [OrderStatus],
            [TaxIdNumber],
            [FloodZone],
            [SalePrice],
            [PrimaryAppraiser],
            [FloodMapPanel],
            [LandSize],
            [CostSegregationSpecialist],
            [InvoiceDate],
            [InvoiceNumbers],
            [PropertytaxState],
            [stateID],
            [CityID]
        )
        SELECT
            NULLIF(LTRIM(RTRIM([ProposalId])), ''),
            NULLIF(LTRIM(RTRIM([JobNumber])), ''),
            NULLIF(LTRIM(RTRIM([KeyMap])), ''),
            NULLIF(LTRIM(RTRIM([YearBuilt])), ''),
            NULLIF(LTRIM(RTRIM([YearBuilt1])), ''),
            TRY_CAST(NULLIF(LTRIM(RTRIM([PropertyAddressNumber])), '') AS FLOAT),
            NULLIF(LTRIM(RTRIM([PropertyAddress])), ''),
            NULLIF(LTRIM(RTRIM([PropertyCity])), ''),
            NULLIF(LTRIM(RTRIM([PropertyState])), ''),
            NULLIF(LTRIM(RTRIM([PropertyZip])), ''),
            NULLIF(LTRIM(RTRIM([Units])), ''),
            NULLIF(LTRIM(RTRIM([PropertyName])), ''),
            NULLIF(LTRIM(RTRIM([PropertyType])), ''),
            TRY_CAST(NULLIF(LTRIM(RTRIM([LandUseCode])), '') AS FLOAT),
            NULLIF(LTRIM(RTRIM([CompanyName])), ''),
            NULLIF(LTRIM(RTRIM([ClientFirstName])), ''),
            NULLIF(LTRIM(RTRIM([ClientLastName])), ''),
            NULLIF(LTRIM(RTRIM([ClientAddress])), ''),
            NULLIF(LTRIM(RTRIM([ClientCity])), ''),
            NULLIF(LTRIM(RTRIM([ClientState])), ''),
            NULLIF(LTRIM(RTRIM([ClientZip])), ''),
            NULLIF(LTRIM(RTRIM([ClientEmail])), ''),
            NULLIF(LTRIM(RTRIM([ClientPhone])), ''),
            NULLIF(LTRIM(RTRIM([SalesPerson])), ''),
            TRY_CONVERT(DATETIME, NULLIF(LTRIM(RTRIM([OrderDateForAssignment])), '')),
            TRY_CAST(NULLIF(LTRIM(RTRIM([InvoiceAmount])), '') AS FLOAT),
            NULLIF(LTRIM(RTRIM([RetainerDate])), ''),
            TRY_CONVERT(DATETIME, NULLIF(LTRIM(RTRIM([DateReportCompletion])), '')),
            NULLIF(LTRIM(RTRIM([FinalPaymentAmount])), ''),
            NULLIF(LTRIM(RTRIM([FinalPaymentDate])), ''),
            TRY_CAST(NULLIF(LTRIM(RTRIM([ManuallyRecordedPaymentReceivedWithNotes])), '') AS FLOAT),
            TRY_CAST(NULLIF(LTRIM(RTRIM([OutstandingInvoiceBalance])), '') AS FLOAT),
            NULLIF(LTRIM(RTRIM([Client])), ''),
            TRY_CONVERT(DATETIME, NULLIF(LTRIM(RTRIM([DueDate])), '')),
            TRY_CAST(NULLIF(LTRIM(RTRIM([AppraisalFee])), '') AS MONEY),
            NULLIF(LTRIM(RTRIM([PaymentStatus])), ''),
            NULLIF(LTRIM(RTRIM([OrderStatus])), ''),
            NULLIF(LTRIM(RTRIM([TaxIdNumber])), ''),
            NULLIF(LTRIM(RTRIM([FloodZone])), ''),
            NULLIF(LTRIM(RTRIM([SalePrice])), ''),
            NULLIF(LTRIM(RTRIM([PrimaryAppraiser])), ''),
            NULLIF(LTRIM(RTRIM([FloodMapPanel])), ''),
            NULLIF(LTRIM(RTRIM([LandSize])), ''),
            NULLIF(LTRIM(RTRIM([CostSegregationSpecialist])), ''),
            TRY_CONVERT(DATETIME, NULLIF(LTRIM(RTRIM([InvoiceDate])), '')),
            NULLIF(LTRIM(RTRIM([InvoiceNumbers])), ''),
            NULLIF(LTRIM(RTRIM([PropertytaxState])), ''),
            TRY_CAST(NULLIF(LTRIM(RTRIM([stateID])), '') AS INT),
            TRY_CAST(NULLIF(LTRIM(RTRIM([CityID])), '') AS INT)
        FROM @OmsData;
    END
END
GO


-- ── STEP 3 : Simple SELECT procedure (no TVP needed) ────────
IF OBJECT_ID('dbo.usp_FTRRW_OmsData_Get', 'P') IS NOT NULL
    DROP PROCEDURE [dbo].[usp_FTRRW_OmsData_Get];
GO

CREATE PROCEDURE [dbo].[usp_FTRRW_OmsData_Get]
AS
BEGIN
    SET NOCOUNT ON;
    SELECT
        [ID], [SNO], [ProposalId], [OrderDate], [JobNumber], [KeyMap],
        [YearBuilt], [YearBuilt1], [PropertyAddressNumber],
        [PropertyAddress], [PropertyCity], [PropertyState], [PropertyZip],
        [Units], [PropertyName], [PropertyType], [LandUseCode],
        [CompanyName], [ClientFirstName], [ClientLastName],
        [ClientAddress], [ClientCity], [ClientState], [ClientZip],
        [ClientEmail], [ClientPhone], [ClientFax], [SalesPerson],
        [OrderDateForAssignment], [InvoiceAmount], [RetainerDate],
        [DateReportCompletion], [FinalPaymentAmount], [FinalPaymentDate],
        [ManuallyRecordedPaymentReceivedWithNotes], [OutstandingInvoiceBalance],
        [Client], [DueDate], [AppraisalFee], [PaymentStatus], [OrderStatus],
        [TaxIdNumber], [FloodZone], [SalePrice], [PrimaryAppraiser],
        [FloodMapPanel], [LandSize], [CostSegregationSpecialist],
        [InvoiceDate], [InvoiceNumbers], [PropertytaxState], [stateID], [CityID]
    FROM [dbo].[FTRRW_OMSData]
    ORDER BY [ID];
END
GO
