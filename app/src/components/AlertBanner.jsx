import React from 'react';

/**
 * Reusable Component 4: AlertBanner
 * Banner de mensagens de erro, sucesso ou alertas informativos acessíveis.
 */
export function AlertBanner({ type = 'info', message, onClose }) {
  if (!message) return null;

  const styles = {
    error: { bg: '#fee2e2', border: '#fca5a5', text: '#991b1b', icon: '⛔' },
    warning: { bg: '#fef3c7', border: '#fcd34d', text: '#92400e', icon: '⚠️' },
    success: { bg: '#dcfce7', border: '#86efac', text: '#166534', icon: '✓' },
    info: { bg: '#eff6ff', border: '#93c5fd', text: '#1e40af', icon: 'ℹ️' },
  }[type] || { bg: '#f1f5f9', border: '#cbd5e1', text: '#334155', icon: '•' };

  return (
    <div
      role="alert"
      style={{
        backgroundColor: styles.bg,
        border: `1px solid ${styles.border}`,
        color: styles.text,
        padding: '0.85rem 1rem',
        borderRadius: '6px',
        marginBottom: '1rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        fontSize: '0.9rem',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <span aria-hidden="true">{styles.icon}</span>
        <span>{message}</span>
      </div>
      {onClose && (
        <button
          onClick={onClose}
          aria-label="Dispensar alerta"
          style={{
            background: 'transparent',
            border: 'none',
            color: styles.text,
            cursor: 'pointer',
            fontWeight: 700,
            fontSize: '1.1rem',
            marginLeft: '1rem',
          }}
        >
          &times;
        </button>
      )}
    </div>
  );
}
