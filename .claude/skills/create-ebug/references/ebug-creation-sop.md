# eBug 建立 SOP

## UI comparison image requirement

For UI bugs, follow [UI comparison image](ui-comparison-image.md): one combined
image with highlighted actual UI left, matching spec right, and a green highlight
on the corresponding spec element. Store it in the existing highlight group
with a readable Comparison_<feature>.png filename and the user's upload selection.
Keep required actual/spec sources, recordings and fixtures. Rebuild and re-review
the pair when a source/target changes. This overrides separate-image-only UI
examples, adds no schema/group, and does not change publication authority.

## 新版 IF3 路由

遇到 `/IF3/tr/BPM/FormView/<TRCode>` 或 `/IF3/ebug/BPM/Start/Request/OEMCreate`，先讀 [if3-tr-ebug.md](if3-tr-ebug.md)。該文件優先於下列舊版 ASP 的欄位、iframe、附件、草稿及成功訊號規則。下面的 `QueryEbug`、`flnameN`、`+` 與固定動態欄位名稱只適用於實際載入的舊版頁面。

本文件固化使用 Chrome 在 CyberLink eBug 系統建立 MyEdit bug 的流程。適用於 agent 需要從 UI test run 產物上傳截圖並建立 eBug 的情境。

下一步：依「人工填寫速查」和「SOP 表」執行；若只是讓人 review 草稿，停在 `Create eBug` 前。只有使用者明確要求 publish 時才點擊 `Create eBug`。publish 成功後必須回到 local output directory 回寫正式 eBug record。

操作入口：若需要從截圖整理素材，先跑 `.codex/skills/create-ebug/scripts/prepare-ebug-materials.ts` 產生可讀檔名的單張附件與有序 `uploadFiles`；若要操作 eBug UI，使用 Chrome 逐欄人工填寫。UI helper 已移除，因為目前 eBug template 的欄位代號會漂移，人工流程反而更快、更可觀測。

## Writing authority for MyEdit and MyEdit Biz

Before preparing materials, drafting, editing, or publishing, read ../../ebug-writing/SKILL.md and its accompanying references. That skill governs wording, field values, current-version Parent TR, reproduce counts, attachment order, and validation. This skill governs browser mechanics and local material/record handling. User instructions take precedence; ebug-writing overrides conflicting legacy examples and script defaults below.

For MyEdit/MyEdit Biz: use the <Product> <Version> - <source tag><Tool(Subfeature)>:  title format, where the source tag is [AIFound] for exploratory testing and [AIAgent] for figma-runner or spec-runner bugs; Bug Source QA; evidence-backed reproduce counts 2–5 (including explicitly user-confirmed attempts, with provenance recorded locally); resolved unique Parent TR in visible pTRCode; Severity and Priority(RD) Must Fix by default; UX bugs belong to PM with both Severity and Priority(RD) Better Fix. Never invent reproduce counts. Write only Repro Steps / Result / Expect Result unless the user explicitly requests additional content. Store suite environment details locally rather than adding prohibited description sections.

Read the public site /version.json directly through an HTTP GET or equivalent read-only tool; browser navigation is not required. Record URL, raw response, parsed version/build, and retrieval time. Failure of browser navigation alone is not a blocker. Match the observed build and check drift according to ebug-writing.

Prepare attachments in actual, spec, highlight, fixture order. Validate fresh live form values with scripts/validate-ebug-form-contract.ts before new draft handoff/publication. For an existing-ticket edit, validate the changed fields and actual persisted values; do not fake an unpublished draft snapshot. Record any retained historical attachment-order exception explicitly. Do not create a replacement ticket to repair an existing ticket.

The remaining historical examples are mechanical references, not authority for MyEdit/MyEdit Biz content or field values.

## 三段式流程

