import React, { useState } from 'react';
import { Modal } from '../common/Modal';
import { integrationsService } from '../../services/integrationsService';
import { AccountingDataMappingRule } from '../../types/integrations';
import { 
  GitFork, 
  ArrowRight, 
  Layers, 
  Database, 
  ShieldCheck, 
  CheckCircle2,
  Info,
  Code2
} from 'lucide-react';
import { ScrollArea } from '../ui/ScrollArea';
import { buttonClasses } from '../ui/Button';

interface DataMappingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DataMappingModal: React.FC<DataMappingModalProps> = ({
  isOpen,
  onClose
}) => {
  const rules = integrationsService.getDataMappingRules();
  const [activeSystemFilter, setActiveSystemFilter] = useState<'ALL' | 'TallyPrime' | 'Zoho Books'>('ALL');

  const filteredRules = activeSystemFilter === 'ALL'
    ? rules
    : rules.filter(r => r.sourceSystem === activeSystemFilter);

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Accounting Data Normalization & Mapping"
      description="How source software schemas are mapped to MyCA's unified compliance model"
      maxWidth="lg"
      id="data-mapping-modal"
    >
      <div className="space-y-5">
        {/* Architecture Pipeline Banner */}
        <div className="p-4 bg-slate-900 text-white rounded-xl space-y-3">
          <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
            <span>UNIFIED COMPLIANCE NORMALIZATION PIPELINE</span>
            <span className="text-indigo-400">Backend Layer</span>
          </div>

          <ScrollArea className="flex items-center justify-between gap-1 sm:gap-2 py-2 text-[11px] font-mono">
            <div className="p-2 rounded bg-slate-800 border border-slate-700 text-center shrink-0">
              <span className="text-slate-400 block text-[9px]">SOURCE</span>
              <span className="font-bold text-white">Tally / Zoho</span>
            </div>
            <ArrowRight size={13} className="text-slate-500 shrink-0" />
            <div className="p-2 rounded bg-slate-800 border border-slate-700 text-center shrink-0">
              <span className="text-slate-400 block text-[9px]">PROTOCOL</span>
              <span className="font-bold text-cyan-300">Connector</span>
            </div>
            <ArrowRight size={13} className="text-slate-500 shrink-0" />
            <div className="p-2 rounded bg-indigo-950 border border-indigo-500/40 text-center shrink-0">
              <span className="text-indigo-300 block text-[9px]">STANDARDIZE</span>
              <span className="font-bold text-indigo-200">Data Normalization</span>
            </div>
            <ArrowRight size={13} className="text-slate-500 shrink-0" />
            <div className="p-2 rounded bg-slate-800 border border-slate-700 text-center shrink-0">
              <span className="text-slate-400 block text-[9px]">UNIFIED CORE</span>
              <span className="font-bold text-emerald-300">Unified Entities</span>
            </div>
            <ArrowRight size={13} className="text-slate-500 shrink-0" />
            <div className="p-2 rounded bg-slate-800 border border-slate-700 text-center shrink-0">
              <span className="text-slate-400 block text-[9px]">DECISION</span>
              <span className="font-bold text-amber-300">Compliance Engine</span>
            </div>
          </ScrollArea>

          <p className="text-xs text-slate-300 leading-relaxed">
            Accounting software fields vary across vendors. MyCA normalizes raw entries into standard entities (<code className="text-indigo-300 text-[11px]">Transaction</code>, <code className="text-indigo-300 text-[11px]">Invoice</code>, <code className="text-indigo-300 text-[11px]">Purchase</code>, <code className="text-indigo-300 text-[11px]">Ledger</code>, <code className="text-indigo-300 text-[11px]">TaxRecord</code>). Compliance rules never depend on vendor-specific schemas.
          </p>
        </div>

        {/* Filter Chips */}
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-1.5 text-xs">
            <span className="text-slate-500 font-semibold mr-1">Source System:</span>
            {(['ALL', 'TallyPrime', 'Zoho Books'] as const).map(sys => (
              <button
                key={sys}
                type="button"
                onClick={() => setActiveSystemFilter(sys)}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors ${
                  activeSystemFilter === sys
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {sys === 'ALL' ? 'All Platforms' : sys}
              </button>
            ))}
          </div>
          <span className="text-[11px] font-mono text-slate-400">
            {filteredRules.length} Active Mapping Rules
          </span>
        </div>

        {/* Mapping Rules List */}
        <ScrollArea axis="y" className="space-y-3 max-h-96 pr-1">
          {filteredRules.map(rule => (
            <div 
              key={rule.id}
              className="p-3.5 bg-white rounded-xl border border-slate-200 hover:border-indigo-200 transition-[border-color,background-color,color,box-shadow,opacity] shadow-2xs space-y-2.5"
            >
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-slate-100 text-slate-700">
                    {rule.sourceSystem}
                  </span>
                  <span className="text-xs font-mono font-bold text-slate-900">
                    {rule.sourceField}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-mono text-indigo-700 font-bold bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100">
                  <span>&rarr;</span>
                  <span>{rule.unifiedMyCAField}</span>
                </div>
              </div>

              {/* Sample Transformation */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                <div>
                  <span className="text-[10px] font-mono text-slate-400 uppercase block mb-0.5">
                    Source Value Sample
                  </span>
                  <div className="font-mono text-slate-700 bg-white px-2 py-1 rounded border border-slate-200 text-[11px] truncate">
                    {rule.sampleSourceValue}
                  </div>
                </div>
                <div>
                  <span className="text-[10px] font-mono text-indigo-500 uppercase block mb-0.5">
                    Normalized MyCA Output
                  </span>
                  <div className="font-mono text-indigo-900 bg-indigo-50/50 px-2 py-1 rounded border border-indigo-200 text-[11px] truncate font-medium">
                    {rule.sampleUnifiedValue}
                  </div>
                </div>
              </div>

              <p className="text-[11px] text-slate-500 leading-normal flex items-start gap-1.5">
                <Code2 size={12} className="text-slate-400 shrink-0 mt-0.5" />
                <span>Transformation: {rule.normalizationRule}</span>
              </p>
            </div>
          ))}
        </ScrollArea>

        {/* Footer */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-100">
          <div className="text-[11px] text-slate-500 flex items-center gap-1.5">
            <ShieldCheck size={13} className="text-emerald-600" />
            <span>Schema mappings validated against CBIC and CBDT statutory definitions</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className={buttonClasses('ink', 'sm')}
          >
            Done
          </button>
        </div>
      </div>
    </Modal>
  );
};
