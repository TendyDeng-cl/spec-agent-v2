// MyEdit web PM revision. Apply to imported data before computing action ranges.
export const models='Seedance 2.5 Flash, Seedance 2.5, Seedance 2.0'
export const descriptions='「Balanced quality and speed for multi-shot stories.」, 「Stronger scene continuity and precise control for multi-shot stories.」 and 「Detailed visuals and refined motion for cinematic scenes.」'
export function manualRevision(r:Record<string,string>){
 r.Notes=r.Notes.replaceAll('Runner fixture setup: perform during authorized Test Case execution only, never suite preflight.','Prepare fixtures only during authorized execution.').replaceAll('Runner paid submissions:', 'Paid submission limit:').replaceAll('Runner manual owner:', 'Manual owner:').replaceAll('Runner blocker:', 'Required condition:')
 r.Precondition=r.Precondition.replaceAll('preflight moderation','input moderation')
 if(r.ID==='TC-126'){
  r.Action=r.Action.replace('Record each clip’s selected version','Record each clip’s version count and selected version').replace('inspect the selected and previous versions','record the version count and inspect the selected and previous versions').replace('capture the same version slot','record the post-Retry count and capture the same version slot')
  r['Expected Result']=r['Expected Result'].replace('a newly selected failed version','exactly one new selected failed version').replace('in its existing version slot','in its existing version slot without increasing the version count')
  r.Notes+=' PM 12/02 decision #1191a5813080 supersedes the older no-version mock.'
 }
 if(r.ID==='TC-023'){
  r.Precondition='1. Use a fresh English Demo Landing on an authorized disposable account with adequate space.\n2. Record the creation date and existing project names without changing them.\n3. Capture the project identity without leaving the loading view.'
  r.Action=r.Action.replace('2. Click Send','2. Click Send and capture the temporary name and progress before Outline completion').replace('exact generated Title','exact unedited generated Title and top-bar project name').replace('by its creation','by its recorded identity and compare its name with the top bar')
  const e=r['Expected Result'].split('\n')
  e[2]='Step 2: before Outline generation completes the temporary name is the creation date YYYYMMDD with the next -1, -2 suffix only on collision'
  e[3]='Steps 3–4: the top bar and My Projects show the generated Title with the next available -1, -2 suffix only on collision'
  r['Expected Result']=e.join('\n')
  r.Notes='Record a missed transient date as unobserved, independently of the final name. Do not infer it from the completed project.'
 }
 if(r.ID==='TC-100'||r.ID==='TC-124'){
  const label=r.ID==='TC-100'?'Regenerate Storyboard':'Regenerate All Videos'
  r.Action=r.Action.replace(/^1\. .+/,r.ID==='TC-100'?'1. Record the balance and inspect the outer '+label+' button':'1. Capture the outer '+label+' button before clicking it').replace('Read the dialog','Read the dialog and capture the quoted cost on the regeneration CTA')
  r['Expected Result']+='\nStep 1: the outer '+label+' button shows no credit amount\nStep '+(r.ID==='TC-100'?'3':'2')+': the selected regeneration cost appears on the confirmation CTA'
 }
}
export function requirements(s:string){
 const rules:Record<string,string>={
 '023':'Model order is '+models+'. Default is Seedance 2.5 Flash at 720p on untouched settings.',
 '026':'Flash offers 480p and 720p. Seedance 2.5 adds 1080p. Seedance 2.0 adds 1080p and 4K to the Flash choices. Unsupported selections fall back to a supported value.',
 '031':'Before Outline generation completes the project uses YYYYMMDD. Completion sets the generated Title. Resolve duplicate names using -1, -2. Later edits of either name are independent.',
 '045':'Continue has no total character cap. At video generation and regeneration check capacity per scene for the selected model (Error Handle 48).',
 '046':'A Landing prompt explicitly naming six characters retains those roles in the generated Outline. Continue is not blocked by the total count.',
 '112':'Edit with AI Send is disabled when empty and accepts a click or Enter with text. The lower-left secondary hint inside the Storyboard input reads 「At least N credits per request」 without a credit icon.',
 '126':'Regenerate Storyboard is available even without changes and is disabled during the run. Cost is shown on the confirmation CTA only. Confirmed regeneration incurs credits even without edits.',
 '166':'Open in Editor opens a new Video Editor tab with individual main-track clips and editable subtitles. The original tab remains at Video Production.'
 }
 return s.replace(/^- R-(\d+) .+$/gm,(line,n)=>rules[n]?'- R-'+n+' [PM: MyEdit AI Mini Drama 2026-12-17 review] '+rules[n]:line).replaceAll('each of the four models','each of the three models')
}

