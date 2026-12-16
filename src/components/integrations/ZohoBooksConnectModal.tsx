import React, { useState } from 'react';
import { Modal } from '../common/Modal';
import { AccountingIntegrationMeta, AccountingConnection } from '../../types/integrations';
import { useBusiness } from '../../context/BusinessContext';
import { AccountingPlatformLogo } from './AccountingPlatformLogo';
import { 
  ShieldCheck, 
  Check, 
  X, 
  Lock, 
  ArrowRight, 
  ExternalLink, 
  Building2, 
  RefreshCw, 
  CheckCircle2, 
  Info, 
  Sparkles
} from 'lucide-react';

interface ZohoBooksConnectModalProps {
  isOpen: boolean;
  onClose: () => void;
  platform: AccountingIntegrationMeta;
  onConnectSuccess: (connection: AccountingConnection) => void;
}

export const ZohoBooksConnectModal: React.FC<ZohoBooksConnectModalProps> = ({
  isOpen,
  onClose,
  platform,
  onConnectSuccess
}) => {
  const { businesses, activeBusiness } = useBusiness();
  const [selectedBusinessId, setSelectedBusinessId] = useState(activeBusiness?.id || 'demo-b1');
  const [targetOrgName, setTargetOrgName] = useState(activeBusiness?.legalName || 'Sharma Engineering Pvt. Ltd.');
  const [step, setStep] = useState<'SCOPE_AND_CONSENT' | 'CONNECTING' | 'CONNECTED'>('SCOPE_AND_CONSENT');
  const [isAuthorizing, setIsAuthorizing] = useState(false);

  const selectedBiz = businesses.find(b => b.id === selectedBusinessId) || activeBusiness;

  const handleStartOAuthFlow = async () => {
    setIsAuthorizing(true);
    setStep('CONNECTING');

    // Simulate backend OAuth authorization exchange (safe flow: no client secrets on frontend)
    setTimeout(async () => {
      setIsAuthorizing(false);
      setStep('CONNECTED');
    }, 1800);
  };

  const handleFinalizeConnection = () => {
    const mockConnection: AccountingConnection = {
      id: `conn-zoho-${Date.now()}`,
      businessId: selectedBusinessId,
      provider: 'zoho',
      providerName: 'Zoho Books',
      status: 'CONNECTED',
      connectionMethod: 'CLOUD_OAUTH',
      connectedAt: new Date().toISOString(),
      lastSyncAt: 'Just now',
      lastAttemptedSyncAt: 'Just now',
      syncFrequency: 'DAILY',
      organizationName: targetOrgName,
      organizationIdMasked: 'org_zh_90124',
      isDemoConnection: true,
      connectionDetails: {
        authScope: 'ZohoBooks.fullaccess.READONLY'
      },
      lastSyncSummary: {
        syncId: `sync-zh-${Date.now()}`,
        completedAt: 'Just now',
        durationSeconds: 12,
        invoicesImported: 1248,
        purchaseRecordsImported: 843,
        expensesImported: 426,
        customersImported: 138,
        vendorsImported: 74,
        recordsRequiringReview: 12,
        errorsCount: 0,
        status: 'SUCCESS'
      }
    };

    onConnectSuccess(mockConnection);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={step === 'CONNECTED' ? 'Zoho Books Connected' : 'Connect Zoho Books'}
      description="Cloud OAuth integration for automated accounting synchronization"
      maxWidth="lg"
      id="zoho-connect-modal"
    >
      <div className="space-y-5">
        {step === 'SCOPE_AND_CONSENT' && (
          <>
            {/* Header / Brand Banner */}
            <div className="flex items-center gap-3 p-3.5 bg-red-50/60 rounded-xl border border-red-100">
              <AccountingPlatformLogo provider="zoho" size="md" />
              <div>
                <h4 className="text-sm font-bold text-slate-900">
                  You're about to connect your Zoho Books account to MyCA.
                </h4>
                <p className="text-xs text-slate-600 mt-0.5">
                  Authorize MyCA to securely read accounting data to power compliance calculations, tax liability verification, and source reconciliation.
                </p>
              </div>
            </div>

            {/* 1. Business Selection & Target Organization */}
            <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200/80 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-900 uppercase tracking-wider font-mono flex items-center gap-1.5">
                  <Building2 size={13} className="text-indigo-600" />
                  <span>Business Assignment</span>
                </span>
                <span className="text-[10px] font-mono text-slate-500">
                  Prevents Cross-Business Contamination
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="zohobooksc-which-business-do-you-want-to-co" className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Which business do you want to connect?
                  </label>
                  <select id="zohobooksc-which-business-do-you-want-to-co"
                    value={selectedBusinessId}
                    onChange={e => {
                      setSelectedBusinessId(e.target.value);
                      const b = businesses.find(biz => biz.id === e.target.value);
                      if (b) setTargetOrgName(b.legalName);
                    }}
                    className="w-full text-xs bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 focus:ring-1 focus:ring-indigo-500 outline-none"
                  >
                    {businesses.map(b => (
                      <option key={b.id} value={b.id}>
                        {b.legalName} ({b.entityType})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="zohobooksc-zoho-books-organization-name" className="block text-[11px] font-semibold text-slate-700 mb-1">
                    Zoho Books Organization Name
                  </label>
                  <input id="zohobooksc-zoho-books-organization-name"
                    type="text"
                    value={targetOrgName}
                    onChange={e => setTargetOrgName(e.target.value)}
                    placeholder="e.g. Sharma Engineering Pvt. Ltd."
                    className="w-full text-xs bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 focus:ring-1 focus:ring-indigo-500 outline-none font-medium"
                  />
                </div>
              </div>
            </div>

            {/* 2. Planned Access Scope (Permission Transparency & Read-Only Principle) */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-900 uppercase tracking-wider font-mono">
                  Planned Access Scope (Read-Only)
                </span>
                <span className="text-[10px] font-mono bg-indigo-50 text-indigo-700 border border-indigo-200 px-1.5 py-0.5 rounded">
                  Read-Only Principle Enforced
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Permitted Read Access */}
                <div className="p-3 bg-emerald-50/60 rounded-xl border border-emerald-200 space-y-2">
                  <span className="text-[11px] font-bold text-emerald-900 flex items-center gap-1.5">
                    <CheckCircle2 size={13} className="text-emerald-600" />
                    <span>MyCA will access:</span>
                  </span>
                  <ul className="text-xs text-emerald-800 space-y-1.5">
                    <li className="flex items-start gap-1.5">
                      <Check size={12} className="text-emerald-600 shrink-0 mt-0.5" />
                      <span>Sales invoices & customer bills</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <Check size={12} className="text-emerald-600 shrink-0 mt-0.5" />
                      <span>Purchase records & vendor expenses</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <Check size={12} className="text-emerald-600 shrink-0 mt-0.5" />
                      <span>Customer & vendor directories</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <Check size={12} className="text-emerald-600 shrink-0 mt-0.5" />
                      <span>Statutory GST & TDS summary reports</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <Check size={12} className="text-emerald-600 shrink-0 mt-0.5" />
                      <span>General ledger & chart of accounts</span>
                    </li>
                  </ul>
                </div>

                {/* Explicitly Prohibited Actions */}
                <div className="p-3 bg-rose-50/60 rounded-xl border border-rose-200 space-y-2">
                  <span className="text-[11px] font-bold text-rose-900 flex items-center gap-1.5">
                    <Lock size={13} className="text-rose-600" />
                    <span>MyCA will NOT:</span>
                  </span>
                  <ul className="text-xs text-rose-800 space-y-1.5">
                    <li className="flex items-start gap-1.5">
                      <X size={12} className="text-rose-600 shrink-0 mt-0.5" />
                      <span>Change or edit your accounting records</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <X size={12} className="text-rose-600 shrink-0 mt-0.5" />
                      <span>Delete any transactions or vouchers</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <X size={12} className="text-rose-600 shrink-0 mt-0.5" />
                      <span>Create new transactions or journal entries</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <X size={12} className="text-rose-600 shrink-0 mt-0.5" />
                      <span>Modify customer invoices or payment receipts</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <X size={12} className="text-rose-600 shrink-0 mt-0.5" />
                      <span>Initiate disbursements or bank transfers</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* 3. Security Architecture Note */}
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-600 space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-slate-800">
                <ShieldCheck size={13} className="text-indigo-600" />
                <span>Enterprise Security & Token Handling</span>
              </div>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                OAuth token exchange is handled strictly through MyCA's secure backend service. MyCA never asks you to paste passwords or API secrets, and tokens are stored in hardware-encrypted secret vaults.
              </p>
            </div>

            {/* Prototype / Demo Isolation Banner */}
            <div className="p-2.5 bg-amber-50 rounded-lg border border-amber-200 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2 text-amber-900">
                <Info size={13} className="text-amber-700 shrink-0" />
                <span className="font-semibold text-[11px]">
                  Demo Environment: Connects using sample enterprise dataset for {targetOrgName}.
                </span>
              </div>
              <span className="text-[10px] font-mono font-bold bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded">
                DEMO CONNECTION
              </span>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={onClose}
                className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleStartOAuthFlow}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
              >
                <span>Continue to Zoho Books</span>
                <ArrowRight size={13} />
              </button>
            </div>
          </>
        )}

        {step === 'CONNECTING' && (
          <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-red-50 border border-red-200 flex items-center justify-center text-red-600">
              <RefreshCw size={24} className="animate-spin" />
            </div>
            <div className="space-y-1">
              <h4 className="text-base font-bold text-slate-900">
                Connecting securely to Zoho Books...
              </h4>
              <p className="text-xs text-slate-500 max-w-sm">
                Authenticating organization credentials for <span className="font-semibold text-slate-700">{targetOrgName}</span> and verifying read-only access scope.
              </p>
            </div>
            <div className="text-[11px] font-mono text-slate-400">
              Backend OAuth handshake in progress
            </div>
          </div>
        )}

        {step === 'CONNECTED' && (
          <div className="space-y-5">
            <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-200 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-emerald-100 border border-emerald-300 flex items-center justify-center text-emerald-700 shrink-0">
                <CheckCircle2 size={20} />
              </div>
              <div>
                <h4 className="text-sm font-bold text-emerald-950">
                  Zoho Books connected successfully!
                </h4>
                <p className="text-xs text-emerald-800 mt-0.5">
                  Your organization is now linked to MyCA. You can now initiate the initial synchronization to retrieve your accounting data.
                </p>
              </div>
            </div>

            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-2">
              <div className="flex items-center justify-between pb-1.5 border-b border-slate-200/80">
                <span className="text-slate-500">Connected Organization:</span>
                <span className="font-bold text-slate-900">{targetOrgName}</span>
              </div>
              <div className="flex items-center justify-between pb-1.5 border-b border-slate-200/80">
                <span className="text-slate-500">Assigned Business:</span>
                <span className="font-semibold text-slate-800">{selectedBiz?.legalName}</span>
              </div>
              <div className="flex items-center justify-between pb-1.5 border-b border-slate-200/80">
                <span className="text-slate-500">Organization ID:</span>
                <span className="font-mono text-slate-700">org_zh_90124</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-slate-500">Access Scope:</span>
                <span className="font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded text-[10px]">
                  Read-Only (Protected)
                </span>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={handleFinalizeConnection}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer"
              >
                <span>Start Sync</span>
                <ArrowRight size={13} />
              </button>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
};
