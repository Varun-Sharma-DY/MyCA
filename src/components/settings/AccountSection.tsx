import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { usePermissions } from '../../context/PermissionContext';
import { useBusiness } from '../../context/BusinessContext';
import { authService } from '../../services/authService';
import { FormField } from '../common/FormField';
import { EmptyState } from '../common/EmptyState';
import { BODY, BTN_PRIMARY, INPUT, Notice, Row, SaveStatus, SettingsCard, StatusPill, useSaveStatus } from './settingsUi';

export const AccountSection: React.FC = () => {
  const { user, refreshUser } = useAuth();
  const { roleLabel } = usePermissions();
  const { activeBusiness } = useBusiness();
  const [fullName, setFullName] = useState(user?.fullName ?? '');
  const [phone, setPhone] = useState(user?.phone ?? '');
  const [nameError, setNameError] = useState<string | undefined>();
  const { saving, saved, error, run } = useSaveStatus();

  useEffect(() => {
    setFullName(user?.fullName ?? '');
    setPhone(user?.phone ?? '');
  }, [user?.fullName, user?.phone]);

  if (!user) {
    return <EmptyState title="No signed-in user" description="Sign in to see your account details." />;
  }

  const dirty = fullName.trim() !== user.fullName || phone.trim() !== (user.phone ?? '');

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setNameError('Enter your name.');
      return;
    }
    setNameError(undefined);
    void run(async () => {
      await authService.updateAccount({ fullName: fullName.trim(), phone: phone.trim() });
      await refreshUser();
    });
  };

  return (
    <div className="space-y-4">
      <SettingsCard title="Profile">
        <form onSubmit={save} className="space-y-4 max-w-md">
          <FormField id="account-name" label="Full name" required error={nameError}>
            <input id="account-name" className={INPUT} value={fullName} onChange={e => setFullName(e.target.value)} autoComplete="name" />
          </FormField>
          <FormField id="account-phone" label="Phone">
            <input id="account-phone" className={INPUT} value={phone} onChange={e => setPhone(e.target.value)} inputMode="tel" autoComplete="tel" />
          </FormField>
          <FormField id="account-email" label="Email" description="This is your login identity, so it cannot be changed here.">
            <input id="account-email" className={INPUT} value={user.email} disabled readOnly />
          </FormField>
          <div className="flex items-center gap-3">
            <button type="submit" className={BTN_PRIMARY} disabled={saving || !dirty}>{saving ? 'Saving...' : 'Save changes'}</button>
            <SaveStatus saved={saved} error={error} />
          </div>
        </form>
      </SettingsCard>

      <SettingsCard title="Sign-in & security">
        <dl>
          <Row label="Email verified">{user.emailVerified ? <StatusPill tone="green">Verified</StatusPill> : <StatusPill tone="amber">Not verified</StatusPill>}</Row>
          <Row label="Two-step verification">{user.mfaEnabled ? <StatusPill tone="green">On</StatusPill> : <StatusPill tone="slate">Off</StatusPill>}</Row>
          <Row label="Your role here">{roleLabel}{activeBusiness ? ` in ${activeBusiness.legalName}` : ''}</Row>
        </dl>
        <div className="mt-3"><Notice>Two-step verification is not available in this build, so it cannot be turned on or off from here.</Notice></div>
        <p className={`${BODY} mt-3`}>Your role is set by a business owner under Users &amp; Access.</p>
      </SettingsCard>
    </div>
  );
};
