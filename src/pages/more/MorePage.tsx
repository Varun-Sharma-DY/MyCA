import React, { useState } from 'react';
import { ConfirmDialog } from '../../components/common/ConfirmDialog';
import { PageHeader } from '../../components/ui/PageHeader';
import { useToast } from '../../components/ui/Toast';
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
  Layers, BookOpen,
  Calendar,
  ChevronRight,
  MoreHorizontal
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
  const [confirmReset, setConfirmReset] = useState(false);
  const { notify } = useToast();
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
      <PageHeader
        eyebrow="More"
        eyebrowIcon={<MoreHorizontal size={13} />}
        title="Tools, references and workspace"
        description="Shortcuts to every other part of MyCA, official government portals, the activity history and workspace controls."
      />

      {onNavigateToTab && (
        <nav aria-label="More sections" className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 stagger-in">
          {[
            { tab: 'guide' as NavTab, icon: BookOpen, title: 'How to use MyCA', text: 'Step-by-step guide to every part of the app' },
            { tab: 'calendar' as NavTab, icon: Calendar, title: 'Calendar', text: 'Every statutory deadline in date order' },
            { tab: 'notices' as NavTab, icon: Gavel, title: 'Government Notices', text: 'Record notices, track deadlines, get an explanation' },
            { tab: 'settings' as NavTab, icon: SettingsIcon, title: 'Settings', text: 'Account, users and access, data sources, export, privacy' }
          ].map((item, i) => (
            <button
              key={item.tab}
              type="button"
              onClick={() => onNavigateToTab(item.tab)}
              style={{ ['--i' as string]: i }}
              className="group glass flex items-center gap-3 rounded-2xl p-4 text-left transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[var(--glass-shadow-raised)]"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700 ring-1 ring-indigo-200/70">
                <item.icon size={18} aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-bold text-slate-900">{item.title}</span>
                <span className="block text-xs text-slate-500">{item.text}</span>
              </span>
              <ChevronRight size={16} className="shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-indigo-600" aria-hidden="true" />
            </button>
          ))}
        </nav>
      )}

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Official Government Portals */}
        <div className="glass rounded-2xl p-5 sm:p-6 space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100">
            <h3 className="flex items-center gap-2 text-[15px] font-bold text-slate-900">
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
                className="group flex items-center justify-between rounded-xl bg-white/70 p-3 text-xs ring-1 ring-slate-900/[0.07] transition-[background-color,box-shadow] hover:bg-white hover:ring-indigo-300"
              >
                <div>
                  <span className="font-semibold text-slate-800 group-hover:text-indigo-600 transition-colors">
                    {p.name}
                  </span>
                  <span className="text-[10px] text-slate-400 block font-mono">
                    Authority: {p.authority}
                  </span>
                </div>
                <ExternalLink size={14} className="text-slate-400 group-hover:text-indigo-600 transition-colors" aria-hidden="true" /><span className="sr-only">(opens in a new tab)</span>
              </a>
            ))}
          </div>
        </div>

        {/* Security & System Architecture */}
        <div className="space-y-6">
          <div className="glass rounded-2xl p-5 sm:p-6 space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <h3 className="flex items-center gap-2 text-[15px] font-bold text-slate-900">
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
          <div className="glass rounded-2xl p-5 sm:p-6 space-y-3">
            <h3 className="text-[15px] font-bold text-slate-900">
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
                onClick={() => setConfirmReset(true)}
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

      <ConfirmDialog
        isOpen={confirmReset}
        onClose={() => setConfirmReset(false)}
        onConfirm={async () => {
          await resetToDemoData();
          notify({ title: 'Demo data reset', description: 'Every demonstration business, filing and record is back to its original state.' });
        }}
        title="Reset all demo data?"
        message="This clears everything stored in this browser — filings you recorded, uploaded records, notices and settings — and restores the original demonstration data. It cannot be undone."
        confirmLabel="Reset demo data"
        isDestructive
      />

      {/* Recent activity: the full, filterable history lives in Settings */}
      <RequirePermission permission="audit.view" fallback={null}>
        <div className="glass rounded-2xl p-5 sm:p-6 space-y-3">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <Activity size={16} className="text-slate-600" />
              <h3 className="text-[15px] font-bold text-slate-900">Recent activity</h3>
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
