import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Home,
  ShieldCheck,
  Calendar,
  FileText,
  Building2,
  MoreHorizontal,
  Sparkles,
  ChevronsUpDown,
  ChevronsRight,
  Plus,
  Layers,
  Gavel,
  BookOpen,
  Settings as SettingsIcon,
  Pin,
  PinOff,
  Check
} from 'lucide-react';
import { useBusiness } from '../../context/BusinessContext';
import { BrandLogo } from '../common/BrandLogo';
import { useComplianceHealth } from '../../hooks/useComplianceHealth';
import { usePermissions } from '../../context/PermissionContext';
import type { Permission } from '../../types';
import { Popover, MenuItem } from '../ui/Popover';
import { useLiquidIndicator } from '../ui/useLiquidIndicator';
import { useScrollFade } from '../ui/useScrollFade';
import { useSidebarReveal } from './useSidebarReveal';
import { RollingNumber } from '../ui/RollingNumber';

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
  icon: React.ElementType;
  needs?: Permission;
}

/** Grouped so the eye scans four short lists instead of one long one. */
const NAV_GROUPS: { title: string; items: NavItem[] }[] = [
  {
    title: 'Workspace',
    items: [
      { id: 'home', label: 'Home', icon: Home },
      { id: 'compliance', label: 'Compliance', icon: ShieldCheck, needs: 'compliance.view' },
      { id: 'notices', label: 'Notices', icon: Gavel, needs: 'notices.view' },
      { id: 'calendar', label: 'Calendar', icon: Calendar, needs: 'compliance.view' }
    ]
  },
  {
    title: 'Records',
    items: [
      { id: 'documents', label: 'Business records', icon: FileText, needs: 'records.view' },
      { id: 'integrations', label: 'Accounting software', icon: Layers, needs: 'integrations.view' }
    ]
  },
  {
    title: 'Organisation',
    items: [
      { id: 'business', label: 'Business profile', icon: Building2 },
      { id: 'settings', label: 'Settings', icon: SettingsIcon }
    ]
  },
  {
    title: 'Help',
    items: [
      { id: 'more', label: 'More', icon: MoreHorizontal },
      { id: 'guide', label: 'How to use', icon: BookOpen }
    ]
  }
];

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
  const reveal = useSidebarReveal(showBusinessMenu);
  const { expanded, pinned } = reveal;

  const { can } = usePermissions();
  const healthFacts = useComplianceHealth(activeBusiness, compliances);
  const isOnTrack = !healthFacts || (healthFacts.overdueCount === 0 && healthFacts.blockingGapCount === 0);
  const overdue = compliances.filter(c => c.status === 'OVERDUE').length;
  const dueSoon = compliances.filter(c => c.status === 'DUE_SOON').length;

  const groups = NAV_GROUPS
    .map(g => ({ ...g, items: g.items.filter(i => !i.needs || can(i.needs)) }))
    .filter(g => g.items.length > 0);

  const liquid = useLiquidIndicator(currentTab, 'y');
  const navFade = useScrollFade<HTMLElement>({ axis: 'y' });

  const badgeFor = (id: NavTab): { value: number; tone: 'danger' | 'warn' } | null => {
    if (id === 'compliance' && overdue + dueSoon > 0) return { value: overdue + dueSoon, tone: overdue > 0 ? 'danger' : 'warn' };
    return null;
  };

  /** Text that sits beside an icon: hidden (not removed) while the rail is closed. */
  const reveal_text = `min-w-0 overflow-hidden whitespace-nowrap transition-[opacity,transform] duration-200 ${
    expanded ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-1.5'
  }`;
  /** Labels cascade in from the top as the rail opens, and leave together. */
  const cascade = (i: number): React.CSSProperties => ({
    transitionDelay: expanded ? `${50 + Math.min(i, 14) * 16}ms` : '0ms',
    transitionTimingFunction: expanded ? 'var(--spring-snappy)' : 'ease'
  });
  // Order of each label in the cascade (brand, business, then the menu).
  const order = new Map<string, number>();
  let next = 2;
  groups.forEach(g => { order.set(`group:${g.title}`, next++); g.items.forEach(i => order.set(i.id, next++)); });
  const lastIndex = next;

  return (
    // The spacer keeps the page layout still; the rail expands over it.
    <div
      className="relative z-40 hidden shrink-0 transition-[width] duration-[360ms] ease-[var(--spring-snappy)] md:block"
      data-spatial-group="nav"
      data-spatial-enter="current"
      data-spatial-contain="y"
      data-spatial-footprint=""
      style={{ width: pinned ? 'var(--sidebar-w)' : 'var(--sidebar-w-collapsed)' }}
    >
      <aside
        ref={reveal.rootRef}
        id="desktop-sidebar"
        aria-label="Application Primary Navigation"
        data-expanded={expanded}
        {...reveal.handlers}
        className={`absolute inset-y-0 left-0 flex select-none flex-col overflow-hidden border-r text-slate-200 transition-[width,box-shadow] duration-[360ms] ease-[var(--spring-snappy)] ${
          expanded && !pinned ? 'shadow-[24px_0_60px_-24px_rgb(6_10_30/0.65)]' : ''
        }`}
        style={{ width: expanded ? 'var(--sidebar-w)' : 'var(--sidebar-w-collapsed)' }}
      >
        {/* Brand */}
        <div className="flex h-16 shrink-0 items-center">
          <span className="flex w-[var(--sidebar-w-collapsed)] shrink-0 justify-center">
            <BrandLogo size={36} />
          </span>
          <span className={`${reveal_text} -ml-2 flex-1 leading-tight`} style={cascade(0)}>
            <span className="block font-display text-lg font-semibold tracking-tight text-white">MyCA</span>
            <span className="block truncate text-[11px] text-slate-400">Compliance workspace</span>
          </span>
          <button
            type="button"
            onClick={reveal.togglePinned}
            className={`mr-3 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-[opacity,background-color,color] duration-200 hover:bg-white/10 hover:text-white ${
              pinned ? 'bg-teal-300/15 text-teal-200' : 'text-slate-400'
            } ${expanded ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
            aria-label={pinned ? 'Unpin sidebar (collapse when not in use)' : 'Pin sidebar open'}
            aria-pressed={pinned}
            title={pinned ? 'Unpin sidebar' : 'Pin sidebar open'}
          >
            {pinned ? <PinOff size={15} aria-hidden="true" /> : <Pin size={15} aria-hidden="true" />}
          </button>
        </div>

        {/* Touch screens have no hover, so they get an explicit toggle */}
        <button
          type="button"
          onClick={reveal.toggleTouch}
          className="mx-3 mb-1 hidden h-9 shrink-0 items-center justify-center rounded-xl text-slate-400 hover:bg-white/10 [@media(hover:none)]:flex"
          aria-label={expanded ? 'Close navigation' : 'Open navigation'}
          aria-expanded={expanded}
        >
          <ChevronsRight size={17} className={`transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`} aria-hidden="true" />
        </button>

        {/* Business switcher */}
        <div className="shrink-0 px-3 pt-1">
          <Popover
            open={showBusinessMenu}
            onOpenChange={setShowBusinessMenu}
            align="stretch"
            role="menu"
            tone="ink"
            label="Switch business"
            wrapperClassName="w-full"
            trigger={props => (
              <button
                {...props}
                type="button"
                aria-label={`Active business: ${activeBusiness?.legalName ?? 'none'}. Switch business`}
                className={`group flex h-12 w-full items-center gap-1 rounded-xl border text-left transition-colors ${
                  expanded ? 'border-white/10 bg-white/[0.06] hover:bg-white/[0.11]' : 'border-transparent hover:bg-white/[0.08]'
                }`}
              >
                <span className="flex w-[58px] shrink-0 justify-center">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-linear-to-br from-indigo-400/50 to-teal-400/35 text-[11px] font-bold text-white ring-1 ring-white/15">
                    {initials(activeBusiness?.legalName)}
                  </span>
                </span>
                <span className={`${reveal_text} flex-1`} style={cascade(1)}>
                  <span className="block truncate text-xs font-semibold text-white">{activeBusiness?.legalName || 'Select business'}</span>
                  <span className="block truncate text-[11px] capitalize text-slate-400">
                    {activeBusiness?.entityType?.replace(/_/g, ' ').toLowerCase() || 'Registered entity'}
                  </span>
                </span>
                <ChevronsUpDown size={14} className={`mr-2 shrink-0 text-slate-400 ${expanded ? '' : 'opacity-0'}`} aria-hidden="true" />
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
        <nav ref={navFade.ref} style={navFade.style} className="relative mt-2 flex-1 overflow-y-auto overflow-x-hidden px-3 pb-3" aria-label="Sections">
          <div ref={liquid.containerRef as React.RefObject<HTMLDivElement>} className="relative isolate">
            {/* Liquid selection indicator */}
            <motion.span
              aria-hidden="true"
              className="absolute inset-x-0 -z-10 rounded-xl bg-linear-to-r from-white/[0.16] to-white/[0.06] shadow-[inset_0_1px_0_rgb(255_255_255/0.14),0_8px_20px_-10px_rgb(0_0_0/0.6)] ring-1 ring-white/10"
              style={{ top: liquid.start, height: liquid.size, opacity: liquid.ready }}
            >
              <span className="absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-r-full bg-teal-300 shadow-[0_0_12px_oklch(0.83_0.11_178/0.9)]" />
            </motion.span>

            {groups.map((group, gi) => (
              <div key={group.title}>
                {/* Same height open or closed, so icons never move vertically */}
                <div className={`relative flex h-7 items-end pb-1.5 ${gi === 0 ? 'mt-0' : 'mt-1'}`}>
                  <span aria-hidden="true" className={`absolute left-4 right-4 top-1/2 h-px bg-white/10 transition-opacity duration-200 ${expanded || gi === 0 ? 'opacity-0' : 'opacity-100'}`} />
                  <p className={`${reveal_text} px-3 text-[10.5px] font-bold uppercase tracking-[0.09em] text-slate-500`} style={cascade(order.get(`group:${group.title}`) ?? 0)}>{group.title}</p>
                </div>
                <ul className="space-y-0.5">
                  {group.items.map(item => {
                    const Icon = item.icon;
                    const isActive = currentTab === item.id;
                    const badge = badgeFor(item.id);
                    const badgeCls = badge?.tone === 'danger' ? 'bg-rose-500 text-white' : 'bg-amber-400 text-slate-950';
                    return (
                      <li key={item.id}>
                        <button
                          ref={liquid.register(item.id)}
                          type="button"
                          data-nav=""
                          onClick={() => { onSelectTab(item.id); reveal.closeAfterNavigate(); }}
                          aria-current={isActive ? 'page' : undefined}
                          className={`group/nav relative flex h-10 w-full items-center rounded-xl text-left transition-colors duration-150 ${
                            isActive ? 'text-white' : 'text-slate-400 hover:text-slate-50'
                          }`}
                        >
                          <span className="relative flex w-[58px] shrink-0 justify-center">
                            <Icon size={18} className={`transition-transform duration-200 group-hover/nav:scale-110 ${isActive ? 'text-teal-200' : ''}`} aria-hidden="true" />
                            {badge && (
                              <span
                                aria-hidden="true"
                                className={`absolute -top-2 right-2 min-w-4 rounded-full px-1 text-center text-[9.5px] font-bold leading-4 tabular-nums transition-opacity duration-200 ${badgeCls} ${expanded ? 'opacity-0' : 'opacity-100'}`}
                              >
                                <RollingNumber value={badge.value} rollIn={false} />
                              </span>
                            )}
                          </span>
                          <span className={`${reveal_text} flex-1 text-[13px] ${isActive ? 'font-bold' : 'font-semibold'}`} style={cascade(order.get(item.id) ?? 0)}>{item.label}</span>
                          {badge && (
                            <span
                              className={`mr-2.5 shrink-0 rounded-full px-1.5 text-[10.5px] font-bold leading-[18px] tabular-nums transition-opacity duration-200 ${badgeCls} ${expanded ? 'opacity-100' : 'w-0 px-0 opacity-0'}`}
                            >
                              <span aria-hidden="true"><RollingNumber value={badge.value} rollIn={false} /></span>
                              <span className="sr-only">{badge.value} {badge.tone === 'danger' ? 'need attention, including overdue' : 'due soon'}</span>
                            </span>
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
        <div className="shrink-0 border-t border-white/[0.07] p-3">
          <button
            type="button"
            data-nav=""
            onClick={onOpenMyCA}
            className={`group flex h-12 w-full items-center rounded-xl border text-left transition-[border-color,background-color] duration-200 ${
              expanded
                ? 'border-teal-300/20 bg-linear-to-r from-teal-400/[0.14] via-indigo-400/[0.08] to-transparent hover:border-teal-300/45'
                : 'border-transparent hover:bg-white/[0.08]'
            }`}
            aria-label="Open MyCA assistant"
          >
            <span className="flex w-[58px] shrink-0 justify-center">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-300/15 text-teal-200 ring-1 ring-teal-300/30 transition-transform duration-200 group-hover:scale-110">
                <Sparkles size={15} aria-hidden="true" />
              </span>
            </span>
            <span className={`${reveal_text} flex-1`} style={cascade(lastIndex)}>
              <span className="block text-xs font-bold text-white">Ask MyCA</span>
              <span className="block truncate text-[11px] text-slate-400">Rules, due dates, documents</span>
            </span>
          </button>
        </div>

        {/* Compliance health — explainable facts, not a bare score */}
        <div className="flex h-[4.75rem] shrink-0 items-center border-t border-white/[0.07] bg-black/20" role="status">
          <span
            className={`flex w-[var(--sidebar-w-collapsed)] shrink-0 justify-center ${isOnTrack ? 'text-teal-300' : 'text-rose-300'}`}
            title={healthFacts?.facts[0] ?? 'No active business selected.'}
          >
            {/* A quiet status light rather than an alert icon: the words beside it explain */}
            <span
              className={`relative flex h-2.5 w-2.5 rounded-full ${isOnTrack ? 'bg-teal-300 shadow-[0_0_10px_oklch(0.83_0.11_178/0.8)]' : 'bg-rose-400 shadow-[0_0_10px_oklch(0.71_0.19_13/0.85)]'}`}
              role="img"
              aria-label={isOnTrack ? 'On track' : 'Needs attention'}
            />
          </span>
          <span className={`${reveal_text} -ml-2 flex-1 pr-3`} style={cascade(lastIndex + 1)}>
            <span className="block truncate text-[11px] font-semibold text-slate-400">Compliance health · {isOnTrack ? 'On track' : 'Needs attention'}</span>
            <span className={`block truncate text-[11.5px] ${isOnTrack ? 'text-teal-100/90' : 'text-rose-200'}`}>
              {healthFacts ? healthFacts.facts[0] : 'No active business selected.'}
            </span>
          </span>
        </div>
      </aside>
    </div>
  );
};
