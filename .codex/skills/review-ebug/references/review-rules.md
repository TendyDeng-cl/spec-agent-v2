# 快速判定標準

結果：`pass`、`needs_update`（明確缺漏）、`unverifiable`（資料不可讀或適用性無法判定）、`not_applicable`（有理由不適用）。信任報告中的比較結果，不要求額外證明測過。最新使用者規則優先。

**明確例外：Image Tools 的 Light Mode 相關 bug 屬於 2026 年 10 月功能，不要求 production info。** R01 直接 not_applicable；不要求作者補 Production OK／NG、N/A 或 production 適用性說明，也不為這些 bug 額外開 prod 查主題。這是指定功能排期，不是每個月份都自動變成「當月」的滾動例外；之後有新上線資訊或使用者變更規則再更新。新功能仍需 R02 的 previous demo build Yes／No；不因免 prod 而免 previous。此例外不擴大到 Video Tools、Podcast／Audio Tools 或所有帶 Light Mode 字樣的 bug。

| ID | 必要標準 |
| --- | --- |
| R01 Production | 依 SKILL.md 主動查歷史 Kanban，必要時短查 prod，分開記錄既有主功能與 bug 所需新子狀態是否已上線。已上線需 Note Production OK／NG（或同義 Yes／No）；空白／Unknown／未測需補。新子功能尚未上線可寫 N/A 並說明，仍須 R02 比較先前 demo build。已查明主功能上線但子狀態不明，要求說明 production 比較適用性／結果，不擅自填 N/A。OK=沒有同樣 bug，NG=有；查上線不能代替重現結果。不要求 member 額外附 URL、build、日期或測試紀錄，agent 自己記查證來源即可。 |
| R02 Previous build | 欄位需明確 Yes／No（Yes=之前有、No=之前沒有），新功能也需交代之前 build 是否有同樣問題。比較對象可用明確的舊 build 或 production；**Note 已寫 Production OK／NG 時可作之前版本比較，不另要求 previous build number**。寫 OK 本身就表示之前沒有該 bug，不要求測試過程、紀錄、證明或另一次確認。只有明確指稱其他舊 build 卻無法辨識比較對象時，才要求說明。前後結果明確矛盾需釐清；舊 build 無功能須交代，不硬填假 Yes／No。 |
| R03 Repro steps／正文格式 | 先依 [必要格式](ebug-format.md) 檢查四個精確標題及順序、各節非空、Repro Steps 從 1. 連續編號，Build／Environment／比較／來源放 Note。缺漏或以 Steps／Actual／Expected 代替列 needs_update。 可依序理解起始頁面、操作哪個具名控制項、輸入／選擇與觸發條件即可。只在冗長難讀或缺必要操作時要求拆步驟；短的一步可通過。不要求作者寫 DevTools 或色碼量測步驟。**eBug 自動 hyperlink 把 `> view…` 等後續文字包進 URL 是目前系統限制，不列缺點、不要求 member 修正**；可讀 URL 與操作文字明確即可。 |
| R04 標題 | MyEdit／Biz 必須符合 [必要格式](ebug-format.md)：Product Version - <來源 tag>Feature (sub feature): description，不能把斜線寫入標題；使用實際產品名。 product/version、feature、失敗現象清楚，且與內容一致。**Prod OK 或 doesn't happen in previous build（previous No／之前版本 OK）任一成立，標題必須加 `[Side Effect]`**，不要求兩者同時成立或額外測試紀錄。Prod NG 且 previous Yes 則不用。視覺外觀問題（顏色、大小、間距、padding、字體、對齊等）需 `[UI]`；僅有 UI 操作不等於 UI bug。團隊 tag 依下方規則。來源 tag 必須為 [AIAgent]（figma-runner／spec-runner）、[AIFound]（AI 探索式測試）、[Manual]（QA 手動測試並手動建立）三擇一；其他有依據的 tag 放在同一 hyphen 後、feature 前。缺來源 tag 或舊 product-hyphen-version 次序需補正。 |
| R05 Reproduce probability | 有實際發生／嘗試次數，整數且 0≤發生≤總數、總數>0；不接受 1/1。宣稱每次發生須至少 3/3，2/2 需補；偶發可用 2/5 等實際比率，不要求大量重測。只寫「偶爾／100%」不夠。 |
| R06 附件 | 目視確認與 bug 有關、可辨識且問題位置有框即可。**操作類且難以用截圖表達的 bug，attachment 必須附螢幕錄影影片，能看出相關操作、觸發過程及問題結果；只有截圖／文字不足，缺影片列 needs_update**。影片只看相關片段，可用關鍵框選圖或時間碼標示問題位置；檔案存在但無法播放列 unverifiable，不當成未附。**顏色 bug 的位置已框清楚，就先判附件 OK；不要求 computed CSS、Figma fill/token 或精確色碼驗證**。有框實際圖已足夠時不重看未框副本；不因 bug 涉及點擊就一律要求影片。有設計圖且 Expected 清楚，不因缺 node URL 而退件。其他時間性問題需能看出前後狀態的影片／等效證據，但不能以等效截圖免除上述操作類必附錄影的要求。音訊／log 無 visual region 時用時間碼／行號，不要求框原始素材。 |
| R07 原始檔 | 只在特定檔案／格式／codec／內容等條件重現時需附實際原檔或可存取連結，不能以截圖、輸出檔或任意另一檔替代。任意檔可重現／無需輸入檔則 N/A。必要時才核對格式 metadata。 |
| R08 實際重現 | 按原文 repro steps 在指定環境執行一次，記錄本次是否出現同一 Actual Result，與 R01–R07 的書面完整性分開。reproduced 為 pass；完成但未重現列 unverifiable 並寫清本次條件；blocked 列 unverifiable，若原因是缺步驟／原檔，R03／R07 另列 needs_update。離線／明確書面限定時 not_attempted，不能寫已重現。 |
| R09 當月新功能的 Note 來源 | UI bug：Note 必須有與該 bug 相關的 Figma 連結；沒有時，Note 必須明確寫 `wait for new design`／`等待新設計` 等同義說明；這句只能由 QA 指定，reviewer 與 agent 不自行補上，缺連結時列出並請 QA 決定。Function bug：僅當月新功能且預期行為需要規格依據時，Note 必須有與該 bug 相關的 spec 連結；明顯 common sense 的問題免 spec，不能為免除其他必要資料而濫用此例外。連結不能只看有無，須讀取相關內容確認關聯；詳見下方。非當月新功能則本項 N/A，不擅自擴大要求。 |
| R10 Bug belongs to | Function／UI → `RD`；localization／翻譯 → `PC-doc`；Strapi bug → `Marketing`；使用者確認 2CO checkout 價格設定／未同步問題亦維持 `Marketing`。依具體問題分類，不因發生在 UI 就把翻譯或 Strapi 問題歸 RD。欄位不符列必要補正，分類無法確認則列待確認；review 階段不直接改欄位。 |

