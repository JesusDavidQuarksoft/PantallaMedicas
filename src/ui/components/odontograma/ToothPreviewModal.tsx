import React from 'react';
import './ToothPreviewModal.css';

// Interfaces para los datos del diente
interface ToothDiagnosis {
  name: string;
  symbol: string;
  sections: string[]; // Secciones donde se aplica el diagnóstico
}

interface ToothProcedure {
  id: string;
  nombre: string;
  diagnosticos: ToothDiagnosis[];
  estado: 'ejecutado' | 'no-ejecutado';
  fecha?: string;
  observaciones?: string;
}

interface ToothPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onEdit: () => void;
  toothNumber: number;
  procedures: ToothProcedure[];
}

// Mapeo de diagnósticos con sus símbolos según Figma
const diagnosisSymbolMap: Record<string, string> = {
  'Mancha blanca': '○',
  'Mancha blanca cavitada': '◐',
  'Surco profundo': '∿',
  'Mancha blanca remineralizada': '◎',
  'Caries insipiente': '◔',
  'Caries incipiente dentina': '●',
  'Surco remineralizado': '≈',
  'Sellante aceptable': '▭',
  'Sellante no aceptable': '▬',
  'Caries localizada': '◆',
  'Caries cervical': '◇',
  'Restauración aceptable': '■',
  'Restauración no aceptable': '□',
  'Corona completa buen estado': '◈',
  'Corona mal estado': '◊',
  'Endodoncia finalizada': '✓',
  'Instrumentación conductos': '↕',
  'Extracción seriada': '✗',
  'Restauración temporal': '▨',
  'Fractura derecha': '╱',
  'Fractura izquierda': '╲',
  'Restauraciones cervicales': '▦',
  'Pieza ausente': '△',
  'Surco profundo caries dentinaria': '≋',
  'Extracción indicada': '⊗',
};

