import React from 'react';
import type { RecordCategory } from '../../types';
import { usePermissions } from '../../context/PermissionContext';
import { recordsService } from '../../services/recordsService';
import { ErrorState } from '../common/ErrorState';
import { LoadingState } from '../common/LoadingState';
import { EmptyState } from '../common/EmptyState';
import { FormField } from '../common/FormField';
import { INPUT, Notice, SaveStatus, SettingsCard, Toggle } from './settingsUi';
import { usePreferenceSection } from './usePreferenceSection';

export const RecordPreferencesSection: React.FC = () => {
  const { can, roleLabel } = usePermissions();
  const { load, values, save, status } = usePreferenceSection('records');
  const editable = can('settings.preferences');
  const categories = recordsService.getCategories();

  if (load.isLoading) return <LoadingState message="Loading preferences..." subMessage="" />;
  if (load.error) return <ErrorState title="Could not load preferences" message={load.error} onRetry={load.retry} />;
  if (!values) return <EmptyState title="No preferences found" description="Preferences for this business are not available yet." />;

  return (
    <SettingsCard title="Records">
      {!editable && <div className="mb-3"><Notice>You can see these values but not change them. Your role ({roleLabel}) does not include changing record preferences.</Notice></div>}
      <div className="space-y-4 max-w-md">
        <FormField id="pref-upload-category" label="Default upload category" description="The category the upload wizard opens on.">
          <select
            id="pref-upload-category"
            className={INPUT}
            disabled={!editable || status.saving}
            value={values.defaultUploadCategory}
            onChange={e => save({ defaultUploadCategory: e.target.value as RecordCategory })}
          >
            {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </FormField>
        <Toggle
          id="pref-show-superseded"
          label="Show replaced versions"
          description="Include older versions of a record in the repository list."
          checked={values.showSupersededVersions}
          disabled={!editable || status.saving}
          onChange={v => save({ showSupersededVersions: v })}
        />
        <SaveStatus saved={status.saved} error={status.error} />
      </div>
    </SettingsCard>
  );
};