## R09 適用與關聯判定

- 「當月新功能」包含既有工具在當月新增的子功能／UI 改動，例如 2026/10 的 Image Tools Light Mode；依實際 Asia/Taipei 年月與已確認排期判斷，不只看 bug 建立時間／標題版本。適用性不明時列 unverifiable，不直接扣缺連結。
- 依問題性質判斷 UI／function，不只依作者是否加 `[UI]`。同一筆明確同時包含兩類問題時，各自檢查 Figma（或等待新設計說明）及 spec；不能拿其中一種來源代替另一種。
- 來源必須放在 **Note**；只在附件、Expected 或 comment 出現仍需整理到 Note。截圖、deck 連結、一般 Figma 首頁或寫「as design」不能代替相關 Figma 連結。Spec 可是文件、PPT／Slides、PDF、功能需求頁等，前提是實際包含該問題所依據的功能行為／規格；不以檔案格式限制 spec。
- 打開 Note 的連結，僅讀與 bug 控制項／畫面狀態／預期行為相關的 node、頁碼或章節，記錄原始 URL、定位、讀取時間及一句關聯依據。一般檔案級連結只要能定位相關內容也可，不強制每筆必須 deep link；若不能找到該 bug 相關內容，列 needs_update 並請補正對應來源。
- UI 無 Figma 連結但有明確等待新設計說明可 pass；這只代表符合來源註記要求，不代表已確認新設計內容。不得代作者補造等待說明。Function 僅在當月新功能且非 common sense 時，無 spec link 才為 needs_update；非當月新功能及 common sense 問題不要求 spec，也不要求補一段免附說明。
- 缺連結／缺 UI 等待說明、連結內容明顯無關為 needs_update。連結存在但權限不足、失效或工具無法讀取為 unverifiable；保留原連結及限制，不謊稱無關或通過。不為讀取而變更分享權限，繼續其他 review。
- 同份文件的不同 node／章節不能只因文件名相同就沿用關聯結論；只快取已讀定位與適用的 bug 元件。僅確認來源關聯，不把這一步擴張成整份 spec completeness review。Image Tools Light Mode 免 prod info 的例外不免 R09。

