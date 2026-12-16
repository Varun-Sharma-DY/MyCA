import React from 'react';
import {
  Home,
  ShieldCheck,
  Calendar,
  FileText,
  Building2,
  MoreHorizontal,
  Sparkles,
  ChevronDown,
  Building,
  Plus,
  Layers,
  Gavel,
  BookOpen,
  Settings as SettingsIcon
} from 'lucide-react';
import { useBusiness } from '../../context/BusinessContext';
import { BrandLogo } from '../common/BrandLogo';
import { useComplianceHealth } from '../../hooks/useComplianceHealth';
import { usePermissions } from '../../context/PermissionContext';
import type { Permission } from '../../types';

export type NavTab = 'home' | 'compliance' | 'calendar' | 'documents' | 'integrations' | 'business' | 'notices' | 'settings' | 'more' | 'guide';

interface SidebarProps {
  currentTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  onOpenMyCA: () => void;
  onOpenAddBusiness: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentTab,
  onSelectTab,
  onOpenMyCA,
  onOpenAddBusiness
}) => {
  const { businesses, activeBusiness, compliances, switchBusiness } = useBusiness();
  const [showBusinessDropdown, setShowBusinessDropdown] = React.useState(false);

  const { can } = usePermissions();
  const healthFacts = useComplianceHealth(activeBusiness, compliances);
  const isOnTrack = !healthFacts || (healthFacts.overdueCount === 0 && healthFacts.blockingGapCount === 0);

  const allNavItems: { id: NavTab; label: string; icon: React.ElementType; badge?: string; needs?: Permission }[] = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'compliance', label: 'Compliance', icon: ShieldCheck, needs: 'compliance.view' },
    { id: 'notices', label: 'Notices', icon: Gavel, needs: 'notices.view' },
    { id: 'calendar', label: 'Calendar', icon: Calendar, needs: 'compliance.view' },
    { id: 'documents', label: 'Business Records', icon: FileText, needs: 'records.view' },
    { id: 'integrations', label: 'Accounting Software', icon: Layers, needs: 'integrations.view' },
    { id: 'business', label: 'Business Profile', icon: Building2 },
    { id: 'settings', label: 'Settings', icon: SettingsIcon },
    { id: 'more', label: 'More', icon: MoreHorizontal },
    { id: 'guide', label: 'How to use', icon: BookOpen },
  ];
  const navItems = allNavItems.filter(i => !i.needs || can(i.needs));

  return (
    <aside
      className="hidden md:flex flex-col w-64 bg-slate-900 text-slate-200 border-r border-slate-800 shrink-0 select-none z-20"
      id="desktop-sidebar"
      aria-label="Application Primary Navigation"
    >
      {/* Brand Header */}
      <div className="p-4 border-b border-slate-800/80">
        <div className="flex items-center gap-2.5">
          <BrandLogo size={32} />
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-display font-semibold text-white tracking-tight text-lg">MyCA</span>
            </div>
            <p className="text-[11px] text-slate-400">Compliance Operating System</p>
          </div>
        </div>

        {/* Business Switcher */}
        <div className="mt-4 relative">
          <button
            type="button"
            onClick={() => setShowBusinessDropdown(!showBusinessDropdown)}
            className="w-full flex items-center justify-between p-2 rounded-lg bg-slate-800/90 hover:bg-slate-800 border border-slate-700/80 text-left transition-colors focus:outline-none focus:ring-1 focus:ring-indigo-500"
            aria-expanded={showBusinessDropdown}
            aria-label="Active Business Selector"
          >
            <div className="flex items-center gap-2 overflow-hidden">
              <div className="w-6 h-6 rounded bg-slate-700 flex items-center justify-center shrink-0 text-slate-300">
                <Building size={13} />
              </div>
              <div className="truncate">
                <p className="text-xs font-semibold text-white truncate">
                  {activeBusiness?.legalName || 'Select Business'}
                </p>
                <p className="text-[10px] text-slate-400 uppercase tracking-wider font-mono">
                  {activeBusiness?.entityType?.replace('_', ' ') || 'Registered Entity'}
                </p>
              </div>
            </div>
            <ChevronDown size={14} className="text-slate-400 shrink-0 ml-1" />
          </button>

          {showBusinessDropdown && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-slate-850 rounded-lg border border-slate-700 shadow-xl overflow-hidden z-30 animate-in fade-in zoom-in-95 duration-100 bg-slate-900">
              <div className="p-1.5 space-y-0.5 max-h-48 overflow-y-auto">
                {businesses.map(b => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => {
                      switchBusiness(b.id);
                      setShowBusinessDropdown(false);
                    }}
                    className={`w-full flex items-center justify-between px-2.5 py-2 text-xs rounded text-left transition-colors ${
                      b.id === activeBusiness?.id
                        ? 'bg-indigo-600/20 text-indigo-300 font-semibold'
                        : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                    }`}
                  >
                    <span className="truncate">{b.legalName}</span>
                    <span className="text-[10px] text-slate-400 font-mono ml-1">
                      {b.registrations.gstin ? 'GST' : ''}
                    </span>
                  </button>
                ))}
              </div>
              <div className="p-1 border-t border-slate-800 bg-slate-950/60">
                <button
                  type="button"
                  onClick={() => {
                    setShowBusinessDropdown(false);
                    onOpenAddBusiness();
                  }}
                  className="w-full flex items-center gap-1.5 px-2.5 py-1.5 text-xs text-indigo-400 hover:text-indigo-300 hover:bg-slate-800/80 rounded font-medium transition-colors"
                >
                  <Plus size={13} />
                  <span>Add Another Business</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Navigation List */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        <div className="px-3 pb-2 text-[10px] font-bold uppercase tracking-wider text-slate-500 font-mono">
          Core Workflows
        </div>
        {navItems.map(item => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-xs font-semibold transition-all ${
                isActive
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/70'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Icon size={16} className={isActive ? 'text-white' : 'text-slate-400'} />
                <span>{item.label}</span>
              </div>
            </button>
          );
        })}
      </nav>

      {/* AI Assistant Banner Launcher */}
      <div className="p-3 border-t border-slate-800">
        <button
          type="button"
          onClick={onOpenMyCA}
          className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg bg-gradient-to-r from-indigo-950/80 to-slate-900 border border-indigo-500/30 hover:border-indigo-400/50 text-indigo-200 hover:text-white transition-all text-xs font-semibold group shadow-2xs"
          aria-label="Open MyCA Grounded Assistant"
        >
          <div className="w-6 h-6 rounded bg-indigo-600/30 border border-indigo-400/30 flex items-center justify-center text-indigo-300 group-hover:scale-105 transition-transform">
            <Sparkles size={13} />
          </div>
          <div className="text-left flex-1 truncate">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-white">Ask MyCA</span>
            </div>
            <p className="text-[10px] text-slate-400 truncate">Statutory Rule Assistant</p>
          </div>
        </button>
      </div>

      {/* Compliance Health Summary in Footer — explainable facts, not a bare score */}
      <div className="px-4 py-3 border-t border-slate-800/90 text-xs bg-slate-950/50">
        <div className="flex items-center justify-between text-[11px] text-slate-400 mb-1.5">
          <span>Compliance Health</span>
          <span className={`w-1.5 h-1.5 rounded-full ${isOnTrack ? 'bg-emerald-400' : 'bg-rose-400'}`} />
        </div>
        <p className={`text-[11px] leading-snug ${isOnTrack ? 'text-emerald-400' : 'text-rose-300'}`}>
          {healthFacts ? healthFacts.facts[0] : 'No active business selected.'}
        </p>
      </div>
    </aside>
  );
};
