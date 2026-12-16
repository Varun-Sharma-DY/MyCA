import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Home, ShieldCheck, FileText, Building2, MoreHorizontal, Layers } from 'lucide-react';
import { NavTab } from './Sidebar';
import { usePermissions } from '../../context/PermissionContext';
import type { Permission } from '../../types';
import { SPRING } from '../ui/motionTokens';

interface MobileBottomNavProps {
  currentTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({ currentTab, onSelectTab }) => {
  const { can } = usePermissions();
  const reduce = useReducedMotion();
  const all: { id: NavTab; label: string; icon: React.ElementType; needs?: Permission }[] = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'compliance', label: 'Compliance', icon: ShieldCheck, needs: 'compliance.view' },
    { id: 'documents', label: 'Records', icon: FileText, needs: 'records.view' },
    { id: 'integrations', label: 'Accounting', icon: Layers, needs: 'integrations.view' },
    { id: 'business', label: 'Business', icon: Building2 },
    { id: 'more', label: 'More', icon: MoreHorizontal },
  ];
  const items = all.filter(i => !i.needs || can(i.needs));
  // Notices, Calendar, Settings and the guide are reached from More on small screens, so More stays highlighted for them.
  const activeTab: NavTab = currentTab === 'notices' || currentTab === 'settings' || currentTab === 'guide' || currentTab === 'calendar' ? 'more' : currentTab;

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 flex select-none items-stretch justify-around border-t px-1.5 pt-1 md:hidden"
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
            className={`relative flex min-h-[52px] min-w-[52px] flex-1 flex-col items-center justify-center gap-1 rounded-2xl px-1 transition-colors ${
              isActive ? 'text-indigo-800' : 'text-slate-500 active:text-slate-800'
            }`}
            aria-current={isActive ? 'page' : undefined}
          >
            {isActive && (
              <motion.span
                layoutId={reduce ? undefined : 'mobile-nav-active'}
                transition={SPRING.snappy}
                className="absolute inset-x-1 inset-y-1 -z-0 rounded-2xl bg-indigo-50 ring-1 ring-indigo-200/70"
                aria-hidden="true"
              />
            )}
            <Icon size={19} className="relative" strokeWidth={isActive ? 2.4 : 2} aria-hidden="true" />
            <span className={`relative whitespace-nowrap text-[10.5px] leading-none tracking-tight ${isActive ? 'font-bold' : 'font-medium'}`}>
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};
