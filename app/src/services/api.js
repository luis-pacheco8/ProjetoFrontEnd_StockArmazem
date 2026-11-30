/**
 * Gestão de stock de armazém - Cliente HTTP Assíncrono para a API Laravel 12
 * Requisito R5: Integração com a API (Leitura, Escritas e Autenticação por Token)
 */

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api';

/**
 * Função utilitária para obter os cabeçalhos padrão incluindo o Bearer Token
 */
function getHeaders() {
  const token = localStorage.getItem('gestao_stock_token');
  const headers = {
    'Accept': 'application/json',
    'Content-Type': 'application/json',
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  return headers;
}

/**
 * Wrapper genérico para tratamento centralizado de respostas e erros da API
 */
async function request(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  const config = {
    ...options,
    headers: {
      ...getHeaders(),
      ...(options.headers || {}),
    },
  };

  try {
    const response = await fetch(url, config);
    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      // Formatação amigável dos erros de validação do Laravel (422) ou não autorizado (401)
      let errorMessage = data.message || `Erro HTTP ${response.status}`;
      
      if (data.errors) {
        if (Array.isArray(data.errors)) {
          errorMessage = data.errors.join(' ');
        } else if (typeof data.errors === 'object') {
          errorMessage = Object.values(data.errors).flat().join(' ');
        }
      }

      const error = new Error(errorMessage);
      error.status = response.status;
      error.details = data;
      throw error;
    }

    return data;
  } catch (err) {
    // Erros de rede ou conexão recusada (ex: servidor Laravel desligado)
    if (err.name === 'TypeError' && err.message.includes('fetch')) {
      const connError = new Error('Não foi possível ligar à API Laravel. Certifique-se de que o servidor está a correr em http://127.0.0.1:8000');
      connError.status = 0;
      throw connError;
    }
    throw err;
  }
}

export const api = {
  // 1. Autenticação (R5)
  login: async (email, password) => {
    return request('/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  },

  logout: async () => {
    return request('/logout', {
      method: 'POST',
    });
  },

  // 2. Produtos (R4, R5 - Leitura e Escrita)
  getProducts: async (search = '') => {
    const query = search ? `?search=${encodeURIComponent(search)}` : '';
    return request(`/products${query}`);
  },

  getLowStockAlerts: async () => {
    return request('/alerts/low-stock');
  },

  createProduct: async (productData) => {
    return request('/products', {
      method: 'POST',
      body: JSON.stringify(productData),
    });
  },

  adjustProduct: async (id, adjustData) => {
    return request(`/products/${id}/adjust`, {
      method: 'POST',
      body: JSON.stringify(adjustData),
    });
  },

  // 3. Localizações (R4 - Detalhe)
  getLocations: async () => {
    return request('/locations');
  },

  getLocationProducts: async (locationId) => {
    return request(`/locations/${locationId}/products`);
  },

  // 4. Movimentos de Stock (R5 - Escrita 2)
  getMovements: async (params = {}) => {
    const queryParams = new URLSearchParams(params).toString();
    const query = queryParams ? `?${queryParams}` : '';
    return request(`/movements${query}`);
  },

  createMovement: async (movementData) => {
    return request('/movements', {
      method: 'POST',
      body: JSON.stringify(movementData),
    });
  },
};
