# MyEdit AI Mini Drama｜PM 與 Design 規格審查

2026-12-17 · 僅審查文件及案例，沒有操作產品。下列 ID 使用轉換後的 CSV 編號。主套件 33 列、S1 複測 7 列、人工 46 列。複測 68 個 Claim 與主套件共用 ID，按各版內容檢查。13 個不可測項目保留原分類，未列作通過。此為針對規格版本差異、行為及畫面注記的審查，未逐像素核對每個 Figma 元件或驗證實作品質。

[主套件](../draft.csv) · [複測](../../20261217-100002/draft.csv) · [人工](../../20261217-100003/draft.csv) · [Claim 對照](../coverage.csv) · [MyEdit PM 文件](https://rdccwebengine.clt.gocyberlink.com/doc/myedit/features/ai-mini-drama.md) (Ctrl + 點擊開啟)

## TC-023 專案命名

[PM 97 File Naming](https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=15788-13149) 在 12/03 把 10/29 的日期規則分成兩階段。現有 Step 3 已等到生成完畢，Step 4 應移除日期判定。原前置條件要求清空當日日期及全部尾碼，僅適合日期分支。不要刪除或改名既有專案來製造條件。

| 時機 | 正確檢查 |
|---|---|
| Send 後，Outline 尚未產生 | 暫用建立日期 YYYYMMDD，撞名加 -1、-2。若畫面來不及觀察，記未觀察到，不能拿生成後名稱代替。 |
| Outline 生成完畢 | 先記錄未編輯的生成 Title、專案識別與頂欄名稱，再從 My Projects 找同一專案。兩處名稱都要是生成 Title，撞名才加下一個可用尾碼。 |
| 撞名 | TC-024 保留。原先無同名且連續三個相同 Title 才應看到 Title、Title-1、Title-2。未重現相同 Title 不能判通過。 |
| 後續改名 | 編輯 Title 並按 Continue 儲存後，專案名不變。反向 Rename 專案，原 Title 不變。以同一專案識別追蹤。 |
| Generate Video In New Project | TC-223 的子專案用 {project_name}(N)，不疊括號。不可套用到 Landing。 |

建議替換 Step 4 的英文預期，並在 Step 3 先收集頂欄名稱：

> After Story Outline finishes, the top bar and the same project in My Projects show the generated Title as the default project name. If that name already exists, both show the Title with the next available numeric suffix, such as The Last Coin-1.

## 需要修正的 6 列

| 案例 | 問題與建議 | 依據 |
|---|---|---|
| 人工 TC-023 | 生成後同時要求日期和 Title。依上表分階段。 | [PM 97](https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=12437-77966) |
| 主 TC-202 | J35 A65 指定已移除的 Fast。改選清單中與範本不同的有效模型，保留套用範本後覆寫設定的目的。 | [PM 2-2](https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=15805-13430) |
| 主 TC-203 | J14 A2 與原 TC-013 E3 寫死 Fast。先記錄有效的非範本模型，再驗證取消後保留該模型和自訂文字。 | [PM 98](https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=15805-13422) |
| 主 TC-204 | 原 TC-155、019、021 仍以 Mini 為預設並選 Fast。同步換掉選單順序、描述、預設及解析度測試資料。 | [PM 12/10 最終版](https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=15805-13430) |
| 主 TC-207 | 原 TC-038、157 仍期待六人被攔，包含無台詞角色。保留六人不被刪減的檢查，其他條件合法時應能 Continue。A35、A42 依賴已取消的警告，原 TC-039 和地名對照需獨立準備，避免沿用錯誤狀態。 | [PM 取消舊列](https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=12905-12082) |
| 人工 TC-100 | Action 1 預先讀外層 Regenerate Storyboard 點數。先記餘額並確認外層不顯示點數，打開確認框才比對勾選數和報價。TC-124 應補同類外層驗證。 | [PM 6-3](https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=12640-18059) 與知識庫 Step 3、4 的 12/09 更新 |

## 未完整涵蓋的情境

以下按可單獨驗收的主題分組，沒有把同一項的多個分支重複計數。

| 範圍 | 現有案例 | 建議補驗與來源 |
|---|---|---|
| 角色超限 | TC-222、223、224，人工 TC-124 等 | [PM 6-4](https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=16045-11) 及 Error Handle #48。Generate Video、Generate Video In New Project、Regenerate video、Regenerate All Videos 均要依模型逐 scene 檢查。混合合法及超限 scene，驗證整筆攔截、留在原頁、無影片生成、固定 Too Many Characters in a Scene 與 Got it。對照剛好未超限。不要把全劇人數當作上限。 |
| 模型一致性 | TC-204、217 | [PM 98](https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=15805-13422) Landing 及 Storyboard 都比對三個模型的排序和說明。無範本或沿用值時預設 Flash、720p。Flash 只供 480p/720p；2.5 加 1080p；2.0 再加 4K。切到不支援目前值的模型時驗證改為可選值。 |
| 命名獨立性 | TC-023、024、206、231 | [PM 97](https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=15788-13149) 新增頂欄與卡片一致、雙向改名不連動，分開驗證日期暫名與生成後同名。 |
| 離開提示 | TC-228、人工 TC-028、103 等 | [PM 12/09](https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=15968-18448) 分別測生成、重試、未 Continue 的 Outline、未 Confirm 的 Edit。Logo 或頂欄用站內確認，重新整理或關頁用瀏覽器提示。Landing 未送出及 Export 途中不提醒。已有專用文案的情境仍用原文案，儲存中另驗。 |
| Open in Editor | TC-226 主、複測 | [PM 93](https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=12437-78011) 新分頁開 Video Editor，原分頁留在 Video Production。原有分軌、片段順序和字幕可編輯保留。 |
| 專案載入 | TC-230、231 | [PM 9](https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=12484-6196) 與 My Projects 12/08 更新。載入只顯示圖示和 Loading Project...，無進度條。仍在生成才於載入完成後接生成進度。 |
| 比例與縮圖 | TC-217、223、231 | PM Preview、My Projects 12/08。接近 16:9（差距 10% 以內，如 864×496）預覽無灰底，縮圖 cover；超出範圍預覽維持 16:9 灰底，縮圖 contain。驗邊界內外。 |
| 字幕位置 | TC-217、223 | [PM 12/09](https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=15974-13580) Story Preview 與 Video Production 均量末行底部至畫面底部占高度的比例。16:9、1:1 約 7%，9:16 約 18%，雙行往上。不要自行設定硬性像素容差。 |
| Launcher、Agent | TC-201 | [PM 99](https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=12948-135553) 及入口 12/09。Open AI Mini Drama 維持按鈕，hover 不露網址。Launcher Logo 回首頁、無 ripple。 |
| 角色、場景 | TC-209、212、214、人工 TC-059 等 | PM Step 2 12/09–11。已生成的自建角色無刪除，自建視窗左下角色名不可改、不另提供 Inspirations。已選 Scene 不能清回未指定，可換選。 |
| 外層 CTA | 人工 TC-124 | [PM 7-3](https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=12758-82997) Regenerate All Videos 外層不顯示點數，確認框才顯示。 |
| Storyboard | TC-217、218 | [PM 6-1](https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=12640-18049) 不提供 Export，總秒數與初選不同不另加提示。Edit with AI 原有提示文案需補輸入框內左下角、次要文字的位置驗證。 |
| Prompt 高度 | TC-203 | [Design](https://www.figma.com/design/JdDBWYNbd6qE4zGqzaEgel/Mini-Drama?node-id=64-1808) 100%、125%、150% 下超過四行平順增高，最多八行，點空白處收回四行。 |
| Prompt 寬度與動效 | TC-203 | [寬度](https://www.figma.com/design/JdDBWYNbd6qE4zGqzaEgel/Mini-Drama?node-id=64-1805) 畫面 55%、上限 60%，遇左側欄縮小並保留 60px。[空框動畫](https://www.figma.com/design/JdDBWYNbd6qE4zGqzaEgel/Mini-Drama?node-id=64-1806) 無 prompt 或 media 時出現，點輸入框後消失。[按鈕](https://www.figma.com/design/JdDBWYNbd6qE4zGqzaEgel/Mini-Drama?node-id=64-1993) 亮起時有漸層動畫。 |
| Video Production RWD | TC-223 | [125%](https://www.figma.com/design/JdDBWYNbd6qE4zGqzaEgel/Mini-Drama?node-id=1096-264699) 及 [150%](https://www.figma.com/design/JdDBWYNbd6qE4zGqzaEgel/Mini-Drama?node-id=1096-264700) 在相同設計視窗比對預覽 612×344、426×240，縮圖 150×122，間距 20、24，翻頁箭頭 50、60。數值只對應該設計條件。 |

## 版本差異與判定限制

- [Design 模型選單](https://www.figma.com/design/JdDBWYNbd6qE4zGqzaEgel/Mini-Drama?node-id=92-6506) 仍見 2.0 Mini、Fast，[Design Outline](https://www.figma.com/design/JdDBWYNbd6qE4zGqzaEgel/Mini-Drama?node-id=102-11658) 有 300/800。採用 [PM 12/10 模型表](https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=15805-13422) 及 [PM 4000 字範例](https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=15853-13574) 和 12/07 明文。TC-206 保留 4000。這兩處是設計稿與新版規格差異。
- [Design 生成卡片](https://www.figma.com/design/JdDBWYNbd6qE4zGqzaEgel/Mini-Drama?node-id=498-346393) 與人工 TC-125 的預覽、匯出、切回舊版和整批生成期間鎖定一致。TC-203 的 1000 字限制、不顯示計數與垃圾桶，以及 TC-223 的字幕開關、子專案括號編號亦有相符檢查。
- Error Handle #48 明定超限不生影片、不扣點，同段仍有過渡說明提到已補生圖會先計費。先用不需補圖的案例檢查零扣點，需要補圖時分列費用與事件順序，待 PM 確認。Q8 尚未決定非法檔名字元替換規則，不自行判 FAIL。
- Figma 以 MyEdit PM 的 ✅ Spec 及 Design 的 ✅Mini drama 頁面為範圍，擷取可見文字、設計注記及部分子節點，未將規劃頁納入。來源快照見 pm-text.json、design-text.json、design-detail.json。此報告未修改案例或提交問題。
