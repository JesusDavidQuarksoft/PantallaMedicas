import './CircularToothComponent.css';
import type { ToothAction } from './types/toothActions';
import { getToothStatusColor, hasInProgressActions } from './types/toothActions';

interface CircularToothSection {
  mesialOclusal?: boolean;
  oclusal?: boolean;
  distalOclusal?: boolean;
  mesial?: boolean;
  center?: boolean;
  distal?: boolean;
  mesialCervical?: boolean;
  cervical?: boolean;
  distalCervical?: boolean;
}

interface CircularToothComponentProps {
  toothNumber: number;
  isSelected: boolean;
  isActive: boolean;
  sections?: CircularToothSection;
  toothAction?: ToothAction; // Nueva prop para acciones del diente
  onClick: () => void;
}

export const CircularToothComponent: React.FC<CircularToothComponentProps> = ({
  toothNumber,
  isSelected,
  isActive,
  sections,
  toothAction,
  onClick,
}) => {
  // Determinar si el diente tiene acciones en proceso
  const hasActions = toothAction && toothAction.procedures.length > 0;
  const hasInProgress = hasActions && hasInProgressActions(toothAction);
  const statusColor = getToothStatusColor(toothAction);

  return (
    <button
      className={`circular-tooth ${isSelected ? 'selected' : ''} ${isActive ? 'active' : ''} ${hasActions ? 'has-actions' : ''} ${hasInProgress ? 'has-in-progress' : ''}`}
      onClick={onClick}
      title={`Diente ${toothNumber}${hasActions ? ' - Con acciones registradas' : ''}`}
      style={{
        borderColor: statusColor,
        boxShadow: hasInProgress ? `0 0 0 2px ${statusColor}40` : undefined,
      }}
    >
      {/* Diagrama Circular (Bullseye/Diana) con 9 Secciones */}
      <svg
        viewBox="0 0 60 60"
        className="circular-tooth-svg"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Círculo exterior */}
        <circle
          cx="30"
          cy="30"
          r="28"
          fill="white"
          stroke="#d9d9d9"
          strokeWidth="1.5"
        />

        {/* Sección 1: Mesial Oclusal (Superior Izquierda) */}
        <path
          d="M 30 30 L 10 10 A 28 28 0 0 1 22 6 L 30 30 Z"
          fill={sections?.mesialOclusal ? '#1890ff' : 'transparent'}
          stroke="#e0e0e0"
          strokeWidth="0.8"
          className="tooth-section"
        />
        {sections?.mesialOclusal && (
          <circle cx="20" cy="15" r="1.5" fill="#003a8c" className="section-dot" />
        )}

        {/* Sección 2: Oclusal (Superior Centro) */}
        <path
          d="M 30 30 L 22 6 A 28 28 0 0 1 38 6 L 30 30 Z"
          fill={sections?.oclusal ? '#52c41a' : 'transparent'}
          stroke="#e0e0e0"
          strokeWidth="0.8"
          className="tooth-section"
        />
        {sections?.oclusal && (
          <circle cx="30" cy="12" r="1.5" fill="#135200" className="section-dot" />
        )}

        {/* Sección 3: Distal Oclusal (Superior Derecha) */}
        <path
          d="M 30 30 L 38 6 A 28 28 0 0 1 50 10 L 30 30 Z"
          fill={sections?.distalOclusal ? '#1890ff' : 'transparent'}
          stroke="#e0e0e0"
          strokeWidth="0.8"
          className="tooth-section"
        />
        {sections?.distalOclusal && (
          <circle cx="40" cy="15" r="1.5" fill="#003a8c" className="section-dot" />
        )}

        {/* Sección 4: Mesial (Centro Izquierda) */}
        <path
          d="M 30 30 L 10 10 A 28 28 0 0 0 10 50 L 30 30 Z"
          fill={sections?.mesial ? '#faad14' : 'transparent'}
          stroke="#e0e0e0"
          strokeWidth="0.8"
          className="tooth-section"
        />
        {sections?.mesial && (
          <circle cx="15" cy="30" r="1.5" fill="#ad6800" className="section-dot" />
        )}

        {/* Sección 5: Centro */}
        <circle
          cx="30"
          cy="30"
          r="8"
          fill={sections?.center ? '#ff4d4f' : 'transparent'}
          stroke="#e0e0e0"
          strokeWidth="0.8"
          className="tooth-section tooth-center"
        />
        {sections?.center && (
          <circle cx="30" cy="30" r="1.5" fill="#a8071a" className="section-dot" />
        )}

        {/* Sección 6: Distal (Centro Derecha) */}
        <path
          d="M 30 30 L 50 10 A 28 28 0 0 1 50 50 L 30 30 Z"
          fill={sections?.distal ? '#faad14' : 'transparent'}
          stroke="#e0e0e0"
          strokeWidth="0.8"
          className="tooth-section"
        />
        {sections?.distal && (
          <circle cx="45" cy="30" r="1.5" fill="#ad6800" className="section-dot" />
        )}

        {/* Sección 7: Mesial Cervical (Inferior Izquierda) */}
        <path
          d="M 30 30 L 10 50 A 28 28 0 0 0 22 54 L 30 30 Z"
          fill={sections?.mesialCervical ? '#722ed1' : 'transparent'}
          stroke="#e0e0e0"
          strokeWidth="0.8"
          className="tooth-section"
        />
        {sections?.mesialCervical && (
          <circle cx="20" cy="45" r="1.5" fill="#22075e" className="section-dot" />
        )}

        {/* Sección 8: Cervical (Inferior Centro) */}
        <path
          d="M 30 30 L 22 54 A 28 28 0 0 0 38 54 L 30 30 Z"
          fill={sections?.cervical ? '#13c2c2' : 'transparent'}
          stroke="#e0e0e0"
          strokeWidth="0.8"
          className="tooth-section"
        />
        {sections?.cervical && (
          <circle cx="30" cy="48" r="1.5" fill="#006d75" className="section-dot" />
        )}

        {/* Sección 9: Distal Cervical (Inferior Derecha) */}
        <path
          d="M 30 30 L 38 54 A 28 28 0 0 0 50 50 L 30 30 Z"
          fill={sections?.distalCervical ? '#722ed1' : 'transparent'}
          stroke="#e0e0e0"
          strokeWidth="0.8"
          className="tooth-section"
        />
        {sections?.distalCervical && (
          <circle cx="40" cy="45" r="1.5" fill="#22075e" className="section-dot" />
        )}
      </svg>

      {/* Número del diente */}
      <span className="tooth-number">{toothNumber}</span>
    </button>
  );
};
