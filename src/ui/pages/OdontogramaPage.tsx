import { UnidadEjecutoraPanel } from '../components/odontograma/UnidadEjecutoraPanel';
import { DatosPacientePanel } from '../components/odontograma/DatosPacientePanel';
import { OdontogramaTable } from '../components/odontograma/OdontogramaTable';
import './OdontogramaPage.css';

export const OdontogramaPage: React.FC = () => {
  return (
    <div className="odontograma-page">
      <div className="top-panels">
        <div className="panel-left">
          <UnidadEjecutoraPanel />
        </div>
        <div className="panel-right">
          <DatosPacientePanel />
        </div>
      </div>

      <div className="bottom-section">
        <OdontogramaTable />
      </div>
    </div>
  );
};
