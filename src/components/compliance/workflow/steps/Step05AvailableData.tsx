import React from 'react';
import { Cable, Layers } from 'lucide-react';
import { ComplianceItem } from '../../../../types';
import { ProvenanceBadge, SourceRefLine } from '../../../common/ProvenanceBadge';
import { linksForRecord } from '../../../../services/recordLinkService';
import type { WorkflowData } from '../../../../hooks/useWorkflowData';

interface Props {
  item: ComplianceItem;
  data: WorkflowData;
  onNavigate?: (tab: 'business' | 'documents' | 'integrations') => void;
}

const inr = (n: number) => `₹${n.toLocaleString('en-IN')}`;

export const Step05AvailableData: React.FC<Props> = ({ item, data, onNavigate }) => {
  const records = data.matchedRecords;
  const accounting = data.evaluation?.accounting ?? [];
  const extracted = (data.evaluation?.requirements ?? []).filter(r => r.value?.source === 'EXTRACTED_FROM_RECORD');

  return (
    <div className="space-y-5 animate-in fade-in duration-150">
      <div className="flex items-start gap-3">
        <div className="w-9 h-9 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0"><Layers size={18} /></div>
        <div>
          <h3 className="text-sm font-bold text-slate-900">5. What do your Business Records and accounting data already give us?</h3>
          <p className="text-xs text-slate-600 mt-1">Only records for {item.relevantPeriod ? item.relevantPeriod.label : 'this obligation'} that match what the procedure needs are listed.</p>
        </div>
      </div>

      <section className="space-y-2" aria-labelledby="stored-records-h">
        <h4 id="stored-records-h" className="text-[11px] font-bold text-slate-500 uppercase tracking-wide">Stored Business Records ({records.length})</h4>
        {records.length === 0 ? (
          <p className="text-xs text-slate-500 p-3 rounded-lg border border-dashed border-slate-300">No matching records are stored yet.</p>
        ) : (
          <ul className="space-y-2">
            {records.map(r => {
              const others = linksForRecord(data.links, r.id).filter(l => l.complianceId !== item.id);
              return (
                <li key={r.id} className="p-3 rounded-lg border border-slate-200 bg-white text-xs space-y-1">
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-bold text-slate-900 break-all">{r.name}</p>
                    <span className="text-[10px] font-mono text-slate-400 shrink-0">v{r.version} · {r.period.label}</span>
                  </div>
                  <p className="text-slate-500">{r.category.replace(/_/g, ' ')} · {r.accountSource}</p>
                  <div className="flex items-center gap-2 flex-wrap">
                    <ProvenanceBadge kind={r.userConfirmedAccuracy ? 'MYCA_HAS' : 'NEEDS_CONFIRMATION'} />
                    {r.status === 'NEEDS_REVIEW' && <span className="text-[10px] font-semibold text-amber-700 bg-amber-50 border border-amber-200 px-1.5 py-0.5 rounded">Flagged for review</span>}
                  </div>
                  {others.length > 0 && (
                    <p className="text-[10px] text-slate-500">Also used by: {others.map(l => l.complianceCode).filter((c, i, a) => a.indexOf(c) === i).join(', ')}</p>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {extracted.length > 0 && (
        <section className="space-y-2" aria-labelledby="extracted-h">
          <h4 id="extracted-h" className="text-[11px] font-bold text-slate-500 uppercase tracking-wide">Values read from those records</h4>
          <ul className="space-y-1.5">
            {extracted.map(c => (
              <li key={c.definition.id} className="p-2.5 rounded-lg border border-slate-200 bg-white text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <span className="text-slate-700">{c.definition.label}: <strong className="text-slate-900">{c.value!.value}</strong></span>
                <span className="flex items-center gap-2 flex-wrap">
                  <ProvenanceBadge kind={c.value!.confirmation === 'REQUIRED' ? 'NEEDS_CONFIRMATION' : 'EXTRACTED'} />
                  <SourceRefLine reference={c.value!.reference} />
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="space-y-2" aria-labelledby="accounting-h">
        <h4 id="accounting-h" className="text-[11px] font-bold text-slate-500 uppercase tracking-wide">Accounting software data</h4>
        {accounting.length === 0 ? (
          <p className="text-xs text-slate-500 p-3 rounded-lg border border-dashed border-slate-300">No accounting software is connected.</p>
        ) : (
          <ul className="space-y-2">
            {accounting.map(a => {
              const connected = a.status === 'CONNECTED' || a.status === 'SYNCING';
              return (
                <li key={a.provider} className="p-3 rounded-lg border border-slate-200 bg-white text-xs space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-bold text-slate-900 flex items-center gap-1.5"><Cable size={13} className="text-slate-400" /> {a.providerName}</p>
                    <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded border ${connected ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-slate-100 text-slate-500 border-slate-200'}`}>{connected ? 'Connected' : 'Not connected'}</span>
                  </div>
                  {connected ? (
                    <>
                      <p className="text-slate-600">{a.importedForPeriod} record(s) for {item.relevantPeriod?.label ?? 'this period'}{a.totalAmount ? ` · ${inr(a.totalAmount)}` : ''}{a.lastSyncAt ? ` · last sync ${a.lastSyncAt}` : ''}</p>
                      <div className="flex items-center gap-2 flex-wrap"><ProvenanceBadge kind={a.requiringReview > 0 ? 'NEEDS_CONFIRMATION' : 'EXTRACTED'} />{a.requiringReview > 0 && <span className="text-[10px] font-semibold text-amber-700">{a.requiringReview} need review</span>}</div>
                      {a.reviewReasons.map((r, i) => <p key={i} className="text-[11px] text-amber-800">• {r}</p>)}
                      {a.isDemoConnection && <p className="text-[10px] text-slate-400">Demo connection — sample data, not a live sync with your books.</p>}
                    </>
                  ) : (
                    <p className="text-slate-500">Nothing to read from this source.</p>
                  )}
                </li>
              );
            })}
          </ul>
        )}
        {onNavigate && <button type="button" onClick={() => onNavigate('integrations')} className="text-[11px] font-semibold text-indigo-600 hover:text-indigo-800 underline underline-offset-2">Manage accounting connections</button>}
      </section>
    </div>
  );
};
