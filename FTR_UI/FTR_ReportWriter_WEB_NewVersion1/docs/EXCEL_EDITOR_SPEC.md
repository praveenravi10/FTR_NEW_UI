# In-App Excel Editing — Technical Specification

**Status:** Draft for review
**Owner:** FTR Report Writer team
**Scope:** Replace the current "download → edit in desktop Excel → re-upload" loop on **Step 4 — Excel Files** (Detailed Report Writer) with an **in-browser, Excel-like editor** so users edit the file inside the app and changes persist to the stored file.

---

## 1. Goals & non-goals

### Goals
- Let a user open a stored `.xlsx` Excel Utility file **inside the app** and edit it (cells, formulas, formatting, multiple sheets).
- **Persist edits back to the same stored file** (autosave + explicit save), keyed by the existing `AddressID` + file identity.
- Keep the existing **report generation** flow working unchanged (it keeps reading the stored file).
- Keep the storage layer **swappable** so the source of truth can later move to **SharePoint/OneDrive (Microsoft Graph)** without changing the editor or Angular code — only the two new backend endpoints change.

### Non-goals (this phase)
- Real Microsoft "Excel for the web" embedding (deferred — would require SharePoint/OneDrive + Azure AD; see §10).
- Co-authoring / real-time multi-user editing of the same file.
- Macro (VBA) execution.

---

## 2. Chosen technology

| Concern | Decision |
|---|---|
| In-app editor | **Univer** (open-source, MIT-permissive) — `@univerjs/*`. Successor to Luckysheet; native `.xlsx` import/export, formulas, formatting, multi-sheet. |
| Why not jSpreadsheet community | Already bundled, but weaker `.xlsx`/formula fidelity for a formula-driven utility. |
| Why not SpreadJS/Syncfusion | Best fidelity but commercial license — ruled out (open-source only). |
| Host framework | Angular 17 (existing). Univer mounts into a plain `<div>` inside an Angular component. |

> **Fidelity caveat to validate in Phase 1:** Univer round-trips standard workbooks well, but very complex features (pivot tables, exotic functions, charts, conditional-format edge cases) may not be byte-perfect. Phase 1 includes a round-trip test with a representative Excel Utility file before committing.

---

## 3. Current state (as-is)

- Excel files are uploaded via `UploadFile($event, ExcelId)` and stored server-side; the app references them by **URL** returned from the load endpoint (e.g. `res["FTR_ExcelUpload"]`).
- Files are tracked client-side in the reactive form array **`FTR_MultipleExcel`**, each entry having an **`ExcelId`** and **`ExcelTemplateType`**.
- "View" today (`viewExcelFile`) just re-triggers the file input — there is **no endpoint that returns the stored file's raw bytes**, and **no endpoint that overwrites a stored file with edited content**. These are the two new pieces.
- Export uses `POST /ReportWriter/SaveAndDownloadExcelUtility` with `ExcelInput` (UserID, AddressID, property fields, format flags).

---

## 4. Target architecture (to-be)

```
Excel Files grid (Step 4)
        │  user clicks "Edit"
        ▼
ExcelEditorComponent (full-screen modal/panel)
        │  1. GET stored .xlsx bytes  ───────────►  GET /ReportWriter/GetExcelFile
        │  2. load into Univer
        │  3. user edits in-app
        │  4. autosave (debounced) / explicit Save
        │     export workbook → .xlsx bytes
        │     POST edited bytes  ─────────────────►  POST /ReportWriter/SaveExcelFile
        ▼
Backend storage (today: server/DB by AddressID+fileId;
                 later: SharePoint/OneDrive via Graph — §10)
        ▲
        │  report generation reads the same stored file (unchanged)
```

The frontend talks **only** to the two new endpoints (plus existing ones). The endpoints encapsulate *where* the file physically lives.

---

## 5. File identity contract

A stored Excel file is uniquely addressed by:

| Field | Source | Notes |
|---|---|---|
| `addressId` | `this.AddressID` | Existing property/job key. |
| `fileId` | `ExcelId` from `FTR_MultipleExcel` | Stable per uploaded file. |
| `templateType` | `ExcelTemplateType` | Optional context (e.g. which utility template). |