1. **Local Draft**：在 `.scratch/create-ebug/<bug-slug>/` 產生或檢查 `ebug-draft.md`、`manifest.json`、`expanded/` 與 `manifest.json.uploadFiles`。
2. **Remote Publish**：用 Chrome 人工填寫遠端 eBug。只有使用者明確要求 publish 時才送出。
3. **Local Record**：拿到 `BugCode` 且驗證 detail page 後，回寫同一個 local output directory。若沒有完成這段，不可宣告正式 eBug 維護資料已完成。

## Product-specific field rules

### PowerDirector (PDR) Build No

- For PowerDirector eBugs, enter only the four-digit build identifier in the eBug `Build No` field.
- Derive it from the full application build. Example: full build `25.0.0806.0` becomes eBug `Build No` value `0806`.
- Keep the full application build in the `Build:` line of `Description/Suggestion` when it is available; do not shorten that descriptive value.
- Store the exact four-digit value sent to the eBug field in `ebugTarget.buildNo` in both the material-preparation config and `manifest.json`. This keeps the local published record consistent with the remote eBug.
- Before publishing a PowerDirector eBug, verify the live `input[name="BuildNo"]` value is exactly four digits.

### PowerDirector (PDR) required classification

- Treat `Severity(QA)` and `Problem Type(RD)` as required publish gates even though their controls differ from the MyEdit template.
- Set `Severity(QA)` to `2 Major`. In the currently observed PDR template this is the select containing `1 Critical/Blocking`, `2 Major`, `3 Normal`, `4 Minor (Other)`, and `N/A`; the observed dynamic name is `f751202`.
- Select the issue-appropriate `Problem Type(RD)` checkbox. For menu layout or ordering defects, select `UILayout`; the observed PDR value is `37` under dynamic name `f751200`.
- Immediately before clicking `Create eBug`, verify `Severity(QA)` is not `N/A`, at least one `Problem Type(RD)` is checked, and every other visible red-asterisk field has a valid value.
- After creation, verify the detail page shows the same severity and problem type, and pass the exact displayed severity to `record-published-ebug.ts`.

## eBug target input

每次建立或草稿化 eBug 前，都要先取得這組 input，不要把版號或 build number 視為 skill 內建預設值：

```json
{
  "ebugTarget": {
    "product": "MyEdit",
    "productId": "274",
    "project": "(23209)MyEdit 5.7.0 (2026 July)",
    "templateId": "23209",
    "version": "5.7.0",
    "buildNo": "07072225",
    "releaseLabel": "2026 July"
  },
  "featureName": "Cinematics Shorts"
}
```

`prepare-ebug-materials.ts` 會把 `ebugTarget`、`featureName`、推導出的 `shortDescriptionPrefix`，以及有提供時的 `verificationContract` 寫入 `manifest.json`。publish 後，`record-published-ebug.ts` 會從 config 或同一份 `manifest.json` 讀取這組值來建立本地正式記錄。

若 bug 來自 generated Test Case，`verificationContract` 必須記錄實際形成遠端 eBug scope 的 exact Test Case path 與 Claim id。未同步到遠端的相關路徑只能標為 `related_only`。後續 `verify-ebug` 以這份契約選擇修復驗證範圍；不可讓它從相似檔名或整個目錄猜測。

Short Description prefix 不直接放在 config，而是推導為 `${ebugTarget.product} ${ebugTarget.version} - [AIAgent]${featureName}:`。MyEdit/MyEdit Biz 的來源標籤：spec-runner／figma-runner 的 bug 用 `[AIAgent]`（預設），探索式測試的 bug 用 `[AIFound]`；標題以 `[AIFound]` 開頭時推導的 prefix 也保留 `[AIFound]`。

skill input sample 使用 `.codex/skills/create-ebug/examples/ebug-target.config.sample.json`。

## 人工填寫速查

優先照這段做；沒有 Chrome UI helper script。