## 當月 Kanban 與團隊 tag

依 SKILL.md 的當年／當月 A 欄區段查 feature，再讀同列 E 欄：

| E 欄 | MyEdit（MYE） | MyEdit Biz（MYB） |
| --- | --- | --- |
| Rock | `[RT]` | 不要求團隊 tag |
| Carrey | `[CT]` | `[CT]` |
| Kevin | `[KT]` | `[KT]` |
| Jenny | 不要求團隊 tag | `[JT]` |

可忽略姓名大小寫／首尾空白。以該月 feature 與工具／問題元件判斷，不拿別月改動代替；同工具相同 owner 的相關當月列可共同支持歸屬，不需追問唯一 Jira ticket。若同一工具／元件在當月有不同 owner、明顯不同責任歸屬且無法排除，才列 unverifiable。記下採用／候選 rows 及 E 欄，不依 creator／main handler 猜測。其他姓名、空白或讀不到表時不新增 mapping。

## 額外檢查的界線

- Actual／Expected 能看懂差異，標題／步驟／Note／附件不矛盾。一般有框 UI 圖與具體文字即足夠，不提升為規格審核。
- 既有 server、version/build、語言與步驟足以定位問題就 pass。browser/version、OS、viewport、zoom、hover、帳號方案等只有**報告明示依賴這些條件或存在具體矛盾**才要求補；不因是顏色 bug 就預設缺環境。
- 不要求另外記測試日期，以發 bug 時間作通常測試時間；已知另一次測試才區分。
- 影響、workaround、severity 依據、linked bugs、logs 為有幫助時的可選改善，不擴大成必要門檻，不自行調 RD priority。沒有明確缺漏就不輸出泛用建議。

## 結論

- 有必要項目 needs_update → `needs_update`，另外列無法判定項目。
- 無明確缺漏但必要項目仍 unverifiable，或完整 review 的重現為 not_reproduced／blocked／not_attempted → `incomplete_review`；未重現不代表 bug 不成立或已修復。
- 適用必要項目皆 pass／有理由 N/A，且本次 reproduced → `complete`。若使用者明確限定書面 review，可給書面完整性 complete，但 overall 明示僅書面、reproduction=not_attempted，不宣稱完成實測 review。
- TR 模式遇到已非 BugNeedReview → `skipped_status`。

不以無法核對精確色碼、缺測試紀錄或系統 hyperlink 限制判退；不額外重測 member 已填的整組次數或所有版本比較。一次重現結果獨立呈現；完整性通過不代表遠端已核准或產品已修復。

## Common sense 的 spec 例外

播放超過使用者選定的修剪終點、教學影片播放中音訊無故中斷等，預期行為可從使用者操作／基本功能理解，免要求 spec 連結。涉及精確數值、特定模型限制、產品特有流程或有合理不同設計的行為，不能只憑直覺歸為 common sense。記錄免附原因即可，不要求作者額外證明。此例外針對 spec；當月新 UI 的 Figma／等待新設計規則仍依使用者既定要求。
