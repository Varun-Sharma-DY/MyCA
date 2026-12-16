# Conflict: Effective date of GSTR-3B "hard-locking" of auto-populated outward-liability fields

**Status: UNRESOLVED**

**Logged:** 2026-08-21, during `02_extracted_knowledge/gst/gstr_3b.md` research.

## The question

From which tax period did the auto-populated outward-supply liability fields in GSTR-3B (Tables 3.1/3.2, sourced from GSTR-1/IFF/GSTR-1A) become non-editable ("hard-locked")?

## Source A

Multiple T4 sources (Lexology, ClearTax, IndiaFilings, GO4GST, Binary Semantics, CashFlo), all citing a GSTN advisory dated **7 June 2025**, state that hard-locking of Table 3.1/3.2 outward liability applies **from the July 2025 tax period** onward.
- [Lexology — Hard-locking GSTR-3B: A new compliance milestone (T4)](https://www.lexology.com/library/detail.aspx?g=1ef254e9-3fdc-417f-9177-55ee8ee88d24)
- [ClearTax — Hard-Locking of Auto Populated in GSTR-3B (T4)](https://cleartax.in/s/hard-locking-in-gstr-3b)
- [taxreply.com — hosting/quoting the GSTN Advisory text (T4, quoting a T2 advisory)](https://taxreply.com/gst/GSTN_Advisory_-_Hard_Locking__Non-editable__Auto-populated_liability_in_GSTR-3B_from_July_2025-1563.html)

## Source B

One source (SAG Infotech, dated 8 December 2025) specifically describes **Table 3.2** (inter-state supplies to unregistered persons, composition taxpayers, and UIN holders) becoming non-editable **"from November 2025."** A separate search result snippet (via a ClearTax-adjacent aggregator) referenced Table 3.2 auto-population becoming non-editable **"starting from April 2025."**
- [SAG Infotech — GSTR-3B Table 3.2 to Become Non-Editable from Nov 2025 (T4/T5)](https://saginfotech.wordpress.com/2025/12/08/gstn-advisory-gstr-3b-table-3-2-non-editable-nov-2025/)
- Table-3.2-specific "April 2025" reference surfaced only as a secondary aggregator snippet during research; the specific source URL was not independently re-opened to confirm wording.

## Nature of the conflict

At least three different dates have been associated with hard-locking in the material gathered: **April 2025** (Table 3.2 specifically, per one aggregator), **July 2025** (Tables 3.1/3.2 broadly, per the GSTN's own 7 June 2025 advisory as quoted by multiple independent T4 sources), and **November 2025** (Table 3.2 specifically, per SAG Infotech). These may not be a true three-way contradiction — it's plausible the rollout happened in phases (e.g., an initial partial lock on Table 3.2 earlier, followed by the broader Table 3.1/3.2 lock from July 2025 per the GSTN's own advisory, with SAG Infotech's "November 2025" referring to yet a further tightening or a delayed/re-announced implementation date) — but this has **not been confirmed**, and no single source in this research pass reconciled all three dates against each other.

## Dates

- GSTN Advisory cited by the "July 2025" cluster of sources: dated 7 June 2025 (announcing the July 2025 tax-period effective date).
- SAG Infotech's "November 2025" claim: article dated 8 December 2025 (after the claimed effective date, so not itself forward-looking speculation).
- "April 2025" reference: exact source/date not independently re-verified.

## Which source appears newer

The SAG Infotech article (8 December 2025) is the most recently published of the three, which could mean it reflects a later, more accurate, or amended timeline — or could simply mean it is describing a distinct, narrower change (Table 3.2 only) layered on top of the earlier July 2025 change to Tables 3.1/3.2 broadly. Not resolved.

## Whether an official clarification exists

Not checked in this pass. The authoritative source is the GSTN advisory itself (and any subsequent GSTN advisories updating it) — these should be pulled directly from the GST Portal's advisory/news section, not from secondary summaries, to resolve this.

## Whether professional verification is required

Yes. This is an operationally significant fact for any business filing GSTR-3B today (2026-08-21) — a business needs to know definitively whether its outward-liability figures are currently editable or must be corrected via GSTR-1A before filing. Flagged `REQUIRES VERIFICATION` in `02_extracted_knowledge/gst/gstr_3b.md` and `02_procedures/gst/GSTR-3B.md` rather than asserting a single date as settled.
