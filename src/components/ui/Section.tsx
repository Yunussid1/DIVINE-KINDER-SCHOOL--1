/**
 * Section Component
 * 
 * Reusable section wrapper with consistent spacing and styling.
 * Used throughout the website for page sections.
 */

import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { cn } from '../../utils/cn';

interface SectionProps extends HTMLMotionProps<'section'> {
  variant?: 'default' | 'colored' | 'gradient';
  color?: 'sky' | 'yellow' | 'green' | 'coral' | 'pink' | 'purple';
  padding?: 'sm' | 'md' | 'lg' | 'xl';
  children: React.ReactNode;
}

const colorStyles: Record<string, string> = {
  sky: 'bg-sky-50',
  yellow: 'bg-yellow-50',
  green: 'bg-green-50',
  coral: 'bg-coral-50',
  pink: 'bg-pink-50',
  purple: 'bg-purple-50',
};

const paddingStyles: Record<string, string> = {
  sm: 'py-8 md:py-12',
  md: 'py-12 md:py-16',
  lg: 'py-16 md:py-20',
  xl: 'py-20 md:py-24',
};

export const Section: React.FC<SectionProps> = ({
  variant = 'default',
  color = 'sky',
  padding = 'lg',
  className,
  children,
  ...props
}) => {
  return (
    <motion.section
      className={cn(
        'w-full',
        paddingStyles[padding],
        variant === 'colored' && colorStyles[color],
        variant === 'gradient' && 'bg-gradient-to-br from-sky-50 via-white to-yellow-50',
        className
      )}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6 }}
      {...props}
    >
      {children}
    </motion.section>
  );
};

/**
 * Section Header Component
 */
export const SectionHeader: React.FC<{
  title: string;
  subtitle?: string;
  align?: 'left' | 'center' | 'right';
  className?: string;
}> = ({ title, subtitle, align = 'center', className }) => {
  return (
    <div
      className={cn(
        'mb-12',
        align === 'center' && 'text-center',
        align === 'left' && 'text-left',
        align === 'right' && 'text-right',
        className
      )}
    >
      <motion.h2
        className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        {title}
      </motion.h2>
      
      {subtitle && (
        <motion.p
          className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {subtitle}
        </motion.p>
      )}
      
      {/* Decorative underline for center alignment */}
      {align === 'center' && (
        <motion.div
          className="w-24 h-1.5 bg-gradient-to-r from-sky-400 via-yellow-400 to-coral-400 rounded-full mx-auto mt-6"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        />
      )}
    </div>
  );
};
