import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import type { SettingsSectionId } from '../../types';
import { usePermissions } from '../../context/PermissionContext';
import { ROUTES } from '../../constants/routes';
import { deniedMessage } from '../../components/common/RequirePermission';
import { PermissionDeniedState } from '../../components/common/PermissionDeniedState';
import { SETTINGS_SECTIONS, SettingsLayout } from '../../components/settings/SettingsLayout';
import { AccountSection } from '../../components/settings/AccountSection';
import { BusinessSection } from '../../components/settings/BusinessSection';
import { UsersAccessSection } from '../../components/settings/UsersAccessSection';
import { DataSourcesSection } from '../../components/settings/DataSourcesSection';
import { IntegrationsSection } from '../../components/settings/IntegrationsSection';
import { RecordPreferencesSection } from '../../components/settings/RecordPreferencesSection';
import { CompliancePreferencesSection } from '../../components/settings/CompliancePreferencesSection';
import { PrivacySecuritySection } from '../../components/settings/PrivacySecuritySection';
import { DataExportSection } from '../../components/settings/DataExportSection';
import { SessionsSection } from '../../components/settings/SessionsSection';
import { ActivityHistoryPanel } from '../../components/settings/ActivityHistoryPanel';
import { LegalSection } from '../../components/settings/LegalSection';

const renderSection = (id: SettingsSectionId): React.ReactNode => {
  switch (id) {
    case 'account': return <AccountSection />;
    case 'business': return <BusinessSection />;
    case 'users': return <UsersAccessSection />;
    case 'data-sources': return <DataSourcesSection />;
    case 'integrations': return <IntegrationsSection />;
    case 'records': return <RecordPreferencesSection />;
    case 'compliance': return <CompliancePreferencesSection />;
    case 'privacy': return <PrivacySecuritySection />;
    case 'export': return <DataExportSection />;
    case 'sessions': return <SessionsSection />;
    case 'activity': return <ActivityHistoryPanel />;
    case 'terms': return <LegalSection kind="terms" />;
    case 'privacy-policy': return <LegalSection kind="privacy-policy" />;
  }
};

export const SettingsPage: React.FC = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { can, roleLabel } = usePermissions();

  const requested = pathname.replace(/^\/settings\/?/, '').split('/')[0];
  const requestedSection = SETTINGS_SECTIONS.find(s => s.id === requested);
  const firstAllowed = SETTINGS_SECTIONS.find(s => !s.permission || can(s.permission)) ?? SETTINGS_SECTIONS[0];
  const section = requestedSection ?? firstAllowed;

  useEffect(() => {
    if (!requestedSection) navigate(ROUTES.settingsSection(firstAllowed.id), { replace: true });
  }, [requestedSection, firstAllowed.id, navigate]);

  const locked = !!section.permission && !can(section.permission);

  return (
    <div className="space-y-5 min-w-0">
      <div>
        <span className="inline-block px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-[10px] font-bold uppercase tracking-wider mb-2">Settings</span>
        <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">Settings</h1>
        <p className="text-xs text-slate-600 mt-1">Your account, this business, and how MyCA handles your data.</p>
      </div>
      <SettingsLayout activeId={section.id} can={can} onSelect={id => navigate(ROUTES.settingsSection(id))}>
        {locked && section.permission
          ? <PermissionDeniedState title={`${section.label} is not available`} message={deniedMessage(section.permission, roleLabel)} />
          : renderSection(section.id)}
      </SettingsLayout>
    </div>
  );
};
