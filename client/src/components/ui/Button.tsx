import { forwardRef } from 'react';
import { cn } from '../../utils/cn';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', isLoading, disabled, children, ...props }, ref) => {
    const baseStyles =
      'inline-flex items-center justify-center font-mono text-xs uppercase tracking-[0.2em] font-medium rounded-none transition-all duration-200 focus:outline-none focus-visible:ring-1 focus-visible:ring-white disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer';

    const variants = {
      primary:
        'bg-white text-black border border-white hover:bg-white/85',
      secondary:
        'bg-black text-white border border-white/25 hover:border-white hover:bg-white/[0.06]',
      outline:
        'border border-white/30 bg-black/60 text-white hover:border-white hover:bg-white/[0.08]',
      ghost:
        'text-white/65 hover:text-white hover:bg-white/[0.05] border border-transparent',
    };

    const sizes = {
      sm: 'px-3.5 py-2 text-[11px] gap-1.5',
      md: 'px-5 py-2.5 text-xs gap-2',
      lg: 'px-6 py-3.5 text-xs gap-2.5',
    };

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        disabled={disabled || isLoading}
        {...props}
      >
        {isLoading && (
          <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        )}
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button;
