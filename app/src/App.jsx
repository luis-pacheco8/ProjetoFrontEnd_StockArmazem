import React, { useState } from 'react';
import { useAuth } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { Login } from './pages/Login';
import { ProductsList } from './pages/ProductsList';
import { LocationDetail } from './pages/LocationDetail';
import { MovementsHistory } from './pages/MovementsHistory';
import { MovementForm } from './pages/MovementForm';

export function App() {
  const { isAuthenticated, isLoading } = useAuth();
  const [activeTab, setActiveTab] = useState('produtos');
  const [movementParams, setMovementParams] = useState({});
  const [selectedLocationId, setSelectedLocationId] = useState(1);

  if (isLoading) {
    return (
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#f8fafc',
          color: '#64748b',
          fontSize: '1.1rem',
          fontWeight: 600,
        }}
      >
        <span>⏳ A restaurar sessão da API Laravel...</span>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Login />;
  }

  const handleNavigateToMovements = (params = {}) => {
    setMovementParams(params);
    setActiveTab('movimentos');
  };

  const handleSelectProduct = (product) => {
    // Ao selecionar produto, navega para o detalhe da localização 1 (ou pré-definida)
    setSelectedLocationId(1);
    setActiveTab('detalhe');
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f8fafc', display: 'flex', flexDirection: 'column' }}>
      <a href="#conteudo-principal" className="skip-link">
        Saltar para o conteúdo principal
      </a>

      <Navbar activeTab={activeTab} onSelectTab={setActiveTab} />

      <main
        id="conteudo-principal"
        tabIndex={-1}
        style={{ flexGrow: 1, padding: '2rem 1.25rem', maxWidth: '1140px', width: '100%', margin: '0 auto' }}
      >
        {activeTab === 'produtos' && (
          <ProductsList
            onSelectProduct={handleSelectProduct}
            onNavigateToMovements={() => handleNavigateToMovements()}
          />
        )}

        {activeTab === 'detalhe' && (
          <LocationDetail
            initialLocationId={selectedLocationId}
            onBackToList={() => setActiveTab('produtos')}
            onNavigateToMovements={handleNavigateToMovements}
          />
        )}

        {activeTab === 'historico' && (
          <MovementsHistory
            onNavigateToMovements={() => handleNavigateToMovements()}
          />
        )}

        {activeTab === 'movimentos' && (
          <MovementForm
            initialParams={movementParams}
            onMovementSuccess={() => {
              setActiveTab('produtos');
              setMovementParams({});
            }}
            onCancel={() => {
              setActiveTab('produtos');
              setMovementParams({});
            }}
          />
        )}
      </main>

      <footer style={{ borderTop: '1px solid #e2e8f0', backgroundColor: '#ffffff', padding: '1rem', textAlign: 'center', fontSize: '0.8rem', color: '#64748b' }}>
        Gestão de stock de armazém (SPA) · Programação Web (Front-End) 2026/2027 · Integração Laravel 12 API
      </footer>
    </div>
  );
}
