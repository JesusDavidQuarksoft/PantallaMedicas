import { useState } from 'react';
import './ToothDiagramPanel.css';

interface ToothSection {
  id: string;
  name: string;
  selected: boolean;
}

interface ToothDiagramPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onApply: (selectedSections: string[], option: string) => void;
}

export const ToothDiagramPanel: React.FC<ToothDiagramPanelProps> = ({ 
  isOpen, 
  onClose, 
  onApply 
}) => {
  const [sections, setSections] = useState<ToothSection[]>([
    { id: 'vestibular', name: 'Vestibular', selected: false },
    { id: 'mesial', name: 'Mesial', selected: false },
    { id: 'oclusal', name: 'Oclusal', selected: false },
    { id: 'distal', name: 'Distal', selected: false },
    { id: 'lingual', name: 'Lingual', selected: false },
  ]);

  const [selectedOption, setSelectedOption] = useState('');

  const procedimientoOptions = [
    { value: 'Caries', label: 'Caries', color: '#ff4d4f' },
    { value: 'Obturación', label: 'Obturación', color: '#1890ff' },
    { value: 'Corona', label: 'Corona', color: '#faad14' },
    { value: 'Extracción', label: 'Extracción', color: '#f5222d' },
    { value: 'Endodoncia', label: 'Endodoncia', color: '#722ed1' },
    { value: 'Sellante', label: 'Sellante', color: '#52c41a' },
    { value: 'Fractura', label: 'Fractura', color: '#fa8c16' },
    { value: 'Prótesis', label: 'Prótesis', color: '#13c2c2' },
    { value: 'Implante', label: 'Implante', color: '#2f54eb' },
  ];

  const toggleSection = (sectionId: string) => {
    setSections(sections.map(section => 
      section.id === sectionId 
        ? { ...section, selected: !section.selected } 
        : section
    ));
  };

  const handleReset = () => {
    setSections(prevSections => prevSections.map(s => ({ ...s, selected: false })));
    setSelectedOption('');
  };

  const handleApply = () => {
    const selectedSections = sections
      .filter(s => s.selected)
      .map(s => s.name);
    
    if (selectedSections.length > 0 && selectedOption) {
      onApply(selectedSections, selectedOption);
      // Resetear después de aplicar
      handleReset();
    }
  };

  const handleCancel = () => {
    handleReset();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="tooth-diagram-panel" onClick={(e) => e.stopPropagation()}>
      <div className="tooth-diagram-header">
        <h3 className="tooth-diagram-title">Vista de Diente</h3>
        <button className="tooth-diagram-close" onClick={handleCancel}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M14 1.41L12.59 0L7 5.59L1.41 0L0 1.41L5.59 7L0 12.59L1.41 14L7 8.41L12.59 14L14 12.59L8.41 7L14 1.41Z" fill="currentColor"/>
          </svg>
        </button>
      </div>

      <div className="tooth-diagram-content">
        {/* Instrucciones */}
        <div className="tooth-diagram-instructions">
          <p className="instruction-text">
            <strong>Paso 1:</strong> Selecciona las secciones del diente haciendo clic en el diagrama
          </p>
          <p className="instruction-text">
            <strong>Paso 2:</strong> Selecciona el tipo de procedimiento
          </p>
          <p className="instruction-text">
            <strong>Paso 3:</strong> Haz clic en "Guardar" para agregar a la tabla
          </p>
        </div>

        {/* Vista previa circular del diente */}
        <div className="tooth-preview-container">
          <div className="tooth-preview-label">Selecciona las secciones del diente</div>
          <svg className="tooth-diagram-svg" viewBox="0 0 240 240">
            {/* Círculo base */}
            <circle cx="120" cy="120" r="100" fill="#fafafa" stroke="#d9d9d9" strokeWidth="2"/>
            
            {/* Sección Vestibular (Arriba) */}
            <path
              d="M 120 20 L 170 70 L 120 120 L 70 70 Z"
              fill={sections.find(s => s.id === 'vestibular')?.selected ? '#1890ff' : 'transparent'}
              stroke={sections.find(s => s.id === 'vestibular')?.selected ? '#1890ff' : '#d9d9d9'}
              strokeWidth="2"
              onClick={() => toggleSection('vestibular')}
              className="tooth-section"
              style={{ cursor: 'pointer' }}
            />
            <text x="120" y="60" textAnchor="middle" fontSize="16" fontWeight="600" fill={sections.find(s => s.id === 'vestibular')?.selected ? '#fff' : '#595959'} pointerEvents="none">
              V
            </text>
            <text x="120" y="50" textAnchor="middle" fontSize="11" fill={sections.find(s => s.id === 'vestibular')?.selected ? '#fff' : '#8c8c8c'} pointerEvents="none">
              Vestibular
            </text>

            {/* Sección Mesial (Derecha) */}
            <path
              d="M 220 120 L 170 70 L 120 120 L 170 170 Z"
              fill={sections.find(s => s.id === 'mesial')?.selected ? '#52c41a' : 'transparent'}
              stroke={sections.find(s => s.id === 'mesial')?.selected ? '#52c41a' : '#d9d9d9'}
              strokeWidth="2"
              onClick={() => toggleSection('mesial')}
              className="tooth-section"
              style={{ cursor: 'pointer' }}
            />
            <text x="185" y="125" textAnchor="middle" fontSize="16" fontWeight="600" fill={sections.find(s => s.id === 'mesial')?.selected ? '#fff' : '#595959'} pointerEvents="none">
              M
            </text>

            {/* Sección Oclusal (Centro) */}
            <circle
              cx="120"
              cy="120"
              r="30"
              fill={sections.find(s => s.id === 'oclusal')?.selected ? '#faad14' : 'transparent'}
              stroke={sections.find(s => s.id === 'oclusal')?.selected ? '#faad14' : '#d9d9d9'}
              strokeWidth="2"
              onClick={() => toggleSection('oclusal')}
              className="tooth-section"
              style={{ cursor: 'pointer' }}
            />
            <text x="120" y="125" textAnchor="middle" fontSize="16" fontWeight="600" fill={sections.find(s => s.id === 'oclusal')?.selected ? '#fff' : '#595959'} pointerEvents="none">
              O
            </text>

            {/* Sección Distal (Izquierda) */}
            <path
              d="M 20 120 L 70 70 L 120 120 L 70 170 Z"
              fill={sections.find(s => s.id === 'distal')?.selected ? '#f5222d' : 'transparent'}
              stroke={sections.find(s => s.id === 'distal')?.selected ? '#f5222d' : '#d9d9d9'}
              strokeWidth="2"
              onClick={() => toggleSection('distal')}
              className="tooth-section"
              style={{ cursor: 'pointer' }}
            />
            <text x="55" y="125" textAnchor="middle" fontSize="16" fontWeight="600" fill={sections.find(s => s.id === 'distal')?.selected ? '#fff' : '#595959'} pointerEvents="none">
              D
            </text>

            {/* Sección Lingual (Abajo) */}
            <path
              d="M 120 220 L 70 170 L 120 120 L 170 170 Z"
              fill={sections.find(s => s.id === 'lingual')?.selected ? '#722ed1' : 'transparent'}
              stroke={sections.find(s => s.id === 'lingual')?.selected ? '#722ed1' : '#d9d9d9'}
              strokeWidth="2"
              onClick={() => toggleSection('lingual')}
              className="tooth-section"
              style={{ cursor: 'pointer' }}
            />
            <text x="120" y="195" textAnchor="middle" fontSize="16" fontWeight="600" fill={sections.find(s => s.id === 'lingual')?.selected ? '#fff' : '#595959'} pointerEvents="none">
              L
            </text>
            <text x="120" y="205" textAnchor="middle" fontSize="11" fill={sections.find(s => s.id === 'lingual')?.selected ? '#fff' : '#8c8c8c'} pointerEvents="none">
              Lingual
            </text>
          </svg>
          <div className="tooth-preview-legend">
            <div className="legend-title">Leyenda de secciones:</div>
            <div className="legend-items-grid">
              <div className="legend-item">
                <div className="legend-color" style={{ backgroundColor: '#1890ff' }}></div>
                <span className="legend-label">V - Vestibular</span>
              </div>
              <div className="legend-item">
                <div className="legend-color" style={{ backgroundColor: '#52c41a' }}></div>
                <span className="legend-label">M - Mesial</span>
              </div>
              <div className="legend-item">
                <div className="legend-color" style={{ backgroundColor: '#faad14' }}></div>
                <span className="legend-label">O - Oclusal</span>
              </div>
              <div className="legend-item">
                <div className="legend-color" style={{ backgroundColor: '#f5222d' }}></div>
                <span className="legend-label">D - Distal</span>
              </div>
              <div className="legend-item">
                <div className="legend-color" style={{ backgroundColor: '#722ed1' }}></div>
                <span className="legend-label">L - Lingual</span>
              </div>
            </div>
          </div>
        </div>

        {/* Selector de procedimiento */}
        <div className="tooth-diagram-form-group">
          <label className="tooth-diagram-label">
            Tipo de procedimiento
          </label>
          <select
            className="tooth-diagram-select"
            value={selectedOption}
            onChange={(e) => setSelectedOption(e.target.value)}
          >
            <option value="">Seleccionar procedimiento</option>
            {procedimientoOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {/* Secciones seleccionadas */}
        {sections.some(s => s.selected) && (
          <div className="selected-sections-display">
            <div className="selected-sections-label">Secciones seleccionadas:</div>
            <div className="selected-sections-tags">
              {sections
                .filter(s => s.selected)
                .map(section => (
                  <span key={section.id} className="section-tag">
                    {section.name}
                    <button 
                      className="section-tag-remove"
                      onClick={() => toggleSection(section.id)}
                    >
                      ×
                    </button>
                  </span>
                ))}
            </div>
          </div>
        )}
      </div>

      {/* Botones de acción */}
      <div className="tooth-diagram-footer">
        <button 
          className="tooth-diagram-btn tooth-diagram-btn-reset" 
          onClick={handleReset}
        >
          Limpiar
        </button>
        <button 
          className="tooth-diagram-btn tooth-diagram-btn-cancel" 
          onClick={handleCancel}
        >
          Cancelar
        </button>
        <button 
          className="tooth-diagram-btn tooth-diagram-btn-apply" 
          onClick={handleApply}
          disabled={!sections.some(s => s.selected) || !selectedOption}
        >
          Guardar
        </button>
      </div>
    </div>
  );
};
