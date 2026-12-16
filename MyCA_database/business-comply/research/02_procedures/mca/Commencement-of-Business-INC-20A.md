# MCA Commencement of Business (INC-20A)

Built from `../../02_extracted_knowledge/mca/commencement_of_business_inc20a.md` using `../PROCEDURE_RESEARCH_TEMPLATE.md` / `../PROCEDURE_SCHEMA.md`. Extensions: `Data Source Mapping`, `MyCA Applicability Connection`.

## Procedure Metadata

- **Procedure ID:** PROC-MCA-019 (new)
- **Procedure name:** Commencement of Business (INC-20A)
- **Compliance category:** MCA (Companies)
- **Authority:** Ministry of Corporate Affairs (MCA) / Registrar of Companies (ROC).

## WHAT / WHY

A one-time declaration under Section 10A confirming subscribers have paid for their shares, required before a company with share capital (incorporated on/after 2 November 2018) may legally commence business or borrow — filed within 180 days of incorporation.

## WHEN (Trigger)

Incorporation of a company with share capital, on/after 2 November 2018 — a 180-day countdown starting from that date.

## WHAT INFORMATION IS REQUIRED

Confirmation that all subscriber share money has been received; bank account details matching the MOA subscriber names.

## WHAT DOCUMENTS ARE REQUIRED

INC-20A; bank statement evidencing receipt of subscriber share money into the company's own account.

## HOW — Step-by-Step

1. Ensure all subscribers have paid the value of shares they agreed to take, into the **company's own bank account** (not a personal account).
2. Confirm the account holder name matches the MOA subscriber names, to survive MCA V3's cross-validation.
3. File INC-20A within **180 days** of incorporation.
4. Confirm STP auto-approval (2–5 working days).

## WHERE

MCA V3 portal (mca.gov.in), STP mode.

## WHAT HAPPENS AFTER

The company may legally commence business and exercise borrowing powers.

## WHAT IF SOMETHING GOES WRONG

- **Bank-statement mismatch**: resubmission required.
- **Missed the 180-day deadline**: ₹50,000 on the company, ₹1,000/day per officer (capped ₹1,00,000/officer) — confirmed by a real ₹2.5 lakh adjudication precedent.
- **Prolonged non-filing**: the Registrar may initiate removal of the company's name (`Strike-Off-STK-2.md`), a consequence beyond the monetary penalty.

## WHEN PROFESSIONAL JUDGMENT IS REQUIRED

- Resolving bank-account/subscriber-name mismatches.
- Assessing exposure once the deadline has passed.
- Applicability for companies without share capital.

## Data Source Mapping

| Required information | Classification | Notes |
|---|---|---|
| 180-day deadline tracking | AUTOMATABLE | Given the incorporation date — a natural chained output of `Company-Incorporation-Post-Incorporation-Compliance.md`. |
| Bank-statement-to-MOA-subscriber name match | AUTOMATABLE, given both documents | A deterministic string/data match, though the portal's own validation logic is a black box MyCA cannot fully replicate. |
| Penalty computation for late filing | AUTOMATABLE | Given the actual filing date. |

## MyCA Applicability Connection

### Applicability level

**Entity-level, one-time, immediately chained from incorporation** — the clearest example in this domain of a deadline that should be auto-scheduled the moment its trigger event (`Company-Incorporation-Post-Incorporation-Compliance.md`) is recorded, rather than requiring separate user input.

### Genuine gaps discovered

1. **No structure chains this deadline automatically from the incorporation date** — it should fire the moment incorporation is recorded, not wait for a user to ask about it.
2. **No structure verifies fund-separation** (company account vs. founder's personal account) before the filing is attempted, despite this being the most common real-world rejection cause identified.
3. **No structure links sustained INC-20A non-compliance to strike-off risk** as an escalating consequence chain.

## Sources

`../../01_raw_sources/mca/commencement_of_business_inc20a/SOURCES.md` (11 sources: 6 official/T1–T2, 5 secondary T3–T5).

## Verification Status

**SUPPORTED — NOT SOURCE VERIFIED.** No conflict logged. See extracted-knowledge Open Questions (5 items).

## Last Verified

- **Last verified date:** 2026-09-13 (initial draft research date — not a verification pass).
- **Source publication/update date:** Applies to companies incorporated on/after 2 November 2018; MCA V2 discontinued 18 June 2025.
