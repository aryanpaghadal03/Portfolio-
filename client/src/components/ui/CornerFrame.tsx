import type { ReactNode } from 'react';
import { cn } from '../../utils/cn';

interface CornerFrameProps {
  children: ReactNode;
  className?: string;
}

/** Architectural corner-bracketed frame matching SLX Management's survey aesthetic. */
function CornerFrame({ children, className }: CornerFrameProps) {
  return (
    <div
      className={cn(
        'relative border border-white/15 bg-black/80 backdrop-blur-[4px]',
        className
      )}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 h-3 w-3 border-l border-t border-white/50"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-3 w-3 border-r border-t border-white/50"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-3 w-3 border-b border-l border-white/50"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-3 w-3 border-b border-r border-white/50"
      />
      {children}
    </div>
  );
}

export default CornerFrame;
