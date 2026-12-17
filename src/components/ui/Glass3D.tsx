import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Check, Clock, AlertTriangle, type LucideIcon } from 'lucide-react';
import { useVelocityTilt } from './useVelocityTilt';
import { useInView } from './useInView';
import { usePageVisit } from './PageVisit';

/*
 * Lightweight 3D for MyCA, built from CSS 3D transforms and SVG only — no
 * WebGL, no continuous render loop. Panes are gradient "glass" (no backdrop
 * blur inside 3D contexts, which would flatten them). Ambient float pauses
 * when off-screen and is disabled for reduced motion.
 */

const pane = 'g3d-pane absolute rounded-2xl border border-white/70 [background:linear-gradient(140deg,rgb(255_255_255/0.92),rgb(255_255_255/0.5)_55%,rgb(226_232_255/0.55))] shadow-[inset_0_1px_0_white,0_24px_48px_-22px_rgb(20_34_78/0.45)]';
const inkPane = 'absolute rounded-2xl border border-white/15 [background:linear-gradient(140deg,rgb(255_255_255/0.16),rgb(255_255_255/0.05)_60%,rgb(120_150_255/0.08))] shadow-[inset_0_1px_0_rgb(255_255_255/0.25),0_30px_60px_-24px_rgb(0_0_0/0.7)]';

const LedgerLines: React.FC<{ rows?: number; dark?: boolean }> = ({ rows = 4, dark }) => (
  <div className="absolute inset-x-4 top-9 space-y-2.5" aria-hidden="true">
    {Array.from({ length: rows }).map((_, i) => (
      <div key={i} className="flex items-center gap-2">
        <span className={`h-1.5 w-1.5 rounded-full ${dark ? 'bg-white/30' : 'bg-indigo-300/70'}`} />
        <span className={`h-1.5 rounded-full ${dark ? 'bg-white/15' : 'bg-indigo-900/10'}`} style={{ width: `${78 - i * 11}%` }} />
      </div>
    ))}
  </div>
);

export type HealthTone = 'on-track' | 'due-soon' | 'overdue';

interface ComplianceStackProps {
  completed: number;
  total: number;
  tone: HealthTone;
  className?: string;
}

/**
 * Dashboard hero object: three stacked ledger panes in perspective. The
 * front pane carries a real progress ring (completed of applicable
 * obligations) and the seal reflects the actual health state.
 */
