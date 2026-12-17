# eBug 撰寫指南（MyEdit Biz）

這是一個**可直接安裝的 skill**。裝好之後，agent 在寫 bug 時會自動載入這份規範，
你不需要每次下 prompt 提醒它。

所有規則由 **1,831 筆真實 MyEdit Biz eBug** 統計歸納，非憑感覺訂定。
整理日期：2026-08-20。

## 安裝

### Codex

放進 `<專案>/.codex/skills/ebug-writing/`，並在 `AGENTS.md` 加一行：

```
寫 MyEdit Biz eBug 時，先讀 .codex/skills/ebug-writing/SKILL.md 並依其規範撰寫。
```

### 其他 harness

把 `SKILL.md` 的內容放進 system prompt，語料檔另外放在 agent 讀得到的路徑。

## 檔案

| 檔案 | 用途 |
|---|---|
| `SKILL.md` | **入口**。核心規則，自動觸發時載入的就是這份 |
| `01-format-spec.md` | 完整規範，含 tag 統計與真實範例 |
| `02-prompt-snippet.md` | 探索性測試接 eBug 的流程片段（含環境專屬設定，換環境要改） |
| `03-lessons-learned.md` | 六個實際犯過的錯與修正 |
| `04-worked-example.md` | 同一隻 bug 五個版本對照 + 十項檢查清單 |
| `05-corpus-compiled.json` | 語料本體，1,831 筆真實 eBug |

## 驗收新裝好的 agent

不要問「你懂了嗎」，一定回答懂。給題目讓它做：

```
用這個問題寫一隻完整的 eBug：
「AI Try On 上傳超過 150 張服裝照片後，沒有跳出警告對話框。」

然後逐條對照十項檢查清單，列出每一項的自我檢查結果。
任何一項不合格就自己改到合格再給我。
```

這題在語料裡有對應的真實單子，可以直接比對它寫得對不對。

## 注意

- `05-corpus-compiled.json` 是公司內部 bug 資料，**請勿外流至公司以外**。
- `02-prompt-snippet.md` 內含本機路徑與 MyEdit Biz 專屬的 eBug target 值
  （product / productId / project / templateId / version / releaseLabel），
  換環境或換產品要自行替換。
- 版本綁定的欄位會隨版本失效，規範裡有強制的版本檢查步驟，不要拿掉。

## 已經有類似的發 bug skill 怎麼辦

可以並存，但要注意三件事：

1. **名稱不要撞。** 本 skill 叫 `ebug-writing`，與常見的 `create-ebug` 不同名。
   同名的 skill 會互相蓋掉，只有一個生效。
2. **分工已經寫在 SKILL.md 裡。** 本 skill 只管**文字內容**
   （Short Description 用字、四個區段的內容與長度、換行）；
   填表單、上傳附件、送出、eBug target 由另一個 skill 負責。
3. **衝突時文字以本 skill 為準。** SKILL.md 內有明確的優先序表。
   已知某些 `create-ebug` 版本規定的前綴
   `${product} - ${version} [Agent Filed] ${featureName} :` 與真實語料不符
   （版號位置錯、多一個冒號、缺 tag），SKILL.md 已明文要求不要採用。

如果兩份規範仍然打架，最乾淨的做法是直接編輯另一個 skill，
把它的 Short Description 格式那段刪掉或改成指向本 skill。
