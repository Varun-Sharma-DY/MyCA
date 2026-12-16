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
  Layers,
  CalendarClock
} from 'lucide-react';
import { NavTab } from './Sidebar';

interface QuickActionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateToTab: (tab: NavTab) => void;
  onOpenMyCA: () => void;
  onOpenUploadDoc: () => void;
  onOpenAddTransaction: () => void;
}

export const QuickActionModal: React.FC<QuickActionModalProps> = ({
  isOpen,
  onClose,
  onNavigateToTab,
  onOpenMyCA,
  onOpenUploadDoc,
  onOpenAddTransaction
}) => {
  const actions = [
    {
      title: 'Upload Business Record',
      desc: 'Provide bank statement, sales/purchase register, or ERP export',
      badge: 'Evidence',
      icon: UploadCloud,
      color: 'bg-indigo-50 text-indigo-700 border-indigo-200',
      action: () => {
        onClose();
        onOpenUploadDoc();
      }
    },
    {
      title: 'Business Records & Reconciliation',
      desc: 'Inspect records repository, transaction ledger, and source variance checks',
      badge: 'Audit Vault',
      icon: Layers,
      color: 'bg-blue-50 text-blue-700 border-blue-200',
      action: () => {
        onClose();
        onNavigateToTab('documents');
      }
    },
    {
      title: 'Accounting Software & Integrations',
      desc: 'Connect TallyPrime, Zoho Books, or import structured accounting data',
      badge: 'Sync',
      icon: FileSpreadsheet,
      color: 'bg-indigo-50 text-indigo-700 border-indigo-200',
      action: () => {
        onClose();
        onNavigateToTab('integrations');
      }
    },
    {
      title: 'View Compliance Obligations',
      desc: 'Check overdue items, upcoming deadlines, and statutory filters',
      icon: ShieldCheck,
      color: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      action: () => {
        onClose();
        onNavigateToTab('compliance');
      }
    },
    {
      title: 'Record / Manual Ledger Entry',
      desc: 'Log ad-hoc expense, tax deduction, challan payment, or client invoice',
      icon: Receipt,
      color: 'bg-slate-50 text-slate-700 border-slate-200',
      action: () => {
        onClose();
        onOpenAddTransaction();
      }
    },
    {
      title: 'Statutory Tax Calendar',
      desc: 'Inspect monthly/quarterly calendar, advance tax, and government notifications',
      icon: Calendar,
      color: 'bg-amber-50 text-amber-700 border-amber-200',
      action: () => {
        onClose();
        onNavigateToTab('calendar');
      }
    },
    {
      title: 'Ask MyCA Assistant',
      desc: 'Query applicability rules, penalty exposure, and statutory sections',
      icon: Sparkles,
      color: 'bg-purple-50 text-purple-700 border-purple-200',
      action: () => {
        onClose();
        onOpenMyCA();
      }
    }
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Quick Compliance Actions"
      description="Choose an operational task to perform immediately"
      maxWidth="md"
      id="quick-actions-dialog"
    >
      <div className="space-y-2">
        {actions.map((act, idx) => {
          const Icon = act.icon;
          return (
            <button
              key={idx}
              type="button"
              onClick={act.action}
              className="w-full flex items-center justify-between p-3 rounded-xl border border-slate-200 hover:border-indigo-300 hover:bg-slate-50 transition-all text-left group"
            >
              <div className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center border ${act.color} group-hover:scale-105 transition-transform shrink-0`}>
                  <Icon size={18} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900 text-xs">
                      {act.title}
                    </span>
                    {act.badge && (
                      <span className="text-[10px] font-mono font-bold px-1.5 py-0.2 bg-indigo-50 text-indigo-700 border border-indigo-200 rounded">
                        {act.badge}
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                    {act.desc}
                  </p>
                </div>
              </div>
              <ArrowRight size={14} className="text-slate-400 group-hover:text-indigo-600 group-hover:translate-x-0.5 transition-all shrink-0 ml-2" />
            </button>
          );
        })}
      </div>
    </Modal>
  );
};
