import React from 'react';
import { Home, ShieldCheck, Calendar, FileText, Building2, MoreHorizontal, Layers } from 'lucide-react';
import { NavTab } from './Sidebar';
import { usePermissions } from '../../context/PermissionContext';
import type { Permission } from '../../types';

interface MobileBottomNavProps {
  currentTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({ currentTab, onSelectTab }) => {
  const { can } = usePermissions();
  const all: { id: NavTab; label: string; icon: React.ElementType; needs?: Permission }[] = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'compliance', label: 'Compliance', icon: ShieldCheck, needs: 'compliance.view' },
    { id: 'documents', label: 'Records', icon: FileText, needs: 'records.view' },
    { id: 'integrations', label: 'Accounting', icon: Layers, needs: 'integrations.view' },
    { id: 'business', label: 'Business', icon: Building2 },
    { id: 'more', label: 'More', icon: MoreHorizontal },
  ];
  const items = all.filter(i => !i.needs || can(i.needs));
  // Notices and Settings are reached from More on small screens, so More stays highlighted for them.
  const activeTab: NavTab = currentTab === 'notices' || currentTab === 'settings' || currentTab === 'guide' ? 'more' : currentTab;

  return (
    <nav
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-slate-200/90 shadow-lg px-1 py-1 flex items-center justify-around select-none"
      aria-label="Mobile Navigation"
      id="mobile-bottom-nav"
    >
      {items.map(item => {
        const Icon = item.icon;
        const isActive = activeTab === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelectTab(item.id)}
            className={`min-h-[46px] min-w-[48px] flex flex-col items-center justify-center py-1 px-1.5 rounded-lg transition-colors focus:outline-none ${
              isActive
                ? 'text-indigo-600 font-bold'
                : 'text-slate-500 hover:text-slate-800'
            }`}
            aria-current={isActive ? 'page' : undefined}
          >
            <Icon size={19} className={isActive ? 'text-indigo-600' : 'text-slate-500'} />
            <span className="text-[10px] mt-0.5 tracking-tight leading-none whitespace-nowrap">
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};
