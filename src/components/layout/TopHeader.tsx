import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  Bell,
  Sparkles,
  Plus,
  Search,
  LogOut,
  Building,
  ShieldAlert,
  Settings as SettingsIcon,
  ChevronRight,
  BellOff,
  CheckCheck,
  Sun,
  Moon,
  MonitorSmartphone,
  Check
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useBusiness } from '../../context/BusinessContext';
import { usePermissions } from '../../context/PermissionContext';
import { notificationService } from '../../services';
import { NotificationItem } from '../../types';
import { BrandLogo } from '../common/BrandLogo';
import { Popover, MenuItem } from '../ui/Popover';
import { IconButton } from '../ui/Tooltip';
import { SPRING } from '../ui/motionTokens';
import { useThemePreference, type ThemePreference } from '../../theme/theme';
import type { NavTab } from './Sidebar';

interface TopHeaderProps {
  onOpenMyCA: () => void;
  onOpenQuickAction: () => void;
  /** viaKeyboard: opened with Enter/Space rather than a click (no morph). */
  onOpenSearch: (viaKeyboard: boolean) => void;
  onNavigateToTab: (tab: any) => void;
  currentTab?: NavTab;
  isSearchOpen?: boolean;
}

const SECTION_LABEL: Record<NavTab, string> = {
  home: 'Home',
  compliance: 'Compliance',
  calendar: 'Calendar',
  documents: 'Business records',
  integrations: 'Accounting software',
  business: 'Business profile',
  notices: 'Notices',
  settings: 'Settings',
  more: 'More',
  guide: 'How to use'
};

const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