- 入口 URL：`https://ecl.cyberlink.com/ebug/Ebugform/AddEbugFormTask.asp?CategoryBy=Product`
- 上方表單：
  - Product：`select[name="ProductID"]`，選 `ebugTarget.product`，value 使用 `ebugTarget.productId`。
  - Project：`select[name="TemplateID"]`，選 `ebugTarget.project`，value 使用 `ebugTarget.templateId`。
  - Start：`input[name="OK"][value="Start"]`。
- 詳細表單 iframe：`iframe[name="QueryEbug"]`。
- 固定欄位：
  - `Version`：`ebugTarget.version`
  - `BuildNo`：`ebugTarget.buildNo`
  - `BugType`：`RD`
  - `BugBelong`：`RD`
  - `ReproduceOut` / `ReproduceTimes`：`1` / `1`
  - `IsHappened`：`Unknown`
  - `ShortDescription`：以推導出的 `shortDescriptionPrefix` 開頭。
- 目前 template 觀測到的動態欄位：
  - Description/Suggestion：`textarea[name="t752787"]`，目前表單只有一個 textarea。
  - Severity：`input[name="f752796"][value="2"]` 是 `Must Fix`；預設 checked 的 `value="5"` 不是目標。
  - Priority(RD)：`select[name="f752798"]`，選 `N/A`。
  - Browse File：`flname1` = highlight、`flname2` = spec、`flname3` = actual；`flname0` 是 HW information file，不要用。
- 不要掃 `OwnerID` 的全部 options。它是一個超大型人名 select，讀完整 option list 會拖慢或卡住 Chrome 操作；本流程不需要改 Owner。
- Smoke test 草稿要在 Short Description 加 `[SMOKE TEST ONLY]`，Description 最後加 `Smoke test only. Do not publish.`，且必須停在 `Create eBug` 前。
- 驗證表單現值時，不要只讀 HTML attribute `value`；那通常是初始值。以畫面可見狀態或 live form value 為準。
- 若 `contentDocument` 或整頁 DOM snapshot 讀不到 iframe 內容，仍可直接用 `iframe[name="QueryEbug"]` 的 frame-scoped locators 操作與驗證欄位。

## 已驗證 smoke-test 填寫清單

2026-07-08 fresh-context subagent 已用這份清單成功建立 eBug 草稿並停在 `Create eBug` 前。2026-07-13 另已驗證前三張逐檔上傳後，點 `+` 可新增 `flname4` 並成功上傳第四張；全程沒有 publish 或產生 BugCode。

| 順序 | Selector / 欄位 | 值 / 操作 |
| --- | --- | --- |
| 1 | `select[name="ProductID"]` | `ebugTarget.productId` / `ebugTarget.product` |
| 2 | `select[name="TemplateID"]` | `ebugTarget.templateId` / `ebugTarget.project` |
| 3 | `input[name="OK"][value="Start"]` | click |
| 4 | detail form | `iframe[name="QueryEbug"]` |
| 5 | `input[name="Version"]` | `ebugTarget.version` |
| 6 | `input[name="BuildNo"]` | `ebugTarget.buildNo` |
| 7 | `select[name="BugType"]` | `RD` |
| 8 | `select[name="BugBelong"]` | `RD` |
| 9 | `input[name="ReproduceOut"]` | `1` |
| 10 | `input[name="ReproduceTimes"]` | `1` |
| 11 | `select[name="IsHappened"]` | `Unknown` |
| 12 | `input[name="ShortDescription"]` | `${shortDescriptionPrefix} [SMOKE TEST ONLY] AI Cinematic Shorts entrance is missing NEW badge in Top Menu and Launcher` |
| 13 | `textarea[name="t752787"]` | manifest/draft description plus final line `Smoke test only. Do not publish.` |
| 14 | `input[name="f752796"][value="2"]` | checked / `Must Fix` |
| 15 | `select[name="f752798"]` | `N/A` |

已驗證前三個附件 mapping；後續附件用 `+` 新增：

