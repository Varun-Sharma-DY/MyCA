import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Box, Direction, KEY_DIRECTION, firstInReadingOrder, pickBest } from './spatialGeometry';
import { SPOT_SELECTOR } from './useSpotlight';

/**
 * Arrow-key navigation for the whole app, like a TV remote:
 *  - the arrow keys move focus to the nearest control in that direction;
 *  - Enter opens or activates it (and toggles check boxes, opens drop-downs);
 *  - Escape closes the open dialog or menu, or else steps "back": from the
 *    page to the navigation rail, and from the rail to where you were;
 *  - Tab and Shift+Tab work as always.
 *
 * Markup hooks:
 *  - data-spatial-group="name"  an area (rail, header, page). Moves prefer to
 *    stay inside the current area; entering an area returns to where you were.
 *  - data-spatial-enter="current"  entering this area goes to its
 *    aria-current item (the open section in the rail).
 *  - data-spatial-side  a list beside the content (e.g. section links): it is
 *    entered from the side only, never by Up/Down from the content.
 *  - data-spatial-contain="y"  a full-height side rail: as above, and Up/Down
 *    never leave it while Left/Right always do.
 *  - data-spatial-footprint  the area overlays the page when open, so moves
 *    out of it start from its resting edge.
 *  - data-spatial-scope  an open menu or panel that owns the keys (dialogs
 *    with aria-modal="true" are scopes automatically).
 *  - data-spatial-noinitial  never the first stop in a scope (e.g. a close button).
 */

const FOCUSABLE = 'a[href], button, input:not([type="hidden"]), select, textarea, summary, [tabindex], [contenteditable="true"]';
const SPATIAL_HINT_KEY = 'myca_keys_hint_seen';

interface Candidate {
  el: HTMLElement;
  /** What is visible on screen: the control itself, or the label standing in for a hidden one. */
  anchor: HTMLElement;
  box: Box;
}

/** The last control focused in each area, so coming back returns there. */
const memory = new WeakMap<Element, HTMLElement>();

/**
 * Text fields have two modes, as on a TV: arriving with the arrow keys you
 * can move straight on; typing (or clicking into the field) starts editing,
 * where the arrows move the text cursor. Escape stops editing.
 */
let editing: HTMLElement | null = null;
let pointerDown = false;

const TEXT_TYPES = ['text', 'search', 'email', 'tel', 'url', 'password', 'number', ''];
const DATE_TYPES = ['date', 'time', 'datetime-local', 'month', 'week'];
function isTextField(el: Element): el is HTMLInputElement | HTMLTextAreaElement {
  return el instanceof HTMLTextAreaElement || (el instanceof HTMLInputElement && (TEXT_TYPES.includes(el.type) || DATE_TYPES.includes(el.type)));
}

const reducedMotion = () => !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
const groupOf = (el: Element | null) => el?.closest<HTMLElement>('[data-spatial-group]') ?? null;
const vertical = (dir: Direction) => dir === 'up' || dir === 'down';
/** A list beside the content (navigation rail, section list), entered from the side. */
const isSide = (g: HTMLElement) => g.dataset.spatialContain === 'y' || g.hasAttribute('data-spatial-side');

function hasSize(r: DOMRect) {
  return r.width >= 2 && r.height >= 2;
}

/** The layer that owns the keyboard: the topmost open dialog or menu, else the page. */
function activeScope(): HTMLElement {
  const layers = Array.from(document.querySelectorAll<HTMLElement>('[aria-modal="true"], [data-spatial-scope]'))
    .filter(el => hasSize(el.getBoundingClientRect()));
  return layers[layers.length - 1] ?? document.body;
}

function scrollParent(el: Element, axis: 'x' | 'y'): HTMLElement | null {
  for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
    const cs = getComputedStyle(p);
    const o = axis === 'y' ? cs.overflowY : cs.overflowX;
    if ((o === 'auto' || o === 'scroll') && (axis === 'y' ? p.scrollHeight > p.clientHeight + 1 : p.scrollWidth > p.clientWidth + 1)) return p;
  }
  return null;
}

/** The part of a scroll area (or the window) that is on screen. */
function visibleArea(container: HTMLElement | null): Box {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  if (!container) return { left: 0, top: 0, right: vw, bottom: vh };
  const r = container.getBoundingClientRect();
  return { left: Math.max(r.left, 0), top: Math.max(r.top, 0), right: Math.min(r.right, vw), bottom: Math.min(r.bottom, vh) };
}

