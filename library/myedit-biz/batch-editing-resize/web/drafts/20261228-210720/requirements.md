# Batch Editing: Resize — requirements (web)
Spec: kc-batch-editing-resize-20261228-2ff9d59.md (the MyEdit Biz Knowledge Center PM spec
`myedit-biz/features/batch-editing-resize.md`, PM Erin Chiu, ready_for_rd, updated 2026-12-18, Jira MB-516, version
2ff9d595985cf5a2ae9e729837ad7eec9884b929, read 2026-12-28 on cl-knowledge-center-myedit-biz). Text spec only, spec set
`specs/2026-12-28`; its Figma links are not read in this run and are not owed.

**The rows wait for the build (REQ-001).** RD has only just started: the test site https://business-demo.myedit.online has
no build with this feature yet. Every row's Precondition begins 「The test site runs a build with this feature (confirmed
by QA)」; none can run before QA confirms such a build.

Tags: [KC] the KC spec (board `kc-spec`, one line per spec table row; the heading follows); [KC #id] an RD answer merged
into the spec; [Req: REQ-…] the request ledger; [Rule n: …] the coverage rules.
Source order: the Design is still being drawn (Mini, due 2026-12-31), so every row is PM-only (Notes 「PM-only: no Design
frame yet」, coverage pass 7) and every on-screen text a row expects is quoted from the spec. Re-check every row when the
Design arrives.
Platform: web, desktop Chrome at 1440 × 900 on MyEdit Biz demo, signed in with a Pro (paid) account unless a row says Free.
MUI: not part of this draft (REQ-001); the spec says option names reuse existing product strings (R-012).

Image fixtures (QA prepares them; sizes in px):
- Set S: IMG-W 2000 × 1000 JPG, IMG-T 1000 × 2000 PNG, IMG-S 3000 × 3000 JPG.
- Set P: IMG-972 972 × 1000 JPG (the spec's example), IMG-ODD 1001 × 999 JPG (rounding), IMG-T 1000 × 2000 PNG.
- Single files: IMG-SAME three copies of a 3000 × 3000 JPG; IMG-TALL 1000 × 4000 JPG; IMG-BIG 5000 × 4000 JPG; IMG-K 1000 ×
  1000 JPG; IMG-WEBP 1200 × 800 WebP; IMG-GIF, IMG-BMP (any size in range); IMG-300 300 × 300 JPG; IMG-16384 16384 × 300 JPG;
  IMG-25MB a JPG of 25 MB; IMG-299 299 × 299 JPG; IMG-16385 16385 × 300 PNG; IMG-26MB a JPG over 25 MB; IMG-TIFF a TIFF
  file; 148 extra JPGs in range.

## Entry and panel
- R-001 [KC: 入口 › 側欄排序] In the Batch Editor left menu, 「Resize」 sits below 「Crop/Rotate」 and above 「Text」.
- R-002 [KC: 入口 › 側欄排序] 「Position」 stays greyed with 「Coming soon」, and 「Stickers」 is greyed at the bottom of the menu with 「Coming soon」.
- R-003 [KC: 入口 › 面板分頁; 主要流程 1] Clicking 「Resize」 in the left menu opens the Resize panel with the tabs 「By Pixels」 and 「By Percentage」, on 「By Pixels」.
- R-004 [KC: 主要流程 1; By Pixels › 預設; 卡片尺寸顯示] On opening, 「Original」 is selected, every image keeps its original size and each card shows its current size as 「W × H」.
- R-005 [KC: By Pixels › 選取方式] 「Original」, 「Custom」 and the size options are a single choice; the selected item shows a check mark.

## Size options
- R-006 [KC: 尺寸選項 › 分組與排序] The options are grouped Aspect Ratio → Social Media → Marketplace, each group under its header, and the whole list scrolls as one.
- R-007 [KC: 尺寸選項 › Aspect Ratio] Aspect Ratio lists, in order, with their output sizes: 「1:1」 6000 × 6000, 「5:4」 6000 × 4800, 「4:5」 4800 × 6000, 「16:9」 6000 × 3375, 「9:16」 3375 × 6000, 「4:3」 6000 × 4500, 「3:4」 4500 × 6000, 「3:2」 6000 × 4000, 「2:3」 4000 × 6000, 「A4 (21×29.7)」 4242 × 6000, 「B5 (18.2×25.7)」 4249 × 6000.
- R-008 [KC: 尺寸選項 › Social Media; Social Media 排序] Social Media lists, grouped by platform in the order Instagram → Facebook → YouTube → LinkedIn, each as the platform icon and a short name: Instagram 「Post」 1080 × 1080, 「Post (4:5)」 1080 × 1350, 「Story」 1080 × 1920; Facebook 「Post」 1200 × 628, 「Cover」 851 × 315; YouTube 「Thumbnail」 1280 × 720; LinkedIn 「Post」 1200 × 1200.
- R-009 [KC: 尺寸選項 › Marketplace; Marketplace 排序] Marketplace lists, in order, each as the platform icon and its name: 「Shopify Square」 2048 × 2048, 「Shopify Landscape」 2000 × 1800, 「Shopify Portrait」 1600 × 2000, 「Amazon」 2000 × 2000, 「eBay」 1600 × 1600, 「Rakuten」 1600 × 1600, 「Yahoo」 1600 × 1600, 「Mercari」 1080 × 1080, 「Poshmark」 1080 × 1080, 「Shopee」 1080 × 1080, 「TikTok Shop」 1600 × 1600, 「Lazada」 1080 × 1080, 「Depop」 1280 × 1280, 「Facebook Marketplace」 1200 × 1200, 「Etsy」 2700 × 2025, 「Vinted」 800 × 600 (Facebook Marketplace last of the 1:1 platforms, before Etsy).
- R-010 [KC: 尺寸選項 › 平台 icon] The platform icons are the same as in the Batch Editor Crop/Rotate panel (Q-13).
- R-011 [KC: 尺寸選項 › 尺寸來源] Where each option's size comes from (AI Design Studio, Design from Scratch, the MyEdit Photo Editor 「Resize design」, Batch Crop/Rotate) — NOT TESTABLE: provenance only; the sizes themselves are R-007 – R-009.
- R-012 [KC: 尺寸選項 › 多國語系] Option names reuse the product's existing strings in every language — NOT TESTABLE: MUI is not part of this draft (REQ-001); the English names are R-007 – R-009.
- R-013 [KC: 主要流程 2; By Pixels › 預覽; 卡片尺寸顯示] Selecting a size option previews every image at that option's fixed size at once, and each card shows 「original size → new size」.
- R-014 [KC: 尺寸選項 › 輸出尺寸; By Pixels › 套用範圍] Each option has one fixed output size: after 「Apply」 every image of the batch has that same size.
- R-015 [KC: 尺寸選項 › 圖片比例與選項不同時; Output Format] When an image's ratio differs from the option's, the image is fitted whole into the new size and centred, not cropped or distorted; the empty area is transparent and the output is PNG; Marketplace options keep the transparent margin too.
- R-016 [KC: 尺寸選項 › 選項尺寸比原圖大時] When the option's size is larger than the image, the image is enlarged with no prompt.
- R-017 [KC: Custom W/H › 選尺寸選項後; 狀態表 › 選尺寸選項] Selecting a size option fills W and H with its size (e.g. 6000 and 6000 for 「1:1」); changing either field switches the selection to 「Custom」.

## Recently Used
- R-020 [KC: Recently Used › 位置] Recently Used sits below 「Custom」 and above Aspect Ratio, under the header 「Recently Used」 with 「Clear」 on its right.
- R-021 [KC: Recently Used › 紀錄內容] It records only size options (Aspect Ratio, Social Media, Marketplace), never 「Original」 or 「Custom」.
- R-022 [KC: Recently Used › 記錄時機] Clicking a size option adds it at once, with no 「Apply」.
- R-023 [KC: Recently Used › 顯示數量] It shows at most 3 records, newest at the top; a fourth removes the oldest.
- R-024 [KC: Recently Used › 顯示數量] An option is never listed twice; picking it again from its own group moves it to the top.
- R-025 [KC: Recently Used › 沒有紀錄時] With no records, the whole group, header included, is not shown.
- R-026 [KC: Recently Used › 點選紀錄] Clicking a record selects that size exactly as the option does, does not reorder the records, and the same option in its own group shows as selected too.
- R-027 [KC: Recently Used › Clear] 「Clear」 removes every record and hides the group, header included, with no confirmation dialog.
- R-028 [KC: Recently Used › 保留多久] The records stay after leaving Resize and after reloading the page, until 「Clear」; re-entering Resize (settings back to default) does not clear them (Q-11).

## Custom W/H
- R-029 [KC: 狀態表 › 初始／選 Original／兩欄都清空] At the start, with 「Original」 selected, or with both fields emptied, both fields show the placeholder 「Original」 and every image keeps its original size.
- R-030 [KC: Custom W/H › Placeholder「Original」] The 「Original」 placeholder shows whether or not every image has the same size: the fields never show a number for 「Original」.
- R-031 [KC: 狀態表 › 只填一欄; Placeholder「Auto」] With one field filled (lock on or off), that field shows the number, the other shows the placeholder 「Auto」, and each image is scaled to that width (or height) at its own ratio.
- R-033 [KC: 狀態表 › 兩欄都填、鎖定開啟] With the lock on, when both fields are typed, the field typed last keeps its number and the other is emptied to 「Auto」; each image is scaled at its own ratio.
- R-034 [KC: 狀態表 › 兩欄都填、鎖定關閉] With the lock off and both fields filled, both show their numbers and every image is output at that W × H; an image of another ratio is fitted, centred and padded with transparency (PNG).
- R-036 [KC: Custom W/H › 點選欄位] The placeholder is not the field's value: clicking into a field leaves it empty, and the placeholder disappears only when typing starts.
- R-037 [KC: Custom W/H › 單位] The fields always show the unit 「px」.
- R-038 [KC: 主要流程 3; Custom W/H › 可輸入時機; By Pixels › Original] W and H can be clicked and typed into whatever is selected (「Original」 too); typing a number selects 「Custom」.
- R-039 [KC: 主要流程 3; Custom W/H › 套用時機] What is typed reaches the preview only when focus leaves the W/H pair; moving between W and H (e.g. with Tab) does not count.
- R-040 [KC: 主要流程 3; Custom W/H › 鎖定比例] The ratio lock is on by default.
- R-041 [KC: Custom W/H › 鎖定比例] Lock on → off: with one field as the base, the other stays 「Auto」 and the preview does not change.
- R-042 [KC: Custom W/H › 鎖定比例] Lock off → on: with numbers in both fields, the field edited last keeps its number and the other is emptied to 「Auto」.
- R-043 [KC: Custom W/H › 選 Original 後] Selecting 「Original」 empties W and H, which show 「Original」.
- R-044 [KC: Custom W/H › ⇄] 「⇄」 swaps W and H, the 「Auto」 state included (W 1080 / H Auto → W Auto / H 1080).
- R-045 [KC: Custom W/H › 刪除其中一欄] Deleting one field scales by the remaining one, and the deleted field shows 「Auto」.
- R-046 [KC: Custom W/H › 兩欄都刪除] Deleting both fields returns to 「Original」, and both fields show 「Original」.
- R-047 [KC: Input Format › W／H 與 % 欄位] W and H accept whole numbers only.
- R-048 [KC: Input Format › W／H 與 % 欄位; KC #644817c683bd] A W or H value below 16 or above 8192 is corrected to the nearest bound (16 px or 8192 px) (Q-5).

## By Percentage
- R-049 [KC: By Percentage › 操作] By Percentage has a slider and a number input in %.
- R-050 [KC: 主要流程 4; By Percentage › 預設] It starts at 100%, with the slider handle in the middle.
- R-051 [KC: 主要流程 4; By Percentage › 範圍; Input Format › W／H 與 % 欄位] The range is 1%–200%; the % input accepts whole numbers only and a value out of range is corrected to the nearest bound (1 or 200) (Q-5).
- R-052 [KC: 主要流程 4; By Percentage › 行為] Each image is scaled from its own original size, e.g. at 50% 972 × 1000 → 486 × 500.
- R-053 [KC: By Percentage › 尺寸不是整數時] A size that is not a whole number is rounded half up to whole pixels (PM confirmed 2026-12-16).
- R-054 [KC: By Percentage › 卡片] Each card shows 「original size → new size」 (Q-14).
- R-055 [KC: By Percentage › 放大到 200% 的提示; KC #cc771faa01de] Reaching 200% shows no extra dialog warning about quality (RD suggestion, Q-3).

## Tabs
- R-056 [KC: 分頁切換 › 編輯獨立] By Pixels and By Percentage are independent: switching tab previews again from each image's original size, without stacking the other tab's setting.
- R-057 [KC: 分頁切換 › 切換分頁] Each tab keeps its own setting when the user switches between them.
- R-058 [KC: 分頁切換 › 套用依據] The preview and 「Apply」 follow the setting of the tab currently shown.

## Out of range after scaling
- R-064 [KC: Error Handle › 縮放後超出上下限; KC #644817c683bd] An image whose new width or height would fall outside 16–8192 px keeps its original size and is skipped; the other images are resized (Q-4).

## Preview popup
- R-066 [KC: Preview popup › 開啟] With the Resize panel open, clicking an image opens the Preview popup.
- R-067 [KC: Preview popup › 顯示] The popup shows the image at the new size; its resolution info shows the original size on line 1 and the new size on line 2.
- R-068 [KC: Preview popup › Download／Open in Editor] Before 「Apply」, 「Download」 in the popup gives the image at the new size.
- R-069 [KC: Preview popup › Download／Open in Editor] Before 「Apply」, 「Open in Editor」 in the popup opens the image at the new size.
- R-076 [KC: Error Handle › 刪除單張] Delete in the Preview popup (Resize open) asks 「Delete Image?」 with 「Cancel」 / 「Delete」; only 「Delete」 removes the image.
- R-077 [KC: Error Handle › Remove All] 「Remove All」 asks 「Delete All Images?」 with 「Cancel」 / 「Delete」; only 「Delete」 removes the images.

## Add More and import limits
- R-070 [KC: Add More] Images added with 「Import Images」 take the current Resize setting at once (card 「original size → new size」) and are output only on 「Apply」.
- R-071 [KC: Add More] Import limits and errors are the Batch Editor's existing ones (R-072 – R-075, R-078 – R-080).
- R-072 [KC: Input Format › 支援格式] JPG, PNG, GIF, WebP and BMP files are accepted; other formats are refused.
- R-073 [KC: Input Format › 解析度] Images from 300 × 300 to 16384 × 16384 px are accepted; smaller or larger ones are refused.
- R-074 [KC: Input Format › 單檔大小] Files up to 25 MB are accepted; larger ones are refused.
- R-075 [KC: Input Format › 張數] The batch holds at most 150 images.
- R-078 [KC: Error Handle › 達上傳數量上限] Over the limit, the images within it are added and the rest skipped, with the dialog 「Upload Limit Reached」 and 「Got it」.
- R-079 [KC: Error Handle › 部分圖片無法上傳] When some images fail, 「Some Images Couldn't Be Uploaded」 lists the limits, with 「Got it」; the images that were added take the current Resize setting.
- R-080 [KC: Error Handle › 全部圖片無法上傳] When every image fails, 「No Images Could Be Uploaded」 lists the limits, with 「Got it」.

## Apply
- R-059 [KC: 主要流程 5] 「Apply」 gives every image its new size, closes the panel and returns to the Default page.
- R-060 [KC: 主要流程 5; Error Handle › Apply 處理中; KC #b0dd411bfc6b] While it applies, a Processing dialog shows, with no Cancel; the user cannot leave until it finishes (Q-8, Q-6).
- R-061 [Rule 2: wait thresholds] The Apply wait is not longer than 5 s with no animation or 10 s with an animation without progress the user can see.
- R-062 [KC: 主要流程 6; Error Handle › 再次進入] After 「Apply」, entering Resize again starts from the current sizes (「Original」 = the current size) with every setting at its default.
- R-063 [KC: Output Format] A padded output is PNG; an output with no padding (By Percentage, locked Custom, an image already at the option's ratio) keeps the original file format (JPG in, JPG out) (Q-10, Q-16).
- R-065 [KC: Pricing Plan Differences › 扣點] Resize is not an AI feature and charges no credits.

## Leave without Apply
- R-081 [KC: Error Handle › 未 Apply 就離開] After any change since entering, leaving by 「Cancel」, the panel close button, another tool or leaving the Batch Editor asks 「Discard Resize Edits?」 with 「If you leave without applying, your images won't be resized.」 and 「Cancel」 / 「Discard」 (Q-6, Q-12).
- R-082 [KC: Error Handle › 未 Apply 就離開] Only 「Discard」 discards: 「Discard」 leaves and sets every setting back to default, with no image resized; 「Cancel」 does not discard (Q-7).
- R-083 [KC: Error Handle › 未 Apply 就離開] With no operation since entering, every one of those exits leaves at once with no dialog.
- R-084 [KC: Error Handle › 再次進入] After 「Discard」, entering Resize again starts with every setting at its default.

## Plans
- R-085 [KC: Pricing Plan Differences › Free user] A Free user can preview the first image in the Preview popup and download it; the downloaded image carries a watermark (Q-9).
- R-086 [KC: Pricing Plan Differences › Free user] For a Free user, every image after the first is locked and blurred (Q-9).
- R-087 [KC: Pricing Plan Differences › Free user 的 Open in Editor] The Preview popup shows no 「Open in Editor」 for a Free user; a Pro user has it.

## Open questions
- Q-1 The Design is still being drawn (Mini, due 2026-12-31) and the PM Figma 「(施工中) Spec - Resize」 was not read in this run: the layout, the icons, the panel close button, the lock control, the exact on-screen form of the card text (the spec writes 「原尺寸 → 新尺寸」) and the look of the Processing dialog are not known. Assumption: rows check only what the spec's words state; the layout is recorded and checked again when the Design arrives. All rows; TC-003.
- Q-2 The option table writes 「1:1 6000 × 6000」: it does not say whether the option shows its output size beside its name, or only the name. Assumption: the name is the label; the size is checked on the cards and in W / H after selecting; whether the size is shown is recorded. R-007 – R-009; TC-003.
- Q-3 For 200%, the spec says only that RD found no visible blur and that the dialog 「can be left out」 (可考慮不額外跳出提示): it is a suggestion, not a decision. Assumption: no dialog appears at 200%. R-055; TC-072.
- Q-4 For an image skipped because its new size would leave 16–8192 px, the spec does not say what its card shows before 「Apply」 (the 「→」 size, a warning like Add Text's 「Resolution too high」), whether the user is told after 「Apply」, or whether 「Apply」 can be pressed when every image would be skipped. Assumption: after 「Apply」 the skipped image keeps its original size and the others are resized; the card before 「Apply」 and any message are recorded, not judged. R-064; TC-077, TC-078, TC-079, TC-080.
- Q-5 When an out-of-range W, H or % value is corrected (while typing, or when focus leaves the field) is not stated. Assumption: the bound shows once focus leaves the pair; the moment it changes is recorded. R-048, R-051; TC-066, TC-067, TC-071.
- Q-6 「Leaving the Batch Editor」 is not defined: which ways count (a link in the site header, browser Back, reloading or closing the tab, where the browser shows its own leave prompt), and whether browser Back is blocked while the Processing dialog shows. Assumption: a link in the site header asks 「Discard Resize Edits?」; browser Back and reload are recorded. R-081, R-060; TC-099, TC-104, TC-092.
- Q-7 「Cancel」 in 「Discard Resize Edits?」: the spec says only that 「Discard」 discards. Assumption: 「Cancel」 closes the dialog and keeps the Resize panel open with the changes. R-082; TC-100.
- Q-8 The Processing dialog's text and progress display are not stated. Assumption: a dialog the user can recognise as processing, with no Cancel; its text and any progress are recorded. R-060, R-061; TC-091, TC-093.
- Q-9 The Free rules are written for previewing and downloading; the spec does not say whether a Free user can press 「Apply」, or what happens to the locked images when they do. Assumption: a Free user can open Resize, select a size and press 「Apply」; what happens to the locked images is recorded. R-085, R-086; TC-106, TC-108.
- Q-10 「Keep the original format」 is shown for JPG; the spec does not say what a GIF, WebP or BMP becomes when no padding is added. Assumption: the output keeps the input format; the format a WebP comes out in is recorded. R-063; TC-074.
- Q-11 「Kept until next time」 does not say whether Recently Used belongs to the browser or to the account (after signing out, in another browser). Assumption: kept for the same account in the same browser after leaving Resize and after a reload; other cases not checked. R-028; TC-050.
- Q-12 Whether a change undone before leaving still counts as 「changed」 (select 「1:1」, then 「Original」 again) is not stated (the Crop/Rotate spec says any operation counts). Assumption: any operation since entering shows 「Discard Resize Edits?」. R-081; TC-105.
- Q-13 Platform icons are 「the same as Batch Editor Crop/Rotate」, but Crop/Rotate has no Facebook Marketplace, Instagram 「Post (4:5)」 / 「Story」, Facebook 「Post」 or LinkedIn 「Post」. Assumption: each shows its platform's icon as Crop/Rotate draws it for that platform; Facebook Marketplace's icon is recorded. R-010; TC-005, TC-006.
- Q-14 What a card shows in By Percentage at 100% (the spec says cards show 「original size → new size」 in By Percentage, and 「W × H」 only at 「Original」 in By Pixels). Assumption: recorded, not judged. R-054; TC-068.
- Q-15 Where 「Remove All」 sits while the Resize panel is open, and whether removing every image closes the panel, is not stated. Assumption: 「Remove All」 can be pressed with the panel open; what the panel does after 「Delete」 is recorded. R-077; TC-085.
- Q-16 Unlocked Custom W × H on an image already at that ratio (no padding) is not in the spec's list of unpadded cases. Assumption: no padding means the original format (JPG stays JPG). R-063; TC-057.

## Knowledge Center rules (standing input 7, checkpoint 2026-12-28)
See `knowledge-center.md` for each source and its authority. No code-derived document sets an expected result here; they
only point at what the spec leaves unsaid (Q-4, Q-10, Q-12).

### Domain rules
Every applicable spec or team rule of knowledge.md (standing input 6).

| Entry | Requirements |
|---|---|
| (none) | n/a (knowledge.md: 0 entries for myedit-biz/batch-editing-resize web) |

## Added 2026-12-28 — coverage passes and standing inputs

### Request ledger coverage
Every open table entry of requests.md for web.

| Ledger entry | Requirements |
|---|---|
| REQ-001 | this draft (all requirements); the build line at the top of every Precondition; no MUI section (R-012) |

### Entry points
Pass 12. The web product has no toolbar sheet (`product.json` has no `entry_points`); the spec names one entry.

| Entry | Source | Platforms | Section |
|---|---|---|---|
| Batch Editor › left menu › 「Resize」 (primary) | KC spec, 入口 / 主要流程 1 | web | every Section |

### Job states
Coverage pass 2: rows = jobs the feature runs, cells = rows or n/a with the reason.

| Job | Start / loading | Success | Failure | Leave and return | Longest wait | Done notice |
|---|---|---|---|---|---|---|
| Preview (size option, Custom, %) | n/a (instant preview, the spec states no loading) | TC-008, TC-052, TC-069 | n/a (spec silent) | n/a (nothing runs on) | n/a (instant) | n/a (no notice) |
| Apply | TC-091 | TC-091, TC-094 | TC-077, TC-078, TC-079, TC-080 | TC-092 | TC-093 | n/a (the spec states only that the panel closes on the Default page: TC-091) |
| Import Images (Add More) | n/a (spec silent) | TC-086, TC-087 | TC-088, TC-089, TC-090 | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) |
| Download / Open in Editor from the Preview popup | n/a (spec silent) | TC-082, TC-083 | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) |

### Error classes
Coverage pass 2: the spec names no error codes; columns are the causes it lists.

| Job | Format | Resolution | File size | Image count | Outside 16–8192 px after scaling |
|---|---|---|---|---|---|
| Import Images | TC-089 | TC-088 | TC-089 | TC-090 | n/a (an import has no output size) |
| Apply | n/a (checked at import) | n/a (checked at import) | n/a (checked at import) | n/a (checked at import) | TC-077, TC-078, TC-079, TC-080 |

### Exit × stage
Coverage pass 8: the four exits the spec names × the panel's stages.

| Stage | Cancel | Panel close button | Another tool | Leave the Batch Editor |
|---|---|---|---|---|
| No operation since entering | TC-096 | TC-097 | TC-098 | TC-099 |
| Settings changed | TC-100, TC-101 | TC-102 | TC-103, TC-050 | TC-104 |
| Changed, then back to Original | TC-105 | n/a (one exit is enough for Q-12; the dialog rule is the same for every exit) | n/a (as Cancel) | n/a (as Cancel) |
| Apply processing | TC-092 | TC-092 | TC-092 | TC-092 |

### Hidden clauses
Coverage pass 9.

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-015 | the margin is transparent and the file is PNG | the downloaded file's type and its alpha channel (open it in an image viewer over a checkerboard) | TC-042, TC-057 |
| R-053 | half pixels are rounded up | the card sizes and the downloaded file's pixel size | TC-069, TC-073 |
| R-063 | the output keeps the input format when nothing is padded | the downloaded file's type | TC-043, TC-057, TC-073, TC-074 |
| R-064 | the skipped image keeps its original pixels | the image's size on re-entry and its downloaded file | TC-077, TC-078, TC-079, TC-080 |
| R-065 | no credits are charged | the credit balance read before and after Apply (`device-web.ts credits`) | TC-095 |
| R-068 | the download before Apply is the new-size image | the downloaded file's pixel size | TC-082 |
| R-070 | added images take the setting without Apply | the new card's 「→」 size before Apply | TC-086 |
| R-071 | the Batch Editor's existing import limits hold in Resize | the image counter and the cards after each import | TC-087, TC-088, TC-089, TC-090 |
| R-078 | images over 150 are skipped, not added | the image counter (150) and the number of cards | TC-090 |
| R-079 | the refused images are not added; the added ones take the setting | the number of cards and the added card's 「→」 size | TC-088 |
| R-080 | no image is added | the number of cards before and after | TC-089 |

### Variants
Coverage pass 10: every size option is a value that is chosen, applied and checked in the result; the lock and the plan
are variants of the rules that name them.

| Requirement | Variant | Rows |
|---|---|---|
| R-007 | Option=1:1 | TC-008 |
| R-007 | Option=5:4 | TC-009 |
| R-007 | Option=4:5 | TC-010 |
| R-007 | Option=16:9 | TC-011 |
| R-007 | Option=9:16 | TC-012 |
| R-007 | Option=4:3 | TC-013 |
| R-007 | Option=3:4 | TC-014 |
| R-007 | Option=3:2 | TC-015 |
| R-007 | Option=2:3 | TC-016 |
| R-007 | Option=A4 (21×29.7) | TC-017 |
| R-007 | Option=B5 (18.2×25.7) | TC-018 |
| R-008 | Option=Instagram Post | TC-019 |
| R-008 | Option=Instagram Post (4:5) | TC-020 |
| R-008 | Option=Instagram Story | TC-021 |
| R-008 | Option=Facebook Post | TC-022 |
| R-008 | Option=Facebook Cover | TC-023 |
| R-008 | Option=YouTube Thumbnail | TC-024 |
| R-008 | Option=LinkedIn Post | TC-025 |
| R-009 | Option=Shopify Square | TC-026 |
| R-009 | Option=Shopify Landscape | TC-027 |
| R-009 | Option=Shopify Portrait | TC-028 |
| R-009 | Option=Amazon | TC-029 |
| R-009 | Option=eBay | TC-030 |
| R-009 | Option=Rakuten | TC-031 |
| R-009 | Option=Yahoo | TC-032 |
| R-009 | Option=Mercari | TC-033 |
| R-009 | Option=Poshmark | TC-034 |
| R-009 | Option=Shopee | TC-035 |
| R-009 | Option=TikTok Shop | TC-036 |
| R-009 | Option=Lazada | TC-037 |
| R-009 | Option=Depop | TC-038 |
| R-009 | Option=Facebook Marketplace | TC-039 |
| R-009 | Option=Etsy | TC-040 |
| R-009 | Option=Vinted | TC-041 |
| R-031 | Lock=on | TC-052 |
| R-031 | Lock=off | TC-056 |
| R-087 | Plan=Free | TC-107 |
| R-087 | Plan=Pro | TC-083 |

### Combinations
Size options are one single-choice setting, so there is no cross product.
- Not combined: lock, plan (the lock applies only to Custom W/H and a size option replaces Custom, so they are never chosen together; the plan is the account, not a Resize setting)

### Controls (spec-read) trace
Pass 11 by hand: there is no `inventory.json` (no Figma read). Each control the spec names → the rows that press it;
inputs also name the row that takes focus out of them.

| Control | Press | Dismiss (inputs) |
|---|---|---|
| Left menu 「Resize」 | TC-002 | |
| Left menu 「Crop/Rotate」 (another tool) | TC-098, TC-103 | |
| Tab 「By Pixels」 | TC-075 | |
| Tab 「By Percentage」 | TC-068 | |
| 「Original」 | TC-063 | |
| 「Custom」 (selected by typing) | TC-052 | |
| Each size option (34) | TC-008 – TC-041 | |
| A Recently Used record | TC-049 | |
| 「Clear」 | TC-044 | |
| W field | TC-052 | TC-052 (click outside the pair) |
| H field | TC-054 | TC-054 (click outside the pair) |
| Lock toggle | TC-055, TC-058 | |
| 「⇄」 | TC-059 | |
| % slider | TC-070 | |
| % input | TC-069 | TC-069 (click outside) |
| 「Apply」 | TC-091 | |
| 「Cancel」 (panel) | TC-096, TC-100 | |
| Panel close button | TC-097, TC-102 | |
| Image card (opens the Preview popup) | TC-081 | |
| Preview popup 「Download」 | TC-082 | |
| Preview popup 「Open in Editor」 | TC-083 | |
| Preview popup delete; 「Delete Image?」 Cancel / Delete | TC-084 | |
| 「Remove All」; 「Delete All Images?」 Cancel / Delete | TC-085 | |
| 「Import Images」 | TC-086 | |
| 「Got it」 (three upload dialogs) | TC-088, TC-089, TC-090 | |
| 「Discard Resize Edits?」 Cancel / Discard | TC-100, TC-101 | |
