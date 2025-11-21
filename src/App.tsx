import { useState } from 'react';
import { MainLayout } from './ui/components/layout/MainLayout';
import { HomePage } from './ui/pages/HomePage';
import { EvaluacionPage } from './ui/pages/EvaluacionPage';
import { OdontogramaPage } from './ui/pages/OdontogramaPage';
import './App.css';

function App() {
  const [currentView, setCurrentView] = useState('odontograma');

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <HomePage />;
      case 'evaluacion':
        return <EvaluacionPage />;
      case 'odontograma':
        return <OdontogramaPage />;
      case 'pacientes':
        return (
          <div style={{ padding: '24px' }}>
            <h1>Pacientes</h1>
            <p>Módulo en desarrollo</p>
          </div>
        );
      case 'urgencias':
        return (
          <div style={{ padding: '24px' }}>
            <h1>Urgencias</h1>
            <p>Módulo en desarrollo</p>
          </div>
        );
      default:
        return <OdontogramaPage />;
    }
  };

  return (
    <MainLayout activeView={currentView} onViewChange={setCurrentView}>
      {renderView()}
    </MainLayout>
  );
}

export default App;