function inView(c: Candidate): boolean {
  const area = visibleArea(scrollParent(c.anchor, 'y'));
  return c.box.bottom > area.top + 8 && c.box.top < area.bottom - 8;
}

/** Every control in `scope` that can be reached and is not hidden. */
function collect(scope: HTMLElement): Candidate[] {
  const overflow = new Map<Element, { x: string; y: string; box: DOMRect }>();
  const clipOf = (p: Element) => {
    let v = overflow.get(p);
    if (!v) {
      const cs = getComputedStyle(p);
      v = { x: cs.overflowX, y: cs.overflowY, box: p.getBoundingClientRect() };
      overflow.set(p, v);
    }
    return v;
  };
  const scrolls = (o: string) => o === 'auto' || o === 'scroll';

  const out: Candidate[] = [];
  scope.querySelectorAll<HTMLElement>(FOCUSABLE).forEach(el => {
    if ((el as HTMLButtonElement).disabled || el.tabIndex < 0) return;
    if (el.closest('[inert], [aria-hidden="true"], .page-leave, [data-spatial-skip]')) return;

    let anchor: HTMLElement = el;
    let r = el.getBoundingClientRect();
    if (!hasSize(r)) {
      // A visually hidden native control is represented by its visible label.
      const label = (el as HTMLInputElement).labels?.[0];
      if (!label) return;
      anchor = label;
      r = label.getBoundingClientRect();
      if (!hasSize(r)) return;
    }
    if (typeof anchor.checkVisibility === 'function' && !anchor.checkVisibility({ opacityProperty: true, visibilityProperty: true })) return;

    // Cut off by a container that clips without scrolling (collapsed panels,
    // closed drawers): unreachable. Inside a scroll area it is fine: it is
    // scrolled into view when chosen.
    for (let p = anchor.parentElement; p && p !== document.body; p = p.parentElement) {
      const c = clipOf(p);
      if (c.x === 'visible' && c.y === 'visible') continue;
      if (!scrolls(c.y) && (r.bottom <= c.box.top + 1 || r.top >= c.box.bottom - 1)) return;
      if (!scrolls(c.x) && (r.right <= c.box.left + 1 || r.left >= c.box.right - 1)) return;
    }
    out.push({ el, anchor, box: { left: r.left, top: r.top, right: r.right, bottom: r.bottom } });
  });
  return out;
}

/** Where to land when entering an area: its current item, or where you last were. */
function entryFor(group: HTMLElement, candidates: Candidate[], anywhere = false): Candidate | null {
  const inGroup = candidates.filter(c => group.contains(c.el));
  if (group.dataset.spatialEnter === 'current') {
    const current = inGroup.find(c => { const v = c.el.getAttribute('aria-current'); return !!v && v !== 'false'; });
    if (current) return current;
  }
  const remembered = memory.get(group);
  const c = remembered && inGroup.find(x => x.el === remembered);
  if (c && (anywhere || inView(c))) return c;
  return null;
}

/** The first stop when nothing in the scope has focus yet. */
function startIn(area: HTMLElement, candidates: Candidate[]): Candidate | null {
  const inArea = candidates.filter(c => area.contains(c.el));
  const group = groupOf(area) ?? (area.dataset.spatialGroup ? area : null);
  const remembered = group && entryFor(group, inArea);
  if (remembered) return remembered;
  const pool = inArea.filter(c => !c.el.hasAttribute('data-spatial-noinitial'));
  const visible = pool.filter(inView);
  const list = visible.length ? visible : pool;
  const i = firstInReadingOrder(list.map(c => c.box));
  return i >= 0 ? list[i] : null;
}

function focusCandidate(c: Candidate) {
  c.el.focus({ preventScroll: true });
  // Keep a little room around the control so it never sits on the very edge.
  const sp = scrollParent(c.anchor, 'y');
  const room = sp ? Math.round(Math.min(72, sp.clientHeight * 0.12)) : 48;
  const prev = c.anchor.style.scrollMargin;
  c.anchor.style.scrollMargin = `${room}px 24px`;
  c.anchor.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: reducedMotion() ? 'auto' : 'smooth' });
  c.anchor.style.scrollMargin = prev;
}

