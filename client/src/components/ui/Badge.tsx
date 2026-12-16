import { forwardRef } from 'react';
import { cn } from '../../utils/cn';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'error' | 'gray';
  size?: 'sm' | 'md' | 'lg';
}

const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = 'default', size = 'md', children, ...props }, ref) => {
    const variants = {
      default: 'bg-black text-white/80 border border-white/20',
      primary: 'bg-white/10 text-white border border-white/35',
      success: 'bg-white/15 text-white border border-white/45',
      warning: 'bg-white/10 text-white/90 border border-white/30',
      error: 'bg-white/5 text-red-400 border border-red-400/40',
      gray: 'bg-black text-white/65 border border-white/15',
    };

    const sizes = {
      sm: 'px-2 py-0.5 text-[10px]',
      md: 'px-2.5 py-1 text-[11px]',
      lg: 'px-3 py-1 text-xs',
    };

    return (
      <span
        ref={ref}
        className={cn(
          'inline-flex items-center font-mono uppercase tracking-[0.14em] rounded-none',
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      >
        {children}
      </span>
    );
  }
);

Badge.displayName = 'Badge';

export default Badge;
