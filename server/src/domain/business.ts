import type pg from 'pg';
import { z } from 'zod';
import type { Ledger } from '../audit/ledger.js';
import { withContext } from '../db.js';
import { HttpError } from '../errors.js';

export const PAN = /^[A-Z]{5}[0-9]{4}[A-Z]$/;
export const GSTIN = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/;
export const TAN = /^[A-Z]{4}[0-9]{5}[A-Z]$/;

const blankToUndefined = (v: unknown) => (typeof v === 'string' && v.trim() === '' ? undefined : v);
const id = (pattern: RegExp, message: string) =>
  z.preprocess(blankToUndefined, z.string().trim().toUpperCase().regex(pattern, message).optional());
const code = (max = 40) => z.preprocess(blankToUndefined, z.string().trim().max(max).optional());

export const registrationsSchema = z.object({
  pan: id(PAN, 'Enter a valid 10-character PAN, for example ABCDE1234F').pipe(z.string('PAN is required')),
  gstin: id(GSTIN, 'Enter a valid 15-character GSTIN'),
  tan: id(TAN, 'Enter a valid TAN, for example ABCD12345E'),
  cin: code(25),
  llpin: code(15),
  epfoCode: code(30),
  esicCode: code(30),
  msmeUdyam: code(30),
  msmeUdyamNumber: code(30),
  professionalTaxNo: code(30),
});

const NATURE = ['MANUFACTURING', 'SERVICE', 'TRADING', 'HYBRID'] as const;
const TURNOVER = ['BELOW_20L', '20L_TO_40L', '40L_TO_1_5CR', '1_5CR_TO_5CR', '5CR_TO_50CR', 'ABOVE_50CR'] as const;
const SOFTWARE = ['TALLY', 'ZOHO_BOOKS', 'QUICKBOOKS', 'EXCEL', 'OTHER'] as const;
export const ENTITY_TYPES = ['PRIVATE_LIMITED', 'PUBLIC_LIMITED', 'LLP', 'SOLE_PROPRIETORSHIP', 'PARTNERSHIP', 'ONE_PERSON_COMPANY', 'SECTION_8'] as const;

const operationsBase = z.object({
  state: z.string().trim().min(1, 'State is required').max(60),
  operatingCities: z.array(z.string().trim().min(1).max(80)).max(50),
  registeredAddress: z.string().trim().min(1, 'Registered address is required').max(400),
  industry: z.string().trim().min(1, 'Industry is required').max(120),
  natureOfBusiness: z.enum(NATURE),
  productsServices: z.array(z.string().trim().min(1).max(120)).max(50),
  hasExportActivity: z.boolean(),
  hasImportActivity: z.boolean(),
});
// Defaults apply on create only; a partial update must not silently reset fields the caller did not send.
export const operationsSchema = operationsBase.extend({
  operatingCities: operationsBase.shape.operatingCities.default([]),
  productsServices: operationsBase.shape.productsServices.default([]),
  hasExportActivity: operationsBase.shape.hasExportActivity.default(false),
  hasImportActivity: operationsBase.shape.hasImportActivity.default(false),
});

export const financialProfileSchema = z.object({
  turnoverRange: z.enum(TURNOVER),
  approxAnnualTurnoverInr: z.number().min(0).max(1e13),
  employeeCount: z.number().int().min(0).max(1_000_000),
  monthlyPayrollInr: z.number().min(0).max(1e12),
  financialYear: z.string().trim().regex(/^\d{4}-\d{4}$/, 'Use the form 2024-2025'),
  accountingSoftware: z.enum(SOFTWARE).optional(),
});

const date = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Use the form YYYY-MM-DD');

export const businessInputSchema = z.object({
  legalName: z.string().trim().min(2, 'Legal name is required').max(200),
  tradeName: z.string().trim().max(200).default(''),
  entityType: z.enum(ENTITY_TYPES),
  incorporationDate: date.optional(),
  registrations: registrationsSchema,
  operations: operationsSchema,
  financialProfile: financialProfileSchema,
});
export type BusinessInput = z.infer<typeof businessInputSchema>;

/** Partial update: only fields that are present are changed; nested objects are merged key by key. */
export const businessPatchSchema = z
  .object({
    legalName: businessInputSchema.shape.legalName,
    tradeName: z.string().trim().max(200),
    entityType: businessInputSchema.shape.entityType,
    incorporationDate: date,
    registrations: registrationsSchema.partial(),
    operations: operationsBase.partial(),
    financialProfile: financialProfileSchema.partial(),
  })
  .partial()
  .refine((v) => Object.keys(v).length > 0, 'Nothing to update');

