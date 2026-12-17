# create-ebug 草稿品質檢查

此模式由 create-ebug 必須使用。先讀 [review-rules.md](review-rules.md)；產品／Kanban 來源、快取與查證方法依 [SKILL.md](../SKILL.md)。Bug Code 尚未取得時依已確認的 product/target 分流 MyEdit 或 Biz，不猜前綴。其他產品仍檢查適用的完整性規則；MyEdit／Biz 的 Kanban、tag 與日期例外不跨產品套用。

## UI combined-image gate

UI creation drafts must satisfy
[the UI comparison contract](../../create-ebug/references/ui-comparison-image.md).
Inspect the final attachment: highlighted actual left, matching spec right,
green highlight on the corresponding spec element. Separate unpaired screenshots
do not satisfy this gate. Use the existing highlight group, preserve source
traceability, required evidence and the final reviewed upload order.

## 同一套規則，套用於未發布草稿

逐筆保存 `review-ebug-preflight.json`（或批次同一檔，以 caseId 索引）：來源草稿／時間、R01–R10 的 status 與依據、completenessOutcome、reproduction 結果／既有 evidence 引用、缺漏與限制。BugCode／遠端狀態／creator 尚未存在是 not_applicable，不虛構；此模式不要求 creator-messages.md 或額外 member review 報告。

- R01／R02：實際查明適用的 production 狀態，與作者的比較結果分開。不可將查到功能已上線寫成「沒有同樣 bug」。必要比較資訊未知時保留待補，不捏造 OK／NG、Yes／No。
- R03／R04：依 [必要格式](ebug-format.md) 檢查標題的產品／版號／hyphen／[AIAgent]、[AIFound] 或 [Manual]／feature／subfeature／描述，以及正文四節 Repro Steps、Result、Expect Result、Note 的精確名稱、順序、非空內容與步驟連續編號；觀察與預期和證據一致；依規則加入有依據的 [UI]、[Side Effect] 及當月 owner tag。新標題不得使用 `[Agent Filed]`；仍需有依據的其他必要 tag。已回傳的最終標題若仍含該 tag，指出需修正，不靜默改寫。
- R05：不採用舊 1/1 預設；每次發生需實測至少 3/3，偶發填真實比率。已有可信實測紀錄可沿用。缺次數時列 needs_update；一次 review 重現不能冒充 3/3。需要額外執行時依當前產品操作／點數授權，不為過門檻自行增加生成或捏造數據。
- R06／R07：實際檢查選取附件與必要原始輸入檔；操作類難以截圖表達的問題必須有真實操作錄影。單純 source video 不替代操作錄影。保留 create-ebug 的附件準備與上傳規則。
- R08：可引用本次收集且符合相同步驟／環境的 Evidence／錄影及觀察，不為自審再 Generate。僅舊附件或他人申報不能冒充本次實測；未執行如實填 not_attempted／blocked。重現一次與 R05 的申報次數分開。
- R09：僅適用當月新功能，相關 Figma／等待新設計或 spec 依規則置於 Note；查證實際關聯，不能把附件或 Expected 的來源自動視為 Note 已填。
- R10：依問題選擇 Bug belongs to，保留 localization、Strapi 及 2CO 的明確例外，不因預設 RD 而略過分類。

## 回到可編輯 HTML 與發布

檢查在產生可編輯 HTML **之前**完成；依已知事實修正初稿，缺資料標 `<待補>` 並將必要補正／待確認呈現在同一報告。無明確缺漏與仍無法查證分開，不以 unverifiable 冒充通過。適用的必要 needs_update 尚未處理時保留草稿，不當成 ready；使用者明確指示例外時記錄其原文與未解決項，不悄悄豁免。

使用者回傳 reviewed-final 後，只重新檢查變更影響的規則；不可修改最終文字、tag、圖片、順序或目標欄位。新發現必要缺漏時指出具體項目，取得修訂的最終內容或使用者明確例外指示；不能靜默重寫。create-ebug 繼續負責 duplicate audit、發布授權、exact replay 與 persisted record 驗證。使用者略過 HTML 不代表免除品質檢查；這份 skill 的遠端 member-review 留言與狀態流程不適用新建發布。

## 附件清單與來源連結的交付

依 [create-ebug 附件及 Note 規則](../../create-ebug/SKILL.md) 在同一可編輯 HTML 列出每個待上傳檔案的類型、可讀檔名、是否上傳及順序。檢查 actual、spec、highlight、適用 recording 與 fixture；每張問題截圖上傳前必須框出問題並目視確認，有操作錄影時 highlight 仍為必要，難以截圖說明的操作問題不能只附原始輸入影片或截圖。PM spec／Figma 依 R09 適用範圍置於 Note，不能把所有 bug 一律要求兩種連結；不可捏造來源。新增 bug 的附件準備要求不擴張成 member review 的退件門檻，QL 仍依 R06／R07／R09 判定。最終選取缺必要證據時明示缺口，不能默默增加上傳檔案。