// Native web cases. Keep them in the main web table.
type Pair=[string,string]
export const extra:Record<string,string>[]=[]
export const topics=[
 'Per-scene reference limits','Video Settings parity','Project naming','Leaving and unsaved changes','Open in Editor tabs','Loading projects','Preview and thumbnail fit','Subtitle position','Launcher and Agent','Character and scene controls','Regeneration quotes','Storyboard controls','Prompt height','Prompt width and motion','Video Production RWD']
const nodes=['16045-11','15805-13422','15788-13149','15968-18448','12437-78011','12484-6196','12758-82995','15974-13580','12948-135553','14937-11355','12758-82997','12640-18049','64-1808','64-1805','1078-274379']
export const link=(g:number)=>'https://www.figma.com/design/'+(g>=13?'JdDBWYNbd6qE4zGqzaEgel/Mini-Drama':'4U5xg8C7RRS5ZvRfHYyUSI/-MyEdit--AI-Mini-Drama')+'?node-id='+nodes[g-1]
function add(g:number,title:string,pre:string,steps:Pair[],note=''){
 const ID='TC-'+(301+extra.length)
 extra.push({ID,Section:topics[g-1]+' — '+title,Precondition:'1. Use the registered MyEdit Demo account in English Chrome.\n2. '+pre.split(/(?<=\.) (?=[A-Z])/).map((x,i)=>i?'\n'+(i+2)+'. '+x:x).join(''),Action:steps.map(([a],i)=>(i+1)+'. '+a).join('\n'),'Expected Result':steps.map(([,e],i)=>'Step '+(i+1)+': '+e).join('\n'),Priority:g<=6?'P1':g>=13?'P3':'P2','Spec Ref':'R-'+(400+g),Notes:'G'+g+' '+(g===15&&title.startsWith('150')?link(g).replace('1096-264699','1096-264700'):g===10&&title==='Scene assignment'?link(g).replace('14937-11355','12601-285921'):link(g))+(note?' '+note:''),Change:'new','Change Reason':'2026-12-17 PM and Design coverage review'})
}
for(const [button,page] of [['Generate Video','Storyboard'],['Generate Video In New Project','Storyboard after Previous from Video Production'],['Regenerate video','Video Production / Edit Scene'],['Regenerate All Videos','Video Production']]){
 add(1,button,'Use disposable '+page+' fixtures per available model with documented reference capacity, completed assets and no missing images. Compare the control with the same model and other settings. Require separate authorization for potential charges. Use a clean ledger and a valid scene alongside the over-limit scene for batch actions.',[
 ['Record the selected model, scene identities, current versions, credits and known reference usage including characters, costume, prop and scene images.','The affected scene exceeds its verified model limit by one reference and all other prerequisites pass'],
 ['Invoke '+button+' for the affected target and capture validation at submission.','「Too Many Characters in a Scene」 appears with 「One or more scenes have more characters than the selected model supports. Please edit those scenes to include fewer characters and try again.」 and Got it'],
 ['Click Got it and check the page, jobs, versions and account ledger.','The current stage is preserved with no video started for any targeted scene and no debit'],
 ['Compare a separate equivalent fixture exactly at capacity using the same action under independent authorization.','The limit warning is absent and the eligible request is accepted']
 ],'Error Handle #48. No guessed numeric threshold. Block an unverifiable boundary or unauthorized submission. For missing-image scenarios use the separate evidence case.')
}
add(1,'Missing-image accounting','Use a separately authorized over-limit Storyboard requiring supplemental images. Record the original assets and ledger.',[
 ['Attempt Generate Video and capture the order of validation, asset creation and charging.','The scene limit stops the entire video request without starting any clip'],
 ['Separate image and video entries by job and timestamp.','No video debit occurs and any earlier supplemental image generation or charge is recorded separately as unresolved pending PM confirmation']
 ],'Report any earlier image charges separately for PM clarification. Do not automatically pass or fail disputed image fees.')
for(const page of ['Landing','Storyboard'])add(2,page,'Use '+page+' with initially untouched defaults, no template and no inherited overrides. Record inherited settings separately.',[
 ['Inspect the initial selection and open Model.','Default is Seedance 2.5 Flash at 720p and the only choices in order are '+models],
 ['Compare the descriptions in menu order.','Descriptions are '+descriptions],
 ['Inspect Flash resolution choices.','Only 480p and 720p are available'],
 ['Select Seedance 2.0 and inspect Resolution.','Only 480p, 720p, 1080p and 4K are available'],
 ['Select 4K and switch to Seedance 2.5 without editing Resolution.','Selection falls back automatically to one of exactly 480p, 720p and 1080p'],
 ['Select 1080p and switch to Flash.','Resolution automatically becomes 480p or 720p']
 ],'No generation. Restore the original selection.')
