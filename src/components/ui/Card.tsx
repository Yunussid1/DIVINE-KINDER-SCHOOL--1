/**
 * Card Component
 * 
 * Reusable card component with playful design for kids website.
 * Features rounded corners, soft shadows, and hover effects.
 */

import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { cn } from '../../utils/cn';

interface CardProps extends HTMLMotionProps<'div'> {
  variant?: 'default' | 'colored' | 'outlined';
  color?: 'sky' | 'yellow' | 'green' | 'coral' | 'pink' | 'purple';
  hover?: boolean;
  children: React.ReactNode;
}

const colorStyles: Record<string, string> = {
  sky: 'bg-sky-50 border-sky-200',
  yellow: 'bg-yellow-50 border-yellow-200',
  green: 'bg-green-50 border-green-200',
  coral: 'bg-coral-50 border-coral-200',
  pink: 'bg-pink-50 border-pink-200',
  purple: 'bg-purple-50 border-purple-200',
};

export const Card: React.FC<CardProps> = ({
  variant = 'default',
  color = 'sky',
  hover = true,
  className,
  children,
  ...props
}) => {
  return (
    <motion.div
      className={cn(
        'rounded-3xl p-6 transition-all duration-300',
        variant === 'colored' && colorStyles[color],
        variant === 'outlined' && 'border-2',
        variant === 'default' && 'border border-gray-100 bg-white shadow-xl shadow-gray-100/50',
        hover && 'hover:shadow-2xl hover:-translate-y-1',
        className
      )}
      whileHover={hover ? { y: -4, scale: 1.01 } : {}}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      {...props}
    >
      {children}
    </motion.div>
  );
};

/**
 * Card Header Component
 */
export const CardHeader: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className,
}) => {
  return (
    <div className={cn('mb-4', className)}>
      {children}
    </div>
  );
};

/**
 * Card Title Component
 */
export const CardTitle: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className,
}) => {
  return (
    <h3 className={cn('text-xl font-bold text-gray-800', className)}>
      {children}
    </h3>
  );
};

/**
 * Card Description Component
 */
export const CardDescription: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className,
}) => {
  return (
    <p className={cn('text-gray-600 text-sm mt-2', className)}>
      {children}
    </p>
  );
};

/**
 * Card Content Component
 */
export const CardContent: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className,
}) => {
  return (
    <div className={cn('', className)}>
      {children}
    </div>
  );
};

/**
 * Card Footer Component
 */
export const CardFooter: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className,
}) => {
  return (
    <div className={cn('mt-6 pt-4 border-t border-gray-100', className)}>
      {children}
    </div>
  );
};
