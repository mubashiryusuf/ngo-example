import { ReactNode } from 'react';
import { cn } from '@/src/lib/utils';

interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  containerClassName?: string;
  variant?: 'white' | 'neutral' | 'blue' | 'green';
}

export function Section({ 
  children, 
  className, 
  id, 
  containerClassName,
  variant = 'white' 
}: SectionProps) {
  const variants = {
    white: 'bg-white',
    neutral: 'bg-brand-neutral',
    blue: 'bg-brand-blue text-white',
    green: 'bg-brand-green text-white',
  };

  return (
    <section id={id} className={cn('py-24 px-6 overflow-hidden', variants[variant], className)}>
      <div className={cn('max-w-7xl mx-auto', containerClassName)}>
        {children}
      </div>
    </section>
  );
}
