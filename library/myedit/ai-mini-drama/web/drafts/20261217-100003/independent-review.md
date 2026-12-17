# Independent review

| # | Spec source | Spec quote | Gap type | Closest rows checked | What a row would need to check | Disposition |
|---|---|---|---|---|---|---|
| 1 | PM 12892:12511 | A failed clip gains no new version. | Version rule conflict | TC-126 Step 3 and Steps 5–9 | Record selected version and version count before failure, after failure and after Retry. Reconcile the dated override for a new failed version with this contrary line before treating version count as a failure. | applied: TC-126 compares counts before failure, after failure and after Retry using PM 12/02 #1191a5813080 |
| 2 | PM 15968:18448 (12/09) | 重新整理或關分頁時跳瀏覽器原生提示 | Exit path | TC-028, TC-076, TC-103, TC-127 | Keep the distinct Logo routes. Add native refresh and close checks during initial outline and storyboard regeneration, which are absent from the companion TC-311 fixture list. | applied: main TC-311 covers both native actions during Outline creation and Storyboard regeneration |
