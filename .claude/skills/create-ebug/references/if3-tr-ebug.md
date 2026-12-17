# IF3 TR 與 eBug 建立

2026-10-08 於使用者登入的瀏覽器觀測。僅驗證讀取、產品／專案選取與開啟建立表單；未測試附件上傳、儲存或正式送出。以下 ID 是觀測提示，操作前需重新確認 live DOM 與可見標籤。

## UI comparison image requirement

For UI bugs, follow [UI comparison image](ui-comparison-image.md): one combined
image with highlighted actual UI left, matching spec right, and a green highlight
on the corresponding spec element. Store it in the existing highlight group
with a readable Comparison_<feature>.png filename and the user's upload selection.
Keep required actual/spec sources, recordings and fixtures. Rebuild and re-review
the pair when a source/target changes. This overrides separate-image-only UI
examples, adds no schema/group, and does not change publication authority.

## 入口選擇與 TR 連結

- 使用者提供 TR 時，先開啟 `https://ecl.cyberlink.com/IF3/tr/BPM/FormView/<TRCode>`。讀取 TR Code、SR No、Product、Project、Product Version、Version Type、Build，保留原文作為草稿來源。不要將相關 IAU Family 的其他 TR/SR 混入本次目標。
- 在 TR 的 **Create eBug** 區域確認 Product／Project 後，點該區的 `Create` 開啟建立表單。頁面另有 Create Royalty Testing Report 的 `Create`；必須以區域定位，不能只用第一個同名按鈕。
- 範例 TR `TR261008-0002` 摘要 Project 是 `(23146)PowerDirector 25.0.11`，但 Create eBug 區域與建立表單使用 `(23147)PowerDirector 25.0.11`。`ebugTarget.templateId`／`project` 使用實際 eBug 目標，保留 TR 原始 Project 供追溯，不要以摘要覆寫已確認的建立選項。
- 該 TR 的 Create 開啟新分頁：`https://ecl.cyberlink.com/IF3/BPM/Start/eBug/Request/Create?ProductID=4&TemplateID=23147&ParentTRCode=TR261008-0002`。這是本次 UI 實際產生的 URL，非全產品預設。接管新分頁並確認 Product、Project 和預填 TR Code；不可僅憑 URL 認定關聯成功。
- 使用者指定獨立入口時使用 `https://ecl.cyberlink.com/IF3/ebug/BPM/Start/Request/OEMCreate`。它是不同表單：觀測到額外 SR Code、Issue Type、Customer Issue ID；選取 PowerDirector／23147 後仍未出現產品 Information／Description／Severity 欄位。一般 TR bug 優先使用 TR 的 Create 路徑，不假定 OEMCreate 等同標準建立表單。若 OEM 流程缺少使用者必要內容或必填 Customer Issue ID，取得實際值或釐清路徑，不捏造 ID 或塞入無關欄位。

## 目標資料

沿用既有 `ebugTarget` 與 `featureName` input，不新增必填 schema。TR 可提供資料來源，但本次測試的實際版本／build 必須與證據一致；有衝突先釐清。此 TR 的 Build 原文為 `PowerDirector: 1007_25.0.11_365`，四位 Build No 可取 `1007`。Product Version 原文是 `PowerDirector 25.0`，Project 是 25.0.11；保留這個差異，勿將其當成相同欄位。releaseLabel 不從日期或專案號臆測。

把來源 TR URL、TR Code、SR Code、原始 Project／Version／Build 和確認的 eBug 目標寫入 `ebug-draft.md` 的 Description。既有素材 script 不會自動保留任意額外 config keys，勿假設新增 `trContext` 已寫入 manifest。

## IF3 欄位操作

下列來源 TR 與 Build／Environment 描述格式適用既有 PowerDirector 流程。MyEdit／MyEdit Biz 一律依 ebug-writing 的使用者範本與欄位規則，包括 [AIAgent]、QA、Priority 與重現次數；Description 只寫 Repro Steps／Result／Expect Result，額外內容依使用者指示。來源 TR 追溯資訊保留本地，不因使用 IF3 就加入內文。

IF3 是頂層表單，Product／Project／Creator 是自訂 combobox，不是舊版 native select。先按可見欄位區域定位，再展開、選取選項並驗證顯示文字。AX 曾把多個 combobox 的 accessible name 都報成 PowerDirector；不可單靠該名稱辨識 Creator 或 Project，也不要枚舉完整人名清單。

