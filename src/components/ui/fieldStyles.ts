/**
 * Shared field styles, so every form in the app reads the same. Focus and
 * error rings come from index.css (:focus-visible, [aria-invalid]).
 */
const BASE =
  'w-full rounded-xl border border-slate-300/90 bg-white/90 px-3 text-[13px] text-slate-900 placeholder:text-slate-400 hover:border-slate-400/80 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-500';

export const INPUT = `${BASE} h-10`;
export const SELECT = `${BASE} h-10 pr-8`;
export const TEXTAREA = `${BASE} py-2 leading-relaxed`;
export const FILE_INPUT =
  'block w-full text-xs text-slate-600 file:mr-3 file:h-9 file:cursor-pointer file:rounded-lg file:border-0 file:bg-indigo-50 file:px-3 file:text-xs file:font-semibold file:text-indigo-800 hover:file:bg-indigo-100';
export const LABEL = 'block text-[13px] font-semibold text-slate-800';
