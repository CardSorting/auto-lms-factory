import React, { type InputHTMLAttributes } from 'react';
import { twMerge } from 'tailwind-merge';
import clsx from 'clsx';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
    ({ className, label, error, ...props }, ref) => {
        return (
            <div className="space-y-1.5 w-full">
                {label && <label className="text-xs font-semibold uppercase tracking-wider text-slate-400 ml-1">{label}</label>}
                <input
                    ref={ref}
                    className={twMerge(
                        clsx(
                            "w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500 outline-none transition-all",
                            error && "border-red-500 focus:ring-red-500/50",
                            className
                        )
                    )}
                    {...props}
                />
                {error && <p className="text-xs text-red-400 ml-1">{error}</p>}
            </div>
        );
    }
);
Input.displayName = 'Input';
