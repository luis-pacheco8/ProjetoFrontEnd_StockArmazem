import React from 'react';
import { useAuth } from '../context/AuthContext';

export function Navbar({ activeTab, onSelectTab }) {
  const { user, logout, isAdmin } = useAuth();

  return (
    <header
      style={{
        backgroundColor: '#ffffff',
        borderBottom: '1px solid #e2e8f0',
        position: 'sticky',
        top: 0,
        zIndex: 100,
      }}
    >
      <div
        style={{
          maxWidth: '1140px',
          margin: '0 auto',
          padding: '0 1.25rem',
          height: '4.25rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* LOGO & ABAS */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 800, fontSize: '1.2rem', color: '#0f172a' }}>
            <span>📦</span>
            <span>Gestão de stock de armazém <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#1d4ed8', backgroundColor: '#eff6ff', padding: '0.15rem 0.5rem', borderRadius: '4px' }}>SPA</span></span>
          </div>

          <nav aria-label="Navegação da Aplicação">
            <ul style={{ display: 'flex', listStyle: 'none', gap: '0.5rem', margin: 0, padding: 0 }}>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectTab('produtos')}
                  aria-current={activeTab === 'produtos' ? 'page' : undefined}
                  style={{
                    background: activeTab === 'produtos' ? '#eff6ff' : 'transparent',
                    color: activeTab === 'produtos' ? '#1d4ed8' : '#475569',
                    border: 'none',
                    borderRadius: '6px',
                    padding: '0.5rem 0.85rem',
                    fontWeight: 700,
                    fontSize: '0.9rem',
                    cursor: 'pointer',
                  }}
                >
                  Catálogo de Artigos
                </button>
              </li>

              <li>
                <button
                  type="button"
                  onClick={() => onSelectTab('detalhe')}
                  aria-current={activeTab === 'detalhe' ? 'page' : undefined}
                  style={{
                    background: activeTab === 'detalhe' ? '#eff6ff' : 'transparent',
                    color: activeTab === 'detalhe' ? '#1d4ed8' : '#475569',
                    border: 'none',
                    borderRadius: '6px',
                    padding: '0.5rem 0.85rem',
                    fontWeight: 700,
                    fontSize: '0.9rem',
                    cursor: 'pointer',
                  }}
                >
                  Detalhes da Zona
                </button>
              </li>

              <li>
                <button
                  type="button"
                  onClick={() => onSelectTab('historico')}
                  aria-current={activeTab === 'historico' ? 'page' : undefined}
                  style={{
                    background: activeTab === 'historico' ? '#eff6ff' : 'transparent',
                    color: activeTab === 'historico' ? '#1d4ed8' : '#475569',
                    border: 'none',
                    borderRadius: '6px',
                    padding: '0.5rem 0.85rem',
                    fontWeight: 700,
                    fontSize: '0.9rem',
                    cursor: 'pointer',
                  }}
                >
                  Histórico
                </button>
              </li>

              <li>
                <button
                  type="button"
                  onClick={() => onSelectTab('movimentos')}
                  aria-current={activeTab === 'movimentos' ? 'page' : undefined}
                  style={{
                    background: activeTab === 'movimentos' ? '#eff6ff' : 'transparent',
                    color: activeTab === 'movimentos' ? '#1d4ed8' : '#475569',
                    border: 'none',
                    borderRadius: '6px',
                    padding: '0.5rem 0.85rem',
                    fontWeight: 700,
                    fontSize: '0.9rem',
                    cursor: 'pointer',
                  }}
                >
                  + Registar Movimento
                </button>
              </li>
            </ul>
          </nav>
        </div>

        {/* UTILIZADOR E SESSÃO */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '0.85rem', fontWeight: 700, color: '#0f172a' }}>
              {user?.name || 'Utilizador'}
            </div>
            <div style={{ fontSize: '0.75rem', color: '#475569' }}>
              {isAdmin ? '🛡️ Administrador' : '👷 Operador'}
            </div>
          </div>

          <a
            href="/"
            style={{
              fontSize: '0.8rem',
              color: '#334155',
              textDecoration: 'none',
              padding: '0.4rem 0.6rem',
              borderRadius: '4px',
              border: '1px solid #cbd5e1',
            }}
            title="Voltar à Página Inicial"
          >
            Página Inicial &rarr;
          </a>

          <button
            type="button"
            onClick={logout}
            style={{
              padding: '0.45rem 0.85rem',
              backgroundColor: '#fee2e2',
              color: '#b91c1c',
              border: '1px solid #fca5a5',
              borderRadius: '6px',
              fontWeight: 700,
              fontSize: '0.8rem',
              cursor: 'pointer',
            }}
          >
            Terminar Sessão
          </button>
        </div>
      </div>
    </header>
  );
}