/** Share of the profile fields that are filled in, and what is still missing. Computed here, not trusted from the client. */
export function profileCompleteness(b: { legalName: string; tradeName: string; incorporationDate?: string | null; registrations: Record<string, unknown>; operations: Record<string, any>; financialProfile: Record<string, any> }) {
  const checks: [boolean, string][] = [
    [!!b.legalName, 'Add the legal name'],
    [!!b.tradeName, 'Add the trade name'],
    [!!b.incorporationDate, 'Add the date of incorporation'],
    [!!b.registrations.pan, 'Add the PAN'],
    [!!b.registrations.gstin, 'Add the GSTIN if the business is GST-registered'],
    [!!b.registrations.tan, 'Add the TAN if the business deducts tax at source'],
    [!!b.operations.registeredAddress, 'Add the registered address'],
    [!!b.operations.state, 'Add the state'],
    [(b.operations.operatingCities?.length ?? 0) > 0, 'Add at least one operating city'],
    [!!b.operations.industry, 'Add the industry'],
    [(b.operations.productsServices?.length ?? 0) > 0, 'Add the main products or services'],
    [!!b.financialProfile.turnoverRange, 'Add the turnover range'],
    [!!b.financialProfile.accountingSoftware, 'Add the accounting software, if any'],
  ];
  const filled = checks.filter(([ok]) => ok).length;
  return { percentage: Math.round((filled / checks.length) * 100), missing: checks.filter(([ok]) => !ok).map(([, m]) => m) };
}

export interface CreatedBusiness {
  id: string;
  legalName: string;
}

/**
 * Creates a business and makes the creator its first owner, in ONE transaction. That is the only way the
 * database accepts a business without an existing owner. The ledger records it in the same transaction.
 */
export async function createBusiness(pool: pg.Pool, ledger: Ledger, user: { id: string; name: string }, input: BusinessInput, businessId?: string): Promise<string> {
  const bid = businessId ?? `biz_${crypto.randomUUID()}`;
  const done = profileCompleteness({ ...input, incorporationDate: input.incorporationDate ?? null });
  await withContext(pool, { userId: user.id, businessId: bid }, async (c) => {
    await c.query(
      `INSERT INTO businesses (id, legal_name, trade_name, entity_type, incorporation_date, registrations, operations, financial_profile,
                               profile_completion_percentage, compliance_health_score, missing_recommendations, created_by)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,0,$10,$11)`,
      [bid, input.legalName, input.tradeName || input.legalName, input.entityType, input.incorporationDate ?? null, input.registrations, input.operations,
       input.financialProfile, done.percentage, JSON.stringify(done.missing), user.id],
    );
    await c.query(
      `INSERT INTO memberships (business_id, user_id, email, full_name, role, status, joined_at)
       SELECT $1, u.id, u.email, u.full_name, 'OWNER', 'ACTIVE', now() FROM users u WHERE u.id = $2`,
      [bid, user.id],
    );
    await c.query(
      `INSERT INTO business_preferences (business_id, data) VALUES ($1, $2)`,
      [bid, { records: { defaultUploadCategory: 'BANK_RECORDS', showSupersededVersions: false }, compliance: { defaultStatusFilter: 'ALL', hideNotApplicable: false, defaultCalendarRange: 'THIS_MONTH' }, privacy: { allowExternalProfessionalAccess: true } }],
    );
    await ledger.append(c, bid, { userId: user.id, name: user.name, role: 'OWNER' }, {
      action: 'PROFILE_UPDATED',
      entity: { type: 'BUSINESS', id: bid, label: input.legalName },
      summary: `Registered the business "${input.legalName}".`,
      context: 'Business registration',
    });
  });
  return bid;
}

/** The onboarding wizard's range answers → numbers the profile stores. Midpoints, because the user gave a range, not a figure. */
const TURNOVER_MIDPOINT: Record<string, number> = {
  BELOW_20L: 1_000_000, '20L_TO_40L': 3_000_000, '40L_TO_1_5CR': 9_500_000, '1_5CR_TO_5CR': 32_500_000, '5CR_TO_50CR': 275_000_000, ABOVE_50CR: 500_000_000,
};
const EMPLOYEE_MIDPOINT: Record<string, number> = { '1-5': 3, '6-20': 13, '21-50': 36, '51-200': 125, '200+': 250 };
// The wizard's initial turnover value is '1CR_TO_5CR', which is not one of the stored ranges; treat it as the nearest one.
const TURNOVER_ALIASES: Record<string, string> = { '1CR_TO_5CR': '1_5CR_TO_5CR' };

function fail(field: string, message: string): never {
  throw new HttpError(422, 'Please check the highlighted fields.', { [field]: message });
}

/**
 * Turns an onboarding draft into a business. Unlike the browser mock, it never invents identifiers or
 * amounts: a missing PAN or legal name is an error, and anything the user did not state stays unstated.
 */