/** Scroll the area the focus is in by most of a screen, when there is more to see. */
function scrollStep(from: Element, dir: Direction): boolean {
  if (!vertical(dir)) return false;
  const sp = scrollParent(from, 'y');
  if (!sp) return false;
  const canScroll = dir === 'down' ? sp.scrollTop + sp.clientHeight < sp.scrollHeight - 1 : sp.scrollTop > 0;
  if (!canScroll) return false;
  sp.scrollBy({ top: (dir === 'down' ? 1 : -1) * Math.round(sp.clientHeight * 0.6), behavior: reducedMotion() ? 'auto' : 'smooth' });
  return true;
}

/** Whether the focused control uses this arrow key itself (moving a caret, a slider, a date field...). */
function controlOwnsKey(el: HTMLElement, dir: Direction): boolean {
  if (el.isContentEditable) return true;
  if (isTextField(el) && editing !== el) {
    // Not editing: the arrows move on, unless a suggestion list is open.
    return vertical(dir) && el.getAttribute('aria-expanded') === 'true';
  }
  if (el instanceof HTMLTextAreaElement) {
    const { selectionStart: s, selectionEnd: e, value } = el;
    if (s !== e) return true;
    if (dir === 'left') return s > 0;
    if (dir === 'right') return s < value.length;
    if (dir === 'up') return value.lastIndexOf('\n', s - 1) !== -1;
    return value.indexOf('\n', s) !== -1;
  }
  if (el instanceof HTMLInputElement) {
    const t = el.type;
    if (['checkbox', 'radio', 'button', 'submit', 'reset', 'file', 'color', 'image'].includes(t)) return false;
    if (t === 'range') return !vertical(dir);
    if (['date', 'time', 'datetime-local', 'month', 'week'].includes(t)) return true;
    if (t === 'number') return vertical(dir) || el.value !== '';
    if (vertical(dir)) return el.getAttribute('aria-expanded') === 'true' || el.hasAttribute('list');
    let s: number | null = null;
    let e: number | null = null;
    try { s = el.selectionStart; e = el.selectionEnd; } catch { return true; }
    if (s === null || e === null) return true;
    if (s !== e) return true;
    return dir === 'left' ? s > 0 : s < el.value.length;
  }
  const role = el.getAttribute('role');
  if (role && ['slider', 'spinbutton', 'grid', 'tree', 'listbox', 'combobox'].includes(role)) return true;
  // A focused scroll area scrolls with the arrows until it reaches its end
  // (not the page area itself: there the arrows start moving between controls).
  if (!el.matches('a, button, input, select, textarea, summary') && !el.hasAttribute('data-spatial-group')) {
    if (vertical(dir) && el.scrollHeight > el.clientHeight + 1) {
      return dir === 'down' ? el.scrollTop + el.clientHeight < el.scrollHeight - 1 : el.scrollTop > 0;
    }
    if (!vertical(dir) && el.scrollWidth > el.clientWidth + 1) {
      return dir === 'right' ? el.scrollLeft + el.clientWidth < el.scrollWidth - 1 : el.scrollLeft > 0;
    }
  }
  return false;
}

