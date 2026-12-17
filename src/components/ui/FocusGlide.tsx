import { useEffect } from 'react';

/**
 * One focus highlight that glides from control to control, like the focus
 * on a TV: when focus moves by keyboard (arrow keys or Tab) the ring springs
 * to the next control instead of jumping. It only appears while the keyboard
 * is in use, follows its control exactly while the page scrolls, and snaps
 * without gliding when a key is held down (so it never lags behind) or when
 * reduced motion is preferred.
 *
 * It is decorative: the real focus still sits on the control, and the
 * browser's own focus outline returns whenever the ring is not showing.
 */

const INSET = 4; // the ring sits this far outside the control
const STIFFNESS = 640;
const DAMPING = 2 * Math.sqrt(STIFFNESS) * 0.92; // just under critical: lands softly, no wobble

interface Box { x: number; y: number; w: number; h: number; r: number }

const KEYBOARD_KEYS = new Set(['Tab', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Home', 'End', 'PageUp', 'PageDown']);

export function FocusGlide(): null {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const reduceQuery = window.matchMedia?.('(prefers-reduced-motion: reduce)');

    const ring = document.createElement('div');
    ring.className = 'focus-glide';
    ring.setAttribute('aria-hidden', 'true');
    document.body.appendChild(ring);
    const root = document.documentElement;

    let keyboard = false;
    let target: HTMLElement | null = null;
    let cur: Box | null = null;
    let vel = { x: 0, y: 0, w: 0, h: 0 };
    let lastTarget: Box | null = null;
    let snapNext = false;
    let frame = 0;
    let quietFrames = 0;
    let lastTime = 0;

    const anchorOf = (el: HTMLElement): HTMLElement => {
      const r = el.getBoundingClientRect();
      if (r.width >= 2 && r.height >= 2) return el;
      // A visually hidden native control is drawn by its label.
      return (el as HTMLInputElement).labels?.[0] ?? el;
    };

    const measure = (el: HTMLElement): Box | null => {
      const a = anchorOf(el);
      const r = a.getBoundingClientRect();
      if (r.width < 2 || r.height < 2) return null;
      const cs = getComputedStyle(a);
      const radius = Math.min(parseFloat(cs.borderTopLeftRadius) || 0, r.height / 2, r.width / 2);
      return { x: r.left - INSET, y: r.top - INSET, w: r.width + INSET * 2, h: r.height + INSET * 2, r: radius + INSET };
    };

    const paint = (b: Box) => {
      ring.style.transform = `translate3d(${b.x}px, ${b.y}px, 0)`;
      ring.style.width = `${b.w}px`;
      ring.style.height = `${b.h}px`;
      ring.style.borderRadius = `${b.r}px`;
    };

    let visible = false;
    const show = (on: boolean) => {
      if (on === visible) return;
      visible = on;
      ring.classList.toggle('is-visible', on);
      // The browser's outline stands in whenever the ring is not drawn.
      if (on) root.dataset.focusGlide = 'on';
      else delete root.dataset.focusGlide;
    };

    const stop = () => { cancelAnimationFrame(frame); frame = 0; };

    const tick = (now: number) => {
      frame = 0;
      if (!target || !keyboard || !target.isConnected || document.activeElement !== target) {
        show(false);
        cur = null;
        return;
      }
      const t = measure(target);
      if (!t) { show(false); cur = null; return; }

      const dt = Math.min(0.032, lastTime ? (now - lastTime) / 1000 : 0.016);
      lastTime = now;

      if (!cur || snapNext || reduceQuery?.matches) {
        cur = { ...t };
        vel = { x: 0, y: 0, w: 0, h: 0 };
        snapNext = false;
      } else {
        // Movement of the control itself (scrolling, a card lifting) is
        // followed at once; only the jump to a new control is sprung.
        if (lastTarget) {
          cur.x += t.x - lastTarget.x;
          cur.y += t.y - lastTarget.y;
        }
        for (const k of ['x', 'y', 'w', 'h'] as const) {
          const a = -STIFFNESS * (cur[k] - t[k]) - DAMPING * vel[k];
          vel[k] += a * dt;
          cur[k] += vel[k] * dt;
        }
        cur.r = t.r;
      }
      lastTarget = t;
      paint(cur);
      show(true);

      const moving = Math.abs(cur.x - t.x) + Math.abs(cur.y - t.y) + Math.abs(cur.w - t.w) + Math.abs(cur.h - t.h) > 0.3
        || Math.abs(vel.x) + Math.abs(vel.y) + Math.abs(vel.w) + Math.abs(vel.h) > 2;
      if (moving) quietFrames = 0;
      else {
        if (cur.x !== t.x || cur.y !== t.y || cur.w !== t.w || cur.h !== t.h) { cur = { ...t }; paint(cur); }
        quietFrames++;
      }
      // Keep watching briefly after settling (cards lift, dialogs grow), then rest.
      if (quietFrames < 24) frame = requestAnimationFrame(tick);
    };

    const wake = () => {
      quietFrames = 0;
      if (!frame) { lastTime = 0; frame = requestAnimationFrame(tick); }
    };

    const setTarget = (el: HTMLElement | null) => {
      // Only controls that show a focus indicator (not containers such as a
      // dialog panel or the page area, which are focused just to hold focus).
      if (el && (!el.matches(':focus-visible') || getComputedStyle(el).outlineStyle === 'none')) el = null;
      target = el;
      if (target) {
        const ringColour = getComputedStyle(target).getPropertyValue('--focus-ring').trim();
        if (ringColour) ring.style.setProperty('--glide-ring', ringColour);
        lastTarget = null; // a new control: spring to it
        if (!cur) snapNext = true;
      }
      wake();
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (!KEYBOARD_KEYS.has(e.key)) return;
      keyboard = true;
      // Held keys repeat faster than a glide can land: follow instantly.
      if (e.repeat) snapNext = true;
    };
    const onPointerDown = () => {
      keyboard = false;
      cur = null;
      show(false);
    };
    const onFocusIn = (e: FocusEvent) => {
      // Focus moved by script right after a key press (the arrow keys) or by Tab.
      setTarget(e.target instanceof HTMLElement ? e.target : null);
    };
    const onFocusOut = () => {
      // Wait a frame: focus usually lands somewhere else straight away.
      requestAnimationFrame(() => {
        if (!document.activeElement || document.activeElement === document.body) {
          target = null;
          wake();
        }
      });
    };

    window.addEventListener('keydown', onKeyDown, true);
    document.addEventListener('pointerdown', onPointerDown, true);
    document.addEventListener('focusin', onFocusIn);
    document.addEventListener('focusout', onFocusOut);
    // Anything that can move the control while it has focus.
    const moveEvents = ['scroll', 'resize', 'transitionrun', 'animationstart'] as const;
    moveEvents.forEach(ev => window.addEventListener(ev, wake, { capture: true, passive: true }));

    return () => {
      stop();
      window.removeEventListener('keydown', onKeyDown, true);
      document.removeEventListener('pointerdown', onPointerDown, true);
      document.removeEventListener('focusin', onFocusIn);
      document.removeEventListener('focusout', onFocusOut);
      moveEvents.forEach(ev => window.removeEventListener(ev, wake, { capture: true }));
      ring.remove();
      delete root.dataset.focusGlide;
    };
  }, []);

  return null;
}
