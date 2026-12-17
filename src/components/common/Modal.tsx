import React, { useEffect, useLayoutEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useDragControls, useReducedMotion } from 'motion/react';
import { X } from 'lucide-react';
import { useDialogFocus } from '../ui/useDialogFocus';
import { SPRING } from '../ui/motionTokens';
import { useScrollFade } from '../ui/useScrollFade';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl';
  children: React.ReactNode;
  id?: string;
  /** Pinned below the scrolling body — keeps the main action reachable in long dialogs. */
  footer?: React.ReactNode;
}

// Open modals, topmost last. Lets a modal opened from inside another one (e.g. a
// decision dialog inside the compliance workflow) own Escape and scroll-locking.
const openModalStack: symbol[] = [];

const isSmallScreen = () => typeof window !== 'undefined' && !!window.matchMedia && window.matchMedia('(max-width: 639px)').matches;

const ModalPanel: React.FC<Omit<ModalProps, 'isOpen'>> = ({ onClose, title, description, maxWidth = 'lg', children, id = 'modal-dialog', footer }) => {
  const panelRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const sheet = useRef(isSmallScreen()).current;
  // On phones the dialog is a sheet that can be pulled down to close.
  const drag = useDragControls();
  const canPull = sheet && !reduce;
  const startPull = (e: React.PointerEvent) => { if (canPull) drag.start(e); };
  // Latest onClose without re-registering (re-registering would reshuffle the modal stack on every render).
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  const originRect = useDialogFocus(true, panelRef);
  const bodyFade = useScrollFade<HTMLDivElement>({ axis: 'y' });

  // Grow out of the control that opened the dialog.
  useLayoutEffect(() => {
    const p = panelRef.current;
    const o = originRect.current;
    if (!p || !o || sheet) return;
    const r = p.getBoundingClientRect();
    p.style.transformOrigin = `${o.left + o.width / 2 - r.left}px ${o.top + o.height / 2 - r.top}px`;
  }, [originRect, sheet]);

  useEffect(() => {
    const token = Symbol(id);
    openModalStack.push(token);
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && openModalStack[openModalStack.length - 1] === token) {
        onCloseRef.current();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      const idx = openModalStack.indexOf(token);
      if (idx >= 0) openModalStack.splice(idx, 1);
      if (openModalStack.length === 0) document.body.style.overflow = '';
    };
  }, [id]);

  const maxWidthClass = {
    sm: 'sm:max-w-sm',
    md: 'sm:max-w-md',
    lg: 'sm:max-w-lg',
    xl: 'sm:max-w-xl',
    '2xl': 'sm:max-w-2xl',
    '3xl': 'sm:max-w-3xl',
    '4xl': 'sm:max-w-4xl'
  }[maxWidth];

  const panelMotion = reduce
    ? { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } }
    : sheet
    ? {
        initial: { opacity: 0.6, y: 48 },
        animate: { opacity: 1, y: 0, transition: SPRING.panel },
        exit: { opacity: 0, y: 40, transition: { duration: 0.16, ease: [0.55, 0, 1, 0.45] as [number, number, number, number] } }
      }
    : {
        initial: { opacity: 0, scale: 0.94 },
        animate: { opacity: 1, scale: 1, transition: SPRING.panel },
        exit: { opacity: 0, scale: 0.97, transition: { duration: 0.14, ease: [0.55, 0, 1, 0.45] as [number, number, number, number] } }
      };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby={title ? `${id}-title` : undefined}
      aria-describedby={description ? `${id}-desc` : undefined}
      id={id}
    >
      <motion.div
        className="fixed inset-0 bg-slate-950/45 backdrop-blur-[6px]"
        onClick={onClose}
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { duration: 0.2 } }}
        exit={{ opacity: 0, transition: { duration: 0.16 } }}
      />

      <motion.div
        ref={panelRef}
        tabIndex={-1}
        {...panelMotion}
        drag={canPull ? 'y' : false}
        dragControls={drag}
        dragListener={false}
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0.04, bottom: 0.85 }}
        onDragEnd={(_, info) => {
          // A quick flick down closes it, as does pulling it well down.
          if (info.offset.y > 110 || info.velocity.y > 650) onClose();
        }}
        className={`relative z-10 flex w-full ${maxWidthClass} max-h-[92dvh] sm:max-h-[90vh] flex-col overflow-hidden rounded-t-3xl sm:rounded-2xl bg-white/95 shadow-[0_1px_0_white_inset,0_0_0_1px_rgb(30_48_110/0.1),0_30px_80px_-24px_rgb(10_20_60/0.5)] backdrop-blur-xl outline-none`}
      >
        {sheet && (
          <span onPointerDown={startPull} className="flex shrink-0 cursor-grab touch-none justify-center pb-1 pt-2" aria-hidden="true">
            <span className="h-1 w-10 rounded-full bg-slate-300" />
          </span>
        )}
        {(title || onClose) && (
          <div onPointerDown={startPull} className={`flex items-start justify-between gap-4 px-5 sm:px-6 ${canPull ? 'touch-none' : ''} ${title ? 'pt-4 pb-3.5 border-b border-slate-900/[0.07]' : 'pt-3 pb-0'}`}>
            <div className="min-w-0">
              {title && (
                <h2 id={`${id}-title`} className="font-display text-lg sm:text-xl font-semibold text-slate-900 leading-snug">
                  {title}
                </h2>
              )}
              {description && (
                <p id={`${id}-desc`} className="text-xs text-slate-500 mt-1 leading-relaxed">{description}</p>
              )}
            </div>
            <button
              type="button"
              onClick={onClose}
              className="-mr-1.5 shrink-0 rounded-xl p-2 text-slate-400 transition-colors hover:bg-slate-900/[0.06] hover:text-slate-700"
              aria-label="Close dialog"
              data-spatial-noinitial=""
            >
              <X size={18} />
            </button>
          </div>
        )}

        <div ref={bodyFade.ref} style={bodyFade.style} data-spatial-group="dialog-body" className="overflow-y-auto overscroll-contain px-5 py-5 sm:px-6">{children}</div>

        {footer && (
          <div data-spatial-group="dialog-footer" className="shrink-0 border-t border-slate-900/[0.07] bg-white/80 px-5 py-3 sm:px-6 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
            {footer}
          </div>
        )}
      </motion.div>
    </div>
  );
};

export const Modal: React.FC<ModalProps> = ({ isOpen, ...props }) => {
  // Rendered into <body> so a modal opened from inside another modal is not
  // clipped or repositioned by its parent's overflow / transform.
  return createPortal(
    <AnimatePresence>{isOpen && <ModalPanel key={props.id ?? 'modal'} {...props} />}</AnimatePresence>,
    document.body
  );
};