/** Moves focus one step in `dir`. Returns whether it handled the key. */
function move(dir: Direction): boolean {
  const scope = activeScope();
  const candidates = collect(scope);
  if (candidates.length === 0) return false;

  const active = document.activeElement as HTMLElement | null;
  const hasOrigin =
    !!active && active !== document.body && active !== scope && scope.contains(active) &&
    active.id !== 'main-content' && (active.tabIndex >= 0 || active.matches(FOCUSABLE.replace(', [tabindex]', '')));

  if (!hasOrigin || !active) {
    const area = scope === document.body ? document.getElementById('main-content') ?? scope : scope;
    const start = startIn(area, candidates) ?? startIn(scope, candidates);
    if (start) focusCandidate(start);
    return !!start;
  }

  const group = groupOf(active);
  const r = active.getBoundingClientRect();
  let from: Box = hasSize(r) ? { left: r.left, top: r.top, right: r.right, bottom: r.bottom } : candidates.find(c => c.el === active)?.box ?? r;

  // Moving out of an overlay rail starts from its resting edge, not its open width.
  if (group?.hasAttribute('data-spatial-footprint')) {
    const g = group.getBoundingClientRect();
    from = { ...from, left: Math.max(from.left, g.left), right: Math.max(Math.min(from.right, g.right), from.left + 1) };
  }

  // The focused control was scrolled out of sight: carry on from the edge of
  // what is on screen, as if from the last thing you could see.
  if (vertical(dir)) {
    const area = visibleArea(scrollParent(active, 'y'));
    if (from.bottom < area.top || from.top > area.bottom) {
      from = dir === 'down'
        ? { left: from.left, right: from.right, top: area.top - 2, bottom: area.top - 1 }
        : { left: from.left, right: from.right, top: area.bottom + 1, bottom: area.bottom + 2 };
    }
  }

  let pool = candidates.filter(c => c.el !== active && !c.el.contains(active) && !active.contains(c.el));
  if (group?.dataset.spatialContain === 'y') {
    pool = vertical(dir) ? pool.filter(c => group.contains(c.el)) : pool.filter(c => !group.contains(c.el));
  }
  pool = pool.filter(c => {
    const g = groupOf(c.el);
    if (!g || g === group) return true;
    // A side list is entered sideways only: Up and Down never land in it.
    if (vertical(dir)) return !isSide(g);
    // Sideways into or out of a side list, or out into the area around you,
    // from anywhere; into a neighbouring area (page to header) only when level.
    return isSide(g) || (group !== null && (isSide(group) || g.contains(group))) || (c.box.bottom > from.top && c.box.top < from.bottom);
  });

  // Sideways into the full-height rail works from anywhere beside it (it lands
  // on the open section), even when no rail item is level with the start.
  const railBox = (c: Candidate): Box => {
    const g = groupOf(c.el);
    if (vertical(dir) || !g || g === group || g.dataset.spatialContain !== 'y') return c.box;
    const r = g.getBoundingClientRect();
    return { left: c.box.left, right: c.box.right, top: Math.min(r.top, from.top), bottom: Math.max(r.bottom, from.bottom) };
  };

  // Stay inside the current area while it has something that way.
  let chosen: Candidate | null = null;
  if (group) {
    const same = pool.filter(c => groupOf(c.el) === group);
    const i = pickBest(from, same.map(c => c.box), dir);
    if (i >= 0) chosen = same[i];
  }
  if (!chosen) {
    const i = pickBest(from, pool.map(railBox), dir);
    if (i >= 0) chosen = pool[i];
  }

  if (!chosen) return scrollStep(active, dir);

  // Leaving a scroll area (page, dialog body) that still has more to read in
  // this direction: show the rest of it first.
  if (vertical(dir)) {
    const sp = scrollParent(active, 'y');
    if (sp && !sp.contains(chosen.el) && scrollStep(active, dir)) return true;
  }

  // Entering another area: return to where you were in it, or its current item.
  const target = groupOf(chosen.el);
  if (target && target !== group) chosen = entryFor(target, candidates) ?? chosen;

  // Far below (or above) the visible part of the page: scroll toward it first,
  // so the content in between is not skipped unseen.
  if (vertical(dir)) {
    const sp = scrollParent(chosen.anchor, 'y');
    if (sp && sp === scrollParent(active, 'y')) {
      const area = visibleArea(sp);
      const height = area.bottom - area.top;
      const beyond = dir === 'down' ? chosen.box.top - area.bottom : area.top - chosen.box.bottom;
      if (beyond > height * 0.35) return scrollStep(active, dir);
    }
  }

  focusCandidate(chosen);
  return true;
}

function onEnter(e: KeyboardEvent): void {
  const el = e.target as HTMLElement;
  if (el instanceof HTMLInputElement && DATE_TYPES.includes(el.type) && editing !== el) {
    // Enter starts editing a date: the arrows then change its parts.
    e.preventDefault();
    editing = el;
    try { el.showPicker?.(); } catch { /* the arrows still edit it */ }
  } else if (el instanceof HTMLInputElement && (el.type === 'checkbox' || el.type === 'radio')) {
    e.preventDefault();
    el.click();
  } else if (el instanceof HTMLSelectElement && typeof (el as HTMLSelectElement & { showPicker?: () => void }).showPicker === 'function') {
    e.preventDefault();
    try { (el as HTMLSelectElement & { showPicker: () => void }).showPicker(); } catch { /* not allowed here; Space still opens it */ }
  }
}

