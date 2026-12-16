import React, { useState, useEffect } from 'react';
import {
  Bell,
  Sparkles,
  Plus,
  Search,
  User as UserIcon,
  LogOut,
  Building,
  ShieldAlert,
  Check,
  ExternalLink
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useBusiness } from '../../context/BusinessContext';
import { usePermissions } from '../../context/PermissionContext';
import { maskIdentifier } from '../../services/accessControl';
import { notificationService } from '../../services';
import { NotificationItem } from '../../types';
import { BrandLogo } from '../common/BrandLogo';

interface TopHeaderProps {
  onOpenMyCA: () => void;
  onOpenQuickAction: () => void;
  onOpenSearch: () => void;
  onNavigateToTab: (tab: any) => void;
}

export const TopHeader: React.FC<TopHeaderProps> = ({
  onOpenMyCA,
  onOpenQuickAction,
  onOpenSearch,
  onNavigateToTab
}) => {
  const { user, logout } = useAuth();
  const { activeBusiness } = useBusiness();
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  useEffect(() => {
    let isMounted = true;
    async function loadNotifs() {
      try {
        const list = await notificationService.getNotifications();
        if (isMounted) setNotifications(list);
      } catch {
        // silent fallback
      }
    }
    loadNotifs();
    return () => { isMounted = false; };
  }, []);

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAllAsRead = async () => {
    notifications.forEach(n => notificationService.markAsRead(n.id));
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const { roleLabel, can } = usePermissions();
  const gstin = activeBusiness?.registrations?.gstin;

  return (
    <header className="app-header h-14 bg-white border-b border-slate-200/90 px-4 md:px-6 flex items-center justify-between shrink-0 z-20">
      {/* Left: Mobile Title or Desktop Status */}
      <div className="flex items-center gap-3">
        <div className="md:hidden flex items-center gap-2">
          <BrandLogo size={28} />
          <span className="font-bold text-slate-900 tracking-tight text-sm">MyCA</span>
        </div>

        <div className="hidden md:flex items-center gap-2 text-xs text-slate-500">
          <span className="font-medium text-slate-800">{activeBusiness?.legalName}</span>
          <span className="text-slate-300">•</span>
          <span className="font-mono text-[11px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded border border-slate-200">
            GSTIN: {gstin ? (can('business.view_identifiers') ? gstin : maskIdentifier(gstin)) : 'Unregistered'}
          </span>
          <span className="text-slate-300">•</span>
          <span className="text-[11px] text-slate-500">
            Role: <strong className="font-semibold text-indigo-700">{roleLabel}</strong>
          </span>
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Global Search */}
        <button
          type="button"
          onClick={onOpenSearch}
          className="p-1.5 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors focus:outline-none focus:ring-1 focus:ring-slate-400"
          aria-label="Search MyCA"
          title="Search obligations, records, documents, business info"
        >
          <Search size={18} />
        </button>

        {/* Quick Action Button */}
        <button
          type="button"
          onClick={onOpenQuickAction}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-indigo-50 text-indigo-700 hover:bg-indigo-100 transition-colors focus:outline-none focus:ring-1 focus:ring-indigo-500"
          title="Quick compliance actions"
        >
          <Plus size={14} />
          <span className="hidden sm:inline">Quick Action</span>
        </button>

        {/* Ask MyCA Button */}
        <button
          type="button"
          onClick={onOpenMyCA}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-600 text-white hover:bg-indigo-700 shadow-2xs transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500"
          aria-label="Open MyCA Grounded Assistant"
        >
          <Sparkles size={13} className="text-amber-300" />
          <span>Ask MyCA</span>
        </button>

        {/* Notifications Popover */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-1.5 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors relative focus:outline-none focus:ring-1 focus:ring-slate-400"
            aria-label="Notifications"
            aria-expanded={showNotifications}
          >
            <Bell size={18} />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-rose-500 ring-2 ring-white" />
            )}
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-xl shadow-xl border border-slate-200 overflow-hidden z-40 animate-in fade-in zoom-in-95 duration-100">
              <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
                <div className="flex items-center gap-2">
                  <h4 className="text-xs font-bold text-slate-900">Regulatory Notifications</h4>
                  {unreadCount > 0 && (
                    <span className="text-[10px] font-mono bg-rose-100 text-rose-700 px-1.5 py-0.2 rounded-full font-bold">
                      {unreadCount} new
                    </span>
                  )}
                </div>
                {unreadCount > 0 && (
                  <button
                    type="button"
                    onClick={markAllAsRead}
                    className="text-[11px] text-indigo-600 hover:text-indigo-800 font-medium"
                  >
                    Mark read
                  </button>
                )}
              </div>

              <div className="max-h-80 overflow-y-auto divide-y divide-slate-100">
                {notifications.map(n => (
                  <div
                    key={n.id}
                    className={`p-3 text-xs transition-colors hover:bg-slate-50 ${
                      !n.read ? 'bg-indigo-50/30' : ''
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <span className="font-semibold text-slate-900">{n.title}</span>
                      <span className="text-[10px] text-slate-400 whitespace-nowrap">
                        {new Date(n.timestamp).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}
                      </span>
                    </div>
                    <p className="text-slate-600 leading-relaxed text-[11px]">{n.message}</p>
                    {n.link && (
                      <button
                        type="button"
                        onClick={() => {
                          setShowNotifications(false);
                          onNavigateToTab(n.link === 'COMPLIANCE' ? 'compliance' : 'home');
                        }}
                        className="mt-1 text-[11px] font-semibold text-indigo-600 hover:text-indigo-800 inline-flex items-center gap-1"
                      >
                        <span>View item</span>
                        <ExternalLink size={10} />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User Profile / Menu */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setShowUserMenu(!showUserMenu)}
            className="flex items-center gap-1.5 p-1 rounded-lg hover:bg-slate-100 transition-colors focus:outline-none focus:ring-1 focus:ring-slate-400"
            aria-expanded={showUserMenu}
            aria-label="User Account Menu"
          >
            <div className="w-7 h-7 rounded-full bg-indigo-100 border border-indigo-200 text-indigo-700 flex items-center justify-center font-bold text-xs">
              {user?.fullName?.charAt(0) || 'U'}
            </div>
          </button>

          {showUserMenu && (
            <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-slate-200 overflow-hidden z-40 animate-in fade-in zoom-in-95 duration-100 text-xs">
              <div className="p-3 border-b border-slate-100 bg-slate-50/50">
                <p className="font-bold text-slate-900 truncate">{user?.fullName || 'User'}</p>
                <p className="text-[11px] text-slate-500 truncate">{user?.email}</p>
              </div>

              <div className="p-1">
                <button
                  type="button"
                  onClick={() => {
                    setShowUserMenu(false);
                    onNavigateToTab('business');
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 text-slate-700 hover:bg-slate-50 rounded text-left font-medium"
                >
                  <Building size={14} className="text-slate-400" />
                  <span>Business Profile</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowUserMenu(false);
                    onNavigateToTab('more');
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 text-slate-700 hover:bg-slate-50 rounded text-left font-medium"
                >
                  <ShieldAlert size={14} className="text-slate-400" />
                  <span>Security & Audit Logs</span>
                </button>
              </div>

              <div className="p-1 border-t border-slate-100 bg-slate-50/30">
                <button
                  type="button"
                  onClick={async () => {
                    setShowUserMenu(false);
                    await logout();
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 text-rose-600 hover:bg-rose-50 rounded text-left font-semibold"
                >
                  <LogOut size={14} />
                  <span>Sign out</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
