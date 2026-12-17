import React, { useState } from 'react';

export interface PreloadablePage<P> {
  Page: React.FC<P>;
  preload: () => Promise<void>;
}

/**
 * Code-split page that renders synchronously once its chunk has arrived.
 * React.lazy alone suspends on first render even for a loaded module, which
 * would put a loading skeleton into the incoming half of a page transition.
 */
export function lazyPage<P extends object>(loader: () => Promise<React.ComponentType<P>>): PreloadablePage<P> {
  let Loaded: React.ComponentType<P> | null = null;
  let pending: Promise<void> | null = null;

  const preload = () => {
    pending ??= loader().then(
      component => { Loaded = component; },
      error => { pending = null; throw error; }
    );
    return pending;
  };

  const Lazy = React.lazy(() => preload().then(() => ({ default: Loaded as React.ComponentType<P> })));

  const Page: React.FC<P> = props => {
    // Chosen once per mount, so a later load can never swap the element type and lose state.
    const [Component] = useState<React.ComponentType<P>>(() => Loaded ?? (Lazy as unknown as React.ComponentType<P>));
    return <Component {...props} />;
  };

  return { Page, preload };
}
