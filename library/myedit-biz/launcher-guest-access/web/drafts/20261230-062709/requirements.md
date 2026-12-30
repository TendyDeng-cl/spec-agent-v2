# Launcher: Guest access (view Launcher without login) — requirements (web)
Spec: kc-launcher-guest-access-20261230-c6bc9f2.md (the MyEdit Biz Knowledge Center PM spec
`myedit-biz/features/launcher-guest-access.md`, PM Christine Lin, ready_for_rd since 2026-12-01, updated 2026-12-01, Jira
MB-470, Design not_needed; version token c6bc9f23e073cc2f4f27ec261d72792ab421679c, read 2026-12-30 with get_document on
cl-knowledge-center-myedit-biz). Text spec, no PDF, no Figma read (the MyEdit Figma v0.5 it names is a flow reference
with MyEdit screens, not owed in this run). Board text: `specs/2026-12-30/extracted/boards/kc-spec.md`.

**The rows wait for the build.** RD has only just started (KC: planned for v2.1, Alpha 2027-01-12, release 2027-01-28):
the test site https://business-demo.myedit.online has no build with this feature yet. Every row's Precondition begins
「The test site runs a build with this feature (confirmed by QA)」; until QA confirms such a build, no row is run.

Tags: [KC] the KC spec, with its part (Goal, Entry #n, Routing, Dialog, GA); [KC:rule <doc>] a Knowledge Center document
the spec cites (standing input 7, `knowledge-center.md`); [Req: REQ-…] the request ledger; [Rule n: …] the coverage rules.
Source order: the spec says no Design is needed (`design: not_needed`), so the PM spec is the only source and every row is
written from it (pass 7, PM-only; Notes not repeated per row). Code-derived Knowledge Center documents (「未經人確認」) are
context only: where they differ from the spec, an Open question.
Platform: web, desktop Chrome at 1440 × 900 on MyEdit Biz demo unless a row says otherwise. "Guest" = signed out. Test
accounts (Free, Pro, low credits) are not set up for this feature yet (no `web/fixtures.md`): rows name the account kind.
MUI: not part of this draft (task brief, REQ-001).

## Guest opens Launcher pages (Routing)
- R-001 [KC Routing; KC User Flow] A guest who types the Launcher Home URL into the address bar gets Launcher Home in guest mode, not a redirect to the signed-out homepage.
- R-002 [KC User Flow; KC Goal] A guest who opens Launcher Home from a browser bookmark gets Launcher Home in guest mode, not a redirect.
- R-003 [KC Routing] A guest who opens the Start with AI URL gets the Start with AI page in guest mode.
- R-004 [KC Routing] A guest who opens the Agent page URL gets the Agent page in guest mode.
- R-005 [KC Routing; KC Entry #2] A guest who opens a Create category URL (Product, Marketing, AI Image, AI Video) gets that page in guest mode.
- R-006 [KC Routing] The signed-out homepage is unchanged: a signed-in user who opens it still sees the homepage.
- R-007 [KC Routing] On the signed-out homepage, Try It Now opens the sign-in dialog first for a guest (unchanged).
- R-008 [KC Goal; KC:rule derived-small-screen-mask] With the desktop window 1200 px wide, the Launcher is under the small-screen mask for a guest too (「1200 px 以下」 includes 1200).
- R-009 [KC Goal; KC:rule derived-small-screen-mask] With the window 1201 px wide, a guest gets the Launcher with no mask.
- R-010 [KC Goal] On a phone or tablet, the Launcher is under the small-screen mask for a guest too.

## Guest browses Home and category pages
- R-011 [KC Entry #1] Launcher Home shows a guest the Agent input box, Choose a design, the banner and Popular Tools.
- R-012 [KC Entry #2] Start with AI shows a guest every tool card.
- R-013 [KC Entry #2] Each Create category (Product, Marketing, AI Image, AI Video) shows a guest every tool card.

## Guest enters tools from the Launcher
- R-014 [KC Entry #3; KC User Flow] A guest who clicks a tool card goes where the existing navigation rules send it (Q-1).
- R-015 [KC Entry #3] A guest who clicks a Popular Tools card goes where the existing navigation rules send it (Q-1).
- R-016 [KC Entry #3] A guest who clicks the banner goes where the existing navigation rules send it (Q-1).
- R-017 [KC Entry #3] A guest who clicks Choose a design goes where the existing navigation rules send it (Q-1).
- R-018 [KC Entry #3] A guest who clicks Start New Design goes where the existing navigation rules send it (Q-1).
- R-019 [KC Entry #13; KC Goal] Inside a tool page reached from the Launcher, a guest meets the Biz tool page's existing sign-in rules, unchanged.
- R-020 [KC linked question #da2678e6a523] What a guest gets on clicking AI Marketing Advisor or AI Product Post in the Launcher is not settled (the question was closed with no answer): Q-2.

## Agent as a guest
- R-021 [KC Entry #4] A guest can see the Home Agent input box and the Agent page input and type a prompt in each.
- R-022 [KC Entry #4] A guest can add image attachments and video attachments to the Agent prompt.
- R-023 [KC Entry #4; KC Goal] When a guest presses Send, the sign-in dialog opens and nothing is sent (no trial without sign-in).
- R-024 [KC Entry #4; KC Dialog] When the guest closes that dialog, the prompt and attachments stay in the input, nothing is sent and the user stays a guest.
- R-025 [KC Entry #4; KC Dialog] When the guest signs in through that dialog, the prompt is sent automatically with its attachments kept.
- R-026 [KC Entry #4] When the account signed in through that dialog has not enough credits, the existing not-enough-credits prompt appears, nothing is sent and the input stays (Q-8).

## Header and sidebar
- R-027 [KC Entry #5] For a guest, the sidebar Cloud section (My Projects, My Generated Assets, My Uploads) is hidden.
- R-028 [KC Entry #5] Signed in, the sidebar Cloud section (My Projects, My Generated Assets, My Uploads) is shown.
- R-029 [KC Entry #6] For a guest, the cloud storage usage at the bottom of the sidebar is hidden.
- R-030 [KC Entry #6] Signed in, the cloud storage usage at the bottom of the sidebar is shown.
- R-031 [KC Entry #7] For a guest, Earn Free Credits and Feedback are not shown (they live only in the account menu) (Q-6).
- R-032 [KC Entry #7] Signed in, the avatar opens the account menu, which holds Earn Free Credits and Feedback.
- R-033 [KC Entry #8] For a guest, a Sign in button is shown at the top right, and clicking it opens the sign-in dialog.
- R-034 [KC Entry #8] After sign-in, the Sign in button is replaced by the avatar.
- R-035 [KC Entry #9] For a guest, Get Credits is not shown and the Go Premium button stays hidden.
- R-036 [KC Entry #9] Signed in on a Biz Pro account, the purchase window opens the add-on credits purchase.
- R-037 [KC Entry #9] Signed in on any other account (Free plan), the purchase window opens the plan purchase.
- R-038 [KC Entry #10] For a guest, the credit balance and What's New are hidden.
- R-039 [KC Entry #10] Signed in, the credit balance and What's New are shown.
- R-040 [KC Entry #12] For a guest, the Launcher tip bubbles are hidden.
- R-041 [KC Entry #12] Signed in, the tip bubbles follow the existing rules — NOT TESTABLE: the spec names no rule to check against.

## Personal pages by direct URL
- R-042 [KC Entry #11; KC Routing] A guest who opens the URL of My Projects, My Generated Assets or My Uploads gets Launcher Home with the sign-in dialog opened by itself.
- R-043 [KC Entry #11] Closing that dialog leaves the guest on Launcher Home.
- R-044 [KC Entry #11; KC Goal] Signing in through that dialog takes the user to the page whose URL was opened (My Projects, My Generated Assets or My Uploads), not to Launcher Home.

## Sign-in dialog
- R-045 [KC Dialog] The Launcher opens the site-wide shared sign-in dialog, with no new style, and the background stays on the page it was opened from.
- R-046 [KC Dialog; KC Goal] After a sign-in from the header Sign in button, the user stays on the page they were on (the action resumes), not sent to Launcher Home.
- R-047 [KC Dialog] After sign-in, the Header and Sidebar switch to the signed-in state without a full page reload.
- R-048 [KC Dialog] After switching to sign-up and completing an Email sign-up, the dialog only closes and prompts the user to activate the account from the mailbox; the user is not signed in, nothing resumes and the user stays a guest (Q-3).
- R-049 [KC Dialog] Completing Google, Facebook or Apple from the dialog signs the user in and resumes the original action.
- R-050 [KC Dialog; KC User Flow] Closing the dialog leaves the user on the same page, still a guest, and the dialog does not ask again (Q-4).
- R-051 [KC Dialog] A signed-in user who signs out in the Launcher goes to the signed-out homepage (unchanged).
- R-052 [KC Dialog] A signed-in user whose session expires in the Launcher goes to the signed-out homepage (unchanged) (Q-5).

## GA tracking
- R-053 [KC GA] The login / sign_up event that follows Send in the Agent page or the Home Agent input carries click_point_type 「launcher_agent_send」.
- R-054 [KC GA] The login / sign_up event that follows the sign-in request of a My Projects, My Generated Assets or My Uploads URL carries click_point_type 「launcher_direct_url」.
- R-055 [KC GA] The login / sign_up event that follows the Launcher Header Sign in button carries click_point_type 「header_launcher」.
- R-056 [KC GA] The existing click_point_type values do not change — NOT TESTABLE: the spec does not list them.
- R-057 [KC GA] The Launcher page_view carries the sign-in state: 「guest」, 「free」 or 「paid」 (Q-7).
- R-058 [KC Goal] Success metrics (guest → tool rate, sign-up / sign-in rate by click_point_type) — NOT TESTABLE: product metrics, not app behaviour.

## Open questions
- Q-1 「照現有導頁規則」 (the existing navigation rules) for tool cards, Popular Tools, the banner, Choose a design and Start New Design was written for signed-in users: guests could not reach the Launcher before. The spec does not say whether a guest goes to the same place a signed-in user does. Assumption: the same destination as a signed-in user clicking the same item. R-014 – R-018; TC-014 – TC-018.
- Q-2 Knowledge Center question #da2678e6a523 (closed 2026-12-27 with no answer): AI Marketing Advisor and AI Product Post rely today on the Launcher-wide sign-in and have no sign-in of their own, so opening the Launcher to guests opens them too. Must a guest sign in first, or may the guest enter and fill in the page? No assumption: TC-020 records what happens, and any outcome is a Fail (question) for PM. R-019, R-020; TC-020.
- Q-3 Email sign-up from the dialog: the spec says the dialog only closes and prompts the user to activate the account from the mailbox, but the code-derived 「derived-sign-in-dialog.md」 (2026-12-10, unconfirmed) says the dialog stays open with no prompt; the prompt's text is not given. Assumption: the spec; the prompt's wording is recorded, not judged. R-048; TC-052.
- Q-4 The spec says what closing the dialog does but not which ways close it. The code-derived dialog document says the close button and a click outside close it and Esc does not. Assumption: the close button closes it with the spec's outcome; Esc and a click outside are recorded, and when either closes the dialog the same outcome is expected. R-024, R-050; TC-027, TC-056.
- Q-5 How QA can make a session expire on demand in the Launcher is not stated. Assumption: the row is parked until RD names a way. R-052; TC-058.
- Q-6 Earn Free Credits and Feedback are 「hidden (only in the account menu)」 for a guest, but a guest has no avatar and no account menu. Assumption: a guest sees neither anywhere in the Launcher. R-031; TC-034.
- Q-7 page_view's 「free」 / 「paid」: MyEdit Biz plans are Free and Pro; the spec does not say whether 「paid」 means Biz Pro only, nor where QA reads the value (Chrome DevTools network or GA DebugView). Assumption: Free account = 「free」, Biz Pro account = 「paid」, read from the GA requests in Chrome DevTools. R-057; TC-062 – TC-064.
- Q-8 The not-enough-credits prompt after sign-in is 「the existing」 one; the spec gives neither its text nor which balance counts as not enough for an Agent send. Assumption: the same prompt a signed-in account with too few credits gets today on Send in the Agent; the row compares the two. R-026; TC-030, TC-031.

## Knowledge Center rules (standing input 7, checkpoint 2026-12-30)
See `knowledge-center.md` for each source and its authority. Only the spec sets expected results here; code-derived
documents only point at what the spec leaves unsaid (Q-3, Q-4) or confirm a threshold the spec states (R-008, R-009).

### Domain rules
Every applicable spec or team rule of knowledge.md (standing input 6).

| Entry | Requirements |
|---|---|
| (none) | n/a (knowledge.md: 0 entries for myedit-biz/launcher-guest-access) |

## Added 2026-12-30 — coverage passes and standing inputs

### Request ledger coverage
Every open table entry of requests.md for web.

| Ledger entry | Requirements |
|---|---|
| REQ-001 | this draft, all requirements R-001 – R-058; Preconditions begin with the build line; MUI not part (update-plan › Not added) |

### Job states
Coverage pass 2: rows = jobs the feature runs, cells = rows or n/a with the reason.

| Job | Start / loading | Success | Failure | Retry | Leave and return | Longest wait | Done notice |
|---|---|---|---|---|---|---|---|
| Agent send resumed after sign-in | n/a (the Agent's own loading is outside this spec) | TC-028, TC-029 | TC-030, TC-031 | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) |
| Go to the requested page after sign-in (direct URL) | n/a (spec silent) | TC-048, TC-049, TC-050 | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) | n/a (no notice stated) |
| Header and Sidebar switch to signed-in | n/a (spec silent) | TC-039, TC-040 | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) | n/a (no notice stated) |
| Email sign-up from the dialog | n/a (CyberLink account page) | TC-052 | n/a (errors belong to the CyberLink account page) | n/a (spec silent) | n/a (spec silent) | n/a (spec silent) | TC-052 |

### Error classes
Coverage pass 2: the spec names no error codes; columns are the failures it names.

| Job | Not enough credits | Session expired |
|---|---|---|
| Agent send resumed after sign-in | TC-030, TC-031 | n/a (spec silent) |
| Signed-in Launcher | n/a (nothing charged) | TC-058 |

### Exit × stage
Coverage pass 8: the sign-in dialog at every stage it opens × every way out.

| Stage | Close button | Click outside | Esc |
|---|---|---|---|
| Opened by the header Sign in button | TC-056 | n/a (checked once on the Agent page, TC-027; Q-4) | n/a (checked once on the Agent page, TC-027; Q-4) |
| Opened by Send in the Home Agent input | TC-025 | n/a (checked once on the Agent page, TC-027) | n/a (checked once on the Agent page, TC-027) |
| Opened by Send in the Agent page | TC-026 | TC-027 | TC-027 |
| Opened by a direct My Projects / My Generated Assets / My Uploads URL | TC-047 | n/a (checked once on the Agent page, TC-027) | n/a (checked once on the Agent page, TC-027) |
| After an Email sign-up | n/a (the spec says the dialog closes itself, TC-052) | n/a (dialog already closed) | n/a (dialog already closed) |

### Hidden clauses
Coverage pass 9.

| Requirement | Hidden clause | Observed through | Rows |
|---|---|---|---|
| R-023 | nothing is sent while a guest | after closing the dialog no message or job appears in the Agent and the input still holds the prompt | TC-023, TC-024, TC-025, TC-026 |
| R-024 | the attachments are kept, not only the prompt | the attachment thumbnails still in the input after closing | TC-025, TC-026 |
| R-025 | the sent message carries the same prompt and attachments | the sent message in the Agent compared with what was typed and attached | TC-028, TC-029 |
| R-026 | nothing is sent when credits are short | no message or job in the Agent and the credit balance unchanged | TC-030, TC-031 |
| R-027 | the Cloud links are absent, not only covered | the sidebar read top to bottom, Ctrl+F for 「My Projects」 | TC-032 |
| R-028 | the section appears without a page reload | sidebar read right after sign-in, same tab | TC-040 |
| R-042 | the requested page is remembered while the guest is held on Home | the page reached after sign-in | TC-044, TC-045, TC-046, TC-048, TC-049, TC-050 |
| R-044 | the requested URL survives the sign-in | the address bar and page after sign-in | TC-048, TC-049, TC-050 |
| R-047 | no full page reload | Chrome DevTools Network (Preserve log) shows no new document request for the page | TC-039 |
| R-048 | not signed in after an Email sign-up | the header still shows Sign in and the Cloud section stays hidden | TC-052 |
| R-053 | GA analytics value | Chrome DevTools Network, the GA login / sign_up request | TC-059 |
| R-054 | GA analytics value | Chrome DevTools Network, the GA login / sign_up request | TC-060 |
| R-055 | GA analytics value | Chrome DevTools Network, the GA login / sign_up request | TC-061 |
| R-057 | GA analytics value | Chrome DevTools Network, the GA page_view request | TC-062, TC-063, TC-064 |

### Variants
Coverage pass 10: one line per page, entry, attachment, sign-in route or account the rule names.

| Requirement | Variant | Rows |
|---|---|---|
| R-005 | Category=Product | TC-005 |
| R-005 | Category=Marketing | TC-006 |
| R-005 | Category=AI Image | TC-007 |
| R-005 | Category=AI Video | TC-008 |
| R-013 | Category=Product | TC-005 |
| R-013 | Category=Marketing | TC-006 |
| R-013 | Category=AI Image | TC-007 |
| R-013 | Category=AI Video | TC-008 |
| R-021 | Entry=Home Agent input | TC-021 |
| R-021 | Entry=Agent page | TC-022 |
| R-022 | Attachment=image | TC-021 |
| R-022 | Attachment=video | TC-022 |
| R-023 | Entry=Home Agent input | TC-023 |
| R-023 | Entry=Agent page | TC-024 |
| R-024 | Entry=Home Agent input | TC-025 |
| R-024 | Entry=Agent page | TC-026, TC-027 |
| R-025 | Entry=Home Agent input | TC-028 |
| R-025 | Entry=Agent page | TC-029 |
| R-026 | Entry=Home Agent input | TC-030 |
| R-026 | Entry=Agent page | TC-031 |
| R-036 | Plan=Biz Pro | TC-042 |
| R-037 | Plan=Free | TC-043 |
| R-042 | Page=My Projects | TC-044 |
| R-042 | Page=My Generated Assets | TC-045 |
| R-042 | Page=My Uploads | TC-046 |
| R-044 | Page=My Projects | TC-048 |
| R-044 | Page=My Generated Assets | TC-049 |
| R-044 | Page=My Uploads | TC-050 |
| R-049 | Provider=Google | TC-053 |
| R-049 | Provider=Facebook | TC-054 |
| R-049 | Provider=Apple | TC-055 |
| R-057 | State=guest | TC-062 |
| R-057 | State=free | TC-063 |
| R-057 | State=paid | TC-064 |

### Combinations
- Not combined: category, entry, attachment, plan, page, provider, state (each is the page, entry, account or sign-in route a rule holds in; none are settings chosen together, and the attachment type is checked once per entry)
