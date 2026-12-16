import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { PageHeader, MetaChip } from '../../components/ui/PageHeader';
import { SegmentedControl } from '../../components/ui/SegmentedControl';
import { Button } from '../../components/ui/Button';
import { useViewState } from '../../hooks/useViewState';
import { useToast } from '../../components/ui/Toast';
import { isValidGstin, GSTIN_LENGTH } from '../../utils/validation';
import { useBusiness } from '../../context/BusinessContext';
import { usePermissions } from '../../context/PermissionContext';
import { maskIdentifier } from '../../services/accessControl';
import { ProfileCompletionCard } from '../../components/business/ProfileCompletionCard';
import { DataCompletenessPanel } from '../../components/compliance/DataCompletenessPanel';
import { EvidenceModal } from '../../components/compliance/EvidenceModal';
import { AccountingSoftwareView } from '../../components/integrations/AccountingSoftwareView';
import { getDataGaps, getEvidenceForDataGap } from '../../services/complianceEngine';
import { DataGap, EvidenceBasis } from '../../types';
import {
  Building2,
  MapPin,
  Receipt,
  DollarSign,
  Users,
  Layers,
  CheckCircle2,
  AlertTriangle,
  Edit2,
  Save,
  Check,
  Building,
  X
} from 'lucide-react';

type ProfileTab = 'IDENTITY' | 'OPERATIONS' | 'TAX' | 'FINANCIAL' | 'MEMBERS' | 'INTEGRATIONS';