> If the backend currently keys stored Excel files only by `AddressID` + a column name (e.g. `FTR_ExcelUpload` vs `FTR_TIExcelUpload`), use that as `fileId`. **Backend team to confirm the canonical key.** (Open question OQ-1.)

---

## 6. API contract (NEW endpoints — backend to implement)

All endpoints follow the existing convention: `POST` JSON via `ApiClientService.PostAsJsonAsyn`, base path `/ReportWriter/...`, auth via the existing session mechanism.

### 6.1 Fetch file for editing

`POST /ReportWriter/GetExcelFile`

**Request**
```json
{
  "UserID": "string",
  "AddressID": "string",
  "FileID": "string",
  "TemplateType": "string|null"
}
```

**Response (200)**
```json
{
  "FileID": "string",
  "FileName": "Super8Motel_Utility.xlsx",
  "MimeType": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "Base64": "<base64 of raw .xlsx bytes>",
  "ETag": "string",          // version token for optimistic concurrency (hash or timestamp)
  "ReadOnly": false,         // server may force read-only (locks/permissions)
  "LastModifiedUtc": "2026-05-31T17:00:00Z"
}
```

**Errors**
| HTTP | Meaning | Frontend behavior |
|---|---|---|
| 404 | File not found for key | "This Excel file could not be found." |
| 403 | No permission / locked by another user | Open read-only or block with message. |
| 5xx | Server error | "Unable to open the file. Please try again." |

> Base64 is used to stay consistent with existing endpoints (which already exchange base64 for downloads). If preferred, an alternative is a binary `GET` returning `application/octet-stream`; the frontend can handle either — **backend chooses** (OQ-2).

### 6.2 Save edited file

`POST /ReportWriter/SaveExcelFile`

**Request**
```json
{
  "UserID": "string",
  "AddressID": "string",
  "FileID": "string",
  "TemplateType": "string|null",
  "FileName": "string",
  "Base64": "<base64 of edited .xlsx bytes>",
  "ETag": "string",          // the ETag the client loaded; for conflict detection
  "IsAutosave": true          // true = background autosave, false = explicit Save
}
```

**Response (200)**
```json
{
  "Success": true,
  "ETag": "string",          // NEW version token after save
  "LastModifiedUtc": "2026-05-31T17:05:10Z"
}
```

**Errors**
| HTTP | Meaning | Frontend behavior |
|---|---|---|
| 409 | ETag mismatch (file changed since load) | Warn user; offer reload or overwrite. |
| 413 | Payload too large | Surface a size error; consider chunking/binary (OQ-3). |
| 403 | Lost lock / no permission | Switch editor to read-only; warn. |
| 5xx | Save failed | Keep local buffer; retry; never silently lose edits. |

### 6.3 (Optional) Lock / unlock for soft concurrency
If two users could open the same file, add lightweight advisory locking:
- `POST /ReportWriter/LockExcelFile` → `{ Locked: true, LockedBy, ExpiresUtc }`
- `POST /ReportWriter/UnlockExcelFile`
Frontend opens read-only if already locked. (Phase 2 — OQ-4.)

---

## 7. Frontend design (this repo)

### 7.1 Packages
- Add `@univerjs/*` core + sheets + ui + `.xlsx` import/export plugins and their CSS.
- Register Univer styles in `angular.json` `styles[]`.
- Lazy-load the editor (dynamic `import()`), since Univer is heavy and only used on Step 4 → keeps the main bundle lean.

### 7.2 New/changed files
| File | Change |
|---|---|
| `src/app/Views/.../excel-editor/excel-editor.component.ts/html/css` | **New.** Full-screen modal/panel: mounts Univer, loads bytes, manages autosave + save/close, dirty/saving/error status. |
| `src/app/Services/ExcelFileService.ts` (or extend existing service) | **New.** `getExcelFile(req)` and `saveExcelFile(req)` wrapping `ApiClientService`; base64 ↔ `ArrayBuffer` helpers. |
| `detailedreportwriter.component.html` (Step 4 grid) | Add an **Edit** action button per row (alongside View/Delete) that opens the editor for that row's `ExcelId`. |
| `detailedreportwriter.component.ts` | `openExcelEditor(excel)` handler; refresh grid after editor closes. |

