import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  Search, ShieldCheck, Layers, FileText, Building2, Gavel, Clock, CornerDownLeft, ArrowUp, ArrowDown, X,
  History, Compass
} from 'lucide-react';
import { useBusiness } from '../../context/BusinessContext';
import { useAuth } from '../../context/AuthContext';
import { usePermissions } from '../../context/PermissionContext';
import { documentService, recordsService } from '../../services';
import { noticeService } from '../../services/noticeService';
import { searchService, matchRanges, matchesQuery } from '../../services/searchService';
import { recentRepository } from '../../repositories/recentRepository';
import { DocumentRecord, BusinessRecordItem, SearchResultItem, SearchResultType, GovernmentNotice, RecentItem } from '../../types';
import { NavTab } from '../layout/Sidebar';
import { Skeleton } from '../ui/Skeleton';
import { useDialogFocus } from '../ui/useDialogFocus';
import { SPRING } from '../ui/motionTokens';
import { ROUTES } from '../../constants/routes';

interface GlobalSearchModalProps {
  isOpen: boolean;
  /** Morph out of the header search control (opened with the pointer). */
  morph?: boolean;
  onClose: () => void;
  onNavigateToTab: (tab: NavTab) => void;
  onOpenComplianceWorkflow: (complianceId: string) => void;
  /** For deep links such as a specific notice. */
  onNavigatePath?: (path: string) => void;
}

const TYPE_META: Record<SearchResultType, { label: string; icon: React.ElementType }> = {
  COMPLIANCE: { label: 'Compliance obligations', icon: ShieldCheck },
  NOTICE: { label: 'Notices', icon: Gavel },
  RECORD: { label: 'Business records', icon: Layers },
  DOCUMENT: { label: 'Documents', icon: FileText },
  BUSINESS_INFO: { label: 'Business information', icon: Building2 }
};

const GROUP_ORDER: SearchResultType[] = ['COMPLIANCE', 'NOTICE', 'RECORD', 'DOCUMENT', 'BUSINESS_INFO'];

interface PageShortcut { tab: NavTab; label: string; keywords: string; }

/** Highlights matched character ranges with a subtle mark. */
const Highlighted: React.FC<{ text: string; ranges?: [number, number][] }> = ({ text, ranges }) => {
  if (!ranges || ranges.length === 0) return <>{text}</>;
  const parts: React.ReactNode[] = [];
  let cursor = 0;
  ranges.forEach(([s, e], i) => {
    if (s > cursor) parts.push(text.slice(cursor, s));
    parts.push(<mark key={i} className="rounded-[3px] bg-teal-100 px-px text-inherit">{text.slice(s, e)}</mark>);
    cursor = e;
  });
  if (cursor < text.length) parts.push(text.slice(cursor));
  return <>{parts}</>;
};

type Row =
  | { kind: 'result'; key: string; result: SearchResultItem }
  | { kind: 'recent'; key: string; item: RecentItem }
  | { kind: 'query'; key: string; query: string }
  | { kind: 'page'; key: string; page: PageShortcut; ranges: [number, number][] };

