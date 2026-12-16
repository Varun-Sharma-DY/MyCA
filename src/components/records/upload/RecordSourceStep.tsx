import React from 'react';
import { ArrowRight, ArrowLeft, CreditCard } from 'lucide-react';
import { RecordCategory } from '../../../types';
import { BANK_NAME_OPTIONS, BANK_ACCOUNT_TYPE_OPTIONS } from '../../../constants/recordUpload';

interface RecordSourceStepProps {
  selectedCategory: RecordCategory;
  bankName: string;
  onChangeBankName: (value: string) => void;
  accountType: string;
  onChangeAccountType: (value: string) => void;
  maskedAccountLast4: string;
  onChangeMaskedAccountLast4: (value: string) => void;
  customSource: string;
  onChangeCustomSource: (value: string) => void;
  onBack: () => void;
  onContinue: () => void;
}

export const RecordSourceStep: React.FC<RecordSourceStepProps> = ({
  selectedCategory,
  bankName,
  onChangeBankName,
  accountType,
  onChangeAccountType,
  maskedAccountLast4,
  onChangeMaskedAccountLast4,
  customSource,
  onChangeCustomSource,
  onBack,
  onContinue
}) => {
  return (
    <div className="space-y-4">
      {selectedCategory === 'BANK_RECORDS' ? (
        <div className="space-y-3">
          <div className="p-3 rounded-lg bg-indigo-50/60 border border-indigo-100 flex items-start gap-2.5">
            <CreditCard size={16} className="text-indigo-600 shrink-0 mt-0.5" />
            <div className="text-[11px] text-indigo-950 leading-relaxed">
              <strong>Bank Statement Identification:</strong> To protect privacy, MyCA never collects or displays full bank account numbers. Only specify the bank name, account type, and last 4 digits for reconciliation referencing.
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="recordsour-bank-name" className="block font-semibold text-slate-700 mb-1">Bank Name</label>
              <select id="recordsour-bank-name"
                value={bankName}
                onChange={e => onChangeBankName(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white font-medium"
              >
                {BANK_NAME_OPTIONS.map(name => (
                  <option key={name} value={name}>{name}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="recordsour-account-type" className="block font-semibold text-slate-700 mb-1">Account Type</label>
              <select id="recordsour-account-type"
                value={accountType}
                onChange={e => onChangeAccountType(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white font-medium"
              >
                {BANK_ACCOUNT_TYPE_OPTIONS.map(opt => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="recordsour-masked-account-identifier-last-4" className="block font-semibold text-slate-700 mb-1">
              Masked Account Identifier (Last 4 digits only)
            </label>
            <div className="flex items-center gap-2">
              <span className="px-3 py-2 bg-slate-100 rounded-lg font-mono text-slate-500 font-bold border border-slate-200">
                XXXX
              </span>
              <input id="recordsour-masked-account-identifier-last-4"
                type="text"
                maxLength={4}
                value={maskedAccountLast4}
                onChange={e => onChangeMaskedAccountLast4(e.target.value.replace(/\D/g, ''))}
                placeholder="4821"
                className="w-28 px-3 py-2 rounded-lg border border-slate-300 font-mono font-bold text-slate-800"
              />
            </div>
            <p className="text-[10px] text-slate-400 mt-1">
              * Used strictly as a reference label for statement reconciliation.
            </p>
          </div>
        </div>
      ) : (
        <div>
          <label htmlFor="recordsour-accounting-invoicing-source-refe" className="block font-bold text-slate-800 mb-1">
            Accounting / Invoicing Source Reference
          </label>
          <input id="recordsour-accounting-invoicing-source-refe"
            type="text"
            value={customSource}
            onChange={e => onChangeCustomSource(e.target.value)}
            placeholder="e.g. TallyPrime Release 4.1 Server, Invoicing ERP, GST Portal"
            className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white font-medium"
          />
          <p className="text-[11px] text-slate-500 mt-1">
            Identifies the authoritative originating software or portal for audit traceability.
          </p>
        </div>
      )}

      <div className="pt-3 flex justify-between">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-1 px-3 py-1.5 text-slate-600 hover:bg-slate-100 rounded-lg font-semibold"
        >
          <ArrowLeft size={13} />
          <span>Back</span>
        </button>
        <button
          type="button"
          onClick={onContinue}
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-bold shadow-2xs"
        >
          <span>Continue to Upload File</span>
          <ArrowRight size={13} />
        </button>
      </div>
    </div>
  );
};