### 7.3 Editor lifecycle
1. **Open:** show loader → `getExcelFile` → decode base64 to `ArrayBuffer` → Univer `.xlsx` import → render. Store `ETag` + `FileID`.
2. **Edit:** subscribe to Univer change events → set `dirty = true`.
3. **Autosave:** debounce (e.g. 3–5s after last change, and on window blur). When firing and `dirty`: export workbook → `.xlsx` `ArrayBuffer` → base64 → `saveExcelFile({ IsAutosave: true })`. On success update `ETag`, clear `dirty`, show "Saved HH:MM".
4. **Explicit Save:** same as autosave with `IsAutosave: false`; surfaces success/failure prominently.
5. **Close:** if `dirty`, prompt "Save changes before closing?" → Save then close, or discard.
6. **Status UI:** Saving… / Saved / Unsaved changes / Error (retry). Never lose edits silently — on save error keep the buffer and retry.

### 7.4 Reusing existing UI
- Reuse the existing **appraisal-themed loader** (`ShowHideLoader`) for open/save.
- Match the existing button styles (`drw-banner-btn`, etc.) for editor toolbar actions.

---

## 8. Data flow & state

- **Source of truth = the stored file** (server). The Univer in-memory workbook is a working copy.
- Autosave keeps server ≈ client; `ETag` guards against stale overwrites.
- On report generation, backend reads the stored file as today — no change.
- Form array `FTR_MultipleExcel` continues to list files; editing does not change identity, only contents.

---

## 9. Security & validation

- All requests carry `UserID` + session (existing mechanism); backend authorizes the user against the `AddressID`.
- Backend must validate uploaded bytes are a valid `.xlsx` (zip/OOXML signature) and enforce a max size.
- No file content in URLs/query strings (bytes go in the JSON body).
- Sanitize `FileName` server-side before persisting.

---

## 10. Forward path to SharePoint/OneDrive (future, additive)

You have M365 and are open to moving storage there. When desired, **only the two backend endpoints change**:
- `GetExcelFile` reads bytes from SharePoint/OneDrive via **Microsoft Graph** (by drive item id mapped from `AddressID`+`FileID`).
- `SaveExcelFile` writes bytes back via Graph.
- Optionally, later, swap the in-app Univer editor for real **Excel for the web** embedding (Graph edit URL in an iframe) for full fidelity. The grid "Edit" action and identity contract stay the same.

No frontend rewrite required for the storage move; the editor swap is a separate, optional upgrade.

---

## 11. Phasing / milestones

| Phase | Deliverable | Depends on |
|---|---|---|
| **0. Round-trip validation** | Load a representative Excel Utility `.xlsx` into Univer, edit, export, confirm formulas/format/sheets survive. Go/no-go on Univer. | Sample file |
| **1. Backend endpoints** | `GetExcelFile`, `SaveExcelFile` per §6 against current storage. | Identity key (OQ-1) |
| **2. Frontend editor** | `ExcelEditorComponent` + service + Step-4 "Edit" action + autosave/status. | Phase 1 contract |
| **3. Concurrency (optional)** | Lock/unlock or ETag-conflict UX. | If multi-user |
| **4. (Future) SharePoint storage** | Re-point endpoints to Graph. | M365 setup |

---

## 12. Open questions (need answers to finalize)

- **OQ-1:** What is the canonical storage key for an Excel Utility file today — `AddressID` + `ExcelId`, or `AddressID` + column name (`FTR_ExcelUpload` / `FTR_TIExcelUpload`)? This defines `FileID`.
- **OQ-2:** Base64-in-JSON (consistent with current endpoints) vs binary octet-stream for `GetExcelFile`/`SaveExcelFile`? (Affects payload size/perf.)
- **OQ-3:** Expected max file size? If large, prefer binary or chunked upload to avoid 413/base64 bloat (~33% overhead).
- **OQ-4:** Can two users edit the same `AddressID` file concurrently? If yes, Phase 3 locking is required.
- **OQ-5:** Should autosave overwrite the single stored file, or keep versions/history? (Versioning is "free" later in SharePoint.)
- **OQ-6:** Confirm the representative sample `.xlsx` to use for Phase 0 fidelity testing.

---

*End of spec.*
