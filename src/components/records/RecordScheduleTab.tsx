import React, { useState } from 'react';
import { RecordScheduleConfig, RecordFrequency, RecordCategory } from '../../types';
import { 
  Calendar, 
  Clock, 
  Bell, 
  CheckCircle2, 
  AlertTriangle, 
  UploadCloud, 
  Info, 
  Smartphone, 
  Mail, 
  MessageSquare,
  ShieldAlert,
  Save
} from 'lucide-react';
import { EXPECTED_PERIOD_CHECKLIST } from '../../api/mockData/sampleBusinessRecords';
import { recordsService } from '../../services';
import { useAuth } from '../../context/AuthContext';

interface RecordScheduleTabProps {
  config: RecordScheduleConfig;
  onConfigUpdated: (updated: RecordScheduleConfig) => void;
  onOpenUpload: (category?: RecordCategory) => void;
}

export const RecordScheduleTab: React.FC<RecordScheduleTabProps> = ({
  config,
  onConfigUpdated,
  onOpenUpload
}) => {
  const { user } = useAuth();
  const [frequency, setFrequency] = useState<RecordFrequency>(config.preferredFrequency);
  const [reminders, setReminders] = useState(config.remindersEnabled);
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const frequencies: { id: RecordFrequency; label: string; desc: string; isRecommended?: boolean }[] = [
    { id: 'WEEKLY', label: 'Weekly', desc: 'Best for high-volume retail or rapid reconciliation' },
    { id: 'MONTHLY', label: 'Monthly (Recommended)', desc: 'Aligns perfectly with monthly GST (GSTR-1, 3B), TDS, and Payroll cycles', isRecommended: true },
    { id: 'QUARTERLY', label: 'Quarterly', desc: 'Suitable for QRMP tax filers and small LLPs' },
    { id: 'HALF_YEARLY', label: 'Half-Yearly', desc: 'Low-transaction entities and holding structures' },
    { id: 'ANNUALLY', label: 'Annually', desc: 'Single annual compliance entities (dormant or simple holding)' },
    { id: 'CUSTOM', label: 'Custom Day', desc: 'Choose a fixed calendar day each month' }
  ];

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const updated = await recordsService.updateScheduleConfig({
        preferredFrequency: frequency,
        remindersEnabled: reminders
      }, user?.fullName || 'Business User');
      onConfigUpdated(updated);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 2000);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-4 text-xs">
      {/* 1. Next Collection Window Banner */}
      <div className="p-4 rounded-xl bg-slate-900 text-white flex flex-col md:flex-row md:items-center justify-between gap-3 shadow-2xs">
        <div className="flex items-start gap-3">
          <Clock size={20} className="text-indigo-400 shrink-0 mt-0.5" />
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-sm">Next Ingestion Window Active</span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-950 text-indigo-300 border border-indigo-700">
                {config.periodCoveredLabel}
              </span>
            </div>
            <p className="text-xs text-slate-300 mt-1">
              Collection Window: <strong className="text-white font-semibold">{config.nextCollectionWindowStart} – {config.nextCollectionWindowEnd}</strong>.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onOpenUpload()}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold self-start md:self-center shrink-0"
        >
          <UploadCloud size={14} />
          <span>Upload Period Records</span>
        </button>
      </div>

      {/* 2. Statutory vs Schedule Disclaimer Banner (Mandated) */}
      <div className="p-3.5 rounded-xl border border-blue-200 bg-blue-50/70 text-blue-950 flex items-start gap-3">
        <Info size={17} className="text-blue-600 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <span className="font-bold">Operational Record Schedule Notice</span>
          <p className="text-blue-900 leading-relaxed font-medium">
            "{config.disclaimer}"
          </p>
          <p className="text-[11px] text-blue-800">
            For example, TDS payment is due on the 7th of every month, GSTR-1 on the 11th, and GSTR-3B on the 20th. Gathering your records between the 1st and 7th allows sufficient time to prepare calculations without late fees.
          </p>
        </div>
      </div>

      {/* 3. Frequency & Reminders Settings */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs space-y-4">
        <div>
          <h3 className="font-bold text-slate-900 text-sm">
            Preferred Record Collection Cadence
          </h3>
          <p className="text-slate-500 text-xs mt-0.5">
            Configure how often MyCA notifies you to synchronize bank accounts and upload registers.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
          {frequencies.map(f => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFrequency(f.id)}
              className={`p-3 rounded-xl border text-left transition-all relative ${
                frequency === f.id
                  ? 'border-indigo-600 bg-indigo-50/60 ring-1 ring-indigo-500'
                  : 'border-slate-200 hover:border-slate-300 bg-white'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-slate-900">{f.label}</span>
                {frequency === f.id && (
                  <CheckCircle2 size={14} className="text-indigo-600" />
                )}
              </div>
              <p className="text-[11px] text-slate-500 line-clamp-2 leading-relaxed">{f.desc}</p>
            </button>
          ))}
        </div>

        {/* Reminders Toggles */}
        <div className="pt-3 border-t border-slate-100">
          <div className="font-bold text-slate-900 mb-2 flex items-center gap-1.5">
            <Bell size={14} className="text-indigo-600" />
            <span>Automated Ingestion Reminders & Dispatch Channels</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {/* In-App */}
            <label className="flex items-center gap-2 p-2.5 rounded-lg border border-slate-200 hover:bg-slate-50 cursor-pointer">
              <input
                type="checkbox"
                checked={reminders.inApp}
                onChange={e => setReminders({ ...reminders, inApp: e.target.checked })}
                className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
              />
              <div className="truncate">
                <div className="font-bold text-slate-800 text-[11px]">In-App Alerts</div>
                <div className="text-[10px] text-slate-400">Dashboard bell</div>
              </div>
            </label>

            {/* Email */}
            <label className="flex items-center gap-2 p-2.5 rounded-lg border border-slate-200 hover:bg-slate-50 cursor-pointer">
              <input
                type="checkbox"
                checked={reminders.email}
                onChange={e => setReminders({ ...reminders, email: e.target.checked })}
                className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
              />
              <div className="truncate">
                <div className="font-bold text-slate-800 text-[11px]">Email Digest</div>
                <div className="text-[10px] text-slate-400">Monthly checklist</div>
              </div>
            </label>

            {/* WhatsApp */}
            <label className="flex items-center gap-2 p-2.5 rounded-lg border border-slate-200 hover:bg-slate-50 cursor-pointer">
              <input
                type="checkbox"
                checked={reminders.whatsapp}
                onChange={e => setReminders({ ...reminders, whatsapp: e.target.checked })}
                className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
              />
              <div className="truncate">
                <div className="font-bold text-slate-800 text-[11px]">WhatsApp</div>
                <div className="text-[10px] text-slate-400">Direct bot prompt</div>
              </div>
            </label>

            {/* Push */}
            <label className="flex items-center gap-2 p-2.5 rounded-lg border border-slate-200 hover:bg-slate-50 cursor-pointer">
              <input
                type="checkbox"
                checked={reminders.push}
                onChange={e => setReminders({ ...reminders, push: e.target.checked })}
                className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
              />
              <div className="truncate">
                <div className="font-bold text-slate-800 text-[11px]">Push Mobile</div>
                <div className="text-[10px] text-slate-400">App notification</div>
              </div>
            </label>
          </div>

          <div className="pt-4 flex items-center justify-end gap-3">
            {saveSuccess && (
              <span className="text-emerald-700 font-semibold flex items-center gap-1">
                <CheckCircle2 size={13} />
                <span>Schedule preferences saved!</span>
              </span>
            )}
            <button
              type="button"
              onClick={handleSave}
              disabled={isSaving}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold shadow-2xs"
            >
              <Save size={13} />
              <span>{isSaving ? 'Saving...' : 'Save Preferences'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* 4. Expected Period Records Checklist */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs space-y-3">
        <div className="flex items-center justify-between pb-2 border-b border-slate-100">
          <div>
            <h3 className="font-bold text-slate-900 text-sm">
              Standard Document Checklist for {config.periodCoveredLabel}
            </h3>
            <p className="text-slate-500 text-xs">
              Required records to complete monthly GST, TDS, Payroll and Advance Tax compliance.
            </p>
          </div>
        </div>

        <div className="divide-y divide-slate-100">
          {EXPECTED_PERIOD_CHECKLIST.map((item, idx) => (
            <div key={idx} className="py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-start gap-2.5">
                <div className="mt-0.5">
                  {item.status === 'RECEIVED' ? (
                    <CheckCircle2 size={16} className="text-emerald-600" />
                  ) : item.status === 'NEEDS_REVIEW' ? (
                    <AlertTriangle size={16} className="text-amber-600" />
                  ) : (
                    <div className="w-4 h-4 rounded-full border-2 border-dashed border-rose-400" />
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900">{item.name}</span>
                    {item.isMandatory && (
                      <span className="text-[10px] font-mono text-rose-700 bg-rose-50 px-1.5 py-0.2 rounded border border-rose-200">
                        Mandatory
                      </span>
                    )}
                  </div>
                  {item.prompt && (
                    <p className="text-[11px] text-slate-500 mt-0.5">{item.prompt}</p>
                  )}
                </div>
              </div>

              <div>
                {item.status === 'RECEIVED' ? (
                  <span className="px-2.5 py-1 rounded text-[11px] font-bold font-mono bg-emerald-50 text-emerald-800 border border-emerald-200">
                    Stored & Extracted
                  </span>
                ) : item.status === 'NEEDS_REVIEW' ? (
                  <span className="px-2.5 py-1 rounded text-[11px] font-bold font-mono bg-amber-50 text-amber-800 border border-amber-200">
                    Discrepancy Pending
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => onOpenUpload(item.category as RecordCategory)}
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 shadow-2xs"
                  >
                    <UploadCloud size={12} />
                    <span>Upload Missing</span>
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
