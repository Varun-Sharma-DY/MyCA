import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { X } from 'lucide-react';
import { useDialogFocus } from '../ui/useDialogFocus';
import { SPRING } from '../ui/motionTokens';
import { useScrollFade } from '../ui/useScrollFade';

interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  width?: 'md' | 'lg' | 'xl';
  id?: string;
  /** Optional icon shown beside the title. */
  icon?: React.ReactNode;
}

const DrawerPanel: React.FC<Omit<DrawerProps, 'isOpen'>> = ({ onClose, title, subtitle, children, width = 'lg', id = 'drawer-panel', icon }) => {
  const panelRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  useDialogFocus(true, panelRef);
  const bodyFade = useScrollFade<HTMLDivElement>({ axis: 'y' });

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseRef.current();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const widthClass = { md: 'sm:max-w-md', lg: 'sm:max-w-lg', xl: 'sm:max-w-2xl' }[width];

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" role="dialog" aria-modal="true" aria-labelledby={`${id}-title`} id={id}>
      <motion.div
        className="absolute inset-0 bg-slate-950/40 backdrop-blur-[4px]"
        onClick={onClose}
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { duration: 0.22 } }}
        exit={{ opacity: 0, transition: { duration: 0.18 } }}
      />

      <div className="pointer-events-none fixed inset-y-0 right-0 flex w-full max-w-full sm:pl-10">
        <motion.div
          ref={panelRef}
          tabIndex={-1}
          initial={reduce ? { opacity: 0 } : { x: '100%', opacity: 0.6 }}
          animate={reduce ? { opacity: 1 } : { x: 0, opacity: 1, transition: SPRING.panel }}
          exit={reduce ? { opacity: 0 } : { x: '100%', opacity: 0.4, transition: { duration: 0.2, ease: [0.55, 0, 1, 0.45] } }}
          className={`pointer-events-auto ml-auto flex w-full ${widthClass} flex-col bg-white/92 backdrop-blur-2xl shadow-[0_0_0_1px_rgb(30_48_110/0.08),-30px_0_80px_-30px_rgb(10_20_60/0.45)] outline-none`}
        >
          <div className="flex items-center justify-between gap-3 border-b border-slate-900/[0.07] px-5 py-4 sm:px-6">
            <div className="flex min-w-0 items-center gap-3">
              {icon}
              <div className="min-w-0">
                <h2 id={`${id}-title`} className="font-display text-lg font-semibold text-slate-900 truncate">{title}</h2>
                {subtitle && <p className="text-xs text-slate-500 truncate">{subtitle}</p>}
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="shrink-0 rounded-xl p-2 text-slate-400 transition-colors hover:bg-slate-900/[0.06] hover:text-slate-700"
              aria-label="Close panel"
              data-spatial-noinitial=""
            >
              <X size={18} />
            </button>
          </div>

          <div ref={bodyFade.ref} style={bodyFade.style} data-spatial-group="dialog-body" className="relative flex-1 overflow-y-auto overscroll-contain">{children}</div>
        </motion.div>
      </div>
    </div>
  );
};

export const Drawer: React.FC<DrawerProps> = ({ isOpen, ...props }) =>
  createPortal(<AnimatePresence>{isOpen && <DrawerPanel key={props.id ?? 'drawer'} {...props} />}</AnimatePresence>, document.body);
