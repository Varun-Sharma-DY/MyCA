import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { listItemMotion } from '../../components/ui/motionTokens';
import { useLocation, useNavigate } from 'react-router-dom';
import { Gavel, Plus, Info } from 'lucide-react';
import { PageHeader } from '../../components/ui/PageHeader';
import { SegmentedControl } from '../../components/ui/SegmentedControl';
import { Button } from '../../components/ui/Button';
import { useViewState } from '../../hooks/useViewState';
import { ROUTES } from '../../constants/routes';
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
import { RollingNumber } from '../../components/ui/RollingNumber';

interface Props {
  onOpenComplianceWorkflow?: (complianceId: string) => void;
}

type Filter = 'ALL' | 'OPEN' | 'OVERDUE' | NoticeStatus;

const NoticesContent: React.FC<Props> = ({ onOpenComplianceWorkflow }) => {
  const reduceMotion = useReducedMotion();
  const notices = useNotices();
  const { can } = usePermissions();
  const { activeBusiness } = useBusiness();
  const [filter, setFilter] = useViewState<Filter>(`notices.filter:${activeBusiness?.id ?? 'none'}`, 'OPEN');
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const location = useLocation();
  const navigate = useNavigate();
  // A notice can be opened directly from its link (/notices/:id), e.g. from search.
  const linkedId = location.pathname.startsWith(`${ROUTES.notices}/`) ? decodeURIComponent(location.pathname.slice(ROUTES.notices.length + 1)) : null;
  const [openId, setOpenIdState] = useState<string | null>(linkedId);
  useEffect(() => { if (linkedId) setOpenIdState(linkedId); }, [linkedId]);
  const setOpenId = (id: string | null) => {
    setOpenIdState(id);
    if (!id && linkedId) navigate(ROUTES.notices, { replace: true });
  };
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

  if (notices.isLoading) return <LoadingState message="Loading notices…" subMessage="" rows={4} />;
  if (notices.error) return <ErrorState title="We couldn't load your notices" message={notices.error} onRetry={notices.retry} />;

  const tiles: { label: string; value: number; filter: Filter; tone: string }[] = [
    { label: 'Overdue', value: summary.overdue, filter: 'OVERDUE', tone: summary.overdue ? 'text-rose-700' : 'text-slate-900' },
    { label: 'Due within 7 days', value: summary.dueWithin7Days, filter: 'OPEN', tone: summary.dueWithin7Days ? 'text-amber-800' : 'text-slate-900' },
    { label: 'Action required', value: summary.actionRequired, filter: 'ACTION_REQUIRED', tone: 'text-slate-900' },
    { label: 'Open notices', value: summary.open, filter: 'OPEN', tone: 'text-slate-900' }
  ];

  const chips: { id: Filter; label: string; count: number }[] = [
    { id: 'OPEN', label: 'Open', count: summary.open },
    { id: 'ALL', label: 'All', count: summary.total },
    ...(['NEW', 'UNDER_REVIEW', 'ACTION_REQUIRED', 'RESPONDED', 'CLOSED'] as NoticeStatus[]).map(s => ({
      id: s as Filter, label: NOTICE_STATUS_LABEL[s], count: notices.notices.filter(n => n.status === s).length
    }))
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Notices"
        eyebrowIcon={<Gavel size={13} />}
        title="Notices from authorities"
        description="Record each notice, watch its response deadline, keep its documents and notes together, and understand what it is about."
        actions={canManage ? (
          <Button
            variant="primary"
            magnetic
            leadingIcon={<Plus size={15} aria-hidden="true" />}
            onClick={() => { setEditingId(null); setFormOpen(true); }}
          >
            Record a notice
          </Button>
        ) : undefined}
      />

      <p className="flex items-start gap-2.5 rounded-2xl bg-amber-50/80 p-3.5 text-[12.5px] leading-relaxed text-amber-950 ring-1 ring-amber-200/80">
        <Info size={15} className="mt-0.5 shrink-0 text-amber-700" aria-hidden="true" />
        <span>MyCA tracks notices and explains them in general terms. It does not reply to authorities or file anything for you, and its explanations are not legal or professional advice.</span>
      </p>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 stagger-in">
        {tiles.map((t, i) => (
          <button
            key={t.label}
            type="button"
            onClick={() => setFilter(t.filter)}
            style={{ ['--i' as string]: i }}
            aria-pressed={filter === t.filter && t.label !== 'Due within 7 days'}
            className={`glass rounded-2xl p-4 text-left ${filter === t.filter && t.label !== 'Due within 7 days' ? 'ring-2 ring-indigo-500/60' : ''}`}
          >
            <RollingNumber value={t.value} className={`font-display text-3xl font-semibold leading-none tabular-nums ${t.tone}`} />
            <span className="mt-1.5 block text-xs font-semibold text-slate-600">{t.label}</span>
          </button>
        ))}
      </div>

      <SegmentedControl<Filter>
        ariaLabel="Filter notices"
        value={filter}
        onChange={setFilter}
        showCheck
        options={chips.map(c => ({ value: c.id, label: c.label, count: c.count, countTone: c.id === 'OVERDUE' ? 'danger' as const : undefined }))}
      />

      {visible.length === 0 ? (
        <EmptyState
          icon={Gavel}
          title={notices.notices.length === 0 ? 'No notices recorded' : 'No notices in this view'}
          description={notices.notices.length === 0
            ? 'When you receive a notice from a tax, corporate or labour authority, record it here so its response deadline is tracked and its documents stay together.'
            : 'No notice currently has this status. Choose All to see every notice you have recorded.'}
          secondaryActionLabel={notices.notices.length > 0 && filter !== 'ALL' ? 'Show all notices' : undefined}
          onSecondaryAction={notices.notices.length > 0 ? () => setFilter('ALL') : undefined}
          actionLabel={canManage && notices.notices.length === 0 ? 'Record a notice' : undefined}
          onAction={canManage ? () => setFormOpen(true) : undefined}
        />
      ) : (
        <ul className="relative space-y-3 stagger-in">
          <AnimatePresence initial={false} mode="popLayout">
            {visible.map((n, i) => (
              <motion.li key={n.id} style={{ ['--i' as string]: i }} {...listItemMotion(!!reduceMotion)}>
                <NoticeCard notice={n} relatedCompliance={notices.compliances.find(c => c.id === n.relatedComplianceId)} onOpen={setOpenId} />
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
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
