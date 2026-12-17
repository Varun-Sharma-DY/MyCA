import React from 'react';
import {
  User as UserIcon, Building2, Users, Database, Plug, FolderOpen, CalendarCheck, ShieldCheck,
  Download, MonitorSmartphone, History, FileText, ScrollText, Lock, LucideIcon
} from 'lucide-react';
import type { Permission, SettingsSectionId } from '../../types';
import { PERMISSION_LABEL } from '../../services/accessControl';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useLiquidIndicator } from '../ui/useLiquidIndicator';

export interface SettingsSectionMeta {
  id: SettingsSectionId;
  label: string;
  icon: LucideIcon;
  description: string;
  permission: Permission | null;
}

export const SETTINGS_SECTIONS: SettingsSectionMeta[] = [
  { id: 'account', label: 'My Account', icon: UserIcon, description: 'Your name, phone and sign-in details.', permission: null },
  { id: 'business', label: 'Business', icon: Building2, description: 'Summary of the active business profile.', permission: null },
  { id: 'users', label: 'Users & Access', icon: Users, description: 'Who can use this business and what they can do.', permission: 'users.view' },
  { id: 'data-sources', label: 'Data Sources', icon: Database, description: 'How MyCA ranks the sources behind every value.', permission: null },
  { id: 'integrations', label: 'Accounting Integrations', icon: Plug, description: 'Accounting systems connected to this business.', permission: 'integrations.view' },
  { id: 'records', label: 'Record Preferences', icon: FolderOpen, description: 'Defaults for uploading and listing records.', permission: null },
  { id: 'compliance', label: 'Compliance Preferences', icon: CalendarCheck, description: 'Default filters and calendar range.', permission: null },
  { id: 'privacy', label: 'Privacy & Security', icon: ShieldCheck, description: 'Access for outside professionals and what MyCA stores.', permission: null },
  { id: 'export', label: 'Data Export', icon: Download, description: 'Download a copy of your business data.', permission: 'data.export' },
  { id: 'sessions', label: 'Sessions & Security', icon: MonitorSmartphone, description: 'This browser session and recent sign-ins.', permission: null },
  { id: 'activity', label: 'Activity History', icon: History, description: 'Append-only record of what changed and who did it.', permission: 'audit.view' },
  { id: 'terms', label: 'Terms of Use', icon: FileText, description: 'The version you accepted.', permission: null },
  { id: 'privacy-policy', label: 'Privacy Policy', icon: ScrollText, description: 'The version you accepted.', permission: null }
];

interface Props {
  activeId: SettingsSectionId;
  can: (permission: Permission) => boolean;
  onSelect: (id: SettingsSectionId) => void;
  children: React.ReactNode;
}

function lockReason(s: SettingsSectionMeta): string {
  return s.permission ? `Requires: ${PERMISSION_LABEL[s.permission].toLowerCase()}` : '';
}

export const SettingsLayout: React.FC<Props> = ({ activeId, can, onSelect, children }) => {
  const active = SETTINGS_SECTIONS.find(s => s.id === activeId) ?? SETTINGS_SECTIONS[0];
  const liquid = useLiquidIndicator(active.id, 'y');
  const reduce = useReducedMotion();

  return (
    <div className="flex flex-col md:flex-row gap-4 md:gap-6 min-w-0">
      <div className="md:hidden">
        <label htmlFor="settings-section-select" className="sr-only">Settings section</label>
        <select
          id="settings-section-select"
          value={active.id}
          onChange={e => onSelect(e.target.value as SettingsSectionId)}
          className="h-11 w-full rounded-xl border border-slate-300/90 bg-white/90 px-3 text-[13px] font-semibold text-slate-900"
        >
          {SETTINGS_SECTIONS.map(s => (
            <option key={s.id} value={s.id} disabled={!!s.permission && !can(s.permission)}>
              {s.label}{s.permission && !can(s.permission) ? ' (locked)' : ''}
            </option>
          ))}
        </select>
      </div>

      <nav aria-label="Settings sections" className="hidden md:block w-64 shrink-0" data-spatial-group="settings-sections" data-spatial-enter="current" data-spatial-side="">
        <ul ref={liquid.containerRef as React.RefObject<HTMLUListElement>} className="glass relative isolate rounded-2xl p-2 space-y-0.5 sticky top-0">
          <motion.li
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-2 -z-10 rounded-xl bg-white shadow-[0_0_0_1px_rgb(30_48_110/0.08),0_4px_12px_-4px_rgb(20_34_78/0.16)]"
            style={{ top: liquid.start, height: liquid.size, opacity: liquid.ready }}
          >
            <span className="absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-r-full bg-indigo-600" />
          </motion.li>
          {SETTINGS_SECTIONS.map(s => {
            const locked = !!s.permission && !can(s.permission);
            const Icon = s.icon;
            const isActive = s.id === active.id;
            return (
              <li key={s.id}>
                <button
                  ref={liquid.register(s.id)}
                  type="button"
                  disabled={locked}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => onSelect(s.id)}
                  className={`w-full flex items-start gap-2.5 px-3 py-2 rounded-xl text-left transition-colors ${
                    isActive ? 'text-indigo-800' : locked ? 'text-slate-400 cursor-not-allowed' : 'text-slate-700 hover:bg-white/60'
                  }`}
                >
                  <Icon size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
                  <span className="min-w-0 flex-1">
                    <span className={`block text-[13px] ${isActive ? 'font-bold' : 'font-semibold'}`}>{s.label}</span>
                    {locked && <span className="block text-[10px] leading-snug text-slate-400 mt-0.5">{lockReason(s)}</span>}
                  </span>
                  {locked && <Lock size={12} className="mt-0.5 shrink-0" aria-label="Locked for your role" />}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={active.id}
          className="flex-1 min-w-0 space-y-4"
          initial={reduce ? { opacity: 0 } : { opacity: 0, x: 8 }}
          animate={{ opacity: 1, x: 0, transition: { duration: 0.18, ease: [0.22, 1, 0.36, 1] } }}
          exit={{ opacity: 0, transition: { duration: 0.1 } }}
        >
          <div>
            <h2 className="text-xl font-semibold text-slate-900">{active.label}</h2>
            <p className={BODY_MUTED}>{active.description}</p>
          </div>
          {children}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

const BODY_MUTED = 'text-sm text-slate-500 mt-0.5';
