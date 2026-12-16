import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useBusiness } from '../../context/BusinessContext';
import { RequirePermission } from '../../components/common/RequirePermission';
import { ActivityHistoryPanel } from '../../components/settings/ActivityHistoryPanel';
import { ROUTES } from '../../constants/routes';
import type { NavTab } from '../../components/layout/Sidebar';
import { 
  Activity, 
  ShieldCheck, 
  ExternalLink, 
  FileText, 
  Lock, 
  Gavel,
  Settings as SettingsIcon,
  HelpCircle, 
  Building,
  RefreshCw,
  LogOut,
  Layers, BookOpen
} from 'lucide-react';

interface MorePageProps {
  onNavigateToTab?: (tab: NavTab) => void;
  onOpenTerms: () => void;
  onOpenAddBusiness: () => void;
  onOpenMyCA: () => void;
  onNavigateToIntegrations?: () => void;
}

export const MorePage: React.FC<MorePageProps> = ({
  onNavigateToTab,
  onOpenTerms,
  onOpenAddBusiness,
  onOpenMyCA,
  onNavigateToIntegrations
}) => {
  const { user, logout } = useAuth();
  const { activeBusiness, resetToDemoData } = useBusiness();
  const portals = [
    { name: 'Goods & Services Tax Network (GSTN)', url: 'https://services.gst.gov.in', authority: 'CBIC' },
    { name: 'MCA21 V3 Corporate Portal', url: 'https://www.mca.gov.in', authority: 'MCA' },
    { name: 'Income Tax e-Filing Portal', url: 'https://www.incometax.gov.in', authority: 'CBDT' },
    { name: 'TRACES (TDS Reconciliation Analysis)', url: 'https://www.tdscpc.gov.in', authority: 'Income Tax' },
    { name: 'EPFO Unified Portal', url: 'https://unifiedportal-mem.epfindia.gov.in', authority: 'Ministry of Labour' },
    { name: 'ESIC Insurance Portal', url: 'https://www.esic.gov.in', authority: 'Ministry of Labour' },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xs font-semibold text-indigo-700 bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded-full">
            System Tools & Statutory References
          </span>
        </div>
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
          System Administration & Statutory Directory
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Audit logs, official government portals, legal disclaimers, and account settings
        </p>
      </div>

      {onNavigateToTab && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button type="button" onClick={() => onNavigateToTab('guide')} className="flex items-center gap-3 p-4 rounded-xl border border-slate-200 bg-white hover:border-indigo-300 text-left shadow-2xs sm:col-span-2">
            <BookOpen size={18} className="text-indigo-600" />
            <span><span className="block text-sm font-bold text-slate-900">How to use MyCA</span><span className="text-[11px] text-slate-500">Step-by-step guide to every part of the app</span></span>
          </button>
          <button type="button" onClick={() => onNavigateToTab('notices')} className="flex items-center gap-3 p-4 rounded-xl border border-slate-200 bg-white hover:border-indigo-300 text-left shadow-2xs">
            <Gavel size={18} className="text-indigo-600" />
            <span><span className="block text-sm font-bold text-slate-900">Government Notices</span><span className="text-[11px] text-slate-500">Record notices, track deadlines, get an explanation</span></span>
          </button>
          <button type="button" onClick={() => onNavigateToTab('settings')} className="flex items-center gap-3 p-4 rounded-xl border border-slate-200 bg-white hover:border-indigo-300 text-left shadow-2xs">
            <SettingsIcon size={18} className="text-indigo-600" />
            <span><span className="block text-sm font-bold text-slate-900">Settings</span><span className="text-[11px] text-slate-500">Account, users and access, data sources, export, privacy</span></span>
          </button>
        </div>
      )}

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Official Government Portals */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider font-mono flex items-center gap-2">
              <Building size={15} className="text-indigo-600" />
              <span>Official Government Portals</span>
            </h3>
            <span className="text-[10px] text-slate-400">Direct Links</span>
          </div>

          <div className="space-y-2">
            {portals.map((p, idx) => (
              <a
                key={idx}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-2.5 rounded-lg border border-slate-200 hover:border-indigo-300 hover:bg-slate-50 transition-all text-xs group"
              >
                <div>
                  <span className="font-semibold text-slate-800 group-hover:text-indigo-600 transition-colors">
                    {p.name}
                  </span>
                  <span className="text-[10px] text-slate-400 block font-mono">
                    Authority: {p.authority}
                  </span>
                </div>
                <ExternalLink size={13} className="text-slate-400 group-hover:text-indigo-600 transition-colors" />
              </a>
            ))}
          </div>
        </div>

        {/* Security & System Architecture */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider font-mono flex items-center gap-2">
                <ShieldCheck size={15} className="text-emerald-600" />
                <span>Security & Regulatory Compliance</span>
              </h3>
              <span className="text-[10px] text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                SOC2 / DPDP Active
              </span>
            </div>

            <div className="space-y-2 text-xs text-slate-600">
              <div className="flex items-center justify-between p-2 rounded bg-slate-50">
                <span>Encryption standard:</span>
                <span className="font-mono font-semibold text-slate-800">AES-256 (At rest & TLS 1.3)</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded bg-slate-50">
                <span>Data Protection Law:</span>
                <span className="font-semibold text-slate-800">DPDP Act 2023 Compliant</span>
              </div>
              <div className="flex items-center justify-between p-2 rounded bg-slate-50">
                <span>Tenant Isolation:</span>
                <span className="font-semibold text-slate-800">Multi-Entity Row-Level Isolation</span>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={onOpenTerms}
                className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold transition-colors"
              >
                <FileText size={14} />
                <span>View Full Terms & Regulatory Disclaimer</span>
              </button>
            </div>
          </div>

          {/* Environment & Demo State Controls */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs space-y-3">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider font-mono">
              Workspace Operations
            </h3>

            <div className="flex flex-col gap-2">
              {onNavigateToIntegrations && (
                <button
                  type="button"
                  onClick={onNavigateToIntegrations}
                  className="w-full flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-semibold text-xs transition-colors border border-indigo-200"
                >
                  <Layers size={14} />
                  <span>Accounting Software & Integrations (Tally, Zoho)</span>
                </button>
              )}

              <button
                type="button"
                onClick={onOpenAddBusiness}
                className="w-full flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs transition-colors border border-slate-200"
              >
                <Building size={14} />
                <span>Onboard / Add Another Business Entity</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  if (confirm('Reset all demo compliances, filings, and test data to default prototype state?')) {
                    resetToDemoData();
                  }
                }}
                className="w-full flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs transition-colors"
              >
                <RefreshCw size={14} />
                <span>Reset Demo State to Fresh Baseline</span>
              </button>

              <button
                type="button"
                onClick={logout}
                className="w-full flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-700 font-semibold text-xs transition-colors border border-rose-200"
              >
                <LogOut size={14} />
                <span>Sign Out of Session</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Recent activity: the full, filterable history lives in Settings */}
      <RequirePermission permission="audit.view" fallback={null}>
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs space-y-3">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <Activity size={16} className="text-slate-600" />
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider font-mono">Recent activity</h3>
            </div>
            {onNavigateToTab && (
              <button type="button" onClick={() => onNavigateToTab('settings')} className="text-[11px] font-semibold text-indigo-600 hover:text-indigo-800">
                Open full history
              </button>
            )}
          </div>
          <ActivityHistoryPanel limit={5} compact />
        </div>
      </RequirePermission>
    </div>
  );
};
