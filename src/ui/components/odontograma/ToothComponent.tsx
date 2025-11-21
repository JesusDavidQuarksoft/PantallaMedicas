import React from 'react';
import './ToothComponent.css';

export interface ToothSections {
  vestibular: boolean;
  mesial: boolean;
  oclusal: boolean;
  distal: boolean;
  lingual: boolean;
}

interface ToothComponentProps {
  toothNumber: number;
  isSelected?: boolean;
  isActive?: boolean;
  sections?: ToothSections;
  onClick?: () => void;
  isLowerTooth?: boolean;
}

export const ToothComponent: React.FC<ToothComponentProps> = ({
  toothNumber,
  isSelected = false,
  isActive = false,
  sections,
  onClick,
  isLowerTooth = false,
}) => {
  const hasSections = sections && Object.values(sections).some(v => v);

  return (
    <button
      className={`tooth-component ${isSelected ? 'tooth-selected' : ''} ${isActive ? 'tooth-active' : ''} ${hasSections ? 'tooth-has-sections' : ''}`}
      onClick={onClick}
      title={`Diente ${toothNumber}`}
    >
      {/* SVG del diente con representación más precisa según diseño Figma */}
      <svg 
        className={`tooth-svg ${isLowerTooth ? 'tooth-svg-lower' : ''}`} 
        viewBox="0 0 40 52" 
        fill="none"
      >
        <defs>
          {/* Definir clipPaths para cada sección del diente */}
          {/* Sección Vestibular (frontal/superior) */}
          <clipPath id={`vestibular-${toothNumber}`}>
            <path d="M 20 4 L 28 12 L 20 20 L 12 12 Z" />
          </clipPath>
          {/* Sección Mesial (derecha) */}
          <clipPath id={`mesial-${toothNumber}`}>
            <path d="M 32 20 L 28 12 L 20 20 L 28 28 Z" />
          </clipPath>
          {/* Sección Oclusal (centro/masticatoria) */}
          <clipPath id={`oclusal-${toothNumber}`}>
            <circle cx="20" cy="26" r="7" />
          </clipPath>
          {/* Sección Distal (izquierda) */}
          <clipPath id={`distal-${toothNumber}`}>
            <path d="M 8 20 L 12 12 L 20 20 L 12 28 Z" />
          </clipPath>
          {/* Sección Lingual/Palatina (posterior/inferior) */}
          <clipPath id={`lingual-${toothNumber}`}>
            <path d="M 20 48 L 12 40 L 20 32 L 28 40 Z" />
          </clipPath>
        </defs>

        {/* Forma base del diente - diseño más anatómico */}
        <g>
          {/* Corona del diente */}
          <path 
            d="M 20 4 C 17 4 14 5.5 13 8 L 12 11 C 11.5 13 11 15 10.5 17 C 10 19 9.5 21 9.5 24 V 32 C 9.5 34 10 36 11.5 38 L 20 44 L 28.5 38 C 30 36 30.5 34 30.5 32 V 24 C 30.5 21 30 19 29.5 17 C 29 15 28.5 13 28 11 L 27 8 C 26 5.5 23 4 20 4 Z"
            fill="currentColor"
            fillOpacity="0.08"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Raíz del diente */}
          <path 
            d="M 13 44 C 14 46 16 48 18 49.5 C 18.5 49.8 19.5 50 20 50 C 20.5 50 21.5 49.8 22 49.5 C 24 48 26 46 27 44"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="currentColor"
            fillOpacity="0.05"
          />
        </g>

        {/* Secciones coloreadas si están seleccionadas */}
        {sections?.vestibular && (
          <rect 
            x="0" 
            y="0" 
            width="40" 
            height="52" 
            fill="#1890ff" 
            fillOpacity="0.7"
            clipPath={`url(#vestibular-${toothNumber})`}
          />
        )}
        {sections?.mesial && (
          <rect 
            x="0" 
            y="0" 
            width="40" 
            height="52" 
            fill="#52c41a" 
            fillOpacity="0.7"
            clipPath={`url(#mesial-${toothNumber})`}
          />
        )}
        {sections?.oclusal && (
          <rect 
            x="0" 
            y="0" 
            width="40" 
            height="52" 
            fill="#faad14" 
            fillOpacity="0.7"
            clipPath={`url(#oclusal-${toothNumber})`}
          />
        )}
        {sections?.distal && (
          <rect 
            x="0" 
            y="0" 
            width="40" 
            height="52" 
            fill="#f5222d" 
            fillOpacity="0.7"
            clipPath={`url(#distal-${toothNumber})`}
          />
        )}
        {sections?.lingual && (
          <rect 
            x="0" 
            y="0" 
            width="40" 
            height="52" 
            fill="#722ed1" 
            fillOpacity="0.7"
            clipPath={`url(#lingual-${toothNumber})`}
          />
        )}
      </svg>
      <span className="tooth-label">{toothNumber}</span>
    </button>
  );
};