export const BusinessProfilePage: React.FC = () => {
  const { activeBusiness, updateBusinessProfile } = useBusiness();
  const { can, roleLabel } = usePermissions();
  const canEdit = can('business.edit_profile');
  const show = (v?: string) => (can('business.view_identifiers') ? v : maskIdentifier(v));
  const [activeTab, setActiveTab] = useViewState<ProfileTab>(`profile.tab:${activeBusiness?.id ?? 'none'}`, 'IDENTITY');
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const reduce = useReducedMotion();
  const { notify } = useToast();
  const [evidence, setEvidence] = useState<EvidenceBasis | null>(null);

  // Editable local state
  const [tradeName, setTradeName] = useState(activeBusiness?.tradeName || '');
  const [employeeCount, setEmployeeCount] = useState(String(activeBusiness?.financialProfile.employeeCount || 35));
  const [registeredAddress, setRegisteredAddress] = useState(activeBusiness?.operations.registeredAddress || '');
  const [gstin, setGstin] = useState(activeBusiness?.registrations.gstin || '');
  const [tan, setTan] = useState(activeBusiness?.registrations.tan || '');
  const [cin, setCin] = useState(activeBusiness?.registrations.cin || '');
  const [llpin, setLlpin] = useState(activeBusiness?.registrations.llpin || '');
  const [epfoCode, setEpfoCode] = useState(activeBusiness?.registrations.epfoCode || '');
  const [esicCode, setEsicCode] = useState(activeBusiness?.registrations.esicCode || '');
  const [professionalTaxNo, setProfessionalTaxNo] = useState(activeBusiness?.registrations.professionalTaxNo || '');
  const [msmeUdyam, setMsmeUdyam] = useState(activeBusiness?.registrations.msmeUdyam || '');

  if (!activeBusiness) return null;

  const dataGaps = getDataGaps(activeBusiness);
  const blockingGaps = dataGaps.filter(g => g.impact !== 'IMPROVES_ACCURACY');
  const gapByField = (fieldKey: string): DataGap | undefined => dataGaps.find(g => g.fieldKey === fieldKey);

  // Same rules the onboarding wizard applies, checked as you type.
  const gstinError = gstin.trim() && !isValidGstin(gstin) ? `A GSTIN has exactly ${GSTIN_LENGTH} characters — this one has ${gstin.trim().length}.` : undefined;
  const employeeError = employeeCount.trim() !== '' && !/^[0-9]+$/.test(employeeCount.trim()) ? 'Enter a whole number of employees, for example 35.' : undefined;
  const blockingReason = gstinError ? 'Fix the GSTIN on the Tax & Registrations tab to save.' : employeeError ? 'Fix the employee count on the Financial Snapshot tab to save.' : undefined;

  const resetEdits = () => {
    setTradeName(activeBusiness.tradeName || '');
    setEmployeeCount(String(activeBusiness.financialProfile.employeeCount ?? ''));
    setRegisteredAddress(activeBusiness.operations.registeredAddress || '');
    setGstin(activeBusiness.registrations.gstin || '');
    setTan(activeBusiness.registrations.tan || '');
    setCin(activeBusiness.registrations.cin || '');
    setLlpin(activeBusiness.registrations.llpin || '');
    setEpfoCode(activeBusiness.registrations.epfoCode || '');
    setEsicCode(activeBusiness.registrations.esicCode || '');
    setProfessionalTaxNo(activeBusiness.registrations.professionalTaxNo || '');
    setMsmeUdyam(activeBusiness.registrations.msmeUdyam || '');
    setSaveError(null);
    setIsEditing(false);
  };

  const handleSave = async () => {
    if (blockingReason) return;
    setIsSaving(true);
    setSaveError(null);
    try {
      await updateBusinessProfile({
        tradeName,
        operations: {
          ...activeBusiness.operations,
          registeredAddress
        },
        financialProfile: {
          ...activeBusiness.financialProfile,
          employeeCount: parseInt(employeeCount) || activeBusiness.financialProfile.employeeCount
        },
        registrations: {
          ...activeBusiness.registrations,
          gstin: gstin.trim() || undefined,
          tan: tan.trim() || undefined,
          cin: cin.trim() || undefined,
          llpin: llpin.trim() || undefined,
          epfoCode: epfoCode.trim() || undefined,
          esicCode: esicCode.trim() || undefined,
          professionalTaxNo: professionalTaxNo.trim() || undefined,
          msmeUdyam: msmeUdyam.trim() || undefined
        }
      });
      setIsEditing(false);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
      notify({ title: 'Business profile saved', description: 'Your obligations and deadlines have been recalculated from the updated details.' });
    } catch (e) {
      setSaveError((e as Error)?.message || 'The profile could not be saved.');
    } finally {
      setIsSaving(false);
    }
  };

  const tabs = [
    { id: 'IDENTITY', label: 'Identity & Entity', icon: Building2 },
    { id: 'OPERATIONS', label: 'Operations & Sites', icon: MapPin },
    { id: 'TAX', label: 'Tax & Registrations', icon: Receipt },
    { id: 'FINANCIAL', label: 'Financial Snapshot', icon: DollarSign },
    { id: 'MEMBERS', label: 'Roles & Access (RBAC)', icon: Users },
    { id: 'INTEGRATIONS', label: 'Accounting ERP', icon: Layers },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Business profile"
        eyebrowIcon={<Building2 size={13} />}
        meta={<MetaChip mono title="Internal business identifier">ID {activeBusiness.id}</MetaChip>}
        title={activeBusiness.legalName}
        description="The registered details that decide which obligations apply to you and when they are due. Changes recalculate your compliance calendar."
        actions={
          isEditing ? (
            <>
              <Button variant="ghost" leadingIcon={<X size={15} aria-hidden="true" />} onClick={resetEdits} disabled={isSaving}>Cancel</Button>
              <Button
                variant="primary"
                leadingIcon={<Save size={15} aria-hidden="true" />}
                onClick={handleSave}
                status={isSaving ? 'pending' : 'idle'}
                pendingLabel="Saving & recalculating…"
                disabled={!!blockingReason}
                disabledReason={blockingReason}
              >
                Save business details
              </Button>
            </>
          ) : !canEdit ? (
            <span className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-white/70 px-3 text-xs font-semibold text-slate-600 ring-1 ring-slate-900/[0.08]" title={`Editing the business profile is not available for your role (${roleLabel}).`}>
              View only · {roleLabel}
            </span>
          ) : (
            <>
              <AnimatePresence>
                {saveSuccess && (
                  <motion.span
                    initial={{ opacity: 0, scale: 0.9, filter: 'blur(4px)' }}
                    animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                    exit={{ opacity: 0 }}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-teal-50 px-3 py-2 text-xs font-semibold text-teal-800 ring-1 ring-teal-200"
                    role="status"
                  >
                    <Check size={13} aria-hidden="true" /> Saved &amp; recalculated
                  </motion.span>
                )}
              </AnimatePresence>
              <Button variant="secondary" leadingIcon={<Edit2 size={14} aria-hidden="true" />} onClick={() => setIsEditing(true)}>
                Edit Attributes
              </Button>
            </>
          )
        }
      />

      {saveError && (
        <p role="alert" className="rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-800 ring-1 ring-rose-200">
          {saveError} Your edits are still here — try saving again.
        </p>
      )}

      {/* Profile Completion Recommendation */}
      <ProfileCompletionCard
        business={activeBusiness}
        onCompleteProfile={() => setActiveTab('TAX')}
      />

      {/* Data Completeness — exactly what's missing, why it's needed, fixable right here */}
      {blockingGaps.length > 0 && (
        <DataCompletenessPanel
          gaps={blockingGaps}
          onProvideInformation={() => { setActiveTab('TAX'); setIsEditing(true); }}
          onViewBasis={gap => setEvidence(getEvidenceForDataGap(gap, activeBusiness))}
        />
      )}

      {/* Tabs */}
      <SegmentedControl<ProfileTab>
        variant="underline"
        ariaLabel="Business profile sections"
        idPrefix="profile"
        value={activeTab}
        onChange={setActiveTab}
        options={tabs.map(t => {
          const Icon = t.icon;
          const hasError = (t.id === 'TAX' && !!gstinError) || (t.id === 'FINANCIAL' && !!employeeError);
          return { value: t.id as ProfileTab, label: t.label, icon: <Icon size={15} aria-hidden="true" />, count: hasError ? 1 : undefined, countTone: 'danger' as const };
        })}
      />

      {/* Tab panels */}
      <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={activeTab}
        id="profile-panel"
        role="tabpanel"
        aria-labelledby={`profile-tab-${activeTab}`}
        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0, transition: { duration: 0.18, ease: [0.22, 1, 0.36, 1] } }}
        exit={{ opacity: 0, transition: { duration: 0.1 } }}
        className={activeTab === 'INTEGRATIONS' ? '' : 'glass rounded-2xl p-5 sm:p-6'}
      >
        {/* IDENTITY */}
        {activeTab === 'IDENTITY' && (
          <div className="space-y-4 text-xs">
            <h3 className="border-b border-slate-900/[0.06] pb-3 text-base font-semibold text-slate-900">
              Corporate Legal Identity
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <span className="text-slate-500 block mb-1">Legal Registered Name:</span>
                <p className="font-bold text-slate-900 text-sm">{activeBusiness.legalName}</p>
              </div>

              <div>
                {isEditing ? <label htmlFor="bp-trade-name" className="text-slate-600 font-semibold block mb-1">Trade / Brand Name</label> : <span className="text-slate-500 block mb-1">Trade / Brand Name:</span>}
                {isEditing ? (
                  <input
                    id="bp-trade-name"
                    type="text"
                    value={tradeName}
                    onChange={e => setTradeName(e.target.value)}
                    className="h-10 w-full rounded-xl border border-slate-300 bg-white px-3 text-[13px]"
                  />
                ) : (
                  <p className="font-semibold text-slate-800">{activeBusiness.tradeName || activeBusiness.legalName}</p>
                )}
              </div>

              <div>
                <span className="text-slate-500 block mb-1">Entity Structure:</span>
                <p className="font-semibold text-indigo-700 uppercase font-mono">
                  {activeBusiness.entityType.replace('_', ' ')}
                </p>
              </div>

              <div>
                <span className="text-slate-500 block mb-1">Date of Incorporation:</span>
                <p className="font-semibold text-slate-800 font-mono">
                  {activeBusiness.incorporationDate}
                </p>
              </div>

              <div>
                <span className="text-slate-500 block mb-1">Corporate Identity Number (CIN):</span>
                <p className="font-mono font-semibold text-slate-800 bg-slate-50 px-2 py-1 rounded border border-slate-200 w-fit">
                  {activeBusiness.registrations.cin ? show(activeBusiness.registrations.cin) : 'Not applicable (LLP / Firm)'}
                </p>
              </div>

              <div>
                <span className="text-slate-500 block mb-1">Permanent Account Number (PAN):</span>
                <p className="font-mono font-semibold text-slate-800 bg-slate-50 px-2 py-1 rounded border border-slate-200 w-fit">
                  {show(activeBusiness.registrations.pan)}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* OPERATIONS */}
        {activeTab === 'OPERATIONS' && (
          <div className="space-y-4 text-xs">
            <h3 className="border-b border-slate-900/[0.06] pb-3 text-base font-semibold text-slate-900">
              Operational Footprint & Industry Classification
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <span className="text-slate-500 block mb-1">Registered State:</span>
                <p className="font-semibold text-slate-800">{activeBusiness.operations.state}</p>
              </div>

              <div>
                <span className="text-slate-500 block mb-1">Industry Vertical:</span>
                <p className="font-semibold text-slate-800">{activeBusiness.operations.industry}</p>
              </div>

              <div className="sm:col-span-2">
                {isEditing ? <label htmlFor="bp-address" className="text-slate-600 font-semibold block mb-1">Registered Office Address</label> : <span className="text-slate-500 block mb-1">Registered Office Address:</span>}
                {isEditing ? (
                  <textarea
                    id="bp-address"
                    rows={2}
                    value={registeredAddress}
                    onChange={e => setRegisteredAddress(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-[13px]"
                  />
                ) : (
                  <p className="font-semibold text-slate-800">{activeBusiness.operations.registeredAddress}</p>
                )}
              </div>

              <div>
                <span className="text-slate-500 block mb-1">Cross-Border Export Activity:</span>
                <span className="font-semibold text-emerald-700">
                  {activeBusiness.operations.hasExportActivity ? 'Active (LUT / FEMA soft filings enabled)' : 'None'}
                </span>
              </div>

              <div>
                <span className="text-slate-500 block mb-1">Import Activity:</span>
                <span className="font-semibold text-slate-700">
                  {activeBusiness.operations.hasImportActivity ? 'Active' : 'No import activity recorded'}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* TAX */}
        {activeTab === 'TAX' && (
          <div className="space-y-4 text-xs">
            <h3 className="border-b border-slate-900/[0.06] pb-3 text-base font-semibold text-slate-900">
              Statutory Tax Registrations & Schemes
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {([
                { key: 'registrations.gstin', label: 'GSTIN', value: gstin, setValue: setGstin, maxLength: 15 },
                { key: 'registrations.tan', label: 'TAN (Tax Deduction Account Number)', value: tan, setValue: setTan, maxLength: 10 },
                ...(activeBusiness.entityType === 'LLP'
                  ? [{ key: 'registrations.llpin', label: 'LLPIN', value: llpin, setValue: setLlpin, maxLength: 21 }]
                  : [{ key: 'registrations.cin', label: 'CIN (Corporate Identification Number)', value: cin, setValue: setCin, maxLength: 21 }]
                ),
                { key: 'registrations.epfoCode', label: 'EPFO Establishment Code', value: epfoCode, setValue: setEpfoCode, maxLength: 30 },
                { key: 'registrations.esicCode', label: 'ESIC Registration Number', value: esicCode, setValue: setEsicCode, maxLength: 30 },
                { key: 'registrations.professionalTaxNo', label: 'Professional Tax (PTRC/PTEC)', value: professionalTaxNo, setValue: setProfessionalTaxNo, maxLength: 20 },
                { key: 'registrations.msmeUdyam', label: 'MSME Udyam Number', value: msmeUdyam, setValue: setMsmeUdyam, maxLength: 20 }
              ] as const).map(field => {
                const gap = gapByField(field.key);
                return (
                  <div key={field.key} className={`rounded-xl p-3.5 ring-1 ${gap ? 'bg-amber-50/60 ring-amber-200' : 'bg-white/60 ring-slate-900/[0.07]'}`}>
                    <div className="flex items-center justify-between gap-2">
                      {isEditing ? <label htmlFor={`bp-${field.key}`} className="text-slate-700 block text-[11.5px] font-semibold">{field.label}</label> : <span className="text-slate-500 block text-[11px]">{field.label}</span>}
                      {gap && (
                        <button
                          type="button"
                          onClick={() => setEvidence(getEvidenceForDataGap(gap, activeBusiness))}
                          className="text-[10px] font-bold text-amber-700 hover:text-amber-900 underline underline-offset-2 shrink-0"
                        >
                          Why needed?
                        </button>
                      )}
                    </div>
                    {isEditing ? (
                      <>
                        <input
                          id={`bp-${field.key}`}
                          type="text"
                          aria-invalid={field.key === 'registrations.gstin' && !!gstinError}
                          aria-describedby={field.key === 'registrations.gstin' && gstinError ? 'bp-gstin-error' : undefined}
                          value={field.value}
                          onChange={e => field.setValue(e.target.value.toUpperCase())}
                          maxLength={field.maxLength}
                          placeholder="Not provided"
                          className="mt-1.5 h-10 w-full rounded-xl border border-slate-300 bg-white px-3 font-mono text-[13px] uppercase"
                        />
                        {field.key === 'registrations.gstin' && gstinError && (
                          <p id="bp-gstin-error" role="alert" className="mt-1.5 text-xs font-medium text-rose-700">{gstinError}</p>
                        )}
                      </>
                    ) : (
                      <p className={`font-mono font-bold text-sm mt-0.5 ${field.value ? 'text-slate-900' : 'text-slate-400 italic font-normal'}`}>
                        {field.value ? show(field.value) : 'Not provided yet'}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* FINANCIAL */}
        {activeTab === 'FINANCIAL' && (
          <div className="space-y-4 text-xs">
            <h3 className="border-b border-slate-900/[0.06] pb-3 text-base font-semibold text-slate-900">
              Financial Scale & Withholding Profile
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <span className="text-slate-500 block mb-1">Turnover Classification:</span>
                <p className="font-semibold text-slate-800">
                  {activeBusiness.financialProfile.turnoverRange.replace(/_/g, ' ')}
                </p>
              </div>

              <div>
                <span className="text-slate-500 block mb-1">Annual Turnover (Approx):</span>
                <p className="font-bold text-slate-900 font-mono text-sm">
                  ₹{(activeBusiness.financialProfile.approxAnnualTurnoverInr || 0).toLocaleString('en-IN')}
                </p>
              </div>

              <div>
                {isEditing ? <label htmlFor="bp-employees" className="text-slate-600 font-semibold block mb-1">Employee Count</label> : <span className="text-slate-500 block mb-1">Employee Count:</span>}
                {isEditing ? (
                  <>
                    <input
                      id="bp-employees"
                      type="number"
                      min={0}
                      step={1}
                      inputMode="numeric"
                      aria-invalid={!!employeeError}
                      aria-describedby={employeeError ? 'bp-employees-error' : undefined}
                      value={employeeCount}
                      onChange={e => setEmployeeCount(e.target.value)}
                      className="h-10 w-full rounded-xl border border-slate-300 bg-white px-3 text-[13px] tabular-nums"
                    />
                    {employeeError && <p id="bp-employees-error" role="alert" className="mt-1.5 text-xs font-medium text-rose-700">{employeeError}</p>}
                  </>
                ) : (
                  <p className="font-semibold text-slate-800">
                    {activeBusiness.financialProfile.employeeCount} active personnel
                  </p>
                )}
              </div>

              <div>
                <span className="text-slate-500 block mb-1">Monthly Gross Payroll:</span>
                <p className="font-bold text-slate-900 font-mono">
                  ₹{(activeBusiness.financialProfile.monthlyPayrollInr || 0).toLocaleString('en-IN')}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* MEMBERS / RBAC */}
        {activeTab === 'MEMBERS' && (
          <div className="space-y-4 text-xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <h3 className="text-sm font-bold text-slate-900">
                Assigned Team Members & Statutory Roles
              </h3>
              <span className="text-[11px] text-slate-500">
                Multi-user enterprise RBAC
              </span>
            </div>

            <div className="divide-y divide-slate-100">
              {activeBusiness.members.map(member => (
                <div key={member.userId} className="py-3 flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-slate-900">{member.fullName || member.userName || 'Team Member'}</h4>
                    <p className="text-slate-500 text-[11px]">{member.email || member.userEmail}</p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200">
                    {member.role.replace('_', ' ')}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* INTEGRATIONS */}
        {activeTab === 'INTEGRATIONS' && (
          <div>
            <AccountingSoftwareView variant="embedded" />
          </div>
        )}
      </motion.div>
      </AnimatePresence>

      {/* While editing, the decision stays within reach at the bottom of the screen */}
      <AnimatePresence>
        {isEditing && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ type: 'spring', stiffness: 420, damping: 36 }}
            className="sticky bottom-3 z-20"
          >
            <div className="glass-float flex flex-col gap-3 rounded-2xl p-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="px-1 text-xs text-slate-600">
                {blockingReason ? <span className="font-semibold text-rose-700">{blockingReason}</span> : 'You are editing this business. Saving recalculates your obligations and deadlines.'}
              </p>
              <div className="flex items-center justify-end gap-2">
                <Button variant="ghost" onClick={resetEdits} disabled={isSaving}>Cancel</Button>
                <Button
                  variant="secondary"
                  onClick={handleSave}
                  status={isSaving ? 'pending' : 'idle'}
                  pendingLabel="Saving…"
                  disabled={!!blockingReason}
                  disabledReason={blockingReason}
                >
                  Save changes
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <EvidenceModal evidence={evidence} onClose={() => setEvidence(null)} />
    </div>
  );
};
