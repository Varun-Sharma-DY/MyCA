import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  Home,
  ShieldCheck,
  Calendar,
  FileText,
  Building2,
  MoreHorizontal,
  Sparkles,
  ChevronsUpDown,
  Plus,
  Layers,
  Gavel,
  BookOpen,
  Settings as SettingsIcon,
  PanelLeftClose,
  PanelLeftOpen,
  Check,
  CircleAlert,
  CircleCheck
} from 'lucide-react';
import { useBusiness } from '../../context/BusinessContext';
import { BrandLogo } from '../common/BrandLogo';
import { useComplianceHealth } from '../../hooks/useComplianceHealth';
import { usePermissions } from '../../context/PermissionContext';
import type { Permission } from '../../types';
import { Popover, MenuItem } from '../ui/Popover';
import { Tooltip } from '../ui/Tooltip';
import { useLiquidIndicator } from '../ui/useLiquidIndicator';

export type NavTab = 'home' | 'compliance' | 'calendar' | 'documents' | 'integrations' | 'business' | 'notices' | 'settings' | 'more' | 'guide';

interface SidebarProps {
  currentTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  onOpenMyCA: () => void;
  onOpenAddBusiness: () => void;
}

interface NavItem {
  id: NavTab;
  label: string;
  short: string;
  icon: React.ElementType;
  needs?: Permission;
}

/** Grouped so the eye scans four short lists instead of one long one. */
const NAV_GROUPS: { title: string; items: NavItem[] }[] = [
  {
    title: 'Workspace',
    items: [
      { id: 'home', label: 'Home', short: 'Home', icon: Home },
      { id: 'compliance', label: 'Compliance', short: 'Filings', icon: ShieldCheck, needs: 'compliance.view' },
      { id: 'notices', label: 'Notices', short: 'Notices', icon: Gavel, needs: 'notices.view' },
      { id: 'calendar', label: 'Calendar', short: 'Calendar', icon: Calendar, needs: 'compliance.view' }
    ]
  },
  {
    title: 'Records',
    items: [
      { id: 'documents', label: 'Business Records', short: 'Records', icon: FileText, needs: 'records.view' },
      { id: 'integrations', label: 'Accounting Software', short: 'Accounts', icon: Layers, needs: 'integrations.view' }
    ]
  },
  {
    title: 'Organisation',
    items: [
      { id: 'business', label: 'Business Profile', short: 'Profile', icon: Building2 },
      { id: 'settings', label: 'Settings', short: 'Settings', icon: SettingsIcon }
    ]
  },
  {
    title: 'Help',
    items: [
      { id: 'more', label: 'More', short: 'More', icon: MoreHorizontal },
      { id: 'guide', label: 'How to use', short: 'Guide', icon: BookOpen }
    ]
  }
];

const COLLAPSE_KEY = 'myca_sidebar_collapsed';

