import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ROUTES } from '../../constants/routes';
import { BODY, BTN_SECONDARY, Row, SettingsCard, formatDateTime } from './settingsUi';

interface Props {
  kind: 'terms' | 'privacy-policy';
}

const COPY = {
  terms: {
    title: 'Terms of Use',
    summary: 'The Terms of Use set out how you may use MyCA, what MyCA does and does not do, and where responsibility stays with you. MyCA helps you organise and understand compliance; it does not file anything with a government portal on your behalf.',
    route: ROUTES.terms,
    button: 'Read the full Terms of Use'
  },
  'privacy-policy': {
    title: 'Privacy Policy',
    summary: 'The Privacy Policy explains what information MyCA holds about you and your business and how it is used. In this build, data is stored in this browser only.',
    route: ROUTES.privacy,
    button: 'Read the full Privacy Policy'
  }
} as const;

export const LegalSection: React.FC<Props> = ({ kind }) => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const c = COPY[kind];
  const version = kind === 'terms' ? user?.termsVersion : user?.privacyVersion;

  return (
    <SettingsCard title={c.title}>
      <dl>
        <Row label="Accepted version">{version ?? 'No acceptance recorded'}</Row>
        <Row label="Accepted on">{formatDateTime(user?.consentTimestamp)}</Row>
      </dl>
      <p className={`${BODY} mt-3 mb-4 leading-relaxed`}>{c.summary}</p>
      <button type="button" className={BTN_SECONDARY} onClick={() => navigate(c.route)}>{c.button}</button>
    </SettingsCard>
  );
};
