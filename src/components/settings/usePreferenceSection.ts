import { useEffect, useState } from 'react';
import type { BusinessPreferences } from '../../types';
import { useAsync } from '../../hooks/useAsync';
import { useBusiness } from '../../context/BusinessContext';
import { usePermissions } from '../../context/PermissionContext';
import { settingsService } from '../../services/settingsService';
import { useSaveStatus } from './settingsUi';

type Section = keyof BusinessPreferences;

/** Loads one preferences section and saves patches immediately, refreshing app-wide permissions/preferences after. */
export function usePreferenceSection<S extends Section>(section: S) {
  const { activeBusiness } = useBusiness();
  const { refresh } = usePermissions();
  const businessId = activeBusiness?.id;
  const load = useAsync(
    () => (businessId ? settingsService.getPreferences(businessId) : Promise.reject(new Error('No business selected.'))),
    [businessId]
  );
  const [values, setValues] = useState<BusinessPreferences[S] | undefined>(undefined);
  const status = useSaveStatus();

  useEffect(() => {
    if (load.data) setValues(load.data[section] as BusinessPreferences[S]);
  }, [load.data, section]);

  const save = (patch: Partial<BusinessPreferences[S]>) => {
    if (!businessId || !values) return;
    const previous = values;
    setValues({ ...values, ...patch });
    void status.run(async () => {
      try {
        const updated = await settingsService.updateSection(businessId, section, patch);
        setValues(updated[section] as BusinessPreferences[S]);
        await refresh();
      } catch (e) {
        setValues(previous);
        throw e;
      }
    });
  };

  return { load, values, save, status };
}
