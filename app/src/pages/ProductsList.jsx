import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { StatusBadge } from '../components/StatusBadge';
import { StatCard } from '../components/StatCard';
import { Modal } from '../components/Modal';
import { AlertBanner } from '../components/AlertBanner';
import { usePageFocus } from '../hooks/usePageFocus';

export function ProductsList({ onSelectProduct, onNavigateToMovements }) {
  const headingRef = usePageFocus('Catálogo de Artigos');
  const { isAdmin } = useAuth();
  const [products, setProducts] = useState([]);
  const [lowStockCount, setLowStockCount] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [onlyCritical, setOnlyCritical] = useState(false);
  
  // Estados R5 (Carregamento, Vazio e Erro)
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  // Estado para o Modal de Criação de Novo Produto (Escrita 1)
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newProduct, setNewProduct] = useState({ name: '', sku: '', min_stock: 50 });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState(null);

  // Estado para o Modal de Ajuste Manual de Stock (Admin - POST /api/products/{id}/adjust)
  const [adjustTarget, setAdjustTarget] = useState(null);
  const [adjustForm, setAdjustForm] = useState({ quantity: '', justification: '' });
  const [isAdjusting, setIsAdjusting] = useState(false);
  const [adjustError, setAdjustError] = useState(null);

  // Carregar produtos da API
  const fetchProducts = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await api.getProducts(searchTerm);
      const data = response.data || [];
      setProducts(data);

      // Calcular total de artigos com stock crítico
      const criticals = data.filter((p) => p.is_low_stock).length;
      setLowStockCount(criticals);
    } catch (err) {
      setError(err.message || 'Falha ao carregar lista de produtos da API.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    // Debounce na pesquisa para não sobrecarregar a API
    const timer = setTimeout(() => {
      fetchProducts();
    }, 300);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  // Submissão do Formulário de Criação de Produto
  const handleCreateProduct = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFormError(null);

    try {
      await api.createProduct({
        name: newProduct.name,
        sku: newProduct.sku,
        min_stock: parseInt(newProduct.min_stock, 10),
      });

      setSuccessMessage(`Produto "${newProduct.name}" registado com sucesso no armazém!`);
      setIsModalOpen(false);
      setNewProduct({ name: '', sku: '', min_stock: 50 });
      fetchProducts();
    } catch (err) {
      setFormError(err.message || 'Erro ao registar o produto na API.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Abrir Modal de Ajuste Manual
  const openAdjustModal = (product) => {
    setAdjustTarget(product);
    setAdjustForm({ quantity: '', justification: '' });
    setAdjustError(null);
  };

  // Submissão do Ajuste Manual de Stock (POST /api/products/{id}/adjust)
  const handleAdjustProduct = async (e) => {
    e.preventDefault();
    if (!adjustTarget) return;

    setAdjustError(null);
    const qty = parseInt(adjustForm.quantity, 10);
    const currentStock = Number(adjustTarget.current_stock ?? 0);

    if (Number.isNaN(qty) || qty === 0) {
      setAdjustError('A quantidade de ajuste deve ser um número inteiro diferente de zero (positivo ou negativo).');
      return;
    }

    if (currentStock + qty < 0) {
      setAdjustError(`O ajuste resulta num stock negativo (${currentStock + qty} un.), o que não é permitido.`);
      return;
    }

    if (!adjustForm.justification.trim()) {
      setAdjustError('A justificação é obrigatória para efeitos de auditoria.');
      return;
    }

    setIsAdjusting(true);
    try {
      const response = await api.adjustProduct(adjustTarget.id, {
        quantity: qty,
        justification: adjustForm.justification.trim(),
      });

      setSuccessMessage(
        response.meta?.message || `Ajuste manual (${qty > 0 ? `+${qty}` : qty} un.) registado para "${adjustTarget.name}".`
      );
      setAdjustTarget(null);
      setAdjustForm({ quantity: '', justification: '' });
      fetchProducts();
    } catch (err) {
      setAdjustError(err.message || 'Erro ao registar o ajuste manual na API.');
    } finally {
      setIsAdjusting(false);
    }
  };

  // Filtragem local adicional (caso o utilizador queira ver apenas críticos)
  const displayedProducts = products.filter((product) => {
    if (onlyCritical && !product.is_low_stock) return false;
    return true;
  });

  return (
    <div>
      <h1
        ref={headingRef}
        tabIndex={-1}
        style={{ fontSize: '1.4rem', fontWeight: 800, color: '#0f172a', margin: '0 0 1rem 0' }}
      >
        Catálogo de Artigos
      </h1>

      {/* 1. MÉTTRICAS E RESUMO (STAT CARDS) */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
        <StatCard
          title="Total de Artigos"
          value={products.length}
          icon="📦"
          subtitle="Referências no catálogo"
          color="blue"
        />
        <StatCard
          title="Em Stock Crítico"
          value={lowStockCount}
          icon="⚠️"
          subtitle="Artigos abaixo do mínimo"
          color={lowStockCount > 0 ? 'red' : 'green'}
        />
      </div>

      {/* 2. BARRA DE AÇÕES E PESQUISA */}
      <div
        style={{
          backgroundColor: '#ffffff',
          padding: '1.25rem',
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
        <div style={{ display: 'flex', gap: '0.75rem', flexGrow: 1, maxWidth: '520px' }}>
          <input
            type="search"
            aria-label="Pesquisar produtos por nome ou SKU"
            placeholder="🔍 Pesquisar por nome ou SKU..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              flexGrow: 1,
              padding: '0.65rem 0.85rem',
              border: '1px solid #cbd5e1',
              borderRadius: '6px',
              fontSize: '0.95rem',
            }}
          />
          <button
            type="button"
            onClick={() => setOnlyCritical(!onlyCritical)}
            style={{
              padding: '0.65rem 1rem',
              backgroundColor: onlyCritical ? '#fee2e2' : '#f1f5f9',
              color: onlyCritical ? '#b91c1c' : '#334155',
              border: '1px solid',
              borderColor: onlyCritical ? '#fca5a5' : '#cbd5e1',
              borderRadius: '6px',
              fontWeight: 600,
              fontSize: '0.85rem',
              cursor: 'pointer',
              whiteSpace: 'nowrap',
            }}
          >
            {onlyCritical ? '✓ A ver Críticos' : 'Apenas Críticos'}
          </button>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          {isAdmin && (
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              style={{
                backgroundColor: '#1d4ed8',
                color: '#ffffff',
                border: 'none',
                borderRadius: '6px',
                padding: '0.65rem 1.25rem',
                fontWeight: 700,
                fontSize: '0.9rem',
                cursor: 'pointer',
              }}
            >
              + Novo Artigo (Admin)
            </button>
          )}

          <button
            type="button"
            onClick={onNavigateToMovements}
            style={{
              backgroundColor: '#0f172a',
              color: '#ffffff',
              border: 'none',
              borderRadius: '6px',
              padding: '0.65rem 1.25rem',
              fontWeight: 700,
              fontSize: '0.9rem',
              cursor: 'pointer',
            }}
          >
            Registar Movimento &rarr;
          </button>
        </div>
      </div>

      {/* FEEDBACK DE SUCESSO OU ERRO */}
      {successMessage && <AlertBanner type="success" message={successMessage} onClose={() => setSuccessMessage(null)} />}
      {error && <AlertBanner type="error" message={error} onClose={() => setError(null)} />}

      {/* 3. TABELA DE PRODUTOS / ESTADOS */}
      <div style={{ backgroundColor: '#ffffff', borderRadius: '8px', border: '1px solid #e2e8f0', overflow: 'hidden' }}>
        {isLoading ? (
          <div style={{ padding: '3rem', textAlign: 'center', color: '#64748b' }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>⏳</div>
            <strong>A carregar catálogo de produtos da API...</strong>
          </div>
        ) : displayedProducts.length === 0 ? (
          <div style={{ padding: '3rem', textAlign: 'center', color: '#64748b' }}>
            <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>🔍</div>
            <strong style={{ display: 'block', fontSize: '1.1rem', color: '#0f172a', marginBottom: '0.25rem' }}>
              Nenhum produto encontrado
            </strong>
            <p style={{ fontSize: '0.9rem' }}>Tente alterar os termos da pesquisa ou desative o filtro de críticos.</p>
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm('')}
                style={{
                  marginTop: '1rem',
                  padding: '0.5rem 1rem',
                  backgroundColor: '#f1f5f9',
                  border: '1px solid #cbd5e1',
                  borderRadius: '6px',
                  cursor: 'pointer',
                }}
              >
                Limpar Pesquisa
              </button>
            )}
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
              <thead>
                <tr style={{ backgroundColor: '#f8fafc', borderBottom: '1px solid #e2e8f0', color: '#475569' }}>
                  <th style={{ padding: '0.75rem 1rem' }}>SKU</th>
                  <th style={{ padding: '0.75rem 1rem' }}>Nome do Artigo</th>
                  <th style={{ padding: '0.75rem 1rem' }}>Stock Atual</th>
                  <th style={{ padding: '0.75rem 1rem' }}>Stock Mínimo</th>
                  <th style={{ padding: '0.75rem 1rem' }}>Estado</th>
                  <th style={{ padding: '0.75rem 1rem', textAlign: 'right' }}>Ações</th>
                </tr>
              </thead>
              <tbody>
                {displayedProducts.map((p) => (
                  <tr
                    key={p.id}
                    style={{
                      borderBottom: '1px solid #f1f5f9',
                      backgroundColor: p.is_low_stock ? '#fffaf0' : 'transparent',
                    }}
                  >
                    <td style={{ padding: '0.75rem 1rem', fontFamily: 'monospace', fontWeight: 700, color: '#1e40af' }}>
                      {p.sku}
                    </td>
                    <td style={{ padding: '0.75rem 1rem', fontWeight: 600, color: '#0f172a' }}>
                      {p.name}
                    </td>
                    <td style={{ padding: '0.75rem 1rem', fontWeight: 700, color: p.is_low_stock ? '#b91c1c' : '#1e293b' }}>
                      {p.current_stock ?? 0} un.
                    </td>
                    <td style={{ padding: '0.75rem 1rem', color: '#64748b' }}>
                      {p.minimum_stock ?? p.min_stock ?? 0} un.
                    </td>
                    <td style={{ padding: '0.75rem 1rem' }}>
                      <StatusBadge type="stock" status={p.is_low_stock} />
                    </td>
                    <td style={{ padding: '0.75rem 1rem', textAlign: 'right', whiteSpace: 'nowrap' }}>
                      <div style={{ display: 'inline-flex', gap: '0.5rem' }}>
                        {isAdmin && (
                          <button
                            type="button"
                            onClick={() => openAdjustModal(p)}
                            style={{
                              padding: '0.4rem 0.75rem',
                              backgroundColor: '#fef3c7',
                              border: '1px solid #fcd34d',
                              borderRadius: '4px',
                              fontSize: '0.8rem',
                              fontWeight: 700,
                              color: '#92400e',
                              cursor: 'pointer',
                            }}
                          >
                            Ajustar
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => onSelectProduct && onSelectProduct(p)}
                          style={{
                            padding: '0.4rem 0.8rem',
                            backgroundColor: '#f1f5f9',
                            border: '1px solid #cbd5e1',
                            borderRadius: '4px',
                            fontSize: '0.8rem',
                            fontWeight: 600,
                            color: '#334155',
                            cursor: 'pointer',
                          }}
                        >
                          Ver Detalhe &rarr;
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* MODAL PARA CRIAÇÃO DE PRODUTO*/}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Registar Novo Artigo no Catálogo">
        {formError && <AlertBanner type="error" message={formError} onClose={() => setFormError(null)} />}
        <form onSubmit={handleCreateProduct}>
          <div style={{ marginBottom: '1rem' }}>
            <label htmlFor="new-prod-name" style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.35rem' }}>
              Designação do Produto (*)
            </label>
            <input
              id="new-prod-name"
              type="text"
              required
              value={newProduct.name}
              onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
              placeholder="Ex: Parafuso Sextavado M8 Aço Inox"
              style={{ width: '100%', padding: '0.65rem', border: '1px solid #cbd5e1', borderRadius: '6px' }}
            />
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <label htmlFor="new-prod-sku" style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.35rem' }}>
              SKU / Código de Barras Único (*)
            </label>
            <input
              id="new-prod-sku"
              type="text"
              required
              value={newProduct.sku}
              onChange={(e) => setNewProduct({ ...newProduct, sku: e.target.value.toUpperCase() })}
              placeholder="Ex: SKU-999-PAR"
              style={{ width: '100%', padding: '0.65rem', border: '1px solid #cbd5e1', borderRadius: '6px' }}
            />
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <label htmlFor="new-prod-min-stock" style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.35rem' }}>
              Stock Mínimo Regulamentar (*)
            </label>
            <input
              id="new-prod-min-stock"
              type="number"
              min="0"
              required
              value={newProduct.min_stock}
              onChange={(e) => setNewProduct({ ...newProduct, min_stock: e.target.value })}
              style={{ width: '100%', padding: '0.65rem', border: '1px solid #cbd5e1', borderRadius: '6px' }}
            />
            <span style={{ fontSize: '0.75rem', color: '#64748b' }}>
              O sistema disparará alertas visuais quando o saldo ficar abaixo deste valor.
            </span>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
            <button
              type="button"
              onClick={() => setIsModalOpen(false)}
              style={{ padding: '0.65rem 1.25rem', backgroundColor: '#f1f5f9', border: '1px solid #cbd5e1', borderRadius: '6px', cursor: 'pointer' }}
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              style={{ padding: '0.65rem 1.25rem', backgroundColor: '#1d4ed8', color: '#ffffff', border: 'none', borderRadius: '6px', fontWeight: 700, cursor: 'pointer' }}
            >
              {isSubmitting ? 'A registar...' : 'Gravar Artigo'}
            </button>
          </div>
        </form>
      </Modal>

      {/* MODAL PARA AJUSTE MANUAL DE STOCK (ADMIN) */}
      <Modal
        isOpen={!!adjustTarget}
        onClose={() => setAdjustTarget(null)}
        title="Ajuste Manual de Stock"
      >
        {adjustTarget && (
          <>
            <div
              style={{
                backgroundColor: '#f8fafc',
                border: '1px solid #e2e8f0',
                borderRadius: '6px',
                padding: '0.75rem 1rem',
                marginBottom: '1rem',
                fontSize: '0.875rem',
              }}
            >
              <div style={{ fontWeight: 700, color: '#0f172a' }}>
                {adjustTarget.name} <span style={{ fontFamily: 'monospace', color: '#1e40af' }}>({adjustTarget.sku})</span>
              </div>
              <div style={{ color: '#475569', marginTop: '0.2rem' }}>
                Stock atual: <strong>{adjustTarget.current_stock ?? 0} un.</strong>
              </div>
            </div>

            {adjustError && <AlertBanner type="error" message={adjustError} onClose={() => setAdjustError(null)} />}

            <form onSubmit={handleAdjustProduct}>
              <div style={{ marginBottom: '1rem' }}>
                <label htmlFor="adjust-quantity" style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.35rem' }}>
                  Variação de Quantidade (*)
                </label>
                <input
                  id="adjust-quantity"
                  type="number"
                  required
                  value={adjustForm.quantity}
                  onChange={(e) => {
                    setAdjustError(null);
                    setAdjustForm({ ...adjustForm, quantity: e.target.value });
                  }}
                  placeholder="Ex: -5 (retirar) ou 10 (acrescentar)"
                  style={{ width: '100%', padding: '0.65rem', border: '1px solid #cbd5e1', borderRadius: '6px' }}
                />
                {adjustForm.quantity !== '' && !Number.isNaN(parseInt(adjustForm.quantity, 10)) && (
                  <span
                    style={{
                      display: 'block',
                      marginTop: '0.35rem',
                      fontSize: '0.8rem',
                      fontWeight: 600,
                      color:
                        parseInt(adjustForm.quantity, 10) === 0 ||
                        Number(adjustTarget.current_stock ?? 0) + parseInt(adjustForm.quantity, 10) < 0
                          ? '#b91c1c'
                          : '#15803d',
                    }}
                  >
                    Stock resultante previsto: {Number(adjustTarget.current_stock ?? 0) + parseInt(adjustForm.quantity, 10)} un.
                  </span>
                )}
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <label htmlFor="adjust-justification" style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.35rem' }}>
                  Justificação Obrigatória (*)
                </label>
                <input
                  id="adjust-justification"
                  type="text"
                  required
                  maxLength={500}
                  value={adjustForm.justification}
                  onChange={(e) => {
                    setAdjustError(null);
                    setAdjustForm({ ...adjustForm, justification: e.target.value });
                  }}
                  placeholder="Ex: Quebra detetada em contagem física de inventário"
                  style={{ width: '100%', padding: '0.65rem', border: '1px solid #cbd5e1', borderRadius: '6px' }}
                />
                <span style={{ fontSize: '0.75rem', color: '#475569' }}>
                  Este ajuste fica registado no separador Histórico com o seu utilizador.
                </span>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
                <button
                  type="button"
                  onClick={() => setAdjustTarget(null)}
                  style={{ padding: '0.65rem 1.25rem', backgroundColor: '#f1f5f9', border: '1px solid #cbd5e1', borderRadius: '6px', cursor: 'pointer' }}
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={isAdjusting}
                  style={{
                    padding: '0.65rem 1.25rem',
                    backgroundColor: '#b45309',
                    color: '#ffffff',
                    border: 'none',
                    borderRadius: '6px',
                    fontWeight: 700,
                    cursor: isAdjusting ? 'not-allowed' : 'pointer',
                    opacity: isAdjusting ? 0.7 : 1,
                  }}
                >
                  {isAdjusting ? 'A registar...' : 'Confirmar Ajuste'}
                </button>
              </div>
            </form>
          </>
        )}
      </Modal>
    </div>
  );
}
