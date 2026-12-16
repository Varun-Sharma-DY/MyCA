import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { ShieldCheck, FileText, CheckCircle2, AlertTriangle, ArrowLeft, Lock, Database, UserCheck } from 'lucide-react';
import { BrandLogo } from '../../components/common/BrandLogo';
import { SegmentedControl } from '../../components/ui/SegmentedControl';
import { Button } from '../../components/ui/Button';

interface TermsPageProps {
  initialTab?: 'TERMS' | 'PRIVACY';
  onBack?: () => void;
  isMandatoryConsent?: boolean;
  onConsentCompleted?: () => void;
  /** Shown inside the workspace rather than as a full page. */
  embedded?: boolean;
}

export const TermsPage: React.FC<TermsPageProps> = ({ 
  initialTab = 'TERMS', 
  onBack,
  isMandatoryConsent = false,
  onConsentCompleted,
  embedded = false
}) => {
  const { acceptTerms, user } = useAuth();
  const [activeTab, setActiveTab] = useState<'TERMS' | 'PRIVACY'>(initialTab);
  const [hasAgreed, setHasAgreed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [consentError, setConsentError] = useState<string | null>(null);

  const handleAgreeAndContinue = async () => {
    if (!hasAgreed) return;
    setIsSubmitting(true);
    setConsentError(null);
    try {
      await acceptTerms('2025.1', '2025.1');
      if (onConsentCompleted) {
        onConsentCompleted();
      }
    } catch (err: any) {
      setConsentError(err?.message || 'Failed to record legal consent. Please retry.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={`login-canvas ink-surface text-slate-100 px-4 sm:px-6 lg:px-8 ${embedded ? 'rounded-[1.75rem] py-6 sm:py-8' : 'min-h-[100dvh] py-8'}`}>
      <div className="mx-auto max-w-3xl space-y-6">
        
        {/* Navigation Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          {onBack ? (
            <button
              type="button"
              onClick={onBack}
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.05] px-3 text-xs font-semibold text-slate-200 transition-colors hover:bg-white/[0.1] hover:text-white"
            >
              <ArrowLeft size={14} />
              <span>Back</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <BrandLogo size={32} className="rounded-lg" />
              <span className="text-sm font-bold text-white tracking-tight">MyCA Legal & Compliance Center</span>
            </div>
          )}

          {/* Legal Document Switcher */}
          <SegmentedControl
            variant="ink"
            size="sm"
            ariaLabel="Choose document"
            value={activeTab}
            onChange={v => setActiveTab(v)}
            options={[
              { value: 'TERMS', label: 'Terms of Use' },
              { value: 'PRIVACY', label: 'Privacy Policy' }
            ]}
          />
        </div>

        {/* Informative banner for new onboarding users */}
        {isMandatoryConsent && (
          <div className="glass-ink flex items-start gap-3 rounded-2xl p-4 text-[13px] text-slate-200">
            <ShieldCheck size={18} className="shrink-0 text-indigo-400 mt-0.5" />
            <div>
              <p className="font-semibold text-white">Legal Agreement Required</p>
              <p className="mt-0.5 text-slate-300">
                To initiate enterprise statutory tracking and protect your corporate liability, please review and accept the MyCA Terms of Use and Privacy Policy.
              </p>
            </div>
          </div>
        )}

        {/* Document Content Card */}
        <div className="glass-ink rounded-[1.75rem] p-6 sm:p-10 space-y-8 text-slate-200">
          
          {/* Document Header */}
          <div className="border-b border-white/10 pb-6">
            <div className="mb-2 flex items-center gap-2 text-teal-300">
              <ShieldCheck size={18} />
              <span className="font-mono text-xs font-bold uppercase tracking-wider">
                {activeTab === 'TERMS' ? 'Standard Enterprise Agreement' : 'Data Fiduciary & Privacy Architecture'}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-semibold text-white">
              {activeTab === 'TERMS' ? 'Terms of Use & Regulatory Disclaimer' : 'Privacy Policy & DPDP Act 2023 Compliance'}
            </h1>
            <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-slate-400 font-mono">
              <span>Version: <strong>2025.1-PROD</strong></span>
              <span>•</span>
              <span>Effective: <strong>April 1, 2025</strong></span>
              <span>•</span>
              <span>Jurisdiction: <strong>Republic of India</strong></span>
            </div>
          </div>

          {/* ========================================================================= */}
          {/* TAB 1: TERMS OF USE CONTENT */}
          {/* ========================================================================= */}
          {activeTab === 'TERMS' && (
            <div className="space-y-7 text-[13px] leading-relaxed text-slate-300 max-w-[68ch]">
              
              {/* Section 1 */}
              <div className="space-y-2">
                <h2 className="flex items-center gap-2.5 font-sans text-[15px] font-bold text-white">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-teal-400/15 text-[11px] font-mono font-bold text-teal-200 ring-1 ring-teal-300/25">1</span>
                  Software Platform vs. Professional Advisory Disclaimer
                </h2>
                <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs space-y-1.5">
                  <p className="font-semibold text-amber-100">
                    MyCA is an enterprise software platform for regulatory workflow coordination, calendar tracking, and compliance management.
                  </p>
                  <p>
                    The platform does not provide certified legal opinions, formal representations before tax tribunals, or substitute for licensed audit opinions under the Chartered Accountants Act 1949 or Company Secretaries Act 1980.
                  </p>
                </div>
              </div>

              {/* Section 2 */}
              <div className="space-y-2">
                <h2 className="flex items-center gap-2.5 font-sans text-[15px] font-bold text-white">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-teal-400/15 text-[11px] font-mono font-bold text-teal-200 ring-1 ring-teal-300/25">2</span>
                  Statutory Responsibility of Entity & Authorized Signatories
                </h2>
                <p>
                  The legal and statutory responsibility for timeliness, data veracity, accuracy of book records, tax remittances, and timely filing of declarations rests exclusively with the registered business entity and its Board of Directors, Partners, or designated Authorized Signatories.
                </p>
                <p>
                  MyCA provides algorithmic scheduling based on statutory circulars, but shall not be held liable for statutory fines, compounding fees, interest under Section 50 of CGST Act or Sections 234A/B/C of Income-tax Act, or criminal proceedings resulting from delays or inaccurate underlying accounting entries.
                </p>
              </div>

              {/* Section 3 */}
              <div className="space-y-2">
                <h2 className="flex items-center gap-2.5 font-sans text-[15px] font-bold text-white">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-teal-400/15 text-[11px] font-mono font-bold text-teal-200 ring-1 ring-teal-300/25">3</span>
                  Chartered Accountant (CA) & Auditor Sign-Off Mandate
                </h2>
                <p>
                  Specific regulatory obligations—such as Statutory Audits under Section 143 of the Companies Act 2013, Tax Audits under Section 44AB of the Income Tax Act 1961, and Transfer Pricing certifications—mandate statutory verification and digital signing by an independent practicing Chartered Accountant holding a valid Certificate of Practice (COP). MyCA facilitates preparation, staging, and audit trails, but does not provide autonomous professional sign-offs.
                </p>
              </div>

              {/* Section 4 */}
              <div className="space-y-2">
                <h2 className="flex items-center gap-2.5 font-sans text-[15px] font-bold text-white">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-teal-400/15 text-[11px] font-mono font-bold text-teal-200 ring-1 ring-teal-300/25">4</span>
                  Government Portals & Third-Party Network Dependencies
                </h2>
                <p>
                  Automated notifications, challan reconciliations, and filing workflows communicate with external statutory systems (including GSTN Portal, MCA21 V3, Income Tax e-Filing, and EPFO/ESIC gateways). MyCA is not responsible for downtime, maintenance outages, OTP dispatch latency, or portal throttling implemented by government systems.
                </p>
              </div>

              {/* Section 5 */}
              <div className="space-y-2">
                <h2 className="flex items-center gap-2.5 font-sans text-[15px] font-bold text-white">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-teal-400/15 text-[11px] font-mono font-bold text-teal-200 ring-1 ring-teal-300/25">5</span>
                  Workspace Security & User Credentials
                </h2>
                <p>
                  You agree to maintain the security of your authentication credentials, multi-factor authentication devices, and Digital Signature Certificates (DSC). Unauthorized activity originating from verified user credentials shall be deemed authorized by your organization.
                </p>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* TAB 2: PRIVACY POLICY CONTENT */}
          {/* ========================================================================= */}
          {activeTab === 'PRIVACY' && (
            <div className="space-y-7 text-[13px] leading-relaxed text-slate-300 max-w-[68ch]">
              
              {/* Privacy Section 1 */}
              <div className="space-y-2">
                <h2 className="flex items-center gap-2.5 font-sans text-[15px] font-bold text-white">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-teal-400/15 text-[11px] font-mono font-bold text-teal-200 ring-1 ring-teal-300/25">1</span>
                  Digital Personal Data Protection (DPDP) Act 2023 Alignment
                </h2>
                <p>
                  MyCA operates as a Data Processor on behalf of the subscriber organization (the Data Fiduciary). All personal and financial data—including Director PANs, Aadhaar references, employee salary statements, and contact details—is collected strictly for the purpose of executing statutory compliance obligations.
                </p>
              </div>

              {/* Privacy Section 2 */}
              <div className="space-y-2">
                <h2 className="flex items-center gap-2.5 font-sans text-[15px] font-bold text-white">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-teal-400/15 text-[11px] font-mono font-bold text-teal-200 ring-1 ring-teal-300/25">2</span>
                  Data Collected and Lawful Basis
                </h2>
                <ul className="list-disc pl-5 space-y-1">
                  <li><strong>Entity Identifiers:</strong> Company Legal Name, Trade Name, CIN, LLPIN, PAN, TAN, GSTIN, and MSME Udyam details.</li>
                  <li><strong>Financial & Operating Data:</strong> Turnover brackets, state of operations, nature of business activities, and payroll ranges.</li>
                  <li><strong>User Credentials:</strong> Name, professional email, contact telephone, and audit access activity logs.</li>
                </ul>
                <p>
                  Processing is conducted pursuant to the performance of our software agreement and to facilitate compliance with statutory obligations under Indian tax and corporate laws.
                </p>
              </div>

              {/* Privacy Section 3 */}
              <div className="space-y-2">
                <h2 className="flex items-center gap-2.5 font-sans text-[15px] font-bold text-white">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-teal-400/15 text-[11px] font-mono font-bold text-teal-200 ring-1 ring-teal-300/25">3</span>
                  Cryptographic Security & Data Storage
                </h2>
                <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-700 space-y-2">
                  <div className="flex items-center gap-2 text-indigo-400 font-semibold">
                    <Lock size={14} />
                    <span>Multi-Tier Cryptographic Protection</span>
                  </div>
                  <p>
                    All statutory records, financial registers, and KYC identity documents are encrypted in transit using TLS 1.3 protocols and encrypted at rest utilizing AES-256 standard encryption keys. Production data is stored within ISO 27001 certified cloud facilities situated within the territory of India.
                  </p>
                </div>
              </div>

              {/* Privacy Section 4 */}
              <div className="space-y-2">
                <h2 className="flex items-center gap-2.5 font-sans text-[15px] font-bold text-white">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-teal-400/15 text-[11px] font-mono font-bold text-teal-200 ring-1 ring-teal-300/25">4</span>
                  No Commercial Exploitation of Business Data
                </h2>
                <p>
                  MyCA does not monetize, broker, sell, or rent your corporate or individual financial records to third-party ad networks, credit evaluators, or financial sponsors. Your records are never utilized to train generic public artificial intelligence models without explicit, written agreement.
                </p>
              </div>

              {/* Privacy Section 5 */}
              <div className="space-y-2">
                <h2 className="flex items-center gap-2.5 font-sans text-[15px] font-bold text-white">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-teal-400/15 text-[11px] font-mono font-bold text-teal-200 ring-1 ring-teal-300/25">5</span>
                  Data Retention & Grievance Redressal
                </h2>
                <p>
                  In accordance with Rule 3 of the Information Technology (Intermediary Guidelines) Rules and the DPDP Act 2023, you may request data deletion or port your compliance records upon workspace termination. For privacy inquiries or grievances, contact our designated Grievance Officer at <code className="text-indigo-300">grievance@myca.in</code>.
                </p>
              </div>
            </div>
          )}

          {/* Mandatory consent: pinned to the bottom so the decision is always within reach */}
          {isMandatoryConsent && (
            <div className="sticky bottom-3 -mx-3 sm:-mx-6 rounded-2xl border border-white/10 bg-slate-950/80 p-4 shadow-[0_20px_40px_-20px_rgb(0_0_0/0.8)] backdrop-blur-xl sm:p-5">
              {consentError && (
                <div className="mb-4 rounded-xl border border-rose-400/30 bg-rose-500/10 p-3 text-xs text-rose-200" role="alert">
                  {consentError} Your answer has not been recorded yet.
                </div>
              )}

              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <label className="flex cursor-pointer select-none items-start gap-3 text-[13px] text-slate-200">
                  <input
                    type="checkbox"
                    checked={hasAgreed}
                    onChange={e => setHasAgreed(e.target.checked)}
                    className="mt-0.5 h-4 w-4 shrink-0 accent-teal-500"
                  />
                  <span>
                    I agree to the MyCA <strong className="text-white">Terms of Use</strong> and <strong className="text-white">Privacy Policy</strong>, acknowledging software limitations and statutory filing obligations.
                  </span>
                </label>

                <Button
                  variant="primary"
                  size="lg"
                  disabled={!hasAgreed}
                  disabledReason="Tick the agreement box first."
                  status={isSubmitting ? 'pending' : 'idle'}
                  pendingLabel="Recording your agreement…"
                  onClick={handleAgreeAndContinue}
                  className="w-full sm:w-auto"
                >
                  Agree &amp; continue
                </Button>
              </div>
            </div>
          )}

          {/* Non-mandatory viewing mode footer */}
          {!isMandatoryConsent && (
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4 text-xs text-slate-400">
              <span className="flex items-center gap-1.5 text-teal-300">
                <CheckCircle2 size={14} />
                <span>Consent Version 2025.1 Active</span>
              </span>
              <span>MyCA Technologies India Pvt Ltd</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
