import React, { useState } from 'react';
import { CheckCircle2, ExternalLink, Link2, Plus, XCircle } from 'lucide-react';
import { Modal } from '../common/Modal';
import { ConfidenceMeter, SourceRefLine } from '../common/ProvenanceBadge';
import { DiscrepancyList } from '../reconciliation/DiscrepancyList';
import {
  BusinessRecordItem,
  ComplianceItem,
  DiscrepancyResolutionKind,
  ExtractedField,
  ReconciliationDiscrepancy,
  RecordComplianceLink,
  RecordIntelligence
} from '../../types';
import { DOCUMENT_KIND_LABEL } from '../../services/documentIntelligenceService';
import { usePermissions } from '../../context/PermissionContext';

interface Props {
  record: BusinessRecordItem | null;
  intelligence?: RecordIntelligence;
  links: RecordComplianceLink[];
  discrepancies: ReconciliationDiscrepancy[];
  compliances: ComplianceItem[];
  onClose: () => void;
  onConfirm: (fieldId: string) => Promise<void>;
  onCorrect: (fieldId: string, value: string) => Promise<void>;
  onReject: (fieldId: string) => Promise<void>;
  onLinkToCompliance: (record: BusinessRecordItem, compliance: ComplianceItem) => Promise<void>;
  onResolveDiscrepancy: (d: ReconciliationDiscrepancy, input: { kind: DiscrepancyResolutionKind; note: string; acceptedSourceLabel?: string }) => Promise<void>;
  onOpenCompliance?: (complianceId: string) => void;
}

const STATUS_LABEL: Record<ExtractedField['status'], { label: string; className: string }> = {
  AUTO_ACCEPTED: { label: 'Accepted (high confidence)', className: 'bg-slate-100 text-slate-600 border-slate-200' },
  NEEDS_CONFIRMATION: { label: 'Needs your confirmation', className: 'bg-amber-50 text-amber-800 border-amber-300' },
  CONFIRMED: { label: 'Confirmed by you', className: 'bg-emerald-50 text-emerald-800 border-emerald-200' },
  CORRECTED: { label: 'Corrected by you', className: 'bg-sky-50 text-sky-800 border-sky-200' },
  REJECTED: { label: 'Rejected — not used', className: 'bg-rose-50 text-rose-700 border-rose-200' }
};

const ROLE_LABEL: Record<RecordComplianceLink['role'], string> = {
  REQUIRED_INPUT: 'Required input',
  RECONCILIATION_SOURCE: 'Reconciliation source',
  EVIDENCE: 'Evidence'
};

