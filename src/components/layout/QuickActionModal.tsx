import React from 'react';
import { Modal } from '../common/Modal';
import {
  ShieldCheck,
  Receipt,
  UploadCloud,
  Calendar,
  Sparkles,
  ArrowRight,
  FileSpreadsheet,
  Layers
} from 'lucide-react';
import { NavTab } from './Sidebar';
import { usePermissions } from '../../context/PermissionContext';
import type { Permission } from '../../types';

interface QuickActionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateToTab: (tab: NavTab) => void;
  onOpenMyCA: () => void;
  onOpenUploadDoc: () => void;
  onOpenAddTransaction: () => void;
}

interface QuickAction {
  title: string;
  desc: string;
  icon: React.ElementType;
  tone: string;
  needs?: Permission;
  run: () => void;
}

/** The handful of things people most often come to do, grouped as "add" and "go to". */
export const QuickActionModal: React.FC<QuickActionModalProps> = ({
  isOpen,
  onClose,
  onNavigateToTab,
  onOpenMyCA,
  onOpenUploadDoc,
  onOpenAddTransaction
}) => {
  const { can } = usePermissions();
  const go = (fn: () => void) => () => { onClose(); fn(); };

  const groups: { title: string; actions: QuickAction[] }[] = [
    {
      title: 'Add something',
      actions: [
        { title: 'Upload a business record', desc: 'Bank statement, sales or purchase register, or an accounting export', icon: UploadCloud, tone: 'bg-indigo-50 text-indigo-700 ring-indigo-200', needs: 'records.upload', run: go(onOpenUploadDoc) },
        { title: 'Record a tax payment', desc: 'Log a challan you have paid against the obligation it settles', icon: Receipt, tone: 'bg-teal-50 text-teal-700 ring-teal-200', needs: 'compliance.record_completion', run: go(onOpenAddTransaction) }
      ]
    },
    {
      title: 'Go to',
      actions: [
        { title: 'Compliance obligations', desc: 'Overdue items, upcoming deadlines and filters', icon: ShieldCheck, tone: 'bg-slate-100 text-slate-700 ring-slate-200', needs: 'compliance.view', run: go(() => onNavigateToTab('compliance')) },
        { title: 'Compliance calendar', desc: 'Every statutory due date in order', icon: Calendar, tone: 'bg-slate-100 text-slate-700 ring-slate-200', needs: 'compliance.view', run: go(() => onNavigateToTab('calendar')) },
        { title: 'Business records & reconciliation', desc: 'Repository, transaction ledger and cross-checks', icon: Layers, tone: 'bg-slate-100 text-slate-700 ring-slate-200', needs: 'records.view', run: go(() => onNavigateToTab('documents')) },
        { title: 'Accounting software', desc: 'Connect TallyPrime or Zoho Books, or import an export', icon: FileSpreadsheet, tone: 'bg-slate-100 text-slate-700 ring-slate-200', needs: 'integrations.view', run: go(() => onNavigateToTab('integrations')) }
      ]
    },
    {
      title: 'Get help',
      actions: [
        { title: 'Ask MyCA', desc: 'Applicability, due dates and the sections behind them', icon: Sparkles, tone: 'bg-violet-50 text-violet-700 ring-violet-200', run: go(onOpenMyCA) }
      ]
    }
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Quick actions"
      description="Common tasks, one click away"
      maxWidth="md"
      id="quick-actions-dialog"
    >
      <div className="space-y-5">
        {groups.map(group => {
          const visible = group.actions.filter(a => !a.needs || can(a.needs));
          if (visible.length === 0) return null;
          return (
            <section key={group.title} aria-label={group.title}>
              <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.08em] text-slate-500">{group.title}</p>
              <ul className="space-y-1.5 stagger-in">
                {visible.map((act, i) => {
                  const Icon = act.icon;
                  return (
                    <li key={act.title} style={{ ['--i' as string]: i }}>
                      <button
                        type="button"
                        onClick={act.run}
                        className="group flex w-full items-center gap-3 rounded-2xl p-2.5 text-left transition-colors hover:bg-slate-900/[0.04]"
                      >
                        <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ring-1 transition-transform duration-200 group-hover:scale-105 ${act.tone}`}>
                          <Icon size={18} aria-hidden="true" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-[13px] font-bold text-slate-900">{act.title}</span>
                          <span className="block truncate text-xs text-slate-500">{act.desc}</span>
                        </span>
                        <ArrowRight size={15} className="shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-indigo-600" aria-hidden="true" />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>
    </Modal>
  );
};
