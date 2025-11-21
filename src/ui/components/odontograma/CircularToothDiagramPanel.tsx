import { useState } from 'react';
import './CircularToothDiagramPanel.css';

interface CircularToothDiagramPanelProps {
  isOpen: boolean;
  onClose: () => void;
  onApply: (selectedSections: string[], option: string) => void;
}

export const CircularToothDiagramPanel: React.FC<CircularToothDiagramPanelProps> = ({
  isOpen,
  onClose,
  onApply,
}) => {
  const [selectedSections, setSelectedSections] = useState<Set<string>>(new Set());
  const [selectedOption, setSelectedOption] = useState<string>('');

  const sections = [
    { id: 'Mesial Oclusal', name: 'Mesial Oclusal', letter: 'MO', color: '#1890ff' },
    { id: 'Oclusal', name: 'Oclusal', letter: 'O', color: '#52c41a' },
    { id: 'Distal Oclusal', name: 'Distal Oclusal', letter: 'DO', color: '#1890ff' },
    { id: 'Mesial', name: 'Mesial', letter: 'M', color: '#faad14' },
    { id: 'Centro', name: 'Centro', letter: 'C', color: '#ff4d4f' },
    { id: 'Distal', name: 'Distal', letter: 'D', color: '#faad14' },
    { id: 'Mesial Cervical', name: 'Mesial Cervical', letter: 'MC', color: '#722ed1' },
    { id: 'Cervical', name: 'Cervical', letter: 'Ce', color: '#13c2c2' },
    { id: 'Distal Cervical', name: 'Distal Cervical', letter: 'DC', color: '#722ed1' },
  ];

  const options = [
    'Caries dental localizada',
    'Caries dental cervical',
    'Restauración clínicamente aceptable',
    'Restauración clínicamente no aceptable',
    'Sellante clínicamente aceptable',
    'Mancha blanca (confirmar)',
    'Mancha blanca cavitada',
    'Mancha blanca remineralizada',
    'Surco profundo y/o pigmentado',
    'Surco remineralizado',
    'Surco profundo con caries dentinaria incipiente',
    'Pieza dental ausente',
    'Extracción indicada',
  ];

  const toggleSection = (sectionId: string) => {
    const newSelected = new Set(selectedSections);
    if (newSelected.has(sectionId)) {
      newSelected.delete(sectionId);
    } else {
      newSelected.add(sectionId);
    }
    setSelectedSections(newSelected);
  };

  const handleApply = () => {
    if (selectedSections.size === 0) {
      alert('Por favor selecciona al menos una sección del diente.');
      return;
    }
    if (!selectedOption) {
      alert('Por favor selecciona un diagnóstico u opción.');
      return;
    }
    onApply(Array.from(selectedSections), selectedOption);
    // Reset
    setSelectedSections(new Set());
    setSelectedOption('');
  };

  const handleCancel = () => {
    setSelectedSections(new Set());
    setSelectedOption('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="circular-diagram-overlay" onClick={handleCancel}>
      <div className="circular-diagram-panel" onClick={(e) => e.stopPropagation()}>
        <div className="circular-diagram-header">
          <h3 className="circular-diagram-title">Seleccionar Secciones del Diente</h3>
          <button className="circular-diagram-close" onClick={handleCancel}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M15 5L5 15M5 5L15 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

        <div className="circular-diagram-content">
          {/* Diagrama Circular Interactivo (Bullseye/Diana) con 9 Secciones */}
          <div className="circular-diagram-svg-container">
            <svg
              viewBox="0 0 320 320"
              className="circular-diagram-svg-interactive"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Círculo exterior */}
              <circle
                cx="160"
                cy="160"
                r="150"
                fill="white"
                stroke="#d9d9d9"
                strokeWidth="2"
              />

              {/* Sección 1: Mesial Oclusal (Superior Izquierda) */}
              <g
                onClick={() => toggleSection('Mesial Oclusal')}
                className={`tooth-section-interactive ${selectedSections.has('Mesial Oclusal') ? 'selected' : ''}`}
                style={{ cursor: 'pointer' }}
              >
                <path
                  d="M 160 160 L 40 40 A 150 150 0 0 1 100 25 L 160 160 Z"
                  fill={selectedSections.has('Mesial Oclusal') ? '#1890ff' : 'transparent'}
                  stroke="#bfbfbf"
                  strokeWidth="2"
                />
                <text x="85" y="75" fontSize="28" fontWeight="700" fill="#1890ff" textAnchor="middle" fontFamily="SF Pro Text">MO</text>
                <text x="85" y="95" fontSize="13" fill="#595959" textAnchor="middle" fontFamily="SF Pro Text">Mesial Oclusal</text>
                {selectedSections.has('Mesial Oclusal') && (
                  <circle cx="85" cy="70" r="4" fill="#003a8c" />
                )}
              </g>

              {/* Sección 2: Oclusal (Superior Centro) */}
              <g
                onClick={() => toggleSection('Oclusal')}
                className={`tooth-section-interactive ${selectedSections.has('Oclusal') ? 'selected' : ''}`}
                style={{ cursor: 'pointer' }}
              >
                <path
                  d="M 160 160 L 100 25 A 150 150 0 0 1 220 25 L 160 160 Z"
                  fill={selectedSections.has('Oclusal') ? '#52c41a' : 'transparent'}
                  stroke="#bfbfbf"
                  strokeWidth="2"
                />
                <text x="160" y="60" fontSize="32" fontWeight="700" fill="#52c41a" textAnchor="middle" fontFamily="SF Pro Text">O</text>
                <text x="160" y="78" fontSize="13" fill="#595959" textAnchor="middle" fontFamily="SF Pro Text">Oclusal</text>
                {selectedSections.has('Oclusal') && (
                  <circle cx="160" cy="55" r="4" fill="#135200" />
                )}
              </g>

              {/* Sección 3: Distal Oclusal (Superior Derecha) */}
              <g
                onClick={() => toggleSection('Distal Oclusal')}
                className={`tooth-section-interactive ${selectedSections.has('Distal Oclusal') ? 'selected' : ''}`}
                style={{ cursor: 'pointer' }}
              >
                <path
                  d="M 160 160 L 220 25 A 150 150 0 0 1 280 40 L 160 160 Z"
                  fill={selectedSections.has('Distal Oclusal') ? '#1890ff' : 'transparent'}
                  stroke="#bfbfbf"
                  strokeWidth="2"
                />
                <text x="235" y="75" fontSize="28" fontWeight="700" fill="#1890ff" textAnchor="middle" fontFamily="SF Pro Text">DO</text>
                <text x="235" y="95" fontSize="13" fill="#595959" textAnchor="middle" fontFamily="SF Pro Text">Distal Oclusal</text>
                {selectedSections.has('Distal Oclusal') && (
                  <circle cx="235" cy="70" r="4" fill="#003a8c" />
                )}
              </g>

              {/* Sección 4: Mesial (Centro Izquierda) */}
              <g
                onClick={() => toggleSection('Mesial')}
                className={`tooth-section-interactive ${selectedSections.has('Mesial') ? 'selected' : ''}`}
                style={{ cursor: 'pointer' }}
              >
                <path
                  d="M 160 160 L 40 40 A 150 150 0 0 0 40 280 L 160 160 Z"
                  fill={selectedSections.has('Mesial') ? '#faad14' : 'transparent'}
                  stroke="#bfbfbf"
                  strokeWidth="2"
                />
                <text x="70" y="165" fontSize="32" fontWeight="700" fill="#faad14" textAnchor="middle" fontFamily="SF Pro Text">M</text>
                <text x="70" y="183" fontSize="13" fill="#595959" textAnchor="middle" fontFamily="SF Pro Text">Mesial</text>
                {selectedSections.has('Mesial') && (
                  <circle cx="70" cy="160" r="4" fill="#ad6800" />
                )}
              </g>

              {/* Sección 5: Centro */}
              <g
                onClick={() => toggleSection('Centro')}
                className={`tooth-section-interactive tooth-center ${selectedSections.has('Centro') ? 'selected' : ''}`}
                style={{ cursor: 'pointer' }}
              >
                <circle
                  cx="160"
                  cy="160"
                  r="45"
                  fill={selectedSections.has('Centro') ? '#ff4d4f' : 'transparent'}
                  stroke="#bfbfbf"
                  strokeWidth="2"
                />
                <text x="160" y="165" fontSize="32" fontWeight="700" fill="#ff4d4f" textAnchor="middle" fontFamily="SF Pro Text">C</text>
                <text x="160" y="183" fontSize="13" fill="#595959" textAnchor="middle" fontFamily="SF Pro Text">Centro</text>
                {selectedSections.has('Centro') && (
                  <circle cx="160" cy="160" r="4" fill="#a8071a" />
                )}
              </g>

              {/* Sección 6: Distal (Centro Derecha) */}
              <g
                onClick={() => toggleSection('Distal')}
                className={`tooth-section-interactive ${selectedSections.has('Distal') ? 'selected' : ''}`}
                style={{ cursor: 'pointer' }}
              >
                <path
                  d="M 160 160 L 280 40 A 150 150 0 0 1 280 280 L 160 160 Z"
                  fill={selectedSections.has('Distal') ? '#faad14' : 'transparent'}
                  stroke="#bfbfbf"
                  strokeWidth="2"
                />
                <text x="250" y="165" fontSize="32" fontWeight="700" fill="#faad14" textAnchor="middle" fontFamily="SF Pro Text">D</text>
                <text x="250" y="183" fontSize="13" fill="#595959" textAnchor="middle" fontFamily="SF Pro Text">Distal</text>
                {selectedSections.has('Distal') && (
                  <circle cx="250" cy="160" r="4" fill="#ad6800" />
                )}
              </g>

              {/* Sección 7: Mesial Cervical (Inferior Izquierda) */}
              <g
                onClick={() => toggleSection('Mesial Cervical')}
                className={`tooth-section-interactive ${selectedSections.has('Mesial Cervical') ? 'selected' : ''}`}
                style={{ cursor: 'pointer' }}
              >
                <path
                  d="M 160 160 L 40 280 A 150 150 0 0 0 100 295 L 160 160 Z"
                  fill={selectedSections.has('Mesial Cervical') ? '#722ed1' : 'transparent'}
                  stroke="#bfbfbf"
                  strokeWidth="2"
                />
                <text x="85" y="250" fontSize="28" fontWeight="700" fill="#722ed1" textAnchor="middle" fontFamily="SF Pro Text">MC</text>
                <text x="85" y="270" fontSize="13" fill="#595959" textAnchor="middle" fontFamily="SF Pro Text">Mesial Cervical</text>
                {selectedSections.has('Mesial Cervical') && (
                  <circle cx="85" cy="245" r="4" fill="#22075e" />
                )}
              </g>

              {/* Sección 8: Cervical (Inferior Centro) */}
              <g
                onClick={() => toggleSection('Cervical')}
                className={`tooth-section-interactive ${selectedSections.has('Cervical') ? 'selected' : ''}`}
                style={{ cursor: 'pointer' }}
              >
                <path
                  d="M 160 160 L 100 295 A 150 150 0 0 0 220 295 L 160 160 Z"
                  fill={selectedSections.has('Cervical') ? '#13c2c2' : 'transparent'}
                  stroke="#bfbfbf"
                  strokeWidth="2"
                />
                <text x="160" y="265" fontSize="30" fontWeight="700" fill="#13c2c2" textAnchor="middle" fontFamily="SF Pro Text">Ce</text>
                <text x="160" y="283" fontSize="13" fill="#595959" textAnchor="middle" fontFamily="SF Pro Text">Cervical</text>
                {selectedSections.has('Cervical') && (
                  <circle cx="160" cy="260" r="4" fill="#006d75" />
                )}
              </g>

              {/* Sección 9: Distal Cervical (Inferior Derecha) */}
              <g
                onClick={() => toggleSection('Distal Cervical')}
                className={`tooth-section-interactive ${selectedSections.has('Distal Cervical') ? 'selected' : ''}`}
                style={{ cursor: 'pointer' }}
              >
                <path
                  d="M 160 160 L 220 295 A 150 150 0 0 0 280 280 L 160 160 Z"
                  fill={selectedSections.has('Distal Cervical') ? '#722ed1' : 'transparent'}
                  stroke="#bfbfbf"
                  strokeWidth="2"
                />
                <text x="235" y="250" fontSize="28" fontWeight="700" fill="#722ed1" textAnchor="middle" fontFamily="SF Pro Text">DC</text>
                <text x="235" y="270" fontSize="13" fill="#595959" textAnchor="middle" fontFamily="SF Pro Text">Distal Cervical</text>
                {selectedSections.has('Distal Cervical') && (
                  <circle cx="235" cy="245" r="4" fill="#22075e" />
                )}
              </g>
            </svg>
          </div>

          {/* Lista de secciones seleccionadas */}
          <div className="selected-sections-list">
            <h4 className="selected-sections-title">Secciones Seleccionadas ({selectedSections.size}/9)</h4>
            <div className="selected-sections-tags">
              {selectedSections.size === 0 ? (
                <p className="no-sections-text">Haz clic en las secciones del diagrama para seleccionarlas</p>
              ) : (
                Array.from(selectedSections).map((section) => {
                  const sectionData = sections.find(s => s.id === section);
                  return (
                    <span key={section} className="section-tag" style={{ borderColor: sectionData?.color, color: sectionData?.color }}>
                      {sectionData?.letter} - {section}
                      <button 
                        className="section-tag-remove" 
                        onClick={() => toggleSection(section)}
                        aria-label={`Remover ${section}`}
                      >
                        ×
                      </button>
                    </span>
                  );
                })
              )}
            </div>
          </div>

          {/* Selector de diagnóstico/opción */}
          <div className="diagnosis-selector">
            <label className="diagnosis-label">Diagnóstico u Opción</label>
            <select
              className="diagnosis-select"
              value={selectedOption}
              onChange={(e) => setSelectedOption(e.target.value)}
            >
              <option value="">Seleccionar diagnóstico...</option>
              {options.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="circular-diagram-footer">
          <button className="btn-diagram-cancel" onClick={handleCancel}>
            Cancelar
          </button>
          <button 
            className="btn-diagram-apply" 
            onClick={handleApply}
            disabled={selectedSections.size === 0 || !selectedOption}
          >
            Aplicar Selección
          </button>
        </div>
      </div>
    </div>
  );
};
