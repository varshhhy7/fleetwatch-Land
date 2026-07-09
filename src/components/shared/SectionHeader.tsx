import type { ReactNode } from 'react';

interface SectionHeaderProps {
  label?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  dark?: boolean;
  children?: ReactNode;
}

export default function SectionHeader({
  label,
  title,
  subtitle,
  align = 'center',
  dark = false,
  children,
}: SectionHeaderProps) {
  return (
    <div
      style={{
        textAlign: align,
        marginBottom: 'var(--space-3xl)',
        maxWidth: align === 'center' ? '720px' : undefined,
        marginLeft: align === 'center' ? 'auto' : undefined,
        marginRight: align === 'center' ? 'auto' : undefined,
      }}
    >
      {label && (
        <span className={`section-label ${dark ? 'section-label-dark' : ''}`}>
          {label}
        </span>
      )}
      <h2
        className="section-title"
        style={{
          color: dark ? 'var(--white)' : 'var(--text-primary)',
        }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className="section-subtitle"
          style={{
            color: dark ? 'var(--text-on-dark-muted)' : 'var(--text-secondary)',
            marginLeft: align === 'center' ? 'auto' : undefined,
            marginRight: align === 'center' ? 'auto' : undefined,
          }}
        >
          {subtitle}
        </p>
      )}
      {children}
    </div>
  );
}
