import React from 'react';
import { useScrollFade } from './useScrollFade';

type Props = React.HTMLAttributes<HTMLDivElement> & {
  axis?: 'x' | 'y';
};

/**
 * A scroll container without a visible bar: edges fade where more content
 * lies, and sideways areas also respond to the wheel and mouse drag.
 */
export const ScrollArea: React.FC<Props> = ({ axis = 'x', className = '', style, children, ...rest }) => {
  const fade = useScrollFade<HTMLDivElement>({ axis, wheelToHorizontal: axis === 'x', dragScroll: axis === 'x' });
  return (
    <div
      ref={fade.ref}
      className={`${axis === 'x' ? 'overflow-x-auto' : 'overflow-y-auto'} ${className}`}
      style={{ ...style, ...fade.style }}
      {...rest}
    >
      {children}
    </div>
  );
};