const PalettePanel: React.FC<Omit<GlobalSearchModalProps, 'isOpen'>> = ({ onClose, onNavigateToTab, onOpenComplianceWorkflow, onNavigatePath, morph = true }) => {
  const { compliances, activeBusiness } = useBusiness();
  const { user } = useAuth();
  const { can } = usePermissions();
  const reduce = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const listId = useId();
  useDialogFocus(true, panelRef);

  const [query, setQuery] = useState('');
  const [documents, setDocuments] = useState<DocumentRecord[]>([]);
  const [records, setRecords] = useState<BusinessRecordItem[]>([]);
  const [notices, setNotices] = useState<GovernmentNotice[]>([]);
  const [loading, setLoading] = useState(true);
  const [active, setActive] = useState(0);
  const recent = useMemo(() => recentRepository.get(user?.id, activeBusiness?.id), [user?.id, activeBusiness?.id]);

  const canCompliance = can('compliance.view');
  const canRecords = can('records.view');
  const canNotices = can('notices.view');
  const canIdentifiers = can('business.view_identifiers');

  // Load only the collections this role may see.
  useEffect(() => {
    let live = true;
    const businessId = activeBusiness?.id || 'demo-b1';
    (async () => {
      try {
        const [docs, recs, nts] = await Promise.all([
          canRecords ? documentService.getDocuments(businessId) : Promise.resolve([] as DocumentRecord[]),
          canRecords ? recordsService.getRecords(businessId) : Promise.resolve([] as BusinessRecordItem[]),
          canNotices ? noticeService.list(businessId).catch(() => [] as GovernmentNotice[]) : Promise.resolve([] as GovernmentNotice[])
        ]);
        if (!live) return;
        setDocuments(docs);
        setRecords(recs);
        setNotices(nts);
      } catch {
        // Search still works over what is already loaded.
      } finally {
        if (live) setLoading(false);
      }
    })();
    return () => { live = false; };
  }, [activeBusiness?.id, canRecords, canNotices]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { e.preventDefault(); onClose(); } };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  }, [onClose]);

  const pages: PageShortcut[] = useMemo(() => [
    { tab: 'home' as NavTab, label: 'Home dashboard', keywords: 'home overview dashboard health' },
    ...(canCompliance ? [
      { tab: 'compliance' as NavTab, label: 'Compliance obligations', keywords: 'compliance obligations filings returns' },
      { tab: 'calendar' as NavTab, label: 'Compliance calendar', keywords: 'calendar deadlines due dates' }
    ] : []),
    ...(canNotices ? [{ tab: 'notices' as NavTab, label: 'Notices from authorities', keywords: 'notices demand show cause' }] : []),
    ...(canRecords ? [{ tab: 'documents' as NavTab, label: 'Business records', keywords: 'records documents uploads reconciliation ledger' }] : []),
    ...(can('integrations.view') ? [{ tab: 'integrations' as NavTab, label: 'Accounting software', keywords: 'accounting tally zoho integrations sync' }] : []),
    { tab: 'business' as NavTab, label: 'Business profile', keywords: 'business profile registrations gstin pan' },
    { tab: 'settings' as NavTab, label: 'Settings', keywords: 'settings users access export privacy sessions' },
    { tab: 'guide' as NavTab, label: 'How to use MyCA', keywords: 'guide help how to' }
  ], [can, canCompliance, canNotices, canRecords]);

  const results = useMemo(
    () => searchService.search(query, {
      compliances: canCompliance ? compliances : [],
      documents,
      records,
      notices,
      business: activeBusiness,
      includeIdentifiers: canIdentifiers
    }),
    [query, compliances, documents, records, notices, activeBusiness, canCompliance, canIdentifiers]
  );

  const pageMatches = useMemo(() => {
    const q = query.trim();
    if (q.length < 2) return [];
    return pages
      .filter(p => matchesQuery(q, [p.label, p.keywords]))
      .map(p => ({ page: p, ranges: matchRanges(p.label, q) }))
      .slice(0, 3);
  }, [pages, query]);

  // Flatten into keyboard-navigable rows, grouped.
  const { rows, groups } = useMemo(() => {
    const rows: Row[] = [];
    const groups: { title: string; icon: React.ElementType; start: number; count: number }[] = [];
    const q = query.trim();
    if (q.length < 2) {
      const visibleRecent = recent.items.filter(i =>
        (i.type !== 'COMPLIANCE' || canCompliance) && (i.type !== 'NOTICE' || canNotices) && ((i.type !== 'RECORD' && i.type !== 'DOCUMENT') || canRecords)
      );
      if (visibleRecent.length) {
        groups.push({ title: 'Recently opened', icon: History, start: rows.length, count: visibleRecent.length });
        visibleRecent.forEach(item => rows.push({ kind: 'recent', key: `recent-${item.id}`, item }));
      }
      if (recent.queries.length) {
        groups.push({ title: 'Recent searches', icon: Clock, start: rows.length, count: recent.queries.length });
        recent.queries.forEach(qr => rows.push({ kind: 'query', key: `q-${qr}`, query: qr }));
      }
      return { rows, groups };
    }
    if (pageMatches.length) {
      groups.push({ title: 'Go to', icon: Compass, start: rows.length, count: pageMatches.length });
      pageMatches.forEach(p => rows.push({ kind: 'page', key: `page-${p.page.tab}`, page: p.page, ranges: p.ranges }));
    }
    for (const type of GROUP_ORDER) {
      const items = results.filter(r => r.type === type);
      if (!items.length) continue;
      groups.push({ title: TYPE_META[type].label, icon: TYPE_META[type].icon, start: rows.length, count: items.length });
      items.forEach(r => rows.push({ kind: 'result', key: r.id, result: r }));
    }
    return { rows, groups };
  }, [query, recent, results, pageMatches, canCompliance, canNotices, canRecords]);

  useEffect(() => { setActive(0); }, [query]);

  useEffect(() => {
    const el = listRef.current?.querySelector<HTMLElement>(`[data-row="${active}"]`);
    el?.scrollIntoView({ block: 'nearest' });
  }, [active]);

  const remember = (item: Omit<RecentItem, 'openedAt'>) => {
    recentRepository.recordItem(user?.id, activeBusiness?.id, item);
    if (query.trim().length >= 2) recentRepository.recordQuery(user?.id, activeBusiness?.id, query);
  };

  const openResult = (r: SearchResultItem | RecentItem) => {
    remember({ id: r.id, type: r.type, title: r.title, subtitle: r.subtitle, navigateTab: r.navigateTab, complianceId: r.complianceId, noticeId: r.noticeId });
    onClose();
    if (r.type === 'COMPLIANCE' && r.complianceId) { onOpenComplianceWorkflow(r.complianceId); return; }
    if (r.type === 'NOTICE' && r.noticeId && onNavigatePath) { onNavigatePath(ROUTES.noticeDetail(r.noticeId)); return; }
    onNavigateToTab(r.navigateTab as NavTab);
  };

  const activate = (row: Row) => {
    if (row.kind === 'result') openResult(row.result);
    else if (row.kind === 'recent') openResult(row.item);
    else if (row.kind === 'query') { setQuery(row.query); inputRef.current?.focus(); }
    else { if (query.trim().length >= 2) recentRepository.recordQuery(user?.id, activeBusiness?.id, query); onClose(); onNavigateToTab(row.page.tab); }
  };

  const onInputKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive(a => (rows.length ? (a + 1) % rows.length : 0)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(a => (rows.length ? (a - 1 + rows.length) % rows.length : 0)); }
    else if (e.key === 'Enter' && rows[active]) { e.preventDefault(); activate(rows[active]); }
  };

  const typed = query.trim().length >= 2;
  const showSkeleton = typed && loading;

  const renderRow = (row: Row, index: number) => {
    const isActive = index === active;
    let Icon: React.ElementType = Search;
    let title: React.ReactNode = '';
    let subtitle: React.ReactNode = null;
    if (row.kind === 'result') {
      Icon = TYPE_META[row.result.type].icon;
      title = <Highlighted text={row.result.title} ranges={row.result.titleRanges} />;
      subtitle = row.result.subtitle ? <Highlighted text={row.result.subtitle} ranges={row.result.subtitleRanges} /> : null;
    } else if (row.kind === 'recent') {
      Icon = TYPE_META[row.item.type]?.icon ?? History;
      title = row.item.title;
      subtitle = row.item.subtitle;
    } else if (row.kind === 'query') {
      Icon = Clock;
      title = row.query;
    } else {
      Icon = Compass;
      title = <Highlighted text={row.page.label} ranges={row.ranges} />;
      subtitle = 'Open section';
    }
    return (
      <div
        key={row.key}
        id={`${listId}-opt-${index}`}
        data-row={index}
        role="option"
        aria-selected={isActive}
        onMouseMove={() => setActive(index)}
        onClick={() => activate(row)}
        className={`relative flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 transition-colors duration-100 ${isActive ? 'bg-indigo-50/90' : ''}`}
      >
        {isActive && <span className="absolute inset-y-1.5 left-0 w-[3px] rounded-full bg-indigo-600" aria-hidden="true" />}
        <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${isActive ? 'bg-white text-indigo-700 shadow-2xs' : 'bg-slate-900/[0.05] text-slate-500'}`}>
          <Icon size={15} aria-hidden="true" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[13px] font-semibold text-slate-900">{title}</span>
          {subtitle && <span className="block truncate text-xs text-slate-500">{subtitle}</span>}
        </span>
        {isActive && <CornerDownLeft size={14} className="shrink-0 text-indigo-500" aria-hidden="true" />}
      </div>
    );
  };

  return (
    <div className="fixed inset-0 z-[55] flex items-start justify-center px-3 pt-[max(0.75rem,env(safe-area-inset-top))] sm:px-4 sm:pt-[12vh]" role="dialog" aria-modal="true" aria-label="Search MyCA">
      <motion.div
        className="fixed inset-0 bg-slate-950/40 backdrop-blur-[6px]"
        onClick={onClose}
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { duration: 0.18 } }}
        exit={{ opacity: 0, transition: { duration: 0.14 } }}
      />
      <motion.div
        ref={panelRef}
        className="glass-float relative z-10 flex max-h-[min(640px,calc(100dvh-1.5rem))] w-full max-w-2xl flex-col overflow-hidden rounded-3xl"
        initial={reduce || !morph ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
        animate={reduce || !morph ? { opacity: 1, transition: { duration: 0.09 } } : { opacity: 1, y: 0, scale: 1, transition: SPRING.panel }}
        exit={reduce || !morph ? { opacity: 0, transition: { duration: 0.08 } } : { opacity: 0, y: -6, scale: 0.98, transition: { duration: 0.13 } }}
      >
        {/* Opened with the pointer, the field morphs out of the header search
            control (shared layoutId). Opened from the keyboard (Ctrl K, "/"),
            it is simply there: something used this often must not make you wait. */}
        <motion.div layoutId={reduce || !morph ? undefined : 'global-search-surface'} transition={SPRING.panel} className="field-shell relative m-2 flex items-center gap-2 rounded-2xl bg-white px-3.5 shadow-[0_0_0_1px_rgb(30_48_110/0.1),0_4px_14px_-6px_rgb(20_34_78/0.18)]">
          <Search size={18} className="shrink-0 text-indigo-600" aria-hidden="true" />
          <input
            ref={inputRef}
            data-autofocus=""
            data-bare=""
            type="text"
            role="combobox"
            aria-expanded={rows.length > 0}
            aria-controls={listId}
            aria-activedescendant={rows[active] ? `${listId}-opt-${active}` : undefined}
            aria-autocomplete="list"
            aria-label="Search obligations, notices, records, documents and business details"
            value={query}
            onChange={e => setQuery(e.target.value)}
            onKeyDown={onInputKeyDown}
            placeholder="Search obligations, notices, records… e.g. GSTR-3B, bank statement, PAN"
            className="h-12 min-w-0 flex-1 bg-transparent text-[15px] text-slate-900 placeholder:text-slate-400 outline-none focus-visible:shadow-none"
            autoComplete="off"
            spellCheck={false}
          />
          {query && (
            <button type="button" onClick={() => { setQuery(''); inputRef.current?.focus(); }} className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-900/5 hover:text-slate-700" aria-label="Clear search">
              <X size={15} />
            </button>
          )}
          <button type="button" onClick={onClose} className="hidden rounded-lg border border-slate-200 px-1.5 py-0.5 text-[11px] font-bold text-slate-500 hover:bg-slate-50 sm:block" aria-label="Close search">
            Esc
          </button>
        </motion.div>

        <div ref={listRef} id={listId} role="listbox" aria-label="Search results" className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-2 pb-2">
          {showSkeleton ? (
            <div className="space-y-2 p-2" aria-hidden="true">
              {[0, 1, 2, 3].map(i => (
                <div key={i} className="flex items-center gap-3 px-1 py-1.5">
                  <Skeleton className="h-8 w-8 rounded-lg" />
                  <div className="flex-1 space-y-1.5"><Skeleton className="h-3 w-3/5" /><Skeleton className="h-2.5 w-2/5" /></div>
                </div>
              ))}
            </div>
          ) : rows.length === 0 ? (
            <div className="px-6 py-10 text-center">
              {typed ? (
                <>
                  <p className="text-sm font-bold text-slate-900">Nothing matches “{query.trim()}”</p>
                  <p className="mx-auto mt-1.5 max-w-sm text-xs leading-relaxed text-slate-500">
                    Search looks across obligations, notices, records, documents and your business profile, and allows small spelling mistakes.
                    Try a form code (GSTR-3B, TDS), a period (April 2026) or a source (HDFC Bank).
                  </p>
                </>
              ) : (
                <>
                  <p className="text-sm font-bold text-slate-900">Find anything in this business</p>
                  <p className="mx-auto mt-1.5 max-w-sm text-xs leading-relaxed text-slate-500">
                    Type at least two characters. Abbreviations work too: “pf”, “tds”, “itc”.
                  </p>
                </>
              )}
            </div>
          ) : (
            groups.map(g => (
              <div key={g.title} role="group" aria-label={g.title} className="pt-2">
                <p className="flex items-center gap-1.5 px-3 pb-1 pt-1 text-[11px] font-bold uppercase tracking-[0.08em] text-slate-500">
                  <g.icon size={12} aria-hidden="true" />
                  {g.title}
                  <span className="font-semibold tabular-nums text-slate-400">{g.count}</span>
                </p>
                {rows.slice(g.start, g.start + g.count).map((row, i) => renderRow(row, g.start + i))}
              </div>
            ))
          )}
        </div>

        <div className="hidden shrink-0 items-center gap-4 border-t border-slate-900/[0.06] bg-white/60 px-4 py-2 text-[11px] font-medium text-slate-500 sm:flex">
          <span className="inline-flex items-center gap-1"><ArrowUp size={11} /><ArrowDown size={11} /> to move</span>
          <span className="inline-flex items-center gap-1"><CornerDownLeft size={11} /> to open</span>
          <span className="ml-auto">Only items your role can access are searched.</span>
        </div>
      </motion.div>
    </div>
  );
};

/**
 * Global search palette across compliance obligations, notices, records,
 * documents and business facts. Results respect the signed-in role's
 * permissions; compliance results open their guided workflow directly.
 */
export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({ isOpen, ...props }) =>
  createPortal(<AnimatePresence>{isOpen && <PalettePanel key="palette" {...props} />}</AnimatePresence>, document.body);
