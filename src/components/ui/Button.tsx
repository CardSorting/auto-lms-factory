import React, { type ButtonHTMLAttributes } from 'react';
import { Loader2 } from 'lucide-react';
import { twMerge } from 'tailwind-merge';
import clsx from 'clsx';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'ghost' | 'glass';
    size?: 'sm' | 'md' | 'lg' | 'icon';
    isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = 'primary', size = 'md', isLoading, children, disabled, ...props }, ref) => {

        const variants = {
            primary: 'bg-brand-600 hover:bg-brand-500 text-white shadow-lg shadow-brand-500/20 border border-brand-500',
            secondary: 'bg-slate-800 hover:bg-slate-700 text-white border border-slate-700',
            ghost: 'hover:bg-white/5 text-slate-300 hover:text-white',
            glass: 'glass-button text-white',
        };

        const sizes = {
            sm: 'px-3 py-1.5 text-xs rounded-lg',
            md: 'px-4 py-2 rounded-xl text-sm',
            lg: 'px-6 py-3 rounded-2xl text-base',
            icon: 'p-2 rounded-xl'
        };

        return (
            <button
                ref={ref}
                disabled={disabled || isLoading}
                className={twMerge(
                    clsx(
                        'font-medium transition-all flex items-center justify-center gap-2 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100',
                        variants[variant],
                        sizes[size],
                        className
                    )
                )}
                {...props}
            >
                {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
                {children}
            </button>
        );
    }
);
Button.displayName = 'Button';
