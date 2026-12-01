import React from 'react';

/**
 * Reusable Component 1: StatusBadge
 * Indicador visual para estados de stock crítico e tipos de movimento.
 */
export function StatusBadge({ status, type, label }) {
  if (type === 'stock') {
    const isLow = status === true || status === 'critical';
    return (
      <span
        style={{
          display: 'inline-block',
          padding: '0.2rem 0.55rem',
          borderRadius: '9999px',
          fontSize: '0.75rem',
          fontWeight: 700,
          backgroundColor: isLow ? '#fee2e2' : '#dcfce7',
          color: isLow ? '#b91c1c' : '#15803d',
        }}
      >
        {label || (isLow ? '⚠️ Stock Crítico' : '✓ Normal')}
      </span>
    );
  }

  if (type === 'movement') {
    const config = {
      in: { bg: '#dcfce7', color: '#15803d', text: 'Entrada (IN)' },
      out: { bg: '#fee2e2', color: '#b91c1c', text: 'Saída (OUT)' },
      transfer: { bg: '#e0e7ff', color: '#3730a3', text: 'Transferência' },
      adjust: { bg: '#fef3c7', color: '#b45309', text: 'Ajuste Manual' },
    }[status] || { bg: '#f1f5f9', color: '#475569', text: status };

    return (
      <span
        style={{
          display: 'inline-block',
          padding: '0.2rem 0.55rem',
          borderRadius: '4px',
          fontSize: '0.75rem',
          fontWeight: 700,
          backgroundColor: config.bg,
          color: config.color,
        }}
      >
        {label || config.text}
      </span>
    );
  }

  return (
    <span
      style={{
        display: 'inline-block',
        padding: '0.2rem 0.55rem',
        borderRadius: '4px',
        fontSize: '0.75rem',
        fontWeight: 600,
        backgroundColor: '#f1f5f9',
        color: '#334155',
      }}
    >
      {label || status}
    </span>
  );
}
