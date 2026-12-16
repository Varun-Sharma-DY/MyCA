import React, { useState } from 'react';
import { Download } from 'lucide-react';
import type { ExportDataset } from '../../types';
import { useBusiness } from '../../context/BusinessContext';
import { EXPORT_DATASET_LABEL, dataExportService, exportableDatasets } from '../../services/dataExportService';
import { EmptyState } from '../common/EmptyState';
import { BODY, BTN_PRIMARY, Notice, SaveStatus, SettingsCard, useSaveStatus } from './settingsUi';

const ALL: ExportDataset[] = ['profile', 'compliances', 'records', 'notices', 'reconciliation', 'members', 'activity'];

function slug(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'business';
}

function download(filename: string, payload: unknown) {
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export const DataExportSection: React.FC = () => {
  const { activeBusiness } = useBusiness();
  const allowed = new Set(exportableDatasets());
  const [selected, setSelected] = useState<Set<ExportDataset>>(() => new Set(exportableDatasets()));
  const { saving, saved, error, run } = useSaveStatus();

  if (!activeBusiness) return <EmptyState icon={Download} title="No business selected" description="Select a business to export its data." />;

  const toggle = (d: ExportDataset) =>
    setSelected(prev => {
      const next = new Set(prev);
      if (next.has(d)) next.delete(d); else next.add(d);
      return next;
    });

  const chosen = ALL.filter(d => selected.has(d) && allowed.has(d));

  const onDownload = () =>
    void run(async () => {
      const out = await dataExportService.build(activeBusiness, chosen);
      const date = new Date().toISOString().slice(0, 10);
      download(`myca-export-${slug(activeBusiness.legalName)}-${date}.json`, out);
    });

  return (
    <div className="space-y-4">
      <SettingsCard title="Choose what to export">
        <ul className="space-y-2">
          {ALL.map(d => {
            const ok = allowed.has(d);
            const meta = EXPORT_DATASET_LABEL[d];
            return (
              <li key={d}>
                <label className={`flex items-start gap-3 p-2 rounded-lg ${ok ? 'hover:bg-slate-50 cursor-pointer' : 'opacity-60 cursor-not-allowed'}`}>
                  <input type="checkbox" className="mt-0.5 accent-indigo-600" checked={ok && selected.has(d)} disabled={!ok} onChange={() => toggle(d)} />
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold text-slate-900">{meta.label}</span>
                    <span className={`block ${BODY}`}>{ok ? meta.description : 'Not available for your role.'}</span>
                  </span>
                </label>
              </li>
            );
          })}
        </ul>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button type="button" className={`${BTN_PRIMARY} inline-flex items-center gap-1.5`} disabled={saving || chosen.length === 0} onClick={onDownload}>
            <Download size={13} /> {saving ? 'Preparing...' : 'Download JSON'}
          </button>
          <SaveStatus saved={saved} error={error} />
        </div>
      </SettingsCard>
      <Notice>Uploaded file contents are not included, only their details. Each export is recorded in the activity history.</Notice>
    </div>
  );
};
