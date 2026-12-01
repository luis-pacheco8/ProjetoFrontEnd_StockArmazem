import React from 'react';

/**
 * Reusable Component 2: StatCard
 * Cartão de métricas e indicadores de resumo para painéis e cabeçalhos.
 */
export function StatCard({ title, value, icon, subtitle, color = 'blue' }) {
  const colorMap = {
    blue: { bg: '#eff6ff', text: '#1d4ed8' },
    green: { bg: '#dcfce7', text: '#15803d' },
    amber: { bg: '#fef3c7', text: '#b45309' },
    red: { bg: '#fee2e2', text: '#b91c1c' },
  };

  const scheme = colorMap[color] || colorMap.blue;

  return (
    <div
      style={{
        backgroundColor: '#ffffff',
        border: '1px solid #e2e8f0',
        borderRadius: '8px',
        padding: '1.25rem',
        boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
      }}
    >
      {icon && (
        <div
          style={{
            width: '3rem',
            height: '3rem',
            borderRadius: '8px',
            backgroundColor: scheme.bg,
            color: scheme.text,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.5rem',
            flexShrink: 0,
          }}
          aria-hidden="true"
        >
          {icon}
        </div>
      )}
      <div style={{ flexGrow: 1 }}>
        <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
          {title}
        </span>
        <div style={{ fontSize: '1.75rem', fontWeight: 800, color: '#0f172a', lineHeight: 1.2, margin: '0.2rem 0' }}>
          {value}
        </div>
        {subtitle && (
          <span style={{ fontSize: '0.75rem', color: '#64748b' }}>
            {subtitle}
          </span>
        )}
      </div>
    </div>
  );
}
