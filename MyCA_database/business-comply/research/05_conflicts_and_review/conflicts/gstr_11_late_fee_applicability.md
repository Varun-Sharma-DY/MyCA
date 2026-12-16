# Conflict: Whether a late fee/interest applies to GSTR-11 at all

**Status: UNRESOLVED**

**Logged:** 2026-08-27, during `02_extracted_knowledge/gst/gstr_11.md` research.

## The question

Does **any late fee or interest** apply to a UIN holder who files GSTR-11 late — or does GSTR-11's fundamentally different nature (a refund-claiming return involving no tax payment by the filer) mean no late-fee/interest framework applies to it at all, with the only real consequence being delayed access to one's own refund?

## Source A — no late fee/interest applies

Two independent sources state plainly that GSTR-11 carries **no late fee provision** and that **interest provisions do not apply**, reasoning specifically from the fact that GSTR-11 does not involve a tax payment by the filer (the filer is a refund claimant, not a taxpayer with an outstanding liability):
- TaxBuddy ("GSTR 11 Filing: Guide for Taxpayers & Special Entities") — "no penalty for late filing since it's a return for a refund."
- TaxOSmart ("GSTR-11 UNDER GST: COMPLETE GUIDE FOR UIN HOLDERS") — "No specific late fee provision is separately prescribed for GSTR-11 in GST user manuals or return instructions, and since GSTR-11 does not involve tax payment, interest provisions do not apply."

Both sources go on to note that the **practical** consequence of a late GSTR-11 is simply a delay in the UIN holder's own refund processing (since RFD-10 cannot be filed/processed without a corresponding GSTR-11), and potentially increased administrative scrutiny on repeated late filing — not a monetary penalty in the conventional GST sense.

## Source B — a conventional late fee/interest structure applies

One source (Bajaj Finserv Markets, "GSTR 11 - Meaning, Due Date, Format, How to File & Late Fees") and one general cross-form late-fee comparison result cite a **₹200/day (₹100 CGST + ₹100 SGST) late fee** and an **11% annual interest rate** on "outstanding tax owed" for GSTR-11 specifically.

## Nature of the conflict

This is a direct, substantive disagreement, not a current-vs-historical framing difference — both positions are presented as describing the same (current) rule. Source A's reasoning is **internally coherent with GSTR-11's own structure**: a UIN holder filing GSTR-11 is not discharging a tax liability (there is no "outstanding tax owed" by a refund claimant in the way there is for an ordinary taxpayer), which makes Source B's specific framing ("interest... on outstanding tax owed") appear to be a **generic late-fee/interest figure carried over from a different return's description** rather than something derived from GSTR-11's own actual mechanics. However, this reasoning is this research's own inference, not an independently confirmed fact — it was not possible in this pass to confirm definitively whether Source B's figure is simply wrong/copy-pasted from a generic template, or reflects a genuine (if structurally unusual) statutory late-fee provision this research did not otherwise locate.

## Dates

No independent dating distinguishes either position — both were surfaced in searches run on the same day (2026-08-27) with no version/effective-date markers.

## Which source appears newer

Indeterminate.

## Whether an official clarification exists

Not checked in this pass. The authoritative resolution requires checking Section 47 (the general GST late-fee provision) against GSTR-11's own specific statutory/rule framework (Section 25(9)/54, Rule 82) to determine whether Section 47 even applies to a UIN-holder refund return, or a primary CBIC FAQ/circular that addresses this specific point.

## Whether professional verification is required

**Yes, though the practical stakes are unusual.** UIN holders are diplomatic missions, UN bodies, and similar notified entities — not ordinary SME taxpayers this project otherwise focuses on — so this conflict's practical relevance to MyCA's core user base is likely low. It is nonetheless flagged `REQUIRES VERIFICATION` in `02_extracted_knowledge/gst/gstr_11.md` and `02_procedures/gst/GSTR-11.md` rather than asserting either position as settled. Do not encode into `01_applicability/` or `04_rules/` until resolved against primary source text.
