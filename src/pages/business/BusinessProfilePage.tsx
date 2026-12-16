import React, { useState } from 'react';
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
  Building
} from 'lucide-react';

export const BusinessProfilePage: React.FC = () => {
  const { activeBusiness, updateBusinessProfile } = useBusiness();
  const { can, roleLabel } = usePermissions();
  const canEdit = can('business.edit_profile');
  const show = (v?: string) => (can('business.view_identifiers') ? v : maskIdentifier(v));
  const [activeTab, setActiveTab] = useState<'IDENTITY' | 'OPERATIONS' | 'TAX' | 'FINANCIAL' | 'MEMBERS' | 'INTEGRATIONS'>('IDENTITY');
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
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

  const handleSave = async () => {
    setIsSaving(true);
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
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-semibold text-indigo-700 bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded-full">
              Enterprise Configuration
            </span>
            <span className="text-xs text-slate-400 font-mono">
              ID: {activeBusiness.id}
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            {activeBusiness.legalName}
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Registered corporate parameters governing your statutory rule engine and filing calendars
          </p>
        </div>

        <div className="flex items-center gap-2">
          {saveSuccess && (
            <span className="text-xs text-emerald-700 font-semibold flex items-center gap-1 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
              <Check size={13} />
              <span>Saved & Recalculated</span>
            </span>
          )}

          {isEditing ? (
            <button
              type="button"
              disabled={isSaving}
              onClick={handleSave}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 shadow-xs transition-colors"
            >
              <Save size={14} />
              <span>{isSaving ? 'Saving...' : 'Save Changes'}</span>
            </button>
          ) : !canEdit ? (
            <span className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-slate-500 bg-slate-50 border border-slate-200" title={`Editing the business profile is not available for your role (${roleLabel}).`}>
              View only
            </span>
          ) : (
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-300 shadow-2xs transition-colors"
            >
              <Edit2 size={13} />
              <span>Edit Attributes</span>
            </button>
          )}
        </div>
      </div>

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

      {/* Tabs navigation */}
      <div className="flex items-center gap-2 border-b border-slate-200 overflow-x-auto pb-1 scrollbar-none">
        {tabs.map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-3 py-2 text-xs font-semibold border-b-2 whitespace-nowrap transition-colors ${
                isActive
                  ? 'border-indigo-600 text-indigo-600'
                  : 'border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300'
              }`}
            >
              <Icon size={15} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Panels */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-2xs">
        {/* IDENTITY */}
        {activeTab === 'IDENTITY' && (
          <div className="space-y-4 text-xs">
            <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2">
              Corporate Legal Identity
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <span className="text-slate-500 block mb-1">Legal Registered Name:</span>
                <p className="font-bold text-slate-900 text-sm">{activeBusiness.legalName}</p>
              </div>

              <div>
                <span className="text-slate-500 block mb-1">Trade / Brand Name:</span>
                {isEditing ? (
                  <input
                    type="text"
                    value={tradeName}
                    onChange={e => setTradeName(e.target.value)}
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs"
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
            <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2">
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
                <span className="text-slate-500 block mb-1">Registered Office Address:</span>
                {isEditing ? (
                  <textarea
                    rows={2}
                    value={registeredAddress}
                    onChange={e => setRegisteredAddress(e.target.value)}
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs"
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
            <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2">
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
                  <div key={field.key} className={`p-3 rounded-lg border ${gap ? 'border-amber-200 bg-amber-50/40' : 'border-slate-200 bg-slate-50'}`}>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-500 block text-[11px]">{field.label}</span>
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
                      <input
                        type="text"
                        value={field.value}
                        onChange={e => field.setValue(e.target.value.toUpperCase())}
                        maxLength={field.maxLength}
                        placeholder="Not provided"
                        className="w-full mt-1 px-2.5 py-1.5 text-xs font-mono rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
                      />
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
            <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2">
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
                <span className="text-slate-500 block mb-1">Employee Count:</span>
                {isEditing ? (
                  <input
                    type="number"
                    value={employeeCount}
                    onChange={e => setEmployeeCount(e.target.value)}
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-300 text-xs"
                  />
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
          <div className="pt-2">
            <AccountingSoftwareView />
          </div>
        )}
      </div>

      <EvidenceModal evidence={evidence} onClose={() => setEvidence(null)} />
    </div>
  );
};
