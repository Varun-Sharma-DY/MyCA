import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useBusiness } from '../../context/BusinessContext';
import { usePermissions } from '../../context/PermissionContext';
import { maskIdentifier } from '../../services/accessControl';
import { ROUTES } from '../../constants/routes';
import { EmptyState } from '../common/EmptyState';
import { BODY, BTN_PRIMARY, Notice, Row, SettingsCard, formatDate } from './settingsUi';
import { InlineEmpty } from '../common/EmptyState';

const REGISTRATION_LABEL: Record<string, string> = {
  pan: 'PAN', cin: 'CIN', llpin: 'LLPIN', gstin: 'GSTIN', tan: 'TAN', epfoCode: 'EPFO code',
  esicCode: 'ESIC code', msmeUdyam: 'MSME Udyam', msmeUdyamNumber: 'MSME Udyam number', professionalTaxNo: 'Professional tax no.'
};

export const BusinessSection: React.FC = () => {
  const { activeBusiness } = useBusiness();
  const { can } = usePermissions();
  const navigate = useNavigate();

  if (!activeBusiness) {
    return <EmptyState title="No business selected" description="Create or select a business to see its summary here." />;
  }
  const showFull = can('business.view_identifiers');
  const registrations = Object.entries(activeBusiness.registrations ?? {}).filter(([, v]) => typeof v === 'string' && v);

  return (
    <div className="space-y-4">
      <SettingsCard title="Business summary">
        <dl>
          <Row label="Legal name">{activeBusiness.legalName}</Row>
          <Row label="Entity type">{activeBusiness.entityType.replace(/_/g, ' ').toLowerCase().replace(/^\w/, c => c.toUpperCase())}</Row>
          <Row label="Incorporated">{formatDate(activeBusiness.incorporationDate)}</Row>
          <Row label="Profile completion">{activeBusiness.profileCompletionPercentage}%</Row>
        </dl>
      </SettingsCard>

      <SettingsCard title="Registrations">
        {registrations.length === 0 ? (
          <InlineEmpty>No registrations have been added to this business profile yet.</InlineEmpty>
        ) : (
          <dl>
            {registrations.map(([key, value]) => (
              <Row key={key} label={REGISTRATION_LABEL[key] ?? key}>
                <span className="font-mono">{showFull ? String(value) : maskIdentifier(String(value))}</span>
              </Row>
            ))}
          </dl>
        )}
        {!showFull && <div className="mt-3"><Notice>Identifiers are partly hidden for your role.</Notice></div>}
      </SettingsCard>

      <div className="flex flex-wrap items-center gap-3">
        <button type="button" className={BTN_PRIMARY} onClick={() => navigate(ROUTES.business)}>Open Business Profile</button>
        {!can('business.edit_profile') && <span className={BODY}>The profile is view-only for your role.</span>}
      </div>
    </div>
  );
};