| Browse File | Input name | 檔案 |
| --- | --- | --- |
| Browse File 1 | `flname1` | 第一張 `Highlight_*.png` / `.jpg` |
| Browse File 2 | `flname2` | 下一個 `uploadFiles` 單檔 |
| Browse File 3 | `flname3` | 下一個 `uploadFiles` 單檔 |
| Browse File 4+ | `flname4` 起 | 點 `a[href="#bottom"][onclick="addFile()"]` 後逐一新增並上傳 |

每次 `addFile()` 都會保留既有列的 `+`，所以新增後 matching links 會變成多個。先對 selector 執行 `count()`，再使用已確認的最後一個 control；不可直接用未驗證的全域 click。只在下一個必要的 `flnameN` 尚不存在時點一次。最後一個附件完成後不要再點 `+`；驗證下一號 input 不存在，若誤產生空白列則用該列的 `-` 移除。

## 前置條件

- 使用 `@chrome` / `chrome:control-chrome` 操作使用者既有 Chrome session。
- 使用者已登入 `https://ecl.cyberlink.com/ebug/`。
- 每筆 eBug 至少要有三組證據：`spec`、`actual`、`highlight`。`actual` 與 `highlight` 各至少一張圖；`spec` 優先用圖，若沒有 spec 圖則使用 spec source 文字。
- 若重現步驟或 Test Case 使用 fixture，必須另有 `fixture` 組並附上所有被引用的原始輸入檔；不可只附 fixture 的截圖，也不可改用另一個相似檔案。
- UI Designer 或 UI Review meeting 已確認的 bug：不需附上測試使用的原始圖片或影片；只有特定素材或其特徵是重現必要條件時才附上。此例外適用於同批的視覺／設計與功能問題，優先於一般 fixture 必附規則。原始輸入仍保留在本機 evidence；實際 UI 截圖與適用的設計證據仍需提供。此類不依賴特定素材的問題，form validator snapshot 設定 `expected.requiresFixture: false`。
- `highlight` 圖優先使用 `scripts/prepare-ebug-materials.ts` 產生。上傳前必須逐張打開 `expanded/highlight/*.png` 檢查：紅框要圈到真正的錯誤 UI/文字，不可裁切目標，白底橘色圓角細框、紅字 label 不可遮住關鍵證據；不適合人看的圖要重產。
- 若批次圖片 viewer 把 PNG 顯示為全黑，先單獨重開該檔或轉出暫存 JPEG 預覽；不可只依批次 viewer 的黑畫面判定原圖損壞。
- 目標附件檔案存在，且每個單檔皆不超過 5 MB；多個附件合計可以超過 5 MB。
- 附件檔名應可直接看出用途與差異，不使用只有 review pack issue 編號的檔名；必要時先建立可讀檔名副本。
- 不要壓縮證據。每張圖或 spec source 文字檔都要單獨上傳；前三個使用 `flname1`-`flname3`，超過三個時點 `+` 產生下一個 `flnameN`。5 MB 是單檔限制，不是所有附件的合計限制。
- 送出前需確認這是會建立 eBug 並觸發系統通知的外部副作用。
- publish 成功後，若本次有 `.scratch/create-ebug/<bug-slug>/` local output directory，必須建立本地正式記錄：`manifest.json.ebug` 與 `published-ebug.md`。
- generated Test Case 來源的 eBug 必須在 `manifest.json.verificationContract` 保存 `specSource`、`preflightYaml`、ordered Test Cases、in-scope Claim ids、`remoteScope` 與選擇理由。

## 欄位定位策略

eBug detail form 的部分欄位代號會隨 MyEdit project/template 漂移。固定欄位如 `Version`、`BuildNo`、`BugType`、`BugBelong`、`ReproduceOut`、`ReproduceTimes`、`IsHappened`、`ShortDescription` 可直接用 name 定位；動態欄位不得只依賴舊代號：

