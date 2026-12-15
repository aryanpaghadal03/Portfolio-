import { forwardRef } from 'react';
import { cn } from '../../utils/cn';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'error' | 'gray';
  size?: 'sm' | 'md' | 'lg';
}

const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = 'default', size = 'md', children, ...props }, ref) => {
    const variants = {
      default: 'bg-zinc-900 text-zinc-200 border border-zinc-800',
      primary: 'bg-amber-500/10 text-amber-300 border border-amber-500/25',
      success: 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/25',
      warning: 'bg-orange-500/10 text-orange-300 border border-orange-500/25',
      error: 'bg-red-500/10 text-red-300 border border-red-500/25',
      gray: 'bg-zinc-900 text-zinc-300 border border-zinc-800',
    };

    const sizes = {
      sm: 'px-2.5 py-0.5 text-xs',
      md: 'px-3 py-1 text-xs',
      lg: 'px-3.5 py-1 text-sm',
    };

    return (
      <span
        ref={ref}
        className={cn(
          'inline-flex items-center font-medium rounded-full',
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
