# MyEdit AI Mini Drama｜2026-12-17 修訂與複核

這是目前草稿的離線審查紀錄。先前 conversion-audit.md 和 spec-review/review.md 描述修正前狀態。未啟動產品、瀏覽器或真實派工。

| 套件 | 列 | 檢查點 | 使用方式 |
|---|---:|---:|---|
| [主套件](draft.csv) | 62 | 466 | 全部 62 列使用本 repo Web 表格順序 |
| [S1 複測](../20261217-100002/draft.csv) | 7 | 68 | 使用自己的前置條件，ID 與主套件重疊 |
| [人工](../20261217-100003/draft.csv) | 46 | 176 | 僅限人工，保留 manual-user 分流 |

## 已處理

- 主 TC-202、203、204 移除舊模型依賴，TC-207 移除全劇角色上限警告及相依操作。人工 TC-023 以生成前日期、完成後 Title 分開驗收，TC-100 將報價判定移至確認視窗。
- TC-218 補 Storyboard 輸入框提示位置。TC-226 主與複測驗證新舊分頁。人工 TC-124 驗證外層無報價。複測 TC-224 保留完成重生的影片與文字，TC-227 直接回 Outline 並核對選取狀態與提示，統一使用本 repo 的 web 流程。
- [15 組對照表](review-coverage.csv) 列出每組的實際案例與 Figma 依據。G5、G11 在現有列補驗，其餘 13 組另有 29 列。模型以 PM 12/10 最終版為準，Outline 以 PM 12/07 的 4000 字為準。
- [檢查點](coverage.csv) 保留 550 個原始 ID，另增 101 個主套件與 4 個人工檢查點。SourceText、SourceRetestText 僅供追溯。Text、RetestText 及各版 draft.csv 為現行判定。13 個不可測項目沒有計入可執行檢查點。[需求表](requirements-coverage.csv) 以套件區分。舊 YAML 不含修訂，不能替代本次草稿。
- [MyEdit PM 文件](https://rdccwebengine.clt.gocyberlink.com/doc/myedit/features/ai-mini-drama.md) (Ctrl + 點擊開啟) · [PM Spec](https://www.figma.com/design/4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama?node-id=12399-124100) · [Design](https://www.figma.com/design/JdDBWYNbd6qE4zGqzaEgel/Mini-Drama?node-id=0-1)

## 離線結果及限制

- 使用此 repo 內的 casebook-source.json 和原草稿重建。TypeScript、[逐列驗證](verify-review.ts)、原始 Claim 分類與來源文字、Journey ID 與操作編號、人工分流、15 組列號對應均通過。
- 原版 scripts/check.ts 靜態檢查結果為主套件 28 → 0、S1 複測 11 → 0、人工 23 → 0 warnings，三份均 0 errors。檢查器 SHA-256 與修正前相同。拆分操作並校準步驟，補上導覽、版本與兩張矩陣。每表的 requirements.md 與 companion-coverage.csv 合計涵蓋 278 個不重複需求編號，跨表項目保留實際負責案例。
- [Web 測試條件](../../fixtures.md) 尚未在產品上執行。角色上限依模型與實際參考圖判定，不猜固定值。缺圖時如先收取補圖費，TC-305 分開記錄並待 PM 確認。無法觀察的暫名、未取得的邊界素材、授權及不匹配的視窗條件均不得判通過。
- 本次核對範圍為 6 個修正項、15 組補測及相關連動，未將規格對照當成產品驗收或所有 Figma 畫面的像素驗證。

## 警告修正後複核

- 三份共 115 列，ID、順序、Section、Priority 與原有 R 編號均保留。655 筆 Claim 的原文、來源、分流、狀態及需求對應與修正前逐項一致。13 筆原先無法測試的項目未新增或轉列。
- TC-226 逐一編輯及還原跨場景字幕。TC-310、311 分開判斷離開與取消，TC-311 分頁確認 Retry。人工 TC-126 核對失敗及重試前後版本數。TC-305 保留補圖費未決條件。
- 三表共用的 Exit × stage 與 Error classes 矩陣有 22 格沒有獨立斷言，詳見 [矩陣](requirements.md#exit--stage)。這是交叉情境盤點，未認定為已測通過或 22 項規格缺失。未執行產品測試。