- `Description/Suggestion`：目前是 `t752787`；若漂移，找唯一 textarea。歷史代號如 `t752627` 只能當舊資料參考。
- 非 MyEdit／MyEdit Biz 的 Evidence Suite bug 依產品要求在 Build 後、Issue 前加入同一 Evidence Root `suite-environment.json` 的 `Environment` 摘要：CPU 型號／核心／執行緒、GPU／driver／VRAM、RAM、Windows edition／display version／build／architecture、主要螢幕解析度／縮放及 DirectX。只使用實際擷取值，不得猜測；不要改填 `HW information file`，除非使用者明確要求。
- `Severity`：目前是 `f752796`；若漂移，找 1-5 的 radio group，其中 `Must Fix` value 為 `2`。歷史代號如 `f752636` 只能當舊資料參考。
- `Priority(RD)`：目前是 `f752798`；若漂移，找包含 `Fix Now`、`Must Fix`、`Better Fix`、`No matter`、`N/A` 選項的 select。歷史代號如 `f752638` 只能當舊資料參考。
- Browse File 仍使用 `flname1`、`flname2`、`flname3`；不要使用 `flname0`，那是 HW information file。

## 固定欄位值

| 欄位 | 值 |
| --- | --- |
| Create New eBug Product | `ebugTarget.product` |
| Product ID | `ebugTarget.productId` |
| Project | `ebugTarget.project` |
| Template ID | `ebugTarget.templateId` |
| Version | `ebugTarget.version` |
| Build No | `ebugTarget.buildNo` |
| Release label | `ebugTarget.releaseLabel` |
| Feature name | `featureName` |
| Short Description prefix | Derived from `ebugTarget.product`, `ebugTarget.version`, and `featureName` |
| Bug Source | `RD` |
| Bug belongs to | `RD` |
| Reproduce probability | `1 out of 1 times` |
| This bug happens on previous build | `Unknown` |
| Short Description | Current bug-specific title, prefixed with resolved `shortDescriptionPrefix` |
| Description/Suggestion | Current bug-specific Description/Suggestion from `ebug-draft.md` or user-approved draft |
| Severity | `Must Fix` |
| Priority(RD) | `N/A` |
| Browse File 1 | `manifest.json.uploadFiles[0]`（排序以 highlight 優先） |
| Browse File 2 | `manifest.json.uploadFiles[1]` |
| Browse File 3 | `manifest.json.uploadFiles[2]` |
| Browse File 4+ | 點 `+` 後依序上傳剩餘 `uploadFiles` |

## 素材準備

當 bug 來自 UI test evidence 或多張截圖時，先準備有可讀檔名的單張素材，不要直接把原始 evidence 檔名上傳到 eBug：

```bash
node .codex/skills/create-ebug/scripts/prepare-ebug-materials.ts config.json
```

輸入 config 需要包含：

- `outputDir`：素材輸出目錄，建議在 `.scratch/create-ebug/<bug-slug>/`。
- `ebugTarget`：本次 eBug 要使用的 product、project、version、buildNo、releaseLabel 等 target 值。
- `featureName`：用來推導 Short Description prefix 的功能名稱。
- `verificationContract`：generated Test Case 來源 eBug 的後續驗證契約；每個 Test Case path 與 Claim id 都要能在 repo 中精確驗證，且至少一筆為 `remoteScope: exact`。
- `shortDescription` / `description`：預計填入 eBug 的文案；腳本會寫入 `ebug-draft.md`。
- `actual[]`：原始實際截圖、可讀檔名、標註圖檔名、以及 `boxes[]`。
- `actual[].boxes[]`：以 screenshot pixel 座標描述標註框，欄位為 `x`、`y`、`width`、`height`、`label`。
- `spec[]`：規格圖或 spec source 文字。
- `fixture[]`：Test Case／重現步驟實際使用的輸入檔與可讀的 `Fixture_*` 檔名；未使用 fixture 的問題可省略。
- `maxAttachmentBytes`：每個附件的單檔大小上限，預設為 5 MB。

輸出內容：

