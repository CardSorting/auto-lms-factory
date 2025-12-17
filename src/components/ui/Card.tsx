import { type HTMLAttributes } from 'react';
import { twMerge } from 'tailwind-merge';
import clsx from 'clsx';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
    variant?: 'default' | 'glass';
}

export const Card = ({ className, variant = 'default', children, ...props }: CardProps) => {
    return (
        <div
            className={twMerge(
                clsx(
                    "rounded-2xl p-6",
                    variant === 'default' && "bg-slate-900 border border-slate-800 shadow-xl",
                    variant === 'glass' && "glass-panel",
                    className
                )
            )}
            {...props}
        >
            {children}
        </div>
    );
};
