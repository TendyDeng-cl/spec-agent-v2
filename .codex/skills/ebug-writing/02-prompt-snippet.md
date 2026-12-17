After the .docx report is delivered, also do the following.

STEP 1 - Record the build, then keep the evidence.

    Before you touch the product, read version.json for the site under test and write it
    into the screenshot folder as build-info.json:
      { "feature": ..., "product": ..., "site": ..., "raw": "MyEdit-5.8.0-08210842",
        "version": "5.8.0", "buildNo": "08210842", "capturedAt": "<local time>" }
    This is the build the bug was observed on. You will need it at filing time.

Save every screenshot you took as a raw file under
  C:/Users/JackCY_Lee/Documents/探索性測試/測試截圖/<FeatureName>_<YYYYMMDD>/
named <IssueId>_<short-slug>.png (for example I-01_home_nav_no_entry.png).
The .docx is still the primary deliverable, but these raw files are required later
as eBug attachments, so do not delete them. This overrides any earlier instruction
that says the .docx is the only deliverable.

STEP 2 - Stop and hand me the report.
Do not create any eBug yet. I will fill in the QA Comment column myself.

STEP 3 - Only after I tell you the QA Comment pass is done.
Convert every issue that is NOT marked "False alarm" into eBug format using
  ebug-format-template.md
then file them with the create-ebug skill (draft only).

  STEP 3a - identify the product and read the build number.

    MyEdit (consumer): https://demo.myedit.online/version.json
    MyEdit Biz       : https://business-demo.myedit.online/version.json

    Split the returned string on dashes. Take the LAST segment as buildNo and the
    SECOND TO LAST as version. Consumer returns "MyEdit-5.8.0-08210842", so a
    left-of-dash rule would wrongly give "MyEdit".

    buildNo MUST be the build the bug was observed on - read it from build-info.json in
    the screenshot folder, NOT from a fresh fetch. Still fetch the current value, but only
    to detect drift:
      same      -> fill in the recorded value.
      different -> still fill in the RECORDED value, and add one line to the Note:
                   "Found on build 08210842, current build is 08271028."
    Builds move fast - this site went 08210842 on Aug 21 to 08271028 on Aug 27, and Biz
    moved within a single day. Filing with the build of the day points RD at a build that
    did not exist when the bug was found.
    If there is no build-info.json, STOP and ask me for the build. Never substitute today. Always fetch buildNo fresh.

    Compare the version against the pinned values below.
      MATCHES  -> use the pinned values as-is.
      CHANGED  -> STOP. Do not guess or derive. Tell me, show old vs new, and ask me
                  for the new project / templateId / version / releaseLabel.

  eBug target

    Stable per product:
      MyEdit        product "MyEdit"      productId 274
      MyEdit Biz    product "MyEdit Biz"  productId 285

    Release-bound, pinned (expires when the version changes):
      MyEdit 5.8.0   project "(23252) MyEdit 5.8.0 (2026 August)"
                     templateId 23252   releaseLabel "2026 August"
      Biz 1.8.0      project "(23253) MyEdit_Biz 1.8.0 (2026 Augest)"
                     templateId 23253   releaseLabel "2026 August"

    featureName is the feature under test.

    Form field codes drift per template. 23253 has been probed; 23252 has NOT -
    probe the form before filling it the first time, do not reuse 23253 codes.

    Any product other than the two above: STOP and ask me.

  Short Description (follow the real corpus, see the template file):
    <Product> <version> - [AIFound][ContentTag]<Feature>(<Sub-feature>): <problem statement>
    Version goes before the dash. For a bug found by exploratory testing, [AIFound] is
    ALWAYS the first tag - and that tag is ONLY for exploratory testing, never for spec
    conformance or regression work. Do NOT use [Agent Filed]. Add a content tag after
    [AIFound] when one applies: [UI], [UX], [Quality], [Performance], [Side Effect],
    [8 Langs], [Strapi], [SEO], [Spec Update]. Reuse existing tags, do not invent new
    ones. If no content tag fits, [AIFound] alone is correct. Produce exactly one short
    description, no Alternatives.
    Example: MyEdit 5.8.0 - [AIFound][Quality]Reflection Removal: Output size differs between the tool page and Photo Editor

  Body layout:
    Repro Steps: / Result: / Expect Result: / Note: are separated by ONE BLANK LINE
    each. For Result:, Expect Result: and Note:, the content starts on the NEXT LINE
    after the label - never on the same line as the colon.
    Result ends with " (ref to attachment)".

  Note section:
    Always end the Note with <GPT Reviewed> on its own final line, no trailing period.

  Two fields that are easy to miss - both are REQUIRED:
    Bug Source  select[name="BugType"]  -> QA        (shown as "Bug Source", not Bug Type;
                                                       do NOT put RD here - RD belongs in BugBelong)
    TRCode      input[name="pTRCode"]   -> look it up yourself in the TR module:
                https://ecl.cyberlink.com/TR/TRForm/TRQueryTask.asp
                ProductID 274 (MyEdit) / 285 (Biz), then TemplateID = the TR project id.
                The TR project id is NOT the eBug templateId: MyEdit 5.8.0 (2026 August)
                is 23251 in TR but 23252 in eBug.
                WIDEN QueryDateFrom / QueryDateTo to the whole year - the default is the
                current month only and TRs are usually created earlier, so you get nothing.
                Results appear in the QueryTR frame, not the main document.
                Known: MyEdit 5.8.0 (2026 August) -> TR260720-002.
                If you get more than one hit, or none, stop and ask me.
    Both sit in the same table row as the huge OwnerID select. Exclude OwnerID by FIELD, never by
    row, or you will silently drop these two.

  Severity - set the f754106 radio (default is 5 = N/A, you MUST change it):
    Critical -> Fix Now    (value 1)
    Major    -> Must Fix   (value 2)
    Minor    -> Better Fix (value 3)
    Cosmetic -> No matter  (value 4)
    Leave Priority(RD) (f754108) at its default 5 = N/A.

  Spec evidence:
    Exploratory testing has no spec document. Generate Spec_source_<slug>.txt from the
    "expected result" text of each issue and upload it as the spec attachment.

  Publish:
    Draft only. Fill every field and upload the attachments, then STOP before clicking
    Create eBug. Keep the tab open and tell me what you filled in.
