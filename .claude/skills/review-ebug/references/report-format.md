# 精簡輸出

預設存至 workspace `.scratch/review-ebug/<唯一 run-id>/`。保留歷史；更正前次 review 時另存版本並指出取代哪份結論，沿用已取得的資料即可，不為規則校正重新開網站。

## 單筆

只需 `<BugCode>/review.json` 與 `review.md`；raw 文字可放 JSON 一次，不再另寫 source、inventory、summary 或產生 builder。已存在的原始資料／附件用路徑引用，無需複製。可直接看預覽時不建立 attachments 目錄。

JSON 保留 BugCode、URL、TR、creator、觀察狀態／時間、review 時間、sourceMode（live／offline／cached）、原始欄位摘錄或既有來源路徑、R01–R10 每項 status＋一句依據、當月 Kanban 區段／採用 rows／E 值／來源時間、productionAvailability（主功能／必要子狀態、已上線／未上線／無法確認、歷史表月份與 row 或 prod URL／查證時間、member 申報與查證結論分開）、附件目視結果、書面 completenessOutcome、整體 outcome、限制、ebugRemoteMutation（按實際變更填寫）及 remoteReview 回寫結果。更正結果再加 supersedes 路徑。時間使用 Asia/Taipei，不把舊快照稱為最新狀態。

R09 加 noteSources：是否當月新改動及依據、UI／function 類型、Note 原始連結／等待設計原文、相關 node／頁碼／章節、讀取時間、關聯依據與無法讀取原因。若來源未實際讀取，不能標示已確認相關；同批可引用共用來源紀錄以免重複全文。

另加 reproduction：status（reproduced／not_reproduced／blocked／not_attempted）、實際 URL/build／時間、已完成步驟與卡住步驟（若有）、本次輸入原檔、觀察到的 Actual、與報告差異、關鍵截圖／影片路徑、已知提交／點數耗用、與原始 build 的差異。只記必要內容；未取得值填未取得，不造資料。產品生成／上傳與 eBug 回寫分開，不能用 remoteMutation=false 掩蓋已做的產品操作。

Markdown 先寫本次重現結果及書面完整性，接必要補正／待確認點、簡短通過摘要、來源時間與限制。附關鍵證據；無缺漏不重寫標題／步驟／Note，不逐項長篇解釋通過項目。建議文字只改確定有問題的區塊，未知事實用 `<待補>`。

## TR 批次

額外產生 `inventory.json` 與一份 `summary.md`，紀錄目標 TR、完整分頁結果、去重 BugCode／來源 TR、當下狀態、選取／跳過／存取失敗原因，以及每筆 review 連結。Kanban 索引同批共用一次，不複製到每個 bug。

Summary 列唯一總數、eligible、各 outcome、存取失敗與清單完整性；eligible 與 outcome 重疊，不能相加。只有清單完整才可說無 BugNeedReview。一筆不可讀不阻擋其餘 bug。

## 給 creator 的訊息草稿（每次必做）

除 review 報告外，在 run 根目錄寫 `creator-messages.md`；單筆也產出該 creator 的一段訊息。從已完成 review 的遠端 creator 欄位分組，不依 main handler、assignee 或姓名猜測。無法取得 creator 時另列待確認，不隨意歸組。同 creator 每筆 BugCode 逐一列出，不把多筆合併到單一範圍而失去逐筆對應。

每位開頭一句「以下幾筆請協助補正」，後續每行 `- BugCode: 缺漏一、缺漏二。`，例如 `- MYE261016-0021: previous 為 Unknown；標題缺 [RT] tag。`。將技術規則 ID 轉成 member 看得懂的補正，不帶本地路徑或冗長 agent 過程。相同補充說明（如每次發生至少實測 3/3）可在該 creator 段落說一次。

草稿只列確定需補正項目；真正需要作者回答的 unverifiable 以「待確認」獨立標註，不當成已確認缺漏。工具失敗、共用帳號已登入、agent 未能重現等執行限制不轉嫁成作者缺點；必要時獨立寫本次實測狀態。通過且無待確認項目的 bug 可另列「無需補正」，不編造建議。Image Tools Light Mode 依明確例外不得要求任何 prod info。

草稿須與各筆最終 review 一致，舊規則已撤回的缺漏不保留。只從已取得資料整理，不為訊息重讀網站或重跑產品。保留 creator 草稿，不透過 email／Slack 傳送；逐筆 eBug comment 與 QA need rework 回寫依 SKILL.md 的授權流程執行。

Previous 缺漏簡寫為「previous `Unknown`」即可，不逐筆加「請補 Yes／No」，也不另外提醒「previous demo build 仍需填 Yes／No」。這是訊息簡化，內部仍檢查 R02。

R09 訊息簡寫可用「Note 缺 Figma 連結或等待新設計說明」、「Note 缺 spec 連結」或「Note 的 Figma／spec 連結與問題無關」；權限／讀取限制只能列待確認，不寫成作者未附連結。

## 對話回覆格式

單筆通常 3–8 行：重現結果、書面結論、必要缺漏／待確認（若有）、證據與本地連結。批次表格分開列書面與重現結果。省略重複來源全文、無關警語與泛用改善；不宣稱具體耗時／token 降幅，除非有實際量測。

