import React from 'react';
import { Modal } from '../common/Modal';
import { BookOpen, CheckCircle2, AlertTriangle, Clock, FileText, ShieldCheck } from 'lucide-react';
import { EvidenceBasis } from '../../types/evidence';
import { InlineEmpty } from '../common/EmptyState';

interface EvidenceModalProps {
  evidence: EvidenceBasis | null;
  onClose: () => void;
}

const VERIFICATION_META: Record<EvidenceBasis['verificationStatus'], { label: string; className: string; icon: React.ElementType; note: string }> = {
  VERIFIED: {
    label: 'Verified against statute / your business profile',
    className: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    icon: ShieldCheck,
    note: 'This determination is backed by a specific statutory citation and confirmed facts from your Business Profile.'
  },
  AI_GENERATED_UNVERIFIED: {
    label: 'AI-generated — not a verified compliance determination',
    className: 'bg-amber-50 text-amber-800 border-amber-200',
    icon: AlertTriangle,
    note: 'This came from the MyCA AI Assistant. It is a helpful starting point, not an authoritative source — confirm with your CA or the official portal before relying on it.'
  },
  PENDING_REVIEW: {
    label: 'Pending review',
    className: 'bg-slate-100 text-slate-700 border-slate-200',
    icon: Clock,
    note: 'This is awaiting confirmation and should not yet be treated as final.'
  }
};

/**
 * The "Why?" / "View basis" mechanism: whenever MyCA says something applies,
 * is required, or is missing, this shows the reason, the business facts it
 * was derived from, the relevant procedure, the source, any supporting
 * records, and — critically — whether it's a verified determination or an
 * unverified AI answer.
 */
export const EvidenceModal: React.FC<EvidenceModalProps> = ({ evidence, onClose }) => {
  if (!evidence) return null;
  const meta = VERIFICATION_META[evidence.verificationStatus];
  const VerificationIcon = meta.icon;

  return (
    <Modal
      isOpen={!!evidence}
      onClose={onClose}
      title="Why does this apply?"
      description={evidence.title}
      maxWidth="md"
      id="evidence-modal"
    >
      <div className="space-y-4 text-xs">
        {/* Verification status — always shown first, never buried */}
        <div className={`p-3 rounded-lg border flex items-start gap-2.5 ${meta.className}`}>
          <VerificationIcon size={16} className="shrink-0 mt-0.5" />
          <div>
            <span className="font-bold block">{meta.label}</span>
            <p className="mt-0.5 leading-relaxed">{meta.note}</p>
          </div>
        </div>

        {/* Reason */}
        <div>
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wide block mb-1">Reason</span>
          <p className="text-slate-700 leading-relaxed p-3 rounded-lg bg-slate-50 border border-slate-200">{evidence.reason}</p>
        </div>

        {/* Business facts used */}
        {evidence.businessFacts.length > 0 && (
          <div>
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wide block mb-1.5">
              Business facts used
            </span>
            <div className="grid grid-cols-2 gap-2">
              {evidence.businessFacts.map((f, idx) => (
                <div key={idx} className="p-2 rounded-lg bg-white border border-slate-200">
                  <span className="text-[10px] text-slate-500 block uppercase">{f.label}</span>
                  <span className="text-slate-900 font-semibold">{f.value}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Procedure reference */}
        {evidence.procedureRef && (
          <div className="flex items-center gap-2 p-2.5 rounded-lg bg-indigo-50/60 border border-indigo-100">
            <FileText size={14} className="text-indigo-600 shrink-0" />
            <span className="text-slate-700">
              Relevant procedure: <strong className="text-slate-900">{evidence.procedureRef.code} — {evidence.procedureRef.name}</strong>
            </span>
          </div>
        )}

        {/* Source / citation */}
        <div>
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wide block mb-1.5">Source</span>
          <div className="p-3 rounded-lg border border-slate-200 bg-slate-50/70">
            <div className="flex items-center gap-1.5 font-semibold text-slate-900 mb-1">
              <BookOpen size={13} className="text-indigo-600 shrink-0" />
              <span>
                {evidence.source.type === 'STATUTE' && 'Statutory citation'}
                {evidence.source.type === 'RULE_ENGINE' && "MyCA's applicability rules"}
                {evidence.source.type === 'AI_ASSISTANT' && 'MyCA AI Assistant'}
                {evidence.source.type === 'USER_INPUT' && 'Self-declared by you'}
              </span>
            </div>
            {evidence.source.actName && (
              <p className="font-mono text-[11px] text-slate-700">
                {evidence.source.actName}
                {evidence.source.sectionOrRule && <> — <span className="font-semibold">{evidence.source.sectionOrRule}</span></>}
              </p>
            )}
            {evidence.source.officialGazetteRef && (
              <p className="text-[10px] text-slate-400 mt-0.5">Gazette Ref: {evidence.source.officialGazetteRef}</p>
            )}
            {evidence.source.note && (
              <p className="text-slate-600 leading-relaxed mt-1">{evidence.source.note}</p>
            )}
          </div>
        </div>

        {/* Supporting records */}
        {evidence.supportingRecordIds && evidence.supportingRecordIds.length > 0 ? (
          <div>
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wide block mb-1.5">
              Supporting records on file
            </span>
            <ul className="space-y-1">
              {evidence.supportingRecordIds.map(id => (
                <li key={id} className="flex items-center gap-1.5 text-slate-700">
                  <CheckCircle2 size={12} className="text-emerald-600 shrink-0" />
                  <span className="font-mono text-[11px]">{id}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <InlineEmpty>No supporting records linked yet.</InlineEmpty>
        )}

        {evidence.lastVerifiedAt && (
          <p className="text-[10px] text-slate-400 pt-2 border-t border-slate-100">
            Last verified {new Date(evidence.lastVerifiedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
          </p>
        )}
      </div>
    </Modal>
  );
};