export const ToothPreviewModal: React.FC<ToothPreviewModalProps> = ({
  isOpen,
  onClose,
  onEdit,
  toothNumber,
  procedures,
}) => {
  if (!isOpen) return null;

  // Renderizar el dibujo del diente con caries (diseño circular Bullseye de 9 secciones)
  const renderToothWithCaries = () => {
    return (
      <svg className="tooth-diagram-svg" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg">
        {/* Círculo exterior (borde del diente) */}
        <circle cx="30" cy="30" r="28" fill="#ffffff" stroke="#d9d9d9" strokeWidth="1" />
        
        {/* Anillos concéntricos dividiendo en 9 secciones */}
        {/* Anillo exterior */}
        <circle cx="30" cy="30" r="18" fill="none" stroke="#e8e8e8" strokeWidth="0.5" />
        {/* Anillo interior */}
        <circle cx="30" cy="30" r="9" fill="none" stroke="#e8e8e8" strokeWidth="0.5" />
        
        {/* Líneas divisorias (cruz) */}
        <line x1="30" y1="2" x2="30" y2="58" stroke="#e8e8e8" strokeWidth="0.5" />
        <line x1="2" y1="30" x2="58" y2="30" stroke="#e8e8e8" strokeWidth="0.5" />
        
        {/* Indicadores de caries en secciones afectadas */}
        {procedures.map((proc, procIdx) =>
          proc.diagnosticos
            .filter((d) => d.name.toLowerCase().includes('caries'))
            .flatMap((diag, diagIdx) =>
              diag.sections.map((section, sectIdx) => {
                const sectionPositions: Record<string, { cx: number; cy: number }> = {
                  'superior': { cx: 30, cy: 10 },
                  'inferior': { cx: 30, cy: 50 },
                  'izquierda': { cx: 10, cy: 30 },
                  'derecha': { cx: 50, cy: 30 },
                  'centro': { cx: 30, cy: 30 },
                  'superior-izquierda': { cx: 15, cy: 15 },
                  'superior-derecha': { cx: 45, cy: 15 },
                  'inferior-izquierda': { cx: 15, cy: 45 },
                  'inferior-derecha': { cx: 45, cy: 45 },
                };
                const pos = sectionPositions[section.toLowerCase()] || { cx: 30, cy: 30 };
                return (
                  <circle
                    key={`caries-${procIdx}-${diagIdx}-${sectIdx}`}
                    cx={pos.cx}
                    cy={pos.cy}
                    r="3"
                    fill="#ff4d4f"
                    opacity="0.8"
                  />
                );
              })
            )
        )}
        
        {/* Número del diente en el centro */}
        <text
          x="30"
          y="34"
          textAnchor="middle"
          fontSize="11"
          fill="#595959"
          fontWeight="600"
        >
          {toothNumber}
        </text>
      </svg>
    );
  };

  // Renderizar el dibujo del diente restaurado (diseño circular Bullseye de 9 secciones)
  const renderToothRestored = () => {
    return (
      <svg className="tooth-diagram-svg" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg">
        {/* Círculo exterior (borde del diente) */}
        <circle cx="30" cy="30" r="28" fill="#ffffff" stroke="#d9d9d9" strokeWidth="1" />
        
        {/* Anillos concéntricos dividiendo en 9 secciones */}
        {/* Anillo exterior */}
        <circle cx="30" cy="30" r="18" fill="none" stroke="#e8e8e8" strokeWidth="0.5" />
        {/* Anillo interior */}
        <circle cx="30" cy="30" r="9" fill="none" stroke="#e8e8e8" strokeWidth="0.5" />
        
        {/* Líneas divisorias (cruz) */}
        <line x1="30" y1="2" x2="30" y2="58" stroke="#e8e8e8" strokeWidth="0.5" />
        <line x1="2" y1="30" x2="58" y2="30" stroke="#e8e8e8" strokeWidth="0.5" />
        
        {/* Indicadores de restauraciones en secciones afectadas */}
        {procedures.map((proc, procIdx) =>
          proc.diagnosticos
            .filter((d) => d.name.toLowerCase().includes('restauración'))
            .flatMap((diag, diagIdx) =>
              diag.sections.map((section, sectIdx) => {
                const sectionPositions: Record<string, { cx: number; cy: number }> = {
                  'superior': { cx: 30, cy: 10 },
                  'inferior': { cx: 30, cy: 50 },
                  'izquierda': { cx: 10, cy: 30 },
                  'derecha': { cx: 50, cy: 30 },
                  'centro': { cx: 30, cy: 30 },
                  'superior-izquierda': { cx: 15, cy: 15 },
                  'superior-derecha': { cx: 45, cy: 15 },
                  'inferior-izquierda': { cx: 15, cy: 45 },
                  'inferior-derecha': { cx: 45, cy: 45 },
                };
                const pos = sectionPositions[section.toLowerCase()] || { cx: 30, cy: 30 };
                return (
                  <circle
                    key={`rest-${procIdx}-${diagIdx}-${sectIdx}`}
                    cx={pos.cx}
                    cy={pos.cy}
                    r="3.5"
                    fill="#52c41a"
                    opacity="0.7"
                  />
                );
              })
            )
        )}
        
        {/* Número del diente en el centro */}
        <text
          x="30"
          y="34"
          textAnchor="middle"
          fontSize="11"
          fill="#595959"
          fontWeight="600"
        >
          {toothNumber}
        </text>
      </svg>
    );
  };

  return (
    <div className="tooth-preview-overlay" onClick={onClose}>
      <div className="tooth-preview-container" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="tooth-preview-header">
          <h2 className="tooth-preview-title">Vista previa - Diente {toothNumber}</h2>
          <button className="tooth-preview-close" onClick={onClose}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path
                d="M15 5L5 15M5 5L15 15"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="tooth-preview-content">
          {/* Diagramas del diente */}
          <div className="tooth-diagrams-section">
            <div className="tooth-diagram-card">
              <div className="diagram-label">Dibujo con caries</div>
              {renderToothWithCaries()}
            </div>
            <div className="tooth-diagram-card">
              <div className="diagram-label">Dibujo restaurado</div>
              {renderToothRestored()}
            </div>
          </div>

          {/* Tabla de procedimientos */}
          <div className="procedures-table-section">
            <h3 className="section-subtitle">Procedimientos registrados</h3>
            <div className="procedures-table-wrapper">
              <table className="procedures-table">
                <thead>
                  <tr>
                    <th>Procedimiento</th>
                    <th>Diagnósticos</th>
                    <th>Estado</th>
                    <th>Fecha</th>
                  </tr>
                </thead>
                <tbody>
                  {procedures.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="empty-procedures">
                        No hay procedimientos registrados
                      </td>
                    </tr>
                  ) : (
                    procedures.map((proc) => (
                      <tr key={proc.id}>
                        <td className="procedure-name-cell">{proc.nombre}</td>
                        <td className="diagnosis-cell">
                          <div className="diagnosis-symbols">
                            {proc.diagnosticos.map((diag, idx) => (
                              <span
                                key={idx}
                                className="diagnosis-symbol"
                                title={`${diag.name} - Secciones: ${diag.sections.join(', ')}`}
                              >
                                {diagnosisSymbolMap[diag.name] || '○'}
                              </span>
                            ))}
                          </div>
                        </td>
                        <td className="status-cell">
                          <span
                            className={`status-badge ${
                              proc.estado === 'ejecutado' ? 'status-ejecutado' : 'status-no-ejecutado'
                            }`}
                          >
                            {proc.estado === 'ejecutado' ? 'Ejecutado' : 'No ejecutado'}
                          </span>
                        </td>
                        <td className="date-cell">
                          {proc.fecha || '-'}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Lista completa de diagnósticos disponibles */}
          <div className="diagnosis-legend-section">
            <h3 className="section-subtitle">Leyenda de diagnósticos</h3>
            <div className="diagnosis-legend-grid">
              {Object.entries(diagnosisSymbolMap).map(([name, symbol]) => (
                <div key={name} className="legend-item">
                  <span className="legend-symbol">{symbol}</span>
                  <span className="legend-name">{name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="tooth-preview-footer">
          <button className="btn-preview-primary" onClick={onEdit}>
            Editar
          </button>
          <button className="btn-preview-secondary" onClick={onClose}>
            Regresar
          </button>
        </div>
      </div>
    </div>
  );
};
