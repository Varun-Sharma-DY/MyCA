import React from 'react';

interface Props {
  /** Changes when a different page is shown. */
  swapKey: string;
  /** 1: the new page comes from the right (further down the menu); -1: from the left. */
  direction: number;
  /** The scrolling page area; the snapshot is laid exactly over it. */
  viewport: React.RefObject<HTMLElement | null>;
  children: React.ReactNode;
}

interface Snapshot {
  copy: HTMLElement;
  scrollTop: number;
}

const OUT_MS = 440;

/**
 * Keeps the outgoing page on screen while the incoming one arrives.
 *
 * Just before React replaces the page, a static copy of the old page is taken
 * (getSnapshotBeforeUpdate runs before the DOM changes). After the swap the
 * copy is laid over the page area at the same scroll position, where it
 * slides and fades out as the new page glides in. The two overlap, so there
 * is never a blank frame, and the copy is inert: it cannot be clicked,
 * focused or read by assistive technology.
 */
export class PageSwap extends React.Component<Props> {
  private host = React.createRef<HTMLDivElement>();
  private layer: HTMLElement | null = null;
  private timer: number | undefined;

  getSnapshotBeforeUpdate(prev: Props): Snapshot | null {
    if (prev.swapKey === this.props.swapKey) return null;
    const page = this.host.current?.firstElementChild as HTMLElement | null;
    const main = this.props.viewport.current;
    if (!page || !main || typeof document === 'undefined') return null;

    const copy = page.cloneNode(true) as HTMLElement;
    // Form fields hold their values in properties, not attributes: carry them over.
    const live = page.querySelectorAll<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>('input, textarea, select');
    const cloned = copy.querySelectorAll<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>('input, textarea, select');
    live.forEach((el, i) => {
      const c = cloned[i];
      if (!c) return;
      if (el instanceof HTMLInputElement && (el.type === 'checkbox' || el.type === 'radio')) (c as HTMLInputElement).checked = el.checked;
      else c.value = el.value;
    });
    // Ids must stay unique in the document (gradient ids inside SVGs are kept).
    copy.querySelectorAll('[id]').forEach(n => { if (!n.closest('svg')) n.removeAttribute('id'); });
    return { copy, scrollTop: main.scrollTop };
  }

  componentDidUpdate(_prev: Props, _state: unknown, snapshot: Snapshot | null) {
    if (snapshot) this.playOut(snapshot);
  }

  componentWillUnmount() {
    this.clear();
  }

  private clear() {
    window.clearTimeout(this.timer);
    this.layer?.remove();
    this.layer = null;
  }

  private playOut({ copy, scrollTop }: Snapshot) {
    const main = this.props.viewport.current;
    if (!main) return;
    // A newer swap replaces any snapshot still leaving.
    this.clear();

    const rect = main.getBoundingClientRect();
    const cs = getComputedStyle(main);
    // A second <main>, hidden from assistive technology, so page styles that
    // are scoped to the page area keep applying to the copy.
    const layer = document.createElement('main');
    layer.className = 'page-snapshot-layer';
    layer.setAttribute('aria-hidden', 'true');
    layer.setAttribute('inert', '');
    Object.assign(layer.style, {
      position: 'fixed',
      left: `${rect.left}px`,
      top: `${rect.top}px`,
      width: `${rect.width}px`,
      height: `${rect.height}px`,
      paddingTop: cs.paddingTop,
      paddingRight: cs.paddingRight,
      paddingBottom: cs.paddingBottom,
      paddingLeft: cs.paddingLeft,
      overflow: 'hidden',
      zIndex: '20',
      pointerEvents: 'none',
      contain: 'layout paint'
    } satisfies Partial<CSSStyleDeclaration>);

    copy.classList.remove('page-enter');
    copy.classList.add('page-snapshot');
    copy.style.setProperty('--page-dir', String(this.props.direction));
    layer.appendChild(copy);
    document.body.appendChild(layer);
    // Same scroll position as the page had, so sticky parts stay where they were.
    layer.scrollTop = scrollTop;

    this.layer = layer;
    const done = () => { if (this.layer === layer) this.clear(); else layer.remove(); };
    // Once it has faded out nothing of it is visible: remove it then.
    copy.addEventListener('animationend', e => {
      if (e.target === copy && e.animationName === 'myca-page-out-fade') done();
    });
    this.timer = window.setTimeout(done, OUT_MS);
  }

  render() {
    return <div ref={this.host} className="contents">{this.props.children}</div>;
  }
}