add(3,'Independent edits','Use a disposable generated project with its original name, Title and unique project ID recorded. Use distinct unused names A and B.',[
 ['Change only Title to A and save via Continue.','Characters & Scenes opens on the same project and its top-bar name remains unchanged'],
 ['Verify the saved My Projects card by ID.','Its name still equals the recorded project name'],
 ['Rename that project to B in My Projects.','The same card is named B'],
 ['Reopen the same project and return to Story Outline.','The project name is B and the saved Title is still A']
 ],'For temporary date, generated Title and collisions also run manual TC-023 and TC-024.')
add(3,'Temporary date collision','Use an authorized disposable account with the current creation-date name and its -1 variant already occupied, -2 unused and no concurrent creation.',[
 ['Send a valid story from Landing and record the project identity before generation finishes.','The temporary name is YYYYMMDD-2 using the creation date'],
 ['Compare the completed unedited Title and top-bar name to the existing names.','The temporary name is replaced by the Title with a numeric suffix only for a Title collision'],
 ['Find the same ID in My Projects.','The card matches the final top-bar name']
 ],'An unobserved temporary state is blocked, never inferred. Do not alter existing projects.')
for(const [state,body] of [
 ['unsaved Outline Title or Outline text before Continue, and unconfirmed Storyboard or Video Production Edit changes', "You have unsaved changes. If you leave now, they'll be lost."],
 ['active jobs in these separate states: Outline creation, Continue to Characters & Scenes, first Storyboard, Regenerate Storyboard, Storyboard Retry, first video, Regenerate All Videos, Video Production Retry, Edit popup Regenerate photo, Regenerate video, Edit with AI, Refine with AI, popup Retry, Create Character and Create Scene', 'Generation is still in progress. You can reopen this project from My Projects to continue.']
]){
 add(4,state.startsWith('unsaved')?'Uncommitted edits':'Active jobs','Use independent disposable fixtures for '+state+'. Use only existing authorized jobs. Repeat each supported exit on a fresh branch.',[
 ['Click the Logo and repeat independently with a top navigation exit while the condition still holds.','An in-app confirmation offers Cancel and Leave with 「'+body+'」 unless a dedicated generation message applies'],
 ['Choose Cancel and compare project identity and current edits or job.','Navigation is cancelled and the existing state is retained'],
 ['Choose Leave in each repeated in-app exit on disposable copies.','Navigation proceeds without an implicit confirmation of pending edits'],
 ['Attempt Refresh and separately Close Tab while the condition holds.','The browser shows its native exit warning on both paths'],
 ['Cancel each browser warning.','The original tab and project remain open']
 ],'Separate verdicts per variant. Preserve dedicated messages for Outline creation, Continue, Storyboard, video and batch generation. A completed job cannot prove the active case.')
}
add(4,'No warning controls','Use separate Landing drafts with typed but unsent text and completed, saved projects during Export Video. Exclude other pending changes.',[
 ['Try Logo and top navigation on separate fixtures for each state.','No leave confirmation interrupts navigation'],
 ['Repeat with Refresh and Close Tab on independent disposable fixtures.','No unsaved-change browser warning appears']
 ])
for(const active of [false,true])add(6,active?'Active generation':'Saved project','Record loading from My Projects for an existing '+(active?'authorized in-progress':'settled')+' project with a known latest generated stage.',[
 ['Open the card and capture the loading interval frame by frame.','Only the icon and 「Loading Project...」 appear during loading without a progress bar'],
 ['Observe the first stable state after loading.',''+(active?'The existing generation progress resumes directly with no duplicate job':'The latest generated stage is restored without a generation progress bar')]
 ],'Block if the transient interval cannot be observed.')
