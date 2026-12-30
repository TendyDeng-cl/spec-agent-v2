# Fixtures — myedit-biz/launcher-add-pinned-tools-section (web)

No run yet: the test site has no build with this feature (requirements.md header). Fill in when QA confirms a build.

- Environment: MyEdit Biz demo, https://business-demo.myedit.online, English, desktop Chrome at 1440 × 900 unless a row
  sets another width (`scripts/device-web.ts`, `references/run-web.md`).
- Account A: the main signed-in test account (`scripts/web-account.ts list`; the name only, never the address). Starts
  with no pinned tools; rows that pin leave what they pinned listed in the run log so the next row can start clean.
- Account B: a second test account on its own Chrome profile and port, with no pinned tools (TC-033, TC-048).
- Signed out (guest): a Chrome profile with no sign-in, on a build that also carries Launcher Guest Access MB-470 (TC-053, Q-11).
- Baseline: before the first run, record today's order of each category row (Product, Marketing, AI Image, AI Video)
  and today's Popular Tools / Shortcuts card look, so "usual place" and "today's order" can be compared (TC-003, TC-013, TC-015).
- Failure fixtures (Chrome DevTools, by hand or over the DevTools port): Network › Offline or request blocking on the
  pin save request (TC-034 – TC-037), a response override with a server-error status (TC-038, Q-14), throttling with a
  high latency so a save is still pending (TC-039, TC-040, TC-046, TC-047), request blocking on the pins-load request
  (TC-043 – TC-045). The request URLs are read from the Network panel on the build; none is given by the spec.
- Taken-down or removed tool (TC-054, TC-055): no route known; parked until RD gives one (Q-9).
