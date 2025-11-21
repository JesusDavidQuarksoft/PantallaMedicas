import { useState } from 'react';
import './ProcedimientoModal.css';

interface ProcedimientoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onExecute: (procedimiento: string, observaciones: string) => void;
  tipo: 'curativo' | 'no-curativo';
}

export const ProcedimientoModal: React.FC<ProcedimientoModalProps> = ({
  isOpen,
  onClose,
  onExecute,
  tipo
}) => {
  const [tipoProcedimiento, setTipoProcedimiento] = useState<'preventivo' | 'curativo'>('preventivo');
  const [procedimientoSeleccionado, setProcedimientoSeleccionado] = useState('');
  const [observaciones, setObservaciones] = useState('');

  // Opciones según el tipo de procedimiento
  const opcionesCurativo = [
    'Restauración de resina',
    'Amalgama',
    'Restauración provisional',
    'Restauración de diente mediante obturaciones',
    'Remoción quirúrgica de restos radiculares'
  ];

  const opcionesPreventivo = [
    'Sellante de fisura',
    'Extracción seriada',
    'Exodoncia-extracción otros',
    'Profilaxis',
    'Aplicación de flúor'
  ];

  const opciones = tipoProcedimiento === 'curativo' ? opcionesCurativo : opcionesPreventivo;

  const handleExecute = () => {
    if (procedimientoSeleccionado && observaciones) {
      onExecute(procedimientoSeleccionado, observaciones);
      // Reset form
      setTipoProcedimiento('preventivo');
      setProcedimientoSeleccionado('');
      setObservaciones('');
      onClose();
    }
  };

  const handleCancel = () => {
    // Reset form
    setTipoProcedimiento('preventivo');
    setProcedimientoSeleccionado('');
    setObservaciones('');
    onClose();
  };

  // Resetear procedimiento seleccionado cuando cambia el tipo
  const handleTipoChange = (nuevoTipo: 'preventivo' | 'curativo') => {
    setTipoProcedimiento(nuevoTipo);
    setProcedimientoSeleccionado(''); // Limpiar selección al cambiar tipo
  };

  if (!isOpen) return null;

  return (
    <div className="procedimiento-modal-overlay" onClick={handleCancel}>
      <div className="procedimiento-modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="procedimiento-modal-header">
          <div className="procedimiento-modal-header-content">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="procedimiento-modal-icon">
              <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" fill="none"/>
              <path d="M12 7v6m0 0v0m0 0h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            <div className="procedimiento-modal-title-container">
              <h3 className="procedimiento-modal-title">
                {tipo === 'curativo' ? 'Procedimiento curativo' : 'Procedimiento no curativo'}
              </h3>
            </div>
          </div>
          <button className="procedimiento-modal-close" onClick={handleCancel}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M14 1.41L12.59 0L7 5.59L1.41 0L0 1.41L5.59 7L0 12.59L1.41 14L7 8.41L12.59 14L14 12.59L8.41 7L14 1.41Z" fill="currentColor"/>
            </svg>
          </button>
        </div>

        <div className="procedimiento-modal-body">
          {/* Tipo de Procedimiento - Radio Buttons */}
          <div className="procedimiento-form-group">
            <label className="procedimiento-label">
              Tipo de procedimiento
            </label>
            <div className="procedimiento-tipo-group">
              <label className="procedimiento-radio-item">
                <input
                  type="radio"
                  name="tipoProcedimiento"
                  value="preventivo"
                  checked={tipoProcedimiento === 'preventivo'}
                  onChange={(e) => handleTipoChange(e.target.value as 'preventivo' | 'curativo')}
                  className="procedimiento-radio-input"
                />
                <span className="procedimiento-radio-label">Preventivo</span>
              </label>
              <label className="procedimiento-radio-item">
                <input
                  type="radio"
                  name="tipoProcedimiento"
                  value="curativo"
                  checked={tipoProcedimiento === 'curativo'}
                  onChange={(e) => handleTipoChange(e.target.value as 'preventivo' | 'curativo')}
                  className="procedimiento-radio-input"
                />
                <span className="procedimiento-radio-label">Curativo</span>
              </label>
            </div>
          </div>

          {/* Procedimiento específico */}
          <div className="procedimiento-form-group">
            <label className="procedimiento-label">
              Procedimiento
              <span className="procedimiento-label-optional"> (opcional)</span>
            </label>
            <select
              className="procedimiento-select"
              value={procedimientoSeleccionado}
              onChange={(e) => setProcedimientoSeleccionado(e.target.value)}
            >
              <option value="">Seleccionar procedimiento</option>
              {opciones.map((opcion) => (
                <option key={opcion} value={opcion}>
                  {opcion}
                </option>
              ))}
            </select>
          </div>

          {/* Observaciones */}
          <div className="procedimiento-form-group">
            <label className="procedimiento-label">
              Observaciones
              <span className="procedimiento-label-optional"> (opcional)</span>
            </label>
            <textarea
              className="procedimiento-textarea"
              placeholder="Ingrese observaciones adicionales"
              value={observaciones}
              onChange={(e) => setObservaciones(e.target.value)}
              rows={4}
            />
          </div>
        </div>

        <div className="procedimiento-modal-footer">
          <button className="procedimiento-btn-cancel" onClick={handleCancel}>
            Cancelar
          </button>
          <button 
            className="procedimiento-btn-execute" 
            onClick={handleExecute}
            disabled={!procedimientoSeleccionado || !observaciones}
          >
            Ejecutar
          </button>
        </div>
      </div>
    </div>
  );
};
