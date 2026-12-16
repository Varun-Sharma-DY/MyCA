import { useEffect, useRef, useState } from 'react';

/**
 * Tracks whether an element is on screen, so decorative animation and 3D
 * rendering can pause when it is not visible.
 */
export function useInView<T extends HTMLElement>(rootMargin = '0px'): [React.RefObject<T | null>, boolean] {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin });
    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin]);

  return [ref, inView];
}
