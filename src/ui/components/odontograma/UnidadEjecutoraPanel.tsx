import './UnidadEjecutoraPanel.css';

export const UnidadEjecutoraPanel: React.FC = () => {
  return (
    <div className="unidad-ejecutora-panel">
      <h3 className="panel-title">Unidad Ejecutora</h3>
      <div className="panel-content">
        <div className="field-row">
          <div className="field-group">
            <label className="field-label">Unidad ejecutora</label>
            <div className="field-value">Ciudad de la Salud</div>
          </div>
          <div className="field-group">
            <label className="field-label">Área de atención</label>
            <div className="field-value">Consulta externa</div>
          </div>
        </div>
        
        <div className="field-row">
          <div className="field-group">
            <label className="field-label">Servicio</label>
            <div className="field-value">Odontología</div>
          </div>
          <div className="field-group">
            <label className="field-label">Especialidad</label>
            <div className="field-value">Endodoncia</div>
          </div>
        </div>

        <div className="field-row">
          <div className="field-group">
            <label className="field-label">Subespecialidad</label>
            <div className="field-value">Endodoncia</div>
          </div>
          <div className="field-group">
            <label className="field-label">Personal de salud</label>
            <div className="field-value">Méndez Hernández, María Antonia</div>
          </div>
        </div>

        <div className="field-row">
          <div className="field-group">
            <label className="field-label">Idoneidad</label>
            <div className="field-value">8045</div>
          </div>
          <div className="field-group">
            <label className="field-label">N° de encuentros</label>
            <div className="field-value">12</div>
          </div>
        </div>
      </div>
    </div>
  );
};