export function draftToBusinessInput(draft: Record<string, any>, userFullName: string): BusinessInput {
  const entityType = draft.entityType as string;
  const clean = (v: unknown) => (typeof v === 'string' && v.trim() ? v.trim() : undefined);
  let raw: Record<string, unknown>;

  if (entityType === 'SALARIED_INDIVIDUAL') {
    const s = draft.salariedProfile ?? {};
    if (!clean(s.pan)) fail('pan', 'PAN is required');
    const name = clean(s.fullName) ?? userFullName;
    raw = {
      legalName: name,
      tradeName: `${name} Tax Portfolio`,
      entityType: 'SOLE_PROPRIETORSHIP',
      incorporationDate: /^\d{4}-\d{2}-\d{2}$/.test(s.dob ?? '') ? s.dob : undefined,
      registrations: { pan: s.pan },
      operations: {
        state: clean(s.state) ?? 'Not stated', operatingCities: clean(s.city) ? [s.city.trim()] : [],
        registeredAddress: [clean(s.city), clean(s.state)].filter(Boolean).join(', ') || 'Not stated',
        industry: 'Salaried employment', natureOfBusiness: 'SERVICE',
        productsServices: clean(s.employerName) ? [`Employment at ${s.employerName.trim()}`] : [],
        hasExportActivity: false, hasImportActivity: false,
      },
      financialProfile: { turnoverRange: 'BELOW_20L', approxAnnualTurnoverInr: 0, employeeCount: 1, monthlyPayrollInr: 0, financialYear: currentFinancialYear() },
    };
  } else {
    const bp = draft.businessProfile ?? {};
    const ids = draft.identifiers ?? {};
    const fs = draft.financialScale ?? {};
    const ap = draft.accountingProfile ?? {};
    if (!clean(bp.legalName)) fail('legalName', 'Legal name is required');
    if (!clean(ids.pan)) fail('pan', 'PAN is required');
    const turnover = TURNOVER_ALIASES[fs.turnoverRange] ?? fs.turnoverRange ?? 'BELOW_20L';
    const software = clean(ap.softwareName);
    const month = String(clean(bp.establishmentMonth) ?? '1').padStart(2, '0');
    const year = clean(bp.establishmentYear);
    raw = {
      legalName: bp.legalName,
      tradeName: clean(bp.tradeName) ?? bp.legalName,
      entityType,
      incorporationDate: year && /^\d{4}$/.test(year) ? `${year}-${/^\d{1,2}$/.test(month) ? month : '01'}-01` : undefined,
      registrations: {
        pan: ids.pan, gstin: ids.gstin, tan: ids.tan, cin: ids.cin, llpin: ids.llpin, msmeUdyam: ids.udyam,
        epfoCode: ids.epfo, esicCode: ids.esic, professionalTaxNo: ids.professionalTax,
      },
      operations: {
        state: clean(bp.state) ?? 'Not stated',
        operatingCities: [clean(bp.city), ...((fs.locations ?? []) as { city?: string }[]).map((l) => clean(l.city))].filter(Boolean),
        registeredAddress: clean(bp.registeredAddress) ?? ([clean(bp.city), clean(bp.state)].filter(Boolean).join(', ') || 'Not stated'),
        industry: clean(bp.industry) ?? 'Not stated',
        natureOfBusiness: bp.businessType === 'MANUFACTURING' ? 'MANUFACTURING' : bp.businessType === 'TRADING' ? 'TRADING' : bp.businessType === 'MANUFACTURING_TRADING' ? 'HYBRID' : 'SERVICE',
        productsServices: clean(bp.primaryProductsServices) ? [bp.primaryProductsServices.trim()] : [],
        hasExportActivity: fs.hasExports === true, hasImportActivity: fs.hasImports === true,
      },
      financialProfile: {
        turnoverRange: turnover,
        approxAnnualTurnoverInr: TURNOVER_MIDPOINT[turnover] ?? 0,
        employeeCount: EMPLOYEE_MIDPOINT[fs.employeeRange] ?? 0,
        monthlyPayrollInr: 0,
        financialYear: currentFinancialYear(),
        accountingSoftware: !software ? undefined : /tally/i.test(software) ? 'TALLY' : /zoho/i.test(software) ? 'ZOHO_BOOKS' : /quick/i.test(software) ? 'QUICKBOOKS' : /excel/i.test(software) ? 'EXCEL' : 'OTHER',
      },
    };
  }
  const parsed = businessInputSchema.safeParse(raw);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const i of parsed.error.issues) fieldErrors[i.path[i.path.length - 1]?.toString() ?? '_'] ??= i.message;
    throw new HttpError(422, 'Please check the highlighted fields.', fieldErrors);
  }
  return parsed.data;
}

/** Indian financial year containing today, written the way the profile stores it: 2024-2025. */
export function currentFinancialYear(now = new Date()): string {
  const start = now.getUTCMonth() >= 3 ? now.getUTCFullYear() : now.getUTCFullYear() - 1;
  return `${start}-${start + 1}`;
}
