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
      {/* SVG del diente con secciones coloreadas */}
      <svg 
        className={`tooth-svg ${isLowerTooth ? 'tooth-svg-lower' : ''}`} 
        viewBox="0 0 32 44" 
        fill="none"
      >
        <defs>
          {/* Definir patrones para cada sección */}
          <clipPath id={`vestibular-${toothNumber}`}>
            <path d="M 16 2 L 23 10 L 16 18 L 9 10 Z" />
          </clipPath>
          <clipPath id={`mesial-${toothNumber}`}>
            <path d="M 28 16 L 23 10 L 16 18 L 23 26 Z" />
          </clipPath>
          <clipPath id={`oclusal-${toothNumber}`}>
            <circle cx="16" cy="22" r="6" />
          </clipPath>
          <clipPath id={`distal-${toothNumber}`}>
            <path d="M 4 16 L 9 10 L 16 18 L 9 26 Z" />
          </clipPath>
          <clipPath id={`lingual-${toothNumber}`}>
            <path d="M 16 42 L 9 34 L 16 26 L 23 34 Z" />
          </clipPath>
        </defs>

        {/* Forma base del diente */}
        <path 
          d="M16 2C13 2 10 4 10 7V11C10 13 9 15 8.5 17C8 19 7.5 21 7.5 23V36C7.5 39 9 42 12 42C13.5 42 14.5 41 16 38.5C17.5 41 18.5 42 20 42C23 42 24.5 39 24.5 36V23C24.5 21 24 19 23.5 17C23 15 22 13 22 11V7C22 4 19 2 16 2Z"
          fill="currentColor"
          fillOpacity="0.08"
          stroke="currentColor"
          strokeWidth="1.5"
        />

        {/* Secciones coloreadas si están seleccionadas */}
        {sections?.vestibular && (
          <rect 
            x="0" 
            y="0" 
            width="32" 
            height="44" 
            fill="#1890ff" 
            fillOpacity="0.6"
            clipPath={`url(#vestibular-${toothNumber})`}
          />
        )}
        {sections?.mesial && (
          <rect 
            x="0" 
            y="0" 
            width="32" 
            height="44" 
            fill="#52c41a" 
            fillOpacity="0.6"
            clipPath={`url(#mesial-${toothNumber})`}
          />
        )}
        {sections?.oclusal && (
          <rect 
            x="0" 
            y="0" 
            width="32" 
            height="44" 
            fill="#faad14" 
            fillOpacity="0.6"
            clipPath={`url(#oclusal-${toothNumber})`}
          />
        )}
        {sections?.distal && (
          <rect 
            x="0" 
            y="0" 
            width="32" 
            height="44" 
            fill="#f5222d" 
            fillOpacity="0.6"
            clipPath={`url(#distal-${toothNumber})`}
          />
        )}
        {sections?.lingual && (
          <rect 
            x="0" 
            y="0" 
            width="32" 
            height="44" 
            fill="#722ed1" 
            fillOpacity="0.6"
            clipPath={`url(#lingual-${toothNumber})`}
          />
        )}
      </svg>
      <span className="tooth-label">{toothNumber}</span>
    </button>
  );
};
