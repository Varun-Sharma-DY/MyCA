import React from 'react';
import {
  User as UserIcon, Building2, Users, Database, Plug, FolderOpen, CalendarCheck, ShieldCheck,
  Download, MonitorSmartphone, History, FileText, ScrollText, Lock, LucideIcon
} from 'lucide-react';
import type { Permission, SettingsSectionId } from '../../types';
import { PERMISSION_LABEL } from '../../services/accessControl';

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

  return (
    <div className="flex flex-col md:flex-row gap-4 md:gap-6 min-w-0">
      <div className="md:hidden">
        <label htmlFor="settings-section-select" className="sr-only">Settings section</label>
        <select
          id="settings-section-select"
          value={active.id}
          onChange={e => onSelect(e.target.value as SettingsSectionId)}
          className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          {SETTINGS_SECTIONS.map(s => (
            <option key={s.id} value={s.id} disabled={!!s.permission && !can(s.permission)}>
              {s.label}{s.permission && !can(s.permission) ? ' (locked)' : ''}
            </option>
          ))}
        </select>
      </div>

      <nav aria-label="Settings sections" className="hidden md:block w-64 shrink-0">
        <ul className="bg-white rounded-xl border border-slate-200 p-2 shadow-2xs space-y-0.5 sticky top-4">
          {SETTINGS_SECTIONS.map(s => {
            const locked = !!s.permission && !can(s.permission);
            const Icon = s.icon;
            const isActive = s.id === active.id;
            return (
              <li key={s.id}>
                <button
                  type="button"
                  disabled={locked}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => onSelect(s.id)}
                  className={`w-full flex items-start gap-2.5 px-3 py-2 rounded-lg text-left transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 ${
                    isActive ? 'bg-indigo-50 text-indigo-700' : locked ? 'text-slate-400 cursor-not-allowed' : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <Icon size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs font-semibold">{s.label}</span>
                    {locked && <span className="block text-[10px] leading-snug text-slate-400 mt-0.5">{lockReason(s)}</span>}
                  </span>
                  {locked && <Lock size={12} className="mt-0.5 shrink-0" aria-label="Locked for your role" />}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="flex-1 min-w-0 space-y-4">
        <div>
          <h2 className="text-sm font-bold text-slate-900">{active.label}</h2>
          <p className={BODY_MUTED}>{active.description}</p>
        </div>
        {children}
      </div>
    </div>
  );
};

const BODY_MUTED = 'text-xs text-slate-500 mt-0.5';
