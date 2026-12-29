import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { StatusBadge } from '../components/StatusBadge';
import { AlertBanner } from '../components/AlertBanner';
import { usePageFocus } from '../hooks/usePageFocus';

export function MovementsHistory({ onNavigateToMovements }) {
  const headingRef = usePageFocus('Histórico de Movimentos');
  const [movements, setMovements] = useState([]);
  const [typeFilter, setTypeFilter] = useState('');
  const [cursor, setCursor] = useState(null);
  const [nextCursor, setNextCursor] = useState(null);
  const [prevCursor, setPrevCursor] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchMovements = async (selectedType = typeFilter, selectedCursor = cursor) => {
    setIsLoading(true);
    setError(null);
    try {
      const params = {};
      if (selectedType) {
        params.type = selectedType;
      }
      if (selectedCursor) {
        params.cursor = selectedCursor;
      }

      const response = await api.getMovements(params);
      const paginator = response.data;

      if (Array.isArray(paginator)) {
        setMovements(paginator);
        setNextCursor(null);
        setPrevCursor(null);
      } else {
        setMovements(paginator?.data || []);
        setNextCursor(paginator?.next_cursor || null);
        setPrevCursor(paginator?.prev_cursor || null);
      }
    } catch (err) {
      setError(err.message || 'Falha ao carregar o histórico de movimentos da API.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchMovements(typeFilter, cursor);
  }, [typeFilter, cursor]);

  const handleFilterChange = (newType) => {
    setCursor(null);
    setTypeFilter(newType);
  };

  const formatDate = (isoString) => {
    if (!isoString) return '—';
    const d = new Date(isoString);
    if (Number.isNaN(d.getTime())) return isoString;
    return d.toLocaleString('pt-PT', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const formatRoute = (m) => {
    const fromLoc = m.from_location || m.fromLocation;
    const toLoc = m.to_location || m.toLocation;

    if (m.type === 'in') {
      return toLoc ? `→ ${toLoc.name}` : '—';
    }
    if (m.type === 'out') {
      return fromLoc ? `${fromLoc.name} →` : '—';
    }
    if (m.type === 'transfer') {
      return `${fromLoc?.name || '?'} → ${toLoc?.name || '?'}`;
    }
    return toLoc?.name || fromLoc?.name || '—';
  };

  return (
    <div>
      {/* CABEÇALHO E FILTROS */}
      <div
        style={{
          backgroundColor: '#ffffff',
          padding: '1.25rem 1.5rem',
          borderRadius: '8px',
          border: '1px solid #e2e8f0',
          marginBottom: '1.5rem',
          display: 'flex',
          flexWrap: 'wrap',
          gap: '1rem',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div>
          <h1 ref={headingRef} tabIndex={-1} style={{ fontSize: '1.35rem', fontWeight: 800, color: '#0f172a', margin: '0 0 0.2rem 0' }}>
            Histórico de Movimentos
          </h1>
          <p style={{ fontSize: '0.85rem', color: '#475569', margin: 0 }}>
            Registo cronológico de entradas, saídas, transferências e ajustes associados a cada utilizador.
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
          <label htmlFor="history-type-filter" style={{ fontSize: '0.85rem', fontWeight: 600, color: '#334155' }}>
            Filtrar tipo:
          </label>
          <select
            id="history-type-filter"
            value={typeFilter}
            onChange={(e) => handleFilterChange(e.target.value)}
            style={{
              padding: '0.5rem 0.75rem',
              borderRadius: '6px',
              border: '1px solid #cbd5e1',
              fontSize: '0.85rem',
              backgroundColor: '#ffffff',
              color: '#0f172a',
            }}
          >
            <option value="">Todos os tipos</option>
            <option value="in">Entrada (IN)</option>
            <option value="out">Saída (OUT)</option>
            <option value="transfer">Transferência</option>
            <option value="adjust">Ajuste Manual</option>
          </select>

          <button
            type="button"
            onClick={() => fetchMovements(typeFilter, cursor)}
            style={{
              padding: '0.5rem 0.9rem',
              backgroundColor: '#f1f5f9',
              color: '#334155',
              border: '1px solid #cbd5e1',
              borderRadius: '6px',
              fontWeight: 600,
              fontSize: '0.85rem',
              cursor: 'pointer',
            }}
          >
            Atualizar
          </button>

          {onNavigateToMovements && (
            <button
              type="button"
              onClick={onNavigateToMovements}
              style={{
                padding: '0.55rem 1rem',
                backgroundColor: '#1d4ed8',
                color: '#ffffff',
                border: 'none',
                borderRadius: '6px',
                fontWeight: 700,
                fontSize: '0.85rem',
                cursor: 'pointer',
              }}
            >
              + Novo Movimento
            </button>
          )}
        </div>
      </div>

      {error && <AlertBanner type="error" message={error} onClose={() => setError(null)} />}

      {/* TABELA DE LOGS */}
      <div style={{ backgroundColor: '#ffffff', borderRadius: '8px', border: '1px solid #e2e8f0', overflow: 'hidden' }}>
        {isLoading ? (
          <div style={{ padding: '3rem', textAlign: 'center', color: '#475569' }}>
            <div style={{ fontSize: '1.75rem', marginBottom: '0.5rem' }}>⏳</div>
            <strong>A carregar histórico de movimentos...</strong>
          </div>
        ) : movements.length === 0 ? (
          <div style={{ padding: '3rem', textAlign: 'center', color: '#475569' }}>
            <strong style={{ display: 'block', fontSize: '1.05rem', color: '#0f172a', marginBottom: '0.25rem' }}>
              Nenhum movimento registado
            </strong>
            <p style={{ fontSize: '0.9rem' }}>
              {typeFilter
                ? 'Não existem movimentos para o tipo selecionado.'
                : 'Ainda não existem movimentações registadas no histórico.'}
            </p>
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.875rem' }}>
              <thead>
                <tr style={{ backgroundColor: '#f8fafc', borderBottom: '1px solid #e2e8f0', color: '#334155' }}>
                  <th style={{ padding: '0.75rem 1rem' }}>Data / Hora</th>
                  <th style={{ padding: '0.75rem 1rem' }}>Tipo</th>
                  <th style={{ padding: '0.75rem 1rem' }}>Artigo</th>
                  <th style={{ padding: '0.75rem 1rem' }}>Localização</th>
                  <th style={{ padding: '0.75rem 1rem' }}>Qtd.</th>
                  <th style={{ padding: '0.75rem 1rem' }}>Utilizador</th>
                  <th style={{ padding: '0.75rem 1rem' }}>Justificação</th>
                </tr>
              </thead>
              <tbody>
                {movements.map((m) => (
                  <tr key={m.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                    <td style={{ padding: '0.75rem 1rem', color: '#475569', whiteSpace: 'nowrap' }}>
                      {formatDate(m.created_at)}
                    </td>
                    <td style={{ padding: '0.75rem 1rem', whiteSpace: 'nowrap' }}>
                      <StatusBadge type="movement" status={m.type} />
                    </td>
                    <td style={{ padding: '0.75rem 1rem' }}>
                      <div style={{ fontWeight: 600, color: '#0f172a' }}>
                        {m.product?.name || `Produto #${m.product_id}`}
                      </div>
                      {m.product?.sku && (
                        <div style={{ fontSize: '0.75rem', fontFamily: 'monospace', color: '#1e40af' }}>
                          {m.product.sku}
                        </div>
                      )}
                    </td>
                    <td style={{ padding: '0.75rem 1rem', color: '#334155' }}>
                      {formatRoute(m)}
                    </td>
                    <td
                      style={{
                        padding: '0.75rem 1rem',
                        fontWeight: 700,
                        color: m.quantity < 0 ? '#b91c1c' : '#0f172a',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {m.type === 'adjust' && m.quantity > 0 ? `+${m.quantity}` : m.quantity} un.
                    </td>
                    <td style={{ padding: '0.75rem 1rem', color: '#334155', whiteSpace: 'nowrap' }}>
                      {m.user?.name || (m.user_id ? `ID #${m.user_id}` : '—')}
                    </td>
                    <td style={{ padding: '0.75rem 1rem', color: '#475569' }}>
                      {m.justification || '—'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* PAGINAÇÃO POR CURSOR */}
        {!isLoading && (prevCursor || nextCursor) && (
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '0.85rem 1.25rem',
              borderTop: '1px solid #e2e8f0',
              backgroundColor: '#f8fafc',
            }}
          >
            <button
              type="button"
              disabled={!prevCursor}
              onClick={() => prevCursor && setCursor(prevCursor)}
              style={{
                padding: '0.45rem 0.9rem',
                backgroundColor: prevCursor ? '#ffffff' : '#f1f5f9',
                color: prevCursor ? '#0f172a' : '#94a3b8',
                border: '1px solid #cbd5e1',
                borderRadius: '6px',
                fontWeight: 600,
                fontSize: '0.85rem',
                cursor: prevCursor ? 'pointer' : 'not-allowed',
              }}
            >
              &laquo; Anterior
            </button>
            <button
              type="button"
              disabled={!nextCursor}
              onClick={() => nextCursor && setCursor(nextCursor)}
              style={{
                padding: '0.45rem 0.9rem',
                backgroundColor: nextCursor ? '#ffffff' : '#f1f5f9',
                color: nextCursor ? '#0f172a' : '#94a3b8',
                border: '1px solid #cbd5e1',
                borderRadius: '6px',
                fontWeight: 600,
                fontSize: '0.85rem',
                cursor: nextCursor ? 'pointer' : 'not-allowed',
              }}
            >
              Próximo &raquo;
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