const FieldRow: React.FC<{ f: ExtractedField; onConfirm: Props['onConfirm']; onCorrect: Props['onCorrect']; onReject: Props['onReject'] }> = ({ f, onConfirm, onCorrect, onReject }) => {
  const [correcting, setCorrecting] = useState(false);
  const [text, setText] = useState('');
  const [error, setError] = useState<string | null>(null);
  const meta = STATUS_LABEL[f.status];
  const { can, roleLabel } = usePermissions();
  const canConfirm = can('records.confirm_data');
  const run = async (fn: () => Promise<void>) => { setError(null); try { await fn(); } catch (e: any) { setError(e?.message || 'Could not save.'); } };

  return (
    <li className="p-3 rounded-lg border border-slate-200 bg-white space-y-1.5 text-xs" data-field-id={f.id}>
      <div className="flex items-start justify-between gap-2 flex-wrap">
        <div className="min-w-0">
          <p className="text-[11px] text-slate-500 uppercase font-mono">{f.label}{f.importance === 'CRITICAL' && <span className="ml-1 text-rose-500">key</span>}</p>
          <p className="text-sm font-bold text-slate-900 break-words">{f.value}</p>
          {f.originalValue && f.originalValue !== f.value && <p className="text-[10px] text-slate-400">Originally extracted: {f.originalValue}</p>}
        </div>
        <span className={`px-1.5 py-0.5 rounded border text-[10px] font-semibold ${meta.className}`}>{meta.label}</span>
      </div>
      <div className="flex items-center gap-3 flex-wrap">
        <ConfidenceMeter confidence={f.confidence} />
        <SourceRefLine reference={f.reference} />
      </div>
      {f.status === 'NEEDS_CONFIRMATION' && !canConfirm && (
        <p className="text-[11px] text-slate-500 pt-1">Waiting for someone whose role can confirm data. Your role ({roleLabel}) can view this but not confirm it.</p>
      )}
      {f.status === 'NEEDS_CONFIRMATION' && canConfirm && !correcting && (
        <div className="flex flex-wrap gap-1.5 pt-1">
          <button type="button" onClick={() => run(() => onConfirm(f.id))} className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11px] inline-flex items-center gap-1"><CheckCircle2 size={11} /> Confirm</button>
          <button type="button" onClick={() => setCorrecting(true)} className="px-2.5 py-1 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 font-semibold text-[11px] text-slate-700">Correct</button>
          <button type="button" onClick={() => run(() => onReject(f.id))} className="px-2.5 py-1 rounded-lg border border-rose-200 bg-white hover:bg-rose-50 font-semibold text-[11px] text-rose-700 inline-flex items-center gap-1"><XCircle size={11} /> Wrong</button>
        </div>
      )}
      {correcting && (
        <div className="flex gap-1.5 pt-1">
          <input aria-label={`Corrected ${f.label}`} value={text} onChange={e => setText(e.target.value)} placeholder="Corrected value" className="flex-1 px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white" />
          <button type="button" onClick={() => run(async () => { await onCorrect(f.id, text); setCorrecting(false); })} className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white font-bold text-[11px]">Save</button>
          <button type="button" onClick={() => setCorrecting(false)} className="px-2 text-[11px] text-slate-500 font-semibold">Cancel</button>
        </div>
      )}
      {f.confirmedBy && f.confirmedAt && <p className="text-[10px] text-slate-400">By {f.confirmedBy} · {new Date(f.confirmedAt).toLocaleDateString('en-IN')}</p>}
      {error && <p role="alert" className="text-[11px] text-rose-700 font-medium">{error}</p>}
    </li>
  );
};

/**
 * A record's structured metadata, the values extracted from it (each with
 * confidence and a page/row reference, and explicit confirm/correct/reject),
 * and every compliance that reuses it.
 */
