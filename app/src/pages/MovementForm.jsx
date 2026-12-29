import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import { AlertBanner } from '../components/AlertBanner';
import { usePageFocus } from '../hooks/usePageFocus';

export function MovementForm({ initialParams = {}, onMovementSuccess, onCancel }) {
  const headingRef = usePageFocus('Registar Movimento');
  const [products, setProducts] = useState([]);
  const [locations, setLocations] = useState([]);
  const [isLoadingData, setIsLoadingData] = useState(true);

  // Estado do Formulário
  const [formData, setFormData] = useState({
    type: initialParams.fromLocationId ? 'transfer' : 'in',
    product_id: initialParams.productId || '',
    from_location_id: initialParams.fromLocationId || '',
    to_location_id: initialParams.targetLocationId || '',
    quantity: 10,
    justification: '',
  });

  const [originProducts, setOriginProducts] = useState([]);
  const [isLoadingOriginStock, setIsLoadingOriginStock] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);
  const [apiAlert, setApiAlert] = useState(null);

  // Carregar listas de apoio (Produtos e Localizações)
  useEffect(() => {
    async function loadFormMetadata() {
      setIsLoadingData(true);
      try {
        const [prodRes, locRes] = await Promise.all([
          api.getProducts(),
          api.getLocations(),
        ]);

        const prods = prodRes.data || [];
        const locs = locRes.data || [];

        setProducts(prods);
        setLocations(locs);

        // Preenche com o primeiro se não veio nenhum selecionado
        setFormData((prev) => {
          const fromId = prev.from_location_id || (locs.length > 0 ? locs[0].id : '');
          const differentLoc = locs.find((l) => Number(l.id) !== Number(fromId));
          const defaultToId = prev.to_location_id || (differentLoc ? differentLoc.id : (locs.length > 0 ? locs[0].id : ''));

          return {
            ...prev,
            product_id: prev.product_id || (prods.length > 0 ? prods[0].id : ''),
            from_location_id: fromId,
            to_location_id: defaultToId,
          };
        });
      } catch (err) {
        setErrorMessage(err.message || 'Falha ao carregar opções da API.');
      } finally {
        setIsLoadingData(false);
      }
    }

    loadFormMetadata();
  }, []);

  // Carregar stock real da localização de origem sempre que for Saída ou Transferência
  useEffect(() => {
    if ((formData.type !== 'out' && formData.type !== 'transfer') || !formData.from_location_id) {
      setOriginProducts([]);
      return;
    }

    let cancelled = false;

    async function loadOriginStock() {
      setIsLoadingOriginStock(true);
      try {
        const res = await api.getLocationProducts(formData.from_location_id);
        if (!cancelled) {
          setOriginProducts(res.data || []);
        }
      } catch {
        if (!cancelled) {
          setOriginProducts([]);
        }
      } finally {
        if (!cancelled) {
          setIsLoadingOriginStock(false);
        }
      }
    }

    loadOriginStock();
    return () => {
      cancelled = true;
    };
  }, [formData.type, formData.from_location_id]);

  // Stock disponível do artigo selecionado na localização de origem
  const selectedOriginProduct = originProducts.find(
    (item) => Number(item.id) === Number(formData.product_id)
  );
  const availableInOrigin = selectedOriginProduct ? Number(selectedOriginProduct.stock_in_location) : 0;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setErrorMessage(null);
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);
    setApiAlert(null);

    const qty = parseInt(formData.quantity, 10);

    if (!qty || qty < 1) {
      setErrorMessage('A quantidade deve ser pelo menos 1 unidade.');
      return;
    }

    if (formData.type === 'transfer' && Number(formData.from_location_id) === Number(formData.to_location_id)) {
      setErrorMessage('A localização de origem e a localização de destino não podem ser iguais.');
      return;
    }

    if (formData.type === 'out' || formData.type === 'transfer') {
      if (isLoadingOriginStock) {
        setErrorMessage('Aguarde um momento enquanto verificamos o stock disponível na localização de origem.');
        return;
      }

      if (qty > availableInOrigin) {
        setErrorMessage(
          availableInOrigin === 0
            ? 'Operação bloqueada: este artigo não tem stock disponível na localização de origem selecionada.'
            : `Operação bloqueada: a localização de origem só tem ${availableInOrigin} un. disponíveis deste artigo (tentou movimentar ${qty} un.).`
        );
        return;
      }
    }

    setIsSubmitting(true);

    // Preparar payload conforme regras do StoreMovementRequest do Laravel
    const payload = {
      product_id: parseInt(formData.product_id, 10),
      type: formData.type,
      quantity: qty,
    };

    if (formData.type === 'out' || formData.type === 'transfer') {
      payload.from_location_id = parseInt(formData.from_location_id, 10);
    }

    if (formData.type === 'in' || formData.type === 'transfer') {
      payload.to_location_id = parseInt(formData.to_location_id, 10);
    }

    if (formData.justification) {
      payload.justification = formData.justification;
    }

    try {
      const response = await api.createMovement(payload);
      const meta = response.meta || {};
      
      setSuccessMessage(meta.message || 'Movimento de stock registado com sucesso!');
      if (meta.alert) {
        setApiAlert(meta.alert);
      }

      if (onMovementSuccess) {
        setTimeout(() => onMovementSuccess(), 1800);
      }
    } catch (err) {
      setErrorMessage(err.message || 'Erro ao processar o movimento na API.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoadingData) {
    return (
      <div style={{ backgroundColor: '#ffffff', padding: '3rem', borderRadius: '8px', textAlign: 'center', color: '#64748b' }}>
        ⏳ A carregar dados do armazém...
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '680px', margin: '0 auto' }}>
      <div
        style={{
          backgroundColor: '#ffffff',
          borderRadius: '12px',
          border: '1px solid #e2e8f0',
          padding: '2rem',
          boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)',
        }}
      >
        <div style={{ marginBottom: '1.5rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '1rem' }}>
          <h1 ref={headingRef} tabIndex={-1} style={{ fontSize: '1.5rem', fontWeight: 800, color: '#0f172a', margin: '0 0 0.25rem 0' }}>
            Registar Movimento de Stock
          </h1>
          <p style={{ fontSize: '0.875rem', color: '#64748b', margin: 0 }}>
            Registo atómico e histórico de auditoria.
          </p>
        </div>

        {successMessage && <AlertBanner type="success" message={successMessage} />}
        {apiAlert && <AlertBanner type="warning" message={`⚠️ Alerta da API: ${apiAlert}`} />}
        {errorMessage && <AlertBanner type="error" message={errorMessage} onClose={() => setErrorMessage(null)} />}

        <form onSubmit={handleSubmit}>
          {/* 1. TIPO DE MOVIMENTO */}
          <div style={{ marginBottom: '1.25rem' }}>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: '#334155', marginBottom: '0.5rem' }}>
              Tipo de Movimentação (*)
            </label>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              {[
                { value: 'in', label: '📥 Entrada (IN)', desc: 'Receção de fornecedor' },
                { value: 'out', label: '📤 Saída (OUT)', desc: 'Expedição / Consumo' },
                { value: 'transfer', label: '🔄 Transferência', desc: 'Entre localizações' },
              ].map((opt) => (
                <label
                  key={opt.value}
                  style={{
                    flex: 1,
                    minWidth: '150px',
                    display: 'flex',
                    flexDirection: 'column',
                    padding: '0.75rem',
                    borderRadius: '6px',
                    border: '2px solid',
                    borderColor: formData.type === opt.value ? '#1d4ed8' : '#e2e8f0',
                    backgroundColor: formData.type === opt.value ? '#eff6ff' : '#ffffff',
                    cursor: 'pointer',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, fontSize: '0.9rem' }}>
                    <input
                      type="radio"
                      name="type"
                      value={opt.value}
                      checked={formData.type === opt.value}
                      onChange={handleChange}
                    />
                    <span>{opt.label}</span>
                  </div>
                  <span style={{ fontSize: '0.75rem', color: '#64748b', marginTop: '0.25rem' }}>{opt.desc}</span>
                </label>
              ))}
            </div>
          </div>

          {/* 2. ARTIGO / PRODUTO */}
          <div style={{ marginBottom: '1.25rem' }}>
            <label htmlFor="mov-product" style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: '#334155', marginBottom: '0.35rem' }}>
              Artigo / Produto (*)
            </label>
            <select
              id="mov-product"
              name="product_id"
              value={formData.product_id}
              onChange={handleChange}
              required
              style={{ width: '100%', padding: '0.65rem 0.85rem', border: '1px solid #cbd5e1', borderRadius: '6px', fontSize: '0.95rem' }}
            >
              {products.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.sku}) — Stock Atual: {p.current_stock ?? 0} un.
                </option>
              ))}
            </select>
          </div>

          {/* 3. LOCALIZAÇÕES (CONDICIONAIS) */}
          <div style={{ display: 'grid', gridTemplateColumns: formData.type === 'transfer' ? '1fr 1fr' : '1fr', gap: '1rem', marginBottom: '1.25rem' }}>
            {(formData.type === 'out' || formData.type === 'transfer') && (
              <div>
                <label htmlFor="mov-from" style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: '#334155', marginBottom: '0.35rem' }}>
                  Localização Origem (*)
                </label>
                <select
                  id="mov-from"
                  name="from_location_id"
                  value={formData.from_location_id}
                  onChange={handleChange}
                  required
                  style={{ width: '100%', padding: '0.65rem 0.85rem', border: '1px solid #cbd5e1', borderRadius: '6px', fontSize: '0.95rem' }}
                >
                  {locations.map((loc) => (
                    <option key={loc.id} value={loc.id}>
                      {loc.name} {loc.code ? `(${loc.code})` : ''}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {(formData.type === 'in' || formData.type === 'transfer') && (
              <div>
                <label htmlFor="mov-to" style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: '#334155', marginBottom: '0.35rem' }}>
                  Localização Destino (*)
                </label>
                <select
                  id="mov-to"
                  name="to_location_id"
                  value={formData.to_location_id}
                  onChange={handleChange}
                  required
                  style={{ width: '100%', padding: '0.65rem 0.85rem', border: '1px solid #cbd5e1', borderRadius: '6px', fontSize: '0.95rem' }}
                >
                  {locations.map((loc) => (
                    <option key={loc.id} value={loc.id}>
                      {loc.name} {loc.code ? `(${loc.code})` : ''}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          {/* 4. QUANTIDADE */}
          <div style={{ marginBottom: '1.25rem' }}>
            <label htmlFor="mov-quantity" style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: '#334155', marginBottom: '0.35rem' }}>
              Quantidade de Unidades (*)
            </label>
            <input
              id="mov-quantity"
              type="number"
              name="quantity"
              min="1"
              value={formData.quantity}
              onChange={handleChange}
              required
              style={{ width: '100%', padding: '0.65rem 0.85rem', border: '1px solid #cbd5e1', borderRadius: '6px', fontSize: '0.95rem' }}
            />
            {(formData.type === 'out' || formData.type === 'transfer') && (
              <span
                style={{
                  display: 'block',
                  marginTop: '0.35rem',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  color: isLoadingOriginStock
                    ? '#64748b'
                    : availableInOrigin === 0 || Number(formData.quantity) > availableInOrigin
                    ? '#b91c1c'
                    : '#15803d',
                }}
              >
                {isLoadingOriginStock
                  ? '⏳ A verificar stock disponível nesta localização...'
                  : availableInOrigin === 0
                  ? '⚠️ Este artigo não tem stock disponível na localização de origem selecionada (0 un.).'
                  : `Stock disponível na localização de origem: ${availableInOrigin} un.`}
              </span>
            )}
          </div>

          {/* 5. JUSTIFICAÇÃO DE AUDITORIA */}
          <div style={{ marginBottom: '1.5rem' }}>
            <label htmlFor="mov-justification" style={{ display: 'block', fontSize: '0.85rem', fontWeight: 700, color: '#334155', marginBottom: '0.35rem' }}>
              Justificação / Observações de Auditoria
            </label>
            <input
              id="mov-justification"
              type="text"
              name="justification"
              value={formData.justification}
              onChange={handleChange}
              placeholder="Ex: Receção de encomenda fornecedor ref. #4092"
              style={{ width: '100%', padding: '0.65rem 0.85rem', border: '1px solid #cbd5e1', borderRadius: '6px', fontSize: '0.95rem' }}
            />
            <span style={{ fontSize: '0.75rem', color: '#64748b' }}>
              Fica registado no histórico com o ID do utilizador autenticado.
            </span>
          </div>

          {/* BOTÕES */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', paddingTop: '1rem', borderTop: '1px solid #e2e8f0' }}>
            <button
              type="button"
              onClick={onCancel}
              style={{
                padding: '0.65rem 1.25rem',
                backgroundColor: '#f1f5f9',
                border: '1px solid #cbd5e1',
                borderRadius: '6px',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              style={{
                padding: '0.65rem 1.5rem',
                backgroundColor: '#1d4ed8',
                color: '#ffffff',
                border: 'none',
                borderRadius: '6px',
                fontWeight: 700,
                cursor: isSubmitting ? 'not-allowed' : 'pointer',
                opacity: isSubmitting ? 0.7 : 1,
              }}
            >
              {isSubmitting ? 'A registar na API...' : 'Submeter Movimento'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
