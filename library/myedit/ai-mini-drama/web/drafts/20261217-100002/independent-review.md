# Independent review

| # | Spec source | Spec quote | Gap type | Closest rows checked | What a row would need to check | Disposition |
|---|---|---|---|---|---|---|
| 1 | PM 12/10 Open in Editor | 字幕分開帶入且都可以編輯 | Partial numbered check | TC-226 A16–18 | Use distinct subtitles across multiple scenes. Check every imported subtitle against source and independently edit and undo each. A single editable subtitle currently passes even if the others are missing or locked. | applied: TC-226 verifies each cue across scenes and independently undoes each edit |
| 2 | PM 15968:18448 (12/09) | 重新整理或關分頁時跳瀏覽器原生提示 | Exit path | TC-222 A98–106 | Preserve the Logo → Leave → reopen sequence. Verify refresh and close separately during initial video generation on independent active fixtures or map explicitly to companion coverage. TC-311 lists regeneration but omits initial video generation. | applied: main TC-311 owns the native exit checks, TC-222 retains the Logo branch |