function initials(name?: string): string {
  if (!name) return '—';
  return name.split(/\s+/).filter(w => /[A-Za-z]/.test(w[0] ?? '')).slice(0, 2).map(w => w[0]!.toUpperCase()).join('');
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentTab,
  onSelectTab,
  onOpenMyCA,
  onOpenAddBusiness
}) => {
  const { businesses, activeBusiness, compliances, switchBusiness } = useBusiness();
  const [showBusinessMenu, setShowBusinessMenu] = useState(false);
  const [collapsed, setCollapsed] = useState<boolean>(() => {
    try { return localStorage.getItem(COLLAPSE_KEY) === '1'; } catch { return false; }
  });
  const reduce = useReducedMotion();

  useEffect(() => {
    try { localStorage.setItem(COLLAPSE_KEY, collapsed ? '1' : '0'); } catch { /* storage unavailable */ }
  }, [collapsed]);

  const { can } = usePermissions();
  const healthFacts = useComplianceHealth(activeBusiness, compliances);
  const isOnTrack = !healthFacts || (healthFacts.overdueCount === 0 && healthFacts.blockingGapCount === 0);
  const overdue = compliances.filter(c => c.status === 'OVERDUE').length;
  const dueSoon = compliances.filter(c => c.status === 'DUE_SOON').length;

  const groups = NAV_GROUPS
    .map(g => ({ ...g, items: g.items.filter(i => !i.needs || can(i.needs)) }))
    .filter(g => g.items.length > 0);

  const liquid = useLiquidIndicator(currentTab, 'y');

  const badgeFor = (id: NavTab): { value: number; tone: 'danger' | 'warn' } | null => {
    if (id === 'compliance' && overdue + dueSoon > 0) return { value: overdue + dueSoon, tone: overdue > 0 ? 'danger' : 'warn' };
    return null;
  };

  return (
    <motion.aside
      className="relative z-20 hidden shrink-0 select-none flex-col border-r text-slate-200 md:flex"
      id="desktop-sidebar"
      aria-label="Application Primary Navigation"
      initial={false}
      animate={{ width: collapsed ? 'var(--sidebar-w-collapsed)' : 'var(--sidebar-w)' }}
      transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 38 }}
    >
      {/* Brand + collapse */}
      <div className={`flex items-center px-4 pt-4 ${collapsed ? 'flex-col gap-3' : 'justify-between'}`}>
        <div className="flex items-center gap-2.5 min-w-0">
          <BrandLogo size={34} />
          {!collapsed && (
            <div className="min-w-0 leading-tight">
              <span className="block font-display text-lg font-semibold tracking-tight text-white">MyCA</span>
              <span className="block truncate text-[11px] text-slate-400">Compliance workspace</span>
            </div>
          )}
        </div>
        <Tooltip label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'} side={collapsed ? 'right' : 'bottom'}>
          <button
            type="button"
            onClick={() => setCollapsed(c => !c)}
            className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            aria-pressed={collapsed}
          >
            {collapsed ? <PanelLeftOpen size={17} /> : <PanelLeftClose size={17} />}
          </button>
        </Tooltip>
      </div>

      {/* Business switcher */}
      <div className="px-3 pt-4">
        <Popover
          open={showBusinessMenu}
          onOpenChange={setShowBusinessMenu}
          align="start"
          role="menu"
          tone="ink"
          label="Switch business"
          className={collapsed ? 'w-64' : 'w-full'}
          wrapperClassName="w-full"
          trigger={props => (
            <button
              {...props}
              type="button"
              aria-label={`Active business: ${activeBusiness?.legalName ?? 'none'}. Switch business`}
              className={`group flex w-full items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.06] p-2 text-left transition-colors hover:bg-white/[0.1] ${collapsed ? 'justify-center' : ''}`}
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-400/40 to-teal-400/30 text-[11px] font-bold text-white ring-1 ring-white/15">
                {initials(activeBusiness?.legalName)}
              </span>
              {!collapsed && (
                <>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-xs font-semibold text-white">{activeBusiness?.legalName || 'Select business'}</span>
                    <span className="block truncate text-[11px] capitalize text-slate-400">
                      {activeBusiness?.entityType?.replace(/_/g, ' ').toLowerCase() || 'Registered entity'}
                    </span>
                  </span>
                  <ChevronsUpDown size={14} className="shrink-0 text-slate-400 group-hover:text-slate-200" aria-hidden="true" />
                </>
              )}
            </button>
          )}
        >
          <div className="p-1.5">
            <p className="px-2.5 pb-1 pt-1 text-[10.5px] font-bold uppercase tracking-[0.08em] text-slate-400">Your businesses</p>
            <div className="max-h-56 space-y-0.5 overflow-y-auto">
              {businesses.map(b => (
                <MenuItem
                  key={b.id}
                  tone="ink"
                  selected={b.id === activeBusiness?.id}
                  onSelect={() => { switchBusiness(b.id); setShowBusinessMenu(false); }}
                  description={b.registrations.gstin ? 'GST registered' : 'Not GST registered'}
                  trailing={b.id === activeBusiness?.id ? <Check size={14} className="text-teal-300" aria-label="Current" /> : null}
                >
                  {b.legalName}
                </MenuItem>
              ))}
            </div>
          </div>
          <div className="border-t border-white/10 p-1.5">
            <MenuItem tone="ink" icon={<Plus size={14} />} onSelect={() => { setShowBusinessMenu(false); onOpenAddBusiness(); }}>
              Add another business
            </MenuItem>
          </div>
        </Popover>
      </div>

      {/* Navigation */}
      <nav className="relative mt-3 flex-1 overflow-y-auto px-3 pb-3" aria-label="Sections">
        <div ref={liquid.containerRef as React.RefObject<HTMLDivElement>} className="relative isolate">
          {/* Liquid selection indicator */}
          <motion.span
            aria-hidden="true"
            className="absolute inset-x-0 -z-10 rounded-xl bg-gradient-to-r from-white/[0.14] to-white/[0.06] shadow-[inset_0_1px_0_rgb(255_255_255/0.12),0_8px_20px_-10px_rgb(0_0_0/0.6)] ring-1 ring-white/10"
            style={{ top: liquid.start, height: liquid.size, opacity: liquid.ready }}
          >
            <span className="absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-r-full bg-teal-300 shadow-[0_0_12px_oklch(0.83_0.11_178/0.9)]" />
          </motion.span>

          {groups.map((group, gi) => (
            <div key={group.title} className={gi > 0 ? 'mt-4' : ''}>
              {collapsed ? (
                gi > 0 && <div className="mx-3 mb-2 h-px bg-white/10" aria-hidden="true" />
              ) : (
                <p className="px-3 pb-1.5 text-[10.5px] font-bold uppercase tracking-[0.09em] text-slate-500">{group.title}</p>
              )}
              <ul className="space-y-0.5">
                {group.items.map(item => {
                  const Icon = item.icon;
                  const isActive = currentTab === item.id;
                  const badge = badgeFor(item.id);
                  return (
                    <li key={item.id}>
                      <button
                        ref={liquid.register(item.id)}
                        type="button"
                        onClick={() => onSelectTab(item.id)}
                        aria-current={isActive ? 'page' : undefined}
                        title={collapsed ? item.label : undefined}
                        className={`relative w-full rounded-xl transition-colors duration-150 ${
                          collapsed ? 'flex flex-col items-center gap-1 px-1 py-2' : 'flex items-center gap-3 px-3 py-2.5'
                        } ${isActive ? 'text-white' : 'text-slate-400 hover:bg-white/[0.05] hover:text-slate-100'}`}
                      >
                        <span className="relative">
                          <Icon size={collapsed ? 19 : 17} className={isActive ? 'text-teal-200' : ''} aria-hidden="true" />
                          {badge && collapsed && (
                            <span className={`absolute -right-2 -top-1.5 min-w-4 rounded-full px-1 text-center text-[9.5px] font-bold leading-4 tabular-nums ${badge.tone === 'danger' ? 'bg-rose-500 text-white' : 'bg-amber-400 text-slate-950'}`}>
                              {badge.value}
                            </span>
                          )}
                        </span>
                        {collapsed ? (
                          <span className={`text-[10.5px] font-semibold leading-none ${isActive ? 'text-white' : ''}`}>{item.short}</span>
                        ) : (
                          <>
                            <span className={`flex-1 text-left text-[13px] ${isActive ? 'font-bold' : 'font-semibold'}`}>{item.label}</span>
                            {badge && (
                              <span
                                className={`rounded-full px-1.5 text-[10.5px] font-bold leading-[18px] tabular-nums ${badge.tone === 'danger' ? 'bg-rose-500/90 text-white' : 'bg-amber-400/90 text-slate-950'}`}
                                aria-label={`${badge.value} ${badge.tone === 'danger' ? 'need attention, including overdue' : 'due soon'}`}
                              >
                                {badge.value}
                              </span>
                            )}
                          </>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </nav>

      {/* Assistant launcher */}
      <div className="border-t border-white/[0.07] p-3">
        <button
          type="button"
          onClick={onOpenMyCA}
          className={`group flex w-full items-center gap-2.5 rounded-xl border border-teal-300/20 bg-gradient-to-r from-teal-400/[0.12] via-indigo-400/[0.08] to-transparent p-2.5 text-left transition-[border-color,background-color] hover:border-teal-300/40 ${collapsed ? 'justify-center' : ''}`}
          aria-label="Open MyCA assistant"
        >
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-teal-300/15 text-teal-200 ring-1 ring-teal-300/30 transition-transform duration-200 group-hover:scale-105">
            <Sparkles size={14} aria-hidden="true" />
          </span>
          {!collapsed && (
            <span className="min-w-0 flex-1">
              <span className="block text-xs font-bold text-white">Ask MyCA</span>
              <span className="block truncate text-[11px] text-slate-400">Rules, due dates, documents</span>
            </span>
          )}
        </button>
      </div>

      {/* Compliance health — explainable facts, not a bare score */}
      <div className={`border-t border-white/[0.07] bg-black/20 px-4 py-3 ${collapsed ? 'flex justify-center' : ''}`}>
        {collapsed ? (
          <span title={healthFacts?.facts[0] ?? 'No active business selected.'} className={isOnTrack ? 'text-teal-300' : 'text-rose-300'}>
            {isOnTrack ? <CircleCheck size={18} aria-label="On track" /> : <CircleAlert size={18} aria-label="Needs attention" />}
          </span>
        ) : (
          <div role="status">
            <p className="mb-1 flex items-center gap-1.5 text-[11px] font-semibold text-slate-400">
              {isOnTrack ? <CircleCheck size={13} className="text-teal-300" aria-hidden="true" /> : <CircleAlert size={13} className="text-rose-300" aria-hidden="true" />}
              Compliance health · {isOnTrack ? 'On track' : 'Needs attention'}
            </p>
            <p className={`text-[11.5px] leading-snug ${isOnTrack ? 'text-teal-100/90' : 'text-rose-200'}`}>
              {healthFacts ? healthFacts.facts[0] : 'No active business selected.'}
            </p>
          </div>
        )}
      </div>
    </motion.aside>
  );
};
