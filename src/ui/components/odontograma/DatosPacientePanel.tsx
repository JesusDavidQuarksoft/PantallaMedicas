import { Badge } from '../Badge';
import './DatosPacientePanel.css';

export const DatosPacientePanel: React.FC = () => {
  return (
    <div className="datos-paciente-panel">
      <div className="panel-header">
        <h3 className="panel-title">Datos del Paciente</h3>
      </div>
      
      <div className="panel-content">
        <div className="field-row">
          <div className="field-group">
            <label className="field-label">Nombre completo</label>
            <div className="field-value">Pérez Gómez, José Antonio</div>
          </div>
          <div className="field-group">
            <label className="field-label">N° de identificación</label>
            <div className="field-value">196720000</div>
          </div>
        </div>

        <div className="field-row">
          <div className="field-group">
            <label className="field-label">Edad</label>
            <div className="field-value">45 años</div>
          </div>
          <div className="field-group">
            <label className="field-label">Sexo</label>
            <div className="field-value">Masculino</div>
          </div>
        </div>

        <div className="field-row">
          <div className="field-group">
            <label className="field-label">Fecha de nacimiento</label>
            <div className="field-value">01-02-1979</div>
          </div>
          <div className="field-group">
            <label className="field-label">Email</label>
            <div className="field-value">correo@gmail.com</div>
          </div>
        </div>

        <div className="field-row">
          <div className="field-group">
            <label className="field-label">Teléfono</label>
            <div className="field-value">60403586</div>
          </div>
          <div className="field-group">
            <label className="field-label">Corregimiento</label>
            <div className="field-value">Río Abajo</div>
          </div>
        </div>

        <div className="field-row">
          <div className="field-group">
            <label className="field-label">Tipo de paciente</label>
            <div className="field-value">Asegurado activo</div>
          </div>
          <div className="field-group">
            <label className="field-label">Estado de la consulta</label>
            <div className="field-value">
              <Badge text="En proceso" type="success" />
            </div>
          </div>
        </div>

        <div className="field-row">
          <div className="field-group">
            <label className="field-label">Cantidad de cupos</label>
            <div className="field-value">2</div>
          </div>
          <div className="field-group">
            <label className="field-label">Acciones</label>
            <div className="field-value actions-container">
              <button className="btn-pill btn-pill-primary">Alergia</button>
              <button className="btn-pill btn-pill-primary">Clasificación del paciente</button>
            </div>
          </div>
        </div>
      </div>

      <div className="panel-footer">
        <button className="btn-finalizar">
          Finalizar consulta
        </button>
      </div>
    </div>
  );
};
