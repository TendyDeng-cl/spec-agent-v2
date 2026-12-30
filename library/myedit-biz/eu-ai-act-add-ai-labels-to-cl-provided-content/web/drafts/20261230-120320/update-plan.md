# Update plan — myedit-biz/eu-ai-act-add-ai-labels-to-cl-provided-content / web: new table → draft 20261230-120320

New table (no approved version). Spec: Knowledge Center text, version 3da0cf7, `ready_for_rd` (no note needed on
status). 19 requirements (6 not testable in this table), 23 rows (TC-001 – TC-023, all `new`), 6 Open questions.
The rows wait for a test-site build with the feature (REQ-001).

## Not added (value check)
- R-006 phone SEO pages, phone pricing page, phone homepage: park — outside this desktop Chrome table; whether a phone-browser table or Chrome device mode covers them is Q-5.
- R-014 tap to show / tap again or elsewhere to close on phones: park — same as R-006 (Q-5).
- R-017 tooltip translated into every supported language, R-018 「AI」 not translated: park — MUI is not part of this draft; the spec gives neither the language list nor the translations (Q-4).
- R-010 the label's look per the UI design: park — the UI design is not delivered (Design pending, Q-3); TC-001 keeps a screenshot for the later design check.
- Regression rows from known eBugs: none — `list_ebugs` was refused in this session (`mcp-checkpoints.md`); to be read before the first run.
- One full table per page type: merge — each page type other than the Launcher gets a UI pass (label and hover/mouse off; click, Tab and Esc) instead of the Launcher's six separate rows; the behaviour is the same rule on every page.
- TC-023 (region) is kept but parked: needs a VPN or proxy fixture (`needs: region fixture`, Blocked as test-data until there is one).

## PM-only rows
- TC-001 – TC-023 (PM text spec 3da0cf7): no Design frame yet (Design pending, owner Mini); each row is re-checked against the UI design when it arrives.

## Questions for PM
- Q-1 SEO Team: homepage and SEO pages in the same release (TC-016 – TC-019).
- Q-2 Designer: the label in the Global Search left-menu design (TC-008).
- Q-3 Designer: the label's and tooltip's look (TC-001).
- Q-4 PM: supported languages and tooltip translations (no row; MUI).
- Q-6 PM: the desktop pricing page (TC-020, TC-021).

## Questions for you
- Q-5 QA: whether the phone rules get a phone-browser table (no row here).