| 欄位 | 操作／觀测 |
| --- | --- |
| Product／Project | TR 開啟的表單確認預填值；獨立入口先選 Product，再重新讀取 Project 選項。觀測 PowerDirector product ID `4`、project ID `23147`，不作全產品預設。 |
| Version／Build No | 觀測 `#Version`／`#BuildNo`；沿用確認的 target，PowerDirector Build No 為四位數。 |
| Bug Source／Bug Belongs to | 原有 RD 流程選可見 `RD`；不要把 source 自動改成 QA-AutoTest，也不要將 RD 與 RD-ECL 視為同值。 |
| TR Code／SR Code | 標準 TR 路徑預填 TR Code；OEM 另有 SR Code。按各欄位標籤確認實際值；有來源才填 SR。 |
| Reproduce Probability | 兩個數字控制初值 `0 / 0`；填實際重現次數／嘗試次數，分母必須大於零，不把未觀測結果寫成 1/1。 |
| Happened on previous build | 未知時選 `Unknown`。 |
| Short Description | 觀測 `#ShortDescription`；使用最終標題原文，不加入 `[Agent Filed]`。 |
| Description | 標準 TR 表單為 `textarea#DescribeIssue`，不是唯一 textarea；另有 review comment 等欄位。依 [必要格式](../../review-ebug/references/ebug-format.md) 放入 Repro Steps、Result、Expect Result、Note；Build、Environment 與來源 TR 放在 Note。 |
| Priority(RD) | 按標籤定位，依原有流程選 `N/A`。 |
| PowerDirector 分類 | `Severity(QA) = 2 Major`；Problem Type(RD) 選問題相關 checkbox，例如 UILayout。送出前重新確認所有 `*` 欄位。 |

產品欄位載入後重新讀取畫面，不重用 legacy `f751202`／`f751200`／`t752787` 等代號。硬體選項仍可能只涵蓋舊規格；完整 captured Environment 放 Description，不為現代 Windows／RAM／DirectX 選錯誤的舊選項。

## 附件與草稿

沿用素材準備與可讀檔名要求：spec + actual + highlight + 適用的 recording，以及重現用到的 fixture。新的 Live UI 重現依 [screen-recording.md](screen-recording.md) 錄影；影片供 RD 看重現步驟；每張問題截圖仍須先框出問題並目視確認，再上傳標註圖，錄影不能取代 highlight。影片也須驗證實際附件接受狀態，不假定 IF3 支援所有影片格式。標準 TR 建立表單觀測到單一 `input[type=file]`，`multiple=true`，ID／name 為 `g8uh1z5972ntvao7`；OEM 的 upload ID 不同。以 Upload File 區定位並確認 live input，不使用 `flname0..N` 或 `+`。

上傳前讀 browser 的 file-uploads 文件。從 `manifest.json.uploadFiles` 取得檔案，依 chooser 的實際 multiple 能力操作；一次選多個仍保持獨立檔案，禁止 zip。每次選檔後檢查附件清單，確認累加或取代行為，避免後一次選檔覆蓋前一組。IF3 限制尚未驗證：既有 5 MB／file 作本地保守檢查，若頁面提供限制，以頁面實際規則為準，勿聲稱已驗證 IF3 支援大小。

草稿模式停在表單，不點 `Create eBug`。標準表單另有 `Save and submit later` 和 `Save as New Profile`；前者會寫入遠端草稿，後者會改 profile，都不是單純停留供 review。僅在使用者要求對應行為時操作。

## 送出與本地紀錄

正式送出仍需使用者建立／publish 的授權。送出後讀取實際 detail URL、BugCode、來源 TR 關聯、分類、每個附件與可見 workflow／activity log。新版 log／actions 不必與舊版 `Status Log`、Assign／Need More Info／Close 同名；記錄實際訊號，不杜撰舊版值。

呼叫 `record-published-ebug.ts` 時明確傳 `bugUrl` 為實際 detail URL，避免 script 的 legacy URL fallback。傳入實際 severity、publishedBy、publishedAt 與 `publishVerification`，明確提供 `statusActionsVisible`、`statusLog`、`workflowState` 和 boolean flags，勿讓 script 預設值充當觀測證據。該 script 的 Markdown 使用舊版成功敘述；若新版沒有對應 section 或訊號不可驗證，保留真實 flags 並修正生成紀錄中的不實敘述後再交付。未知 log／state 可明記 `Not observed`，不得宣稱已驗證。檢查 `manifest.json.ebug` 與 `published-ebug.md` 一致後才完成，保留結果分頁供 review。

舊版 ASP 草稿和 published record 繼續支援；不批次改寫既有記錄或證據。IF3 送出、上傳及 detail URL 仍需下一次獲授權的真實建立驗證。

For video-input reproduction, upload the exact source video as a separate fixture and the live action recording with the refined generated cursor. Follow screen-recording.md for cursor labeling and byte-identical attachment download verification. A source clip never substitutes for the recorded steps.