export const TopHeader: React.FC<TopHeaderProps> = ({
  onOpenMyCA,
  onOpenQuickAction,
  onOpenSearch,
  onNavigateToTab,
  currentTab = 'home',
  isSearchOpen = false
}) => {
  const { user, logout } = useAuth();
  const { activeBusiness } = useBusiness();
  const reduce = useReducedMotion();
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showThemeMenu, setShowThemeMenu] = useState(false);
  const [themePref, setThemePref] = useThemePreference();
  const THEME_OPTIONS: { value: ThemePreference; label: string; icon: React.ReactNode; description?: string }[] = [
    { value: 'light', label: 'Light', icon: <Sun size={15} /> },
    { value: 'dark', label: 'Dark', icon: <Moon size={15} /> },
    { value: 'system', label: 'Match system', icon: <MonitorSmartphone size={15} />, description: 'Follows your device setting' }
  ];
  const ThemeIcon = themePref === 'dark' ? Moon : themePref === 'system' ? MonitorSmartphone : Sun;

  useEffect(() => {
    let isMounted = true;
    async function loadNotifs() {
      try {
        const list = await notificationService.getNotifications();
        if (isMounted) setNotifications(list);
      } catch {
        // Notifications are supplementary; the bell simply stays empty.
      }
    }
    loadNotifs();
    return () => { isMounted = false; };
  }, []);

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAllAsRead = async () => {
    const unread = notifications.filter(n => !n.read);
    try {
      await Promise.all(unread.map(n => notificationService.markAsRead(n.id)));
      setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    } catch {
      // Leave them unread if the change could not be stored.
    }
  };

  const { roleLabel } = usePermissions();

  return (
    <header data-spatial-group="header" className="app-header relative z-30 flex h-16 shrink-0 items-center justify-between gap-3 border-b px-4 md:px-6">
      {/* Left: brand on mobile, location on desktop */}
      <div className="flex min-w-0 items-center gap-3">
        <div className="flex items-center gap-2 md:hidden">
          <BrandLogo size={30} />
          <span className="font-display text-base font-semibold tracking-tight text-slate-900">MyCA</span>
        </div>

        <div className="hidden min-w-0 md:block">
          <nav aria-label="Breadcrumb" className="flex min-w-0 items-center gap-2 text-[13px] text-slate-500">
            <span className="truncate font-medium">{activeBusiness?.legalName}</span>
            <ChevronRight size={13} className="shrink-0 text-slate-300" aria-hidden="true" />
            {/* The section name rolls over as the page changes */}
            <span className="relative inline-flex shrink-0 overflow-hidden" aria-current="page">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={currentTab}
                  className="inline-block font-semibold text-slate-900"
                  initial={reduce ? { opacity: 0 } : { y: '0.9em', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={reduce ? { opacity: 0 } : { y: '-0.9em', opacity: 0 }}
                  transition={reduce ? { duration: 0.15 } : { type: 'spring', visualDuration: 0.38, bounce: 0.08 }}
                >
                  {SECTION_LABEL[currentTab]}
                </motion.span>
              </AnimatePresence>
            </span>
          </nav>
        </div>
      </div>

      {/* Right controls */}
      <div className="flex shrink-0 items-center gap-1 sm:gap-2">
        {/* Search: a field-like control on desktop that morphs into the search palette */}
        <div className="hidden lg:block w-64 xl:w-72">
          {!isSearchOpen ? (
            <motion.button
              layoutId={reduce ? undefined : 'global-search-surface'}
              transition={SPRING.panel}
              type="button"
              onClick={e => onOpenSearch(e.detail === 0)}
              className="flex h-10 w-full items-center gap-2.5 rounded-2xl bg-white/80 px-3 text-left text-[13px] text-slate-500 shadow-[0_0_0_1px_rgb(30_48_110/0.1),0_1px_2px_rgb(20_34_78/0.06)] transition-colors hover:bg-white hover:text-slate-700"
              aria-label="Search MyCA"
              aria-keyshortcuts={isMac ? 'Meta+K' : 'Control+K'}
            >
              <Search size={16} className="shrink-0 text-slate-400" aria-hidden="true" />
              <span className="flex-1 truncate">Search obligations, records…</span>
              <kbd className="rounded-md border border-slate-200 bg-slate-50 px-1.5 py-px font-sans text-[10.5px] font-bold text-slate-500">
                {isMac ? '⌘K' : 'Ctrl K'}
              </kbd>
            </motion.button>
          ) : (
            <div className="h-10 w-full" aria-hidden="true" />
          )}
        </div>
        <IconButton
          className="lg:hidden"
          label="Search"
          icon={<Search size={18} />}
          onClick={e => onOpenSearch(e.detail === 0)}
        />

        <button
          type="button"
          onClick={onOpenQuickAction}
          className="inline-flex h-9 items-center gap-1.5 rounded-xl px-2.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-900/[0.06] hover:text-slate-900"
          aria-label="Quick actions"
        >
          <Plus size={16} aria-hidden="true" />
          <span className="hidden sm:inline">Quick action</span>
        </button>

        <button
          type="button"
          onClick={onOpenMyCA}
          className="inline-flex h-9 items-center gap-1.5 rounded-xl px-2.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-900/[0.06] hover:text-slate-900"
          aria-label="Ask MyCA assistant"
        >
          <Sparkles size={15} className="text-teal-600" aria-hidden="true" />
          <span className="hidden sm:inline">Ask MyCA</span>
        </button>

        {/* Appearance */}
        <Popover
          open={showThemeMenu}
          onOpenChange={setShowThemeMenu}
          align="end"
          role="menu"
          label="Appearance"
          className="w-56"
          wrapperClassName="hidden sm:block"
          trigger={props => (
            <IconButton {...props} label={`Appearance: ${THEME_OPTIONS.find(o => o.value === themePref)?.label}`} icon={<ThemeIcon size={18} />} />
          )}
        >
          <div className="p-1.5">
            <p className="px-2.5 pb-1 pt-1 text-[10.5px] font-bold uppercase tracking-[0.08em] text-slate-500">Appearance</p>
            {THEME_OPTIONS.map(o => (
              <MenuItem
                key={o.value}
                icon={o.icon}
                description={o.description}
                selected={themePref === o.value}
                trailing={themePref === o.value ? <Check size={14} className="text-indigo-600" aria-label="Current" /> : null}
                onSelect={() => {
                  const b = document.querySelector('header button[aria-label^="Appearance"]')?.getBoundingClientRect();
                  setShowThemeMenu(false);
                  setThemePref(o.value, b ? { x: b.left + b.width / 2, y: b.top + b.height / 2 } : undefined);
                }}
              >
                {o.label}
              </MenuItem>
            ))}
          </div>
        </Popover>

        {/* Notifications */}
        <Popover
          open={showNotifications}
          onOpenChange={setShowNotifications}
          align="end"
          label="Notifications"
          className="w-96 max-sm:fixed max-sm:left-3 max-sm:right-3 max-sm:top-[4.25rem] max-sm:w-auto"
          trigger={props => (
            <IconButton
              {...props}
              label={unreadCount > 0 ? `Notifications, ${unreadCount} unread` : 'Notifications'}
              icon={<Bell size={18} />}
              badge={unreadCount > 0 ? <span className="absolute right-1.5 top-1.5 h-2.5 w-2.5 rounded-full bg-rose-500 ring-2 ring-white" aria-hidden="true" /> : undefined}
            />
          )}
        >
          <div className="flex items-center justify-between border-b border-slate-900/[0.06] px-4 py-3">
            <div className="flex items-center gap-2">
              <h2 className="font-sans text-[13px] font-bold text-slate-900">Notifications</h2>
              <AnimatePresence initial={false}>
                {unreadCount > 0 && (
                  <motion.span
                    key="new"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.16, delay: reduce ? 0 : 0.12 } }}
                    className="rounded-full bg-rose-100 px-1.5 text-[10.5px] font-bold leading-[18px] text-rose-700 tabular-nums"
                  >
                    {unreadCount} new
                  </motion.span>
                )}
              </AnimatePresence>
            </div>
            {unreadCount > 0 && (
              <button type="button" onClick={markAllAsRead} className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11.5px] font-semibold text-indigo-700 hover:bg-indigo-50">
                <CheckCheck size={13} aria-hidden="true" /> Mark all read
              </button>
            )}
          </div>
          {notifications.length === 0 ? (
            <div className="px-6 py-8 text-center">
              <BellOff size={20} className="mx-auto mb-2 text-slate-400" aria-hidden="true" />
              <p className="text-xs font-semibold text-slate-800">You're all caught up</p>
              <p className="mt-0.5 text-[11.5px] text-slate-500">Deadline reminders and changes to your obligations appear here.</p>
            </div>
          ) : (
            <ul className="max-h-[22rem] divide-y divide-slate-900/[0.05] overflow-y-auto">
              {notifications.map((n, i) => (
                <li key={n.id} className={`relative px-4 py-3 text-xs transition-colors duration-500 hover:bg-slate-900/[0.025] ${!n.read ? 'bg-indigo-50/40' : ''}`}>
                  <AnimatePresence initial={false}>
                    {!n.read && (
                      <motion.span
                        key="dot"
                        className="absolute left-1.5 top-4 h-1.5 w-1.5 rounded-full bg-indigo-600"
                        aria-label="Unread"
                        exit={{ opacity: 0, scale: 0, transition: { duration: 0.16, ease: [0.55, 0, 1, 0.45], delay: reduce ? 0 : i * 0.03 } }}
                      />
                    )}
                  </AnimatePresence>
                  <div className="mb-0.5 flex items-start justify-between gap-2">
                    <span className="font-semibold text-slate-900">{n.title}</span>
                    <time className="whitespace-nowrap text-[11px] text-slate-400" dateTime={n.timestamp}>
                      {new Date(n.timestamp).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}
                    </time>
                  </div>
                  <p className="text-[11.5px] leading-relaxed text-slate-600">{n.message}</p>
                  {n.link && (
                    <button
                      type="button"
                      onClick={() => {
                        setShowNotifications(false);
                        onNavigateToTab(n.link === 'COMPLIANCE' ? 'compliance' : 'home');
                      }}
                      className="mt-1 inline-flex items-center gap-1 text-[11.5px] font-semibold text-indigo-700 hover:text-indigo-900"
                    >
                      View in {n.link === 'COMPLIANCE' ? 'Compliance' : 'Home'}
                      <ChevronRight size={12} aria-hidden="true" />
                    </button>
                  )}
                </li>
              ))}
            </ul>
          )}
        </Popover>

        {/* Account */}
        <Popover
          open={showUserMenu}
          onOpenChange={setShowUserMenu}
          align="end"
          role="menu"
          label="Account"
          className="w-64"
          trigger={props => (
            <button
              {...props}
              type="button"
              className="ml-0.5 rounded-full p-0.5 transition-transform active:scale-95"
              aria-label={`Account menu for ${user?.fullName ?? 'you'}`}
            >
              <span className="theme-fixed flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-indigo-600 to-indigo-800 text-xs font-bold text-white ring-2 ring-white shadow-sm">
                {user?.fullName?.charAt(0) || 'U'}
              </span>
            </button>
          )}
        >
          <div className="border-b border-slate-900/[0.06] px-4 py-3">
            <p className="truncate text-[13px] font-bold text-slate-900">{user?.fullName || 'User'}</p>
            <p className="truncate text-[11.5px] text-slate-500">{user?.email}</p>
            <p className="mt-1 text-[11px] font-semibold text-indigo-800">{roleLabel}</p>
          </div>
          <div className="p-1.5">
            <MenuItem icon={<Building size={15} />} onSelect={() => { setShowUserMenu(false); onNavigateToTab('business'); }}>Business profile</MenuItem>
            <MenuItem icon={<SettingsIcon size={15} />} onSelect={() => { setShowUserMenu(false); onNavigateToTab('settings'); }}>Settings</MenuItem>
            <MenuItem icon={<ShieldAlert size={15} />} onSelect={() => { setShowUserMenu(false); onNavigateToTab('more'); }}>Security &amp; audit logs</MenuItem>
          </div>
          <div className="border-t border-slate-900/[0.06] p-1.5">
            <MenuItem tone="danger" icon={<LogOut size={15} />} onSelect={async () => { setShowUserMenu(false); await logout(); }}>Sign out</MenuItem>
          </div>
        </Popover>
      </div>
    </header>
  );
};
