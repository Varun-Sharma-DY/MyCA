import React from 'react';
import { AlertTriangle, FileText, Info } from 'lucide-react';
import { SourceReference } from '../../../common/SourceReference';
import { ComplianceItem } from '../../../../types';

export const Step01WhatIsThis: React.FC<{ item: ComplianceItem }> = ({ item }) => (
  <div className="space-y-4 animate-in fade-in duration-150">
    <div className="flex items-start gap-3">
      <div className="w-9 h-9 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0">
        <FileText size={18} />
      </div>
      <div>
        <h3 className="text-sm font-bold text-slate-900">1. What is {item.name}?</h3>
        <p className="text-xs text-slate-600 mt-1 leading-relaxed">{item.officialSource.summary}</p>
      </div>
    </div>

    <div className="p-3.5 rounded-lg bg-white border border-slate-200 text-xs space-y-2">
      <h4 className="font-semibold text-slate-800">Operational overview</h4>
      <ul className="list-disc pl-4 space-y-1 text-slate-600 leading-relaxed">
        <li>Frequency: <strong>{item.frequency}</strong></li>
        <li>Governing Act: <strong>{item.officialSource.actName}</strong></li>
        <li>Relevant Section / Rule: <strong>{item.officialSource.sectionOrRule}</strong></li>
        <li>Statutory authority: <strong>{item.statutoryAuthority}</strong></li>
        {item.relevantPeriod && <li>Period this covers: <strong>{item.relevantPeriod.label}</strong></li>}
      </ul>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      <div className="p-3.5 rounded-lg bg-white border border-slate-200">
        <span className="text-xs text-slate-500 block">Due date</span>
        <p className="text-lg font-bold text-slate-900 font-mono mt-0.5">{item.dueDate}</p>
        <p className="text-xs text-slate-500 mt-1">
          {item.status === 'COMPLETED' ? 'Recorded as completed' : item.daysRemaining < 0 ? `${Math.abs(item.daysRemaining)} days overdue` : `Due in ${item.daysRemaining} days`}
        </p>
      </div>
      <div className="p-3.5 rounded-lg bg-rose-50/60 border border-rose-200">
        <span className="text-xs text-rose-700 font-semibold flex items-center gap-1"><AlertTriangle size={12} /> Consequence of delay</span>
        <p className="text-xs text-rose-900 font-medium mt-1 leading-relaxed">{item.estimatedPenaltyPerDay || 'Statutory interest and late fees apply as per the Act.'}</p>
      </div>
    </div>

    <SourceReference source={item.officialSource} />

    <p className="flex items-start gap-1.5 text-[11px] text-slate-500 leading-relaxed">
      <Info size={12} className="shrink-0 mt-0.5 text-slate-400" />
      <span>MyCA guides you through preparing this and keeps your evidence. It does not connect to government portals and does not submit anything for you.</span>
    </p>
  </div>
);
