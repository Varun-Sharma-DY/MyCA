import React from 'react';
import type { CompliancePreferences } from '../../types';
import { usePermissions } from '../../context/PermissionContext';
import { ErrorState } from '../common/ErrorState';
import { LoadingState } from '../common/LoadingState';
import { EmptyState } from '../common/EmptyState';
import { FormField } from '../common/FormField';
import { INPUT, Notice, SaveStatus, SettingsCard, Toggle } from './settingsUi';
import { usePreferenceSection } from './usePreferenceSection';

const STATUS_OPTIONS: { value: CompliancePreferences['defaultStatusFilter']; label: string }[] = [
  { value: 'ALL', label: 'All' },
  { value: 'OVERDUE', label: 'Overdue' },
  { value: 'DUE_SOON', label: 'Due soon' },
  { value: 'UPCOMING', label: 'Upcoming' },
  { value: 'COMPLETED', label: 'Completed' },
  { value: 'NEEDS_INFO', label: 'Needs information' },
  { value: 'NOT_APPLICABLE', label: 'Not applicable' }
];

const RANGE_OPTIONS: { value: CompliancePreferences['defaultCalendarRange']; label: string }[] = [
  { value: 'THIS_WEEK', label: 'This week' },
  { value: 'THIS_MONTH', label: 'This month' },
  { value: 'ALL_UPCOMING', label: 'All upcoming' }
];

export const CompliancePreferencesSection: React.FC = () => {
  const { can, roleLabel } = usePermissions();
  const { load, values, save, status } = usePreferenceSection('compliance');
  const editable = can('settings.preferences');

  if (load.isLoading) return <LoadingState message="Loading preferences..." subMessage="" />;
  if (load.error) return <ErrorState title="Could not load preferences" message={load.error} onRetry={load.retry} />;
  if (!values) return <EmptyState title="No preferences found" description="Preferences for this business are not available yet." />;

  return (
    <SettingsCard title="Compliance">
      {!editable && <div className="mb-3"><Notice>You can see these values but not change them. Your role ({roleLabel}) does not include changing compliance preferences.</Notice></div>}
      <div className="space-y-4 max-w-md">
        <FormField id="pref-status-filter" label="Default status filter" description="Which obligations the compliance list shows first.">
          <select
            id="pref-status-filter"
            className={INPUT}
            disabled={!editable || status.saving}
            value={values.defaultStatusFilter}
            onChange={e => save({ defaultStatusFilter: e.target.value as CompliancePreferences['defaultStatusFilter'] })}
          >
            {STATUS_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </FormField>
        <FormField id="pref-calendar-range" label="Default calendar range">
          <select
            id="pref-calendar-range"
            className={INPUT}
            disabled={!editable || status.saving}
            value={values.defaultCalendarRange}
            onChange={e => save({ defaultCalendarRange: e.target.value as CompliancePreferences['defaultCalendarRange'] })}
          >
            {RANGE_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        </FormField>
        <Toggle
          id="pref-hide-na"
          label="Hide not-applicable obligations"
          description="They stay in your data; they are only left out of the default list."
          checked={values.hideNotApplicable}
          disabled={!editable || status.saving}
          onChange={v => save({ hideNotApplicable: v })}
        />
        <SaveStatus saved={status.saved} error={status.error} />
      </div>
    </SettingsCard>
  );
};