export const ComplianceStack: React.FC<ComplianceStackProps> = ({ completed, total, tone, className = '' }) => {
  const reduce = useReducedMotion();
  const { revisit } = usePageVisit();
  const tilt = useVelocityTilt<HTMLDivElement>(7);
  const [viewRef, inView] = useInView<HTMLDivElement>();
  const ratio = total > 0 ? completed / total : 0;
  const R = 30;
  const C = 2 * Math.PI * R;

  const seal = tone === 'overdue'
    ? { Icon: AlertTriangle, cls: 'bg-rose-500 shadow-[0_8px_20px_-6px_rgb(244_63_94/0.7)]' }
    : tone === 'due-soon'
    ? { Icon: Clock, cls: 'bg-amber-500 shadow-[0_8px_20px_-6px_rgb(245_158_11/0.7)]' }
    : { Icon: Check, cls: 'bg-teal-500 shadow-[0_8px_20px_-6px_oklch(0.66_0.13_178/0.75)]' };

  return (
    <div ref={viewRef} className={`relative h-[200px] w-[230px] select-none ${className}`} data-offscreen={!inView} aria-hidden="true">
      <div ref={tilt.ref} className="absolute inset-0 [perspective:900px]">
        <motion.div
          className="absolute inset-0 [transform-style:preserve-3d]"
          style={{ rotateX: tilt.rotateX, rotateY: tilt.rotateY }}
        >
          <div className="absolute inset-0 [transform-style:preserve-3d] [transform:rotateX(16deg)_rotateY(-22deg)]">
            <div className={`float-slow absolute inset-0 [transform-style:preserve-3d]`}>
              {/* floor shadow */}
              <div className="absolute left-6 right-4 bottom-0 h-8 rounded-[50%] bg-indigo-950/25 blur-xl [transform:translateZ(-80px)_rotateX(80deg)]" />
              <div className={`${pane} left-10 top-2 h-[150px] w-[160px] opacity-70 [transform:translateZ(-60px)]`}><LedgerLines rows={4} /></div>
              <div className={`${pane} left-6 top-6 h-[150px] w-[160px] opacity-85 [transform:translateZ(-25px)]`}><LedgerLines rows={3} /></div>
              <div className={`${pane} left-2 top-10 h-[150px] w-[168px] [transform:translateZ(14px)]`}>
                <div className="absolute left-4 top-3.5 flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-teal-500" />
                  <span className="h-1.5 w-12 rounded-full bg-indigo-900/15" />
                </div>
                <svg viewBox="0 0 80 80" width="80" height="80" className="absolute left-1/2 top-[54%] -translate-x-1/2 -translate-y-1/2">
                  <circle cx="40" cy="40" r={R} fill="none" stroke="currentColor" strokeWidth="7" className="text-slate-900/10" />
                  <motion.circle
                    cx="40" cy="40" r={R} fill="none"
                    stroke="url(#myca-ring)" strokeWidth="7" strokeLinecap="round"
                    transform="rotate(-90 40 40)"
                    strokeDasharray={C}
                    initial={revisit ? false : { strokeDashoffset: C }}
                    animate={{ strokeDashoffset: C * (1 - ratio) }}
                    transition={reduce || revisit ? { duration: 0 } : { duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.25 }}
                  />
                  <defs>
                    <linearGradient id="myca-ring" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="oklch(0.57 0.165 262)" />
                      <stop offset="100%" stopColor="oklch(0.66 0.13 178)" />
                    </linearGradient>
                  </defs>
                  <text x="40" y="38" textAnchor="middle" className="fill-slate-900" style={{ font: '700 15px Manrope, sans-serif', fontVariantNumeric: 'tabular-nums' }}>
                    {completed}/{total}
                  </text>
                  <text x="40" y="51" textAnchor="middle" className="fill-slate-500" style={{ font: '600 7.5px Manrope, sans-serif', letterSpacing: '0.06em' }}>
                    COMPLETED
                  </text>
                </svg>
              </div>
              {/* status seal floats in front of the stack */}
              <div className={`absolute left-[150px] top-6 flex h-10 w-10 items-center justify-center rounded-full text-white ring-4 ring-white/70 [transform:translateZ(60px)] ${seal.cls}`}>
                <seal.Icon size={18} strokeWidth={2.6} />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

/** Small 3D glass tile used to illustrate empty states. */
export const EmptyGlassTile: React.FC<{ icon: LucideIcon; tone?: 'brand' | 'neutral' | 'danger' }> = ({ icon: Icon, tone = 'brand' }) => {
  const iconTone = tone === 'danger' ? 'text-rose-600' : tone === 'neutral' ? 'text-slate-500' : 'text-indigo-600';
  return (
    <div className="relative h-[92px] w-[116px] [perspective:600px]" aria-hidden="true">
      <div className="absolute inset-0 [transform-style:preserve-3d] [transform:rotateX(14deg)_rotateY(-18deg)]">
        <div className="absolute left-1/2 bottom-0 h-5 w-20 -translate-x-1/2 rounded-[50%] bg-indigo-950/20 blur-md [transform:translateZ(-40px)]" />
        <div className={`${pane} left-7 top-0 h-[66px] w-[76px] opacity-60 [transform:translateZ(-36px)]`} />
        <div className={`${pane} left-4 top-3 h-[66px] w-[76px] opacity-80 [transform:translateZ(-16px)]`} />
        <div className={`${pane} left-1 top-6 flex h-[66px] w-[80px] items-center justify-center [transform:translateZ(8px)]`}>
          <Icon size={26} strokeWidth={1.8} className={iconTone} />
        </div>
        <span className="absolute left-[78px] top-3 h-3.5 w-3.5 rounded-full bg-teal-500 ring-[3px] ring-white/80 shadow-[0_6px_14px_-4px_oklch(0.66_0.13_178/0.8)] [transform:translateZ(30px)]" />
      </div>
    </div>
  );
};

/**
 * Sign-in composition: fanned ledger documents in ink glass, the front one
 * listing the kinds of obligations MyCA tracks. Purely illustrative.
 */
export const AuthDocumentFan: React.FC<{ className?: string }> = ({ className = '' }) => {
  const tilt = useVelocityTilt<HTMLDivElement>(8);
  const [viewRef, inView] = useInView<HTMLDivElement>();
  const rows = ['GST returns', 'Income tax & TDS', 'Company law (MCA)', 'Payroll & labour'];
  return (
    <div ref={viewRef} data-offscreen={!inView} className={`relative h-[340px] w-[380px] select-none ${className}`} aria-hidden="true">
      <div ref={tilt.ref} className="absolute inset-0 [perspective:1100px]">
        <motion.div className="absolute inset-0 [transform-style:preserve-3d]" style={{ rotateX: tilt.rotateX, rotateY: tilt.rotateY }}>
          <div className="float-slow absolute inset-0 [transform-style:preserve-3d] [--rx:14deg] [--ry:-26deg] [transform:rotateX(var(--rx))_rotateY(var(--ry))]">
            <div className="absolute left-12 right-6 bottom-2 h-10 rounded-[50%] bg-black/50 blur-2xl [transform:translateZ(-120px)]" />
            <div className={`${inkPane} left-[150px] top-2 h-[230px] w-[190px] opacity-70 [transform:translateZ(-110px)_rotateZ(7deg)]`}><LedgerLines rows={6} dark /></div>
            <div className={`${inkPane} left-[96px] top-8 h-[230px] w-[190px] opacity-90 [transform:translateZ(-55px)_rotateZ(3.5deg)]`}><LedgerLines rows={5} dark /></div>
            <div className={`${inkPane} left-[36px] top-[60px] h-[236px] w-[210px] !bg-[linear-gradient(140deg,oklch(0.32_0.07_262/0.96),oklch(0.24_0.055_263/0.96))] [transform:translateZ(0px)]`}>
              <div className="absolute left-5 top-4 flex items-center gap-2">
                <svg width="18" height="18" viewBox="0 0 24 24"><path d="M12 3 L21 20 H14.5 L12 15.5 L9.5 20 H3 Z" fill="white" fillOpacity="0.9" /></svg>
                <span className="text-[11px] font-bold tracking-wide text-white/85">This cycle</span>
              </div>
              <ul className="absolute inset-x-5 top-12 space-y-3">
                {rows.map((r, i) => (
                  <li key={r} className="flex items-center gap-2.5">
                    <span className={`flex h-5 w-5 items-center justify-center rounded-md ${i < 3 ? 'bg-teal-400/90 text-slate-950' : 'bg-white/10 text-white/60 ring-1 ring-white/20'}`}>
                      {i < 3 ? <Check size={12} strokeWidth={3} /> : <Clock size={11} />}
                    </span>
                    <span className="text-[12px] font-semibold text-white/85">{r}</span>
                  </li>
                ))}
              </ul>
            </div>
            <span className="absolute left-[226px] top-[48px] h-6 w-6 rounded-full bg-teal-400 ring-4 ring-teal-300/20 shadow-[0_10px_30px_-6px_oklch(0.75_0.13_178/0.9)] [transform:translateZ(70px)]" />
          </div>
        </motion.div>
      </div>
    </div>
  );
};