for(const page of ['Story Preview','Video Production','My Projects thumbnail']){
 const card=page.includes('thumbnail')
 add(7,page,'Use saved samples at 16:9, 864×496, 1:1, 9:16 and just inside, at and outside both ±10% boundaries. Record intrinsic dimensions and the visible content bounds.',[
 ['Inspect '+page+' with relative width/height difference from 16:9 no greater than 10%.',card?'The image fills the card using cover without side strips':'The frame follows the media aspect ratio without gray padding'],
 ['Compare samples outside the tolerance at the same viewport.',card?'Contain shows the complete thumbnail without cropping':'The preview keeps a 16:9 frame with gray padding around the fitted media']
 ],'Compare |(width/height)/(16/9) − 1| to 0.10. Use actual media dimensions.')
}
for(const page of ['Story Preview','Video Production'])add(8,page,'Use completed 16:9, 1:1 and 9:16 samples with visible single-line and two-line cues in '+page+'.',[
 ['Measure the last subtitle line bottom gap relative to the displayed video height for landscape and square.','Both ratios place the bottom at approximately 7% of video height above the bottom edge'],
 ['Measure portrait using the same method, excluding padding.','The gap is approximately 18% of video height'],
 ['Compare one and two lines at each aspect ratio.','The lower anchor remains steady and the second line extends upward']
 ],'Record measured percentages. No invented pixel threshold.')
add(9,'Agent and Launcher','Start on Launcher away from Home and use an existing Agent reply offering Open AI Mini Drama.',[
 ['Activate the Launcher MyEdit logo and capture the click.','It returns home without a ripple effect'],
 ['Hover Open AI Mini Drama in the Agent reply.','It is a button without a destination URL on hover'],
 ['Activate the button.','An empty Mini Drama room opens']
 ])
add(10,'Character controls','Use a role with an existing generated custom character and access to Character Library.',[
 ['Inspect the generated character card and available actions.','No delete action is offered for the generated character'],
 ['Open Create Character and inspect the lower-left name.','The role name is read-only'],
 ['Inspect the description area and available suggestions.','There is no separate Inspirations feature in the creation window']
 ])
add(10,'Scene assignment','Use a disposable editable project with an initially unassigned scene and two available presets.',[
 ['Assign a preset and inspect the card and selection controls.','There is no action to clear the assignment back to automatic generation'],
 ['Change to the second preset.','The new selection replaces the first without returning to the empty state']
 ],'PM 5-1, node 12601:285921.')
add(12,'Storyboard and Edit with AI','Use a completed Storyboard with total card duration different from the original requested length and an editable scene.',[
 ['Inspect the Storyboard page actions.','Export is absent at this stage'],
 ['Compare the total with the requested length.','There is no added duration mismatch warning'],
 ['Open Edit with AI and inspect the hint without submitting.','「At least N credits per request」 uses a numeric N and secondary text inside the lower left of the input without a credit icon']
 ])
for(const dpi of [100,125,150]){
 add(13,dpi+'% display scale','Use a blank Landing at '+dpi+'% display scale and 100% browser zoom. Keep all input below 1000 characters.',[
 ['Enter four lines with Shift+Enter and record the input height.','The initial height accommodates four lines'],
 ['Extend to five and eight lines.','The input grows smoothly to fit up to eight lines'],
 ['Enter a ninth line.','The visible height remains capped at eight lines'],
 ['Click outside the input.','The input returns to four-line height without losing the prompt']
 ])
}
add(14,'Prompt dimensions and animation','Use empty Landing with motion enabled and record viewport, left panel and input bounds.',[
 ['Observe the empty input with no media.','The border animation is visible'],
 ['Click inside the input.','The border animation disappears'],
 ['Type a valid short story without sending.','Generate becomes enabled with its gradient animation'],
 ['Measure input width at multiple unobstructed viewport widths.','Width follows 55% of screen width with a 60% maximum'],
 ['Narrow the viewport until the left panel constrains the input.','The input shrinks to preserve 60px padding from the panel']
 ],'Design 64:1805, 64:1806 and 64:1993.')
for(const [scale,size,bar,gap,arrow] of [[125,'612×344',312,20,50],[150,'426×240',66,24,60]]){
 add(15,scale+'% display scale','Match the corresponding Design RWD viewport at 100% browser zoom with a full timeline and visible paging controls. Record the 100% reference before changing display scale.',[
 ['Check the 100% reference dimensions in design coordinates.','Preview is 710×399 with a 470-wide progress bar and 199×145 cards at 16 spacing'],
 ['Set display scale to '+scale+'% and measure the preview and progress bar.','Preview is '+size+' and progress bar width is '+bar],
 ['Compare timeline cards and the next-page arrow.','Cards are 150×122 with spacing '+gap+' and the arrow size is '+arrow],
 ['Check navigation, title, steps and bottom controls at the matched viewport.','Controls scale without clipping and the 32 and 24 fixed vertical gaps remain unchanged']
 ],'Design '+(scale===125?'1096:264699':'1096:264700')+'. Restore original settings. Block pixel checks when viewport or coordinate space differs.')
}