- `expanded/highlight/*.png`：本地產生的標註圖，使用 2 px 紅色問題框（不加底色）、白底橘色 2 px 圓角文字框、15 px Arial 紅字，文字保留原大小寫並放在問題框外。
- `expanded/spec/*`：可讀檔名的規格圖或 `Spec_source_*.txt`。
- `expanded/actual/*`：可讀檔名的原始實際截圖副本。
- `expanded/fixture/*`：可直接重現問題的原始測試輸入檔副本。
- `manifest.json.uploadFiles`：依 `highlight`、`spec`、`actual`、`fixture` 順序列出每個要單獨上傳的檔案。
- `manifest.json`：供後續人工檢查、published record 與 `verify-ebug` Test Case selection 使用。
- `ebug-draft.md`：Short Description 與 Description/Suggestion 草稿。

素材產完後，必須使用圖片檢視逐張確認 `expanded/highlight/*.png`。若 label 遮住 404、錯誤文字、實際選取狀態、或關鍵 UI，調整 box/label 位置後重跑腳本。確認後依 `manifest.json.uploadFiles` 逐檔上傳，不建立 zip。

## 正式化本地記錄

publish 成功後，使用遠端 detail page 上的資訊回寫 local output directory：

```bash
node .codex/skills/create-ebug/scripts/record-published-ebug.ts --config-json '{
  "outputDir": ".scratch/create-ebug/cinestory-entrance-routing-404",
  "ebugTarget": {
    "product": "MyEdit",
    "productId": "274",
    "project": "(23209)MyEdit 5.7.0 (2026 July)",
    "templateId": "23209",
    "version": "5.7.0",
    "buildNo": "07072225",
    "releaseLabel": "2026 July"
  },
  "featureName": "Cinematics Shorts",
  "bugCode": "MYE260707-0017",
  "publishedAt": "2026-07-08 21:30 Asia/Taipei",
  "publishedBy": "ISAAC_LIN",
  "publishVerification": {
    "workflowState": "RD Fixing",
    "statusLog": "NewCreated - RD"
  }
}'
```

完成後驗證：

- `manifest.json` 有 `ebug.status = "created"` 與實際 `ebug.bugCode`。
- `manifest.json.ebug.bugUrl` 可直接指向 detail page。
- `published-ebug.md` 存在，且列出 `BugCode`、URL、附件、Status Log、workflow state。
- detail-page 建立成功訊號位於 `manifest.json.ebug.publishVerification`；不得把它解讀成 RD fix 已驗證。舊記錄的 `manifest.json.ebug.verification` 也只代表 publish verification。
- 若使用者要求 commit，再把 local record 與 evidence materials 一起 commit；不要預設 commit。

## SOP 表