export const RecordIntelligenceModal: React.FC<Props> = ({
  record, intelligence, links, discrepancies, compliances, onClose, onConfirm, onCorrect, onReject, onLinkToCompliance, onResolveDiscrepancy, onOpenCompliance
}) => {
  const [linkTarget, setLinkTarget] = useState('');
  const [linkError, setLinkError] = useState<string | null>(null);
  const { can } = usePermissions();
  if (!record) return null;
  const canSeeFinancials = can('financials.view');

  const pending = intelligence?.fields.filter(f => f.status === 'NEEDS_CONFIRMATION').length ?? 0;
  const linkedIds = new Set(links.map(l => l.complianceId));
  const linkable = compliances.filter(c => c.status !== 'NOT_APPLICABLE' && !linkedIds.has(c.id));

  return (
    <Modal isOpen onClose={onClose} title="Extracted data & usage" description={record.name} maxWidth="3xl" id="record-intelligence-modal">
      <div className="space-y-5 text-xs">
        {!intelligence ? (
          <p className="p-4 rounded-lg border border-dashed border-slate-300 text-slate-500">No structured data has been extracted from this record.</p>
        ) : (
          <>
            <section className="space-y-2" aria-label="Document metadata">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <h4 className="text-[11px] font-bold text-slate-500 uppercase tracking-wide">{DOCUMENT_KIND_LABEL[intelligence.kind]} — metadata</h4>
                <span className="text-[10px] text-slate-400 font-mono">{intelligence.extractionMethod} · {new Date(intelligence.extractedAt).toLocaleDateString('en-IN')}</span>
              </div>
              <dl className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {intelligence.metadata.map(m => (
                  <div key={m.label} className="p-2 rounded-lg bg-slate-50 border border-slate-200"><dt className="text-[10px] text-slate-500 uppercase">{m.label}</dt><dd className="font-semibold text-slate-900 break-words">{m.value}</dd></div>
                ))}
              </dl>
            </section>

            {!canSeeFinancials ? (
              <p className="p-3 rounded-lg border border-dashed border-slate-300 text-slate-500" role="note">
                Extracted values are hidden because they can include financial figures. Roles with financial access can see and confirm them.
              </p>
            ) : (
            <section className="space-y-2" aria-label="Extracted fields">
              <div className="flex items-center gap-2">
                <h4 className="text-[11px] font-bold text-slate-500 uppercase tracking-wide">Extracted values ({intelligence.fields.length})</h4>
                {pending > 0 && <span className="px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 text-[10px] font-bold">{pending} need your confirmation</span>}
              </div>
              <p className="text-[11px] text-slate-500">Important values are never relied on until you confirm them. Each shows where in the document it was read.</p>
              <ul className="space-y-2">{intelligence.fields.map(f => <FieldRow key={f.id} f={f} onConfirm={onConfirm} onCorrect={onCorrect} onReject={onReject} />)}</ul>
            </section>
            )}
          </>
        )}

        <section className="space-y-2" aria-label="Compliance usage">
          <h4 className="text-[11px] font-bold text-slate-500 uppercase tracking-wide">Used by {links.length} compliance{links.length === 1 ? '' : 's'}</h4>
          <p className="text-[11px] text-slate-500">This record is stored once. Each compliance below references it — nothing is copied.</p>
          {links.length === 0 ? (
            <p className="text-slate-500 p-3 rounded-lg border border-dashed border-slate-300">No compliance uses this record yet.</p>
          ) : (
            <ul className="space-y-1.5">
              {links.map(l => (
                <li key={`${l.complianceId}-${l.role}`} className="p-2.5 rounded-lg border border-slate-200 bg-white flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="font-bold text-slate-900"><span className="font-mono text-[11px] bg-slate-100 border border-slate-200 rounded px-1.5 py-0.5 mr-1.5">{l.complianceCode}</span>{l.complianceName}</p>
                    <p className="text-[11px] text-slate-500 mt-0.5">{ROLE_LABEL[l.role]} · {l.reason}</p>
                  </div>
                  {onOpenCompliance && (
                    <button type="button" onClick={() => onOpenCompliance(l.complianceId)} className="shrink-0 inline-flex items-center gap-1 text-[11px] font-semibold text-indigo-600 hover:text-indigo-800"><ExternalLink size={11} /> Open workflow</button>
                  )}
                </li>
              ))}
            </ul>
          )}

          {linkable.length > 0 && can('records.confirm_data') && (
            <div className="flex flex-col sm:flex-row gap-1.5 pt-1">
              <label htmlFor="link-compliance" className="sr-only">Link to another compliance</label>
              <select id="link-compliance" value={linkTarget} onChange={e => setLinkTarget(e.target.value)} className="flex-1 px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white">
                <option value="">Link this record to another compliance…</option>
                {linkable.map(c => <option key={c.id} value={c.id}>{c.code} — {c.name}</option>)}
              </select>
              <button
                type="button"
                onClick={async () => {
                  const c = compliances.find(x => x.id === linkTarget);
                  if (!c) { setLinkError('Choose a compliance first.'); return; }
                  setLinkError(null);
                  try {
                    await onLinkToCompliance(record, c);
                    setLinkTarget('');
                  } catch (e: any) {
                    setLinkError(e?.message || 'Could not link the record.');
                  }
                }}
                className="inline-flex items-center justify-center gap-1 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-bold"
              ><Plus size={12} /><Link2 size={12} /> Link</button>
            </div>
          )}
          {linkError && <p role="alert" className="text-[11px] text-rose-700">{linkError}</p>}
        </section>

        {discrepancies.length > 0 && canSeeFinancials && (
          <section className="space-y-2" aria-label="Reconciliation">
            <h4 className="text-[11px] font-bold text-slate-500 uppercase tracking-wide">Reconciliation involving this record ({discrepancies.length})</h4>
            <DiscrepancyList discrepancies={discrepancies} showFilters={false} onResolve={onResolveDiscrepancy} />
          </section>
        )}
      </div>
    </Modal>
  );
};
