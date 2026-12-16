import React, { useEffect, useMemo, useState } from 'react';
import { Gavel, Plus } from 'lucide-react';
import { useNotices } from '../../hooks/useNotices';
import { usePermissions } from '../../context/PermissionContext';
import { useBusiness } from '../../context/BusinessContext';
import { recordsService } from '../../services/recordsService';
import { NOTICE_STATUS_LABEL, getNoticeDeadline, isOpenNotice, sortByUrgency } from '../../services/noticeLogic';
import { LoadingState } from '../../components/common/LoadingState';
import { ErrorState } from '../../components/common/ErrorState';
import { EmptyState } from '../../components/common/EmptyState';
import { RequirePermission } from '../../components/common/RequirePermission';
import { NoticeCard } from '../../components/notices/NoticeCard';
import { NoticeFormModal } from '../../components/notices/NoticeFormModal';
import { NoticeDetailModal } from '../../components/notices/NoticeDetailModal';
import type { BusinessRecordItem, NoticeStatus } from '../../types';

interface Props {
  onOpenComplianceWorkflow?: (complianceId: string) => void;
}

type Filter = 'ALL' | 'OPEN' | 'OVERDUE' | NoticeStatus;

const NoticesContent: React.FC<Props> = ({ onOpenComplianceWorkflow }) => {
  const notices = useNotices();
  const { can } = usePermissions();
  const { activeBusiness } = useBusiness();
  const [filter, setFilter] = useState<Filter>('OPEN');
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [openId, setOpenId] = useState<string | null>(null);
  const [records, setRecords] = useState<BusinessRecordItem[]>([]);

  useEffect(() => {
    if (!activeBusiness?.id || !can('records.view')) return;
    recordsService.getRecords(activeBusiness.id).then(setRecords).catch(() => setRecords([]));
  }, [activeBusiness?.id, can]);

  const sorted = useMemo(() => sortByUrgency(notices.notices), [notices.notices]);
  const visible = useMemo(() => {
    if (filter === 'ALL') return sorted;
    if (filter === 'OPEN') return sorted.filter(isOpenNotice);
    if (filter === 'OVERDUE') return sorted.filter(n => isOpenNotice(n) && getNoticeDeadline(n).state === 'OVERDUE');
    return sorted.filter(n => n.status === filter);
  }, [sorted, filter]);

  const editing = notices.notices.find(n => n.id === editingId);
  const canManage = can('notices.manage');
  const { summary } = notices;

  if (notices.isLoading) return <LoadingState message="Loading notices..." subMessage="" />;
  if (notices.error) return <ErrorState title="We couldn't load your notices" message={notices.error} onRetry={notices.retry} />;

  const tiles: { label: string; value: number; filter: Filter; tone: string }[] = [
    { label: 'Overdue', value: summary.overdue, filter: 'OVERDUE', tone: summary.overdue ? 'border-rose-300 bg-rose-50 text-rose-800' : 'border-slate-200 bg-white text-slate-800' },
    { label: 'Due within 7 days', value: summary.dueWithin7Days, filter: 'OPEN', tone: summary.dueWithin7Days ? 'border-amber-300 bg-amber-50 text-amber-900' : 'border-slate-200 bg-white text-slate-800' },
    { label: 'Action required', value: summary.actionRequired, filter: 'ACTION_REQUIRED', tone: 'border-slate-200 bg-white text-slate-800' },
    { label: 'Open notices', value: summary.open, filter: 'OPEN', tone: 'border-slate-200 bg-white text-slate-800' }
  ];

  const chips: { id: Filter; label: string; count: number }[] = [
    { id: 'OPEN', label: 'Open', count: summary.open },
    { id: 'ALL', label: 'All', count: summary.total },
    ...(['NEW', 'UNDER_REVIEW', 'ACTION_REQUIRED', 'RESPONDED', 'CLOSED'] as NoticeStatus[]).map(s => ({
      id: s as Filter, label: NOTICE_STATUS_LABEL[s], count: notices.notices.filter(n => n.status === s).length
    }))
  ];

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <span className="text-xs font-semibold text-indigo-700 bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded-full">Government Notices Center</span>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight mt-1">Notices from authorities</h1>
          <p className="text-xs text-slate-500 mt-1">Record each notice, watch its deadline, keep the documents and notes together, and understand what it is about.</p>
        </div>
        {canManage && (
          <button type="button" onClick={() => { setEditingId(null); setFormOpen(true); }} className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-2xs">
            <Plus size={14} /> Record a notice
          </button>
        )}
      </div>

      <p className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-[11px] text-amber-950 leading-relaxed">
        MyCA tracks notices and explains them in general terms. It does not reply to authorities or file anything for you, and its explanations are not legal or professional advice.
      </p>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {tiles.map(t => (
          <button key={t.label} type="button" onClick={() => setFilter(t.filter)} className={`text-left rounded-xl border p-3 shadow-2xs ${t.tone}`}>
            <span className="block text-2xl font-extrabold leading-none">{t.value}</span>
            <span className="text-[11px] font-semibold">{t.label}</span>
          </button>
        ))}
      </div>

      <div className="flex gap-1.5 overflow-x-auto pb-1" role="tablist" aria-label="Filter notices">
        {chips.map(c => (
          <button key={c.id} type="button" role="tab" aria-selected={filter === c.id} onClick={() => setFilter(c.id)}
            className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold border ${filter === c.id ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'}`}>
            {c.label} <span className="opacity-70">{c.count}</span>
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <EmptyState
          icon={Gavel}
          title={notices.notices.length === 0 ? 'No notices recorded' : 'No notices in this view'}
          description={notices.notices.length === 0 ? 'When you receive a notice from a tax, corporate or labour authority, record it here so its deadline is never missed.' : 'Try a different filter.'}
          actionLabel={canManage && notices.notices.length === 0 ? 'Record a notice' : undefined}
          onAction={canManage ? () => setFormOpen(true) : undefined}
        />
      ) : (
        <div className="space-y-3">
          {visible.map(n => (
            <NoticeCard key={n.id} notice={n} relatedCompliance={notices.compliances.find(c => c.id === n.relatedComplianceId)} onOpen={setOpenId} />
          ))}
        </div>
      )}

      <NoticeFormModal
        isOpen={formOpen}
        onClose={() => { setFormOpen(false); setEditingId(null); }}
        compliances={notices.compliances}
        editing={editing && editingId ? editing : undefined}
        onSubmit={async (input, doc) => {
          if (editing && editingId) {
            await notices.updateDetails(editingId, input);
          } else {
            const created = await notices.create(input, doc);
            setOpenId(created.id);
          }
        }}
      />

      <NoticeDetailModal
        noticeId={openId}
        notices={notices}
        records={records}
        onClose={() => setOpenId(null)}
        onEdit={id => { setEditingId(id); setFormOpen(true); }}
        onOpenComplianceWorkflow={onOpenComplianceWorkflow}
      />
    </div>
  );
};

export const NoticesPage: React.FC<Props> = props => (
  <RequirePermission permission="notices.view" title="Notices are not available for your role">
    <NoticesContent {...props} />
  </RequirePermission>
);