| Step | 操作 | 驗證點 | 備註 |
| --- | --- | --- | --- |
| 1 | 開啟 `https://ecl.cyberlink.com/ebug/Ebugform/AddEbugFormTask.asp?CategoryBy=Product` | 頁面標題為 `Cyberlink Intranet - eBug` | 若遇到登入頁，請使用者先登入。 |
| 2 | 在上方 `Product` 選 `ebugTarget.product` | select 顯示指定 product | value 使用 `ebugTarget.productId`。 |
| 3 | 在上方 `Project` 選 `ebugTarget.project` | select 顯示指定 project | value 使用 `ebugTarget.templateId`。 |
| 4 | 點 `Start` | 下方 iframe 出現 eBug 詳細表單 | 詳細表單在 `iframe[name="QueryEbug"]`。 |
| 5 | 填 `Version`、`Build No` | 分別顯示 `ebugTarget.version`、`ebugTarget.buildNo` | 欄位 name：`Version`、`BuildNo`。 |
| 6 | 選 `Bug Source=RD`、`Bug belongs to=RD` | 兩個 select 都顯示 `RD` | 欄位 name：`BugType`、`BugBelong`。 |
| 7 | 填 reproduce probability | 顯示 `1 out of 1 times` | 欄位 name：`ReproduceOut`、`ReproduceTimes`。 |
| 8 | 選 previous build 為 `Unknown` | select 顯示 `Unknown` | 欄位 name：`IsHappened`。 |
| 9 | 填 Short Description | 顯示 current bug-specific title，且以解析後的 `shortDescriptionPrefix` 開頭 | 欄位 name：`ShortDescription`。 |
| 10 | 填 Description/Suggestion | 顯示 current bug-specific Description/Suggestion | 目前欄位 name：`t752787`；若漂移，用欄位定位策略找唯一 textarea。 |
| 11 | 選 Severity `Must Fix` | `Must Fix` radio checked | 目前 radio name：`f752796`，`Must Fix` value 為 `2`。 |
| 12 | 確認 Priority(RD) 為 `N/A` | Priority select 顯示 `N/A` | 目前欄位 name：`f752798`。 |
| 13 | 逐張上傳所有附件 | `highlight`、`spec`、`actual` 三組證據都存在；若重現使用 fixture，`fixture` 組也完整；每個預期檔名都出現在對應 file input；`highlight` 已逐張視覺檢查且適合人看 | 依 `manifest.json.uploadFiles` 排序上傳。前三張用 `flname1`-`flname3`；第 N 張開始前先確認 `flnameN`，缺少時 count 全部 `+` 並點已確認的最後一個，再驗證新 input 唯一。最後一張後不可再點 `+`，並確認無多餘空白列。不要使用 `flname0`，不要上傳 zip。 |
| 14 | 草稿 review checkpoint | `Create eBug` 按鈕仍可見且未點擊 | 若使用者只要求 review，停在這裡並保留分頁。 |
| 15 | 使用者明確要求 publish 後，點 `Create eBug` | 頁面轉為 eBug detail page | 這一步會建立 eBug，並可能觸發系統通知。 |
| 16 | 確認建立成功 | detail page 顯示狀態操作按鈕、附件、Status Log | 成功頁會出現 `Assign`、`Need More Info`、`Close` 等按鈕。 |
| 17 | 讀取 BugCode | 頁面連結或 URL 參數含 `BugCode=<code>` | 回報實際建立出的 bug code。 |
| 18 | 回寫 local record | `manifest.json.ebug.bugCode` 等於實際 bug code，且 `published-ebug.md` 存在 | 使用 `scripts/record-published-ebug.ts`。這是 publish 後的必做步驟。 |

## Helper 狀態

`.codex/skills/create-ebug/scripts/chrome-ebug-create.js` 已移除。不要用 Chrome UI helper 操作 eBug，原因是：

- eBug template 動態欄位代號會漂移；硬編碼 helper 很容易指向舊欄位 name。
- 真實表單含有 `OwnerID` 這種超大型 select；泛用欄位掃描很容易把時間花在不需要的 option list 上。
- 人工流程只需要少數穩定欄位、前三個 file input 與新增附件的 `+` 控制，照「人工填寫速查」會更快定位，也更容易在 publish 前檢查。

可繼續使用 `prepare-ebug-materials.ts` 整理本地單張 evidence；Chrome UI 建立/草稿檢查則照人工步驟做。

## 成功判定

建立成功需同時看到：

- 已進入 eBug detail page，而不是原填寫表單。
- 可見狀態操作按鈕，例如 `Assign`、`Need More Info`、`Close`。
- `Upload File` 區塊列出上傳檔案。
- `Upload File` 區塊列出所有預期單檔附件，且至少包含 `spec`、`actual`、`highlight` 三組證據；`spec` 可為圖片或 `Spec_source_*.txt`，檔名需可讀。
- `Status Log` 顯示 `NewCreated - RD`。
- 頁面中的 bug code / `BugCode` 參數可讀取。
- 若有 local output directory，`manifest.json.ebug` 與 `published-ebug.md` 已回寫並可用於後續維護。
