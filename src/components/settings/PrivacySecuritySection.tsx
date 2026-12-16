import React from 'react';
import { usePermissions } from '../../context/PermissionContext';
import { ErrorState } from '../common/ErrorState';
import { LoadingState } from '../common/LoadingState';
import { EmptyState } from '../common/EmptyState';
import { BODY, Notice, SaveStatus, SettingsCard, Toggle } from './settingsUi';
import { usePreferenceSection } from './usePreferenceSection';

const FACTS = [
  'In this demo build, everything MyCA shows is stored in this browser only. Nothing is sent to a MyCA server.',
  'MyCA does not send email or notifications in this build.',
  'MyCA does not connect to any government portal and has not submitted anything to one.',
  'Role checks in the browser are a convenience. A real backend must enforce the same rules on every request; the browser alone is not a security boundary.'
];

export const PrivacySecuritySection: React.FC = () => {
  const { can, roleLabel } = usePermissions();
  const { load, values, save, status } = usePreferenceSection('privacy');
  const editable = can('settings.privacy');

  if (load.isLoading) return <LoadingState message="Loading privacy settings..." subMessage="" />;
  if (load.error) return <ErrorState title="Could not load privacy settings" message={load.error} onRetry={load.retry} />;
  if (!values) return <EmptyState title="No settings found" description="Privacy settings for this business are not available yet." />;

  return (
    <div className="space-y-4">
      <SettingsCard title="Outside professionals">
        {!editable && <div className="mb-3"><Notice>You can see this setting but not change it. Your role ({roleLabel}) does not include changing privacy settings.</Notice></div>}
        <Toggle
          id="pref-external-access"
          label="Allow external professional access"
          description="When off, memberships with the External CA role have no access to this business until you turn it back on."
          checked={values.allowExternalProfessionalAccess}
          disabled={!editable || status.saving}
          onChange={v => save({ allowExternalProfessionalAccess: v })}
        />
        <SaveStatus saved={status.saved} error={status.error} />
      </SettingsCard>

      <SettingsCard title="What to know">
        <ul className="space-y-2 list-disc pl-4">
          {FACTS.map(f => <li key={f} className={BODY}>{f}</li>)}
        </ul>
      </SettingsCard>
    </div>
  );
};
