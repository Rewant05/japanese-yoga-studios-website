import type { ReactNode } from 'react';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  children?: ReactNode;
}

export const SectionHeader = ({ title, subtitle, align = 'center', children }: SectionHeaderProps) => {
  return (
    <div 
      style={{ 
        textAlign: align, 
        marginBottom: 'clamp(2rem, 5vw, 4rem)',
        maxWidth: align === 'center' ? '800px' : '100%',
        margin: align === 'center' ? '0 auto clamp(2rem, 5vw, 4rem) auto' : '0 0 clamp(2rem, 5vw, 4rem) 0'
      }}
    >
      {subtitle && (
        <span style={{ 
          display: 'block', 
          fontSize: '0.85rem', 
          textTransform: 'uppercase', 
          letterSpacing: '0.15em', 
          color: 'var(--color-accent-sage)',
          marginBottom: '1rem'
        }}>
          {subtitle}
        </span>
      )}
      <h2 style={{ 
        fontSize: 'clamp(2rem, 4vw, 3rem)', 
        marginBottom: children ? '1.5rem' : '0',
        color: 'var(--color-text-charcoal)'
      }}>
        {title}
      </h2>
      {children && (
        <div style={{ 
          fontSize: '1rem', 
          color: 'var(--color-text-muted)', 
          lineHeight: 1.8 
        }}>
          {children}
        </div>
      )}
    </div>
  );
};
