import React from 'react';
import clsx from 'clsx';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  shadow?: 'sm' | 'md' | 'lg' | 'none';
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ children, shadow = 'md', className, ...props }, ref) => {
    const shadowClass = {
      sm: 'shadow-sm',
      md: 'shadow-md',
      lg: 'shadow-lg',
      none: 'shadow-none',
    }[shadow];

    return (
      <div
        ref={ref}
        className={clsx('bg-white rounded-lg border border-gray-200 p-6', shadowClass, className)}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = 'Card';
