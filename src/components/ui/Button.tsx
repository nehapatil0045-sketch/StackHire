import * as React from 'react';
import { cn } from '../../lib/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg' | 'icon';
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
    const variants = {
      primary: 'bg-brutal-yellow text-black hover:bg-brutal-yellow/90',
      secondary: 'bg-brutal-blue text-white hover:bg-brutal-blue/90',
      danger: 'bg-brutal-red text-white hover:bg-brutal-red/90',
      ghost: 'bg-transparent border-transparent shadow-none hover:bg-black/5 active:translate-x-0 active:translate-y-0',
      outline: 'bg-white text-black hover:bg-black/5',
    };

    const sizes = {
      sm: 'px-3 py-1.5 text-sm',
      md: 'px-6 py-3',
      lg: 'px-8 py-4 text-lg',
      icon: 'p-2 w-10 h-10 flex items-center justify-center',
    };

    return (
      <button
        ref={ref}
        className={cn(
          'brutal-btn inline-flex items-center justify-center whitespace-nowrap',
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';

export { Button };