/** Escape with no dialog or menu open: page → navigation rail → back to the page. */
function onEscape(e: KeyboardEvent): void {
  const t = e.target as HTMLElement;
  if (editing && editing === t) {
    // First Escape stops editing; the field keeps focus and the arrows move on.
    editing = null;
    if (!(t instanceof HTMLInputElement && t.type === 'search' && t.value)) e.preventDefault();
    return;
  }
  if (activeScope() !== document.body) return; // the open dialog or menu closes itself
  if (t instanceof HTMLInputElement && t.type === 'search' && t.value) return; // clears the search first
  const nav = document.querySelector<HTMLElement>('[data-spatial-group="nav"]');
  if (!nav || !hasSize(nav.getBoundingClientRect())) return;
  const candidates = collect(document.body);
  let target: Candidate | null;
  if (nav.contains(t)) {
    const page = document.querySelector<HTMLElement>('[data-spatial-group="main"]');
    target = page ? entryFor(page, candidates, true) ?? startIn(page, candidates) : null;
  } else {
    target = entryFor(nav, candidates);
  }
  if (target) {
    e.preventDefault();
    focusCandidate(target);
  }
}

/** Puts the card glow where keyboard focus is, as the cursor would. */
function placeGlow(el: HTMLElement) {
  const card = el.closest<HTMLElement>(SPOT_SELECTOR);
  if (!card) return;
  const c = card.getBoundingClientRect();
  const r = el.getBoundingClientRect();
  card.style.setProperty('--mx', `${r.left + r.width / 2 - c.left}px`);
  card.style.setProperty('--my', `${r.top + r.height / 2 - c.top}px`);
}

/** Installs the keyboard navigation and shows a one-time hint the first time it is used. */
export const SpatialNavigation: React.FC = () => {
  const [hint, setHint] = useState(false);
  const hintTimer = useRef<number | undefined>(undefined);
  const reduce = useReducedMotion();

  useEffect(() => {
    const showHintOnce = () => {
      try {
        if (sessionStorage.getItem(SPATIAL_HINT_KEY)) return;
        sessionStorage.setItem(SPATIAL_HINT_KEY, '1');
      } catch { return; }
      setHint(true);
      hintTimer.current = window.setTimeout(() => setHint(false), 5200);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.isComposing) return;
      const dir = KEY_DIRECTION[e.key];
      if (dir) {
        if (e.shiftKey) return;
        const active = document.activeElement as HTMLElement | null;
        if (active && active !== document.body && controlOwnsKey(active, dir)) return;
        if (move(dir)) {
          e.preventDefault();
          showHintOnce();
        }
      } else if (e.key === 'Enter') {
        onEnter(e);
      } else if (e.key === 'Escape') {
        onEscape(e);
      } else if ((e.key.length === 1 || e.key === 'Backspace' || e.key === 'Delete') && isTextField(e.target as Element)) {
        editing = e.target as HTMLElement;
      }
    };
    const onPointerDown = (e: PointerEvent) => {
      pointerDown = true;
      if (e.target instanceof Element && isTextField(e.target)) editing = e.target as HTMLElement;
    };
    const onPointerUp = () => { window.setTimeout(() => { pointerDown = false; }, 0); };

    const onFocusIn = (e: FocusEvent) => {
      const el = e.target as HTMLElement;
      if (!(el instanceof HTMLElement)) return;
      const group = groupOf(el);
      if (group && group !== el) memory.set(group, el);
      // Clicking into a field means editing it; arriving by keys does not.
      editing = pointerDown && isTextField(el) ? el : null;
      if (el.matches(':focus-visible')) placeGlow(el);
    };

    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('focusin', onFocusIn);
    document.addEventListener('pointerdown', onPointerDown, true);
    document.addEventListener('pointerup', onPointerUp, true);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('focusin', onFocusIn);
      document.removeEventListener('pointerdown', onPointerDown, true);
      document.removeEventListener('pointerup', onPointerUp, true);
      window.clearTimeout(hintTimer.current);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-6 z-[90] flex justify-center px-4" role="status" aria-live="polite">
      <AnimatePresence>
        {hint && (
          <motion.div
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="glass-ink flex flex-wrap items-center justify-center gap-x-4 gap-y-1 rounded-2xl px-4 py-2.5 text-[12.5px] font-medium text-slate-200"
          >
            <span className="font-semibold text-white">Keyboard navigation</span>
            <span className="flex items-center gap-1.5"><Key>←</Key><Key>↑</Key><Key>↓</Key><Key>→</Key> move</span>
            <span className="flex items-center gap-1.5"><Key>Enter</Key> open</span>
            <span className="flex items-center gap-1.5"><Key>Esc</Key> back</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Key: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <kbd className="inline-flex h-6 min-w-6 items-center justify-center rounded-md border border-white/15 bg-white/10 px-1.5 font-sans text-[11px] font-bold text-white">
    {children}
  </kbd>
);
