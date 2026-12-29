import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { StatCard } from '../components/StatCard';
import { AlertBanner } from '../components/AlertBanner';
import { usePageFocus } from '../hooks/usePageFocus';

export function LocationDetail({ initialLocationId = 1, onBackToList, onNavigateToMovements }) {
  const headingRef = usePageFocus('Detalhes da Zona');
  const [locations, setLocations] = useState([]);
  const [selectedLocationId, setSelectedLocationId] = useState(initialLocationId);
  const [locationProducts, setLocationProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Carregar todas as localizações
  useEffect(() => {
    async function loadLocations() {
      try {
        const res = await api.getLocations();
        const locs = res.data || [];
        setLocations(locs);
        if (locs.length > 0 && !selectedLocationId) {
          setSelectedLocationId(locs[0].id);
        }
      } catch (err) {
        setError(err.message || 'Erro ao carregar localizações da API.');
      }
    }
    loadLocations();
  }, []);

  // Carregar produtos da localização selecionada (GET /api/locations/{id}/products)
  useEffect(() => {
    if (!selectedLocationId) return;

    async function loadProductsInLocation() {
      setIsLoading(true);
      setError(null);
      try {
        const res = await api.getLocationProducts(selectedLocationId);
        setLocationProducts(res.data || []);
      } catch (err) {
        setError(err.message || 'Erro ao carregar produtos presentes nesta localização.');
      } finally {
        setIsLoading(false);
      }
    }

    loadProductsInLocation();
  }, [selectedLocationId]);

  const currentLocation = locations.find((l) => l.id === parseInt(selectedLocationId, 10)) || {
    name: `Localização #${selectedLocationId}`,
  };

  const totalUnits = locationProducts.reduce((acc, curr) => acc + (curr.stock_in_location || 0), 0);

  return (
    <div>
      {/* NAVEGAÇÃO DE TOPO */}
      <div style={{ marginBottom: '1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <button
          type="button"
          onClick={onBackToList}
          style={{
            background: 'none',
            border: 'none',
            color: '#1d4ed8',
            fontWeight: 700,
            fontSize: '0.9rem',
            cursor: 'pointer',
            padding: 0,
          }}
        >
          &larr; Voltar ao Catálogo de Produtos
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <label htmlFor="loc-selector" style={{ fontSize: '0.85rem', fontWeight: 600, color: '#475569' }}>
            Mudar Zona/Prateleira:
          </label>
          <select
            id="loc-selector"
            value={selectedLocationId}
            onChange={(e) => setSelectedLocationId(e.target.value)}
            style={{
              padding: '0.45rem 0.75rem',
              borderRadius: '6px',
              border: '1px solid #cbd5e1',
              fontSize: '0.85rem',
              backgroundColor: '#ffffff',
            }}
          >
            {locations.map((loc) => (
              <option key={loc.id} value={loc.id}>
                {loc.name} {loc.code ? `(${loc.code})` : ''}
              </option>
            ))}
          </select>
        </div>
      </div>

      {error && <AlertBanner type="error" message={error} onClose={() => setError(null)} />}

      {/* CABEÇALHO DO DETALHE */}
      <div
        style={{
          backgroundColor: '#ffffff',
          padding: '1.5rem',
          borderRadius: '8px',
          border: '1px solid #e2e8f0',
          marginBottom: '1.5rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem',
        }}
      >
        <div>
          <h1 ref={headingRef} tabIndex={-1} style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0f172a', margin: '0 0 0.25rem 0' }}>
            {currentLocation.name}
          </h1>
          <p style={{ fontSize: '0.85rem', color: '#64748b', margin: 0 }}>
            Identificador no armazém: ID #{selectedLocationId}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigateToMovements && onNavigateToMovements({ targetLocationId: selectedLocationId })}
          style={{
            padding: '0.65rem 1.25rem',
            backgroundColor: '#1d4ed8',
            color: '#ffffff',
            border: 'none',
            borderRadius: '6px',
            fontWeight: 700,
            fontSize: '0.9rem',
            cursor: 'pointer',
          }}
        >
          + Registar Entrada/Transferência nesta Zona
        </button>
      </div>

      {/* CARTÕES DE MÉTRICAS DA LOCALIZAÇÃO */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
        <StatCard
          title="Total de Unidades"
          value={totalUnits.toLocaleString('pt-PT')}
          icon="📦"
          subtitle="Peças físicas armazenadas"
          color="blue"
        />
        <StatCard
          title="Referências Diferentes"
          value={locationProducts.length}
          icon="🏷️"
          subtitle="Artigos distintos na zona"
          color="green"
        />
      </div>

      {/* TABELA DE PRODUTOS ALOCADOS */}
      <div style={{ backgroundColor: '#ffffff', borderRadius: '8px', border: '1px solid #e2e8f0', overflow: 'hidden' }}>
        <div style={{ padding: '1rem 1.25rem', borderBottom: '1px solid #e2e8f0', fontWeight: 700, color: '#0f172a' }}>
          Inventário Alocado a esta Zona
        </div>

        {isLoading ? (
          <div style={{ padding: '2.5rem', textAlign: 'center', color: '#64748b' }}>
            ⏳ A carregar artigos da localização...
          </div>
        ) : locationProducts.length === 0 ? (
          <div style={{ padding: '2.5rem', textAlign: 'center', color: '#64748b' }}>
            <p style={{ margin: 0, fontWeight: 600 }}>Nenhum artigo registado nesta localização física.</p>
            <span style={{ fontSize: '0.85rem' }}>Pode efetuar uma entrada ou transferência para alocar artigos aqui.</span>
          </div>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
            <thead>
              <tr style={{ backgroundColor: '#f8fafc', borderBottom: '1px solid #e2e8f0', color: '#475569' }}>
                <th style={{ padding: '0.75rem 1rem' }}>SKU</th>
                <th style={{ padding: '0.75rem 1rem' }}>Nome do Artigo</th>
                <th style={{ padding: '0.75rem 1rem' }}>Qtd. nesta Zona</th>
                <th style={{ padding: '0.75rem 1rem', textAlign: 'right' }}>Ação</th>
              </tr>
            </thead>
            <tbody>
              {locationProducts.map((p) => (
                <tr key={p.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                  <td style={{ padding: '0.75rem 1rem', fontFamily: 'monospace', fontWeight: 700, color: '#1e40af' }}>
                    {p.sku}
                  </td>
                  <td style={{ padding: '0.75rem 1rem', fontWeight: 600, color: '#0f172a' }}>
                    {p.name}
                  </td>
                  <td style={{ padding: '0.75rem 1rem', fontWeight: 700, color: '#15803d' }}>
                    {p.stock_in_location} un.
                  </td>
                  <td style={{ padding: '0.75rem 1rem', textAlign: 'right' }}>
                    <button
                      type="button"
                      onClick={() => onNavigateToMovements && onNavigateToMovements({ productId: p.id, fromLocationId: selectedLocationId })}
                      style={{
                        padding: '0.35rem 0.75rem',
                        backgroundColor: '#f1f5f9',
                        border: '1px solid #cbd5e1',
                        borderRadius: '4px',
                        fontSize: '0.8rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                      }}
                    >
                      Mover para outra Zona &rarr;
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
