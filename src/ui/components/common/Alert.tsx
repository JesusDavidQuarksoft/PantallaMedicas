import React, { useEffect } from 'react';
import './Alert.css';

interface AlertProps {
  type: 'success' | 'error';
  title: string;
  message: string;
  visible: boolean;
  onClose: () => void;
  autoClose?: boolean;
  autoCloseDuration?: number;
}

export const Alert: React.FC<AlertProps> = ({
  type,
  title,
  message,
  visible,
  onClose,
  autoClose = true,
  autoCloseDuration = 5000,
}) => {
  useEffect(() => {
    if (visible && autoClose) {
      const timer = setTimeout(() => {
        onClose();
      }, autoCloseDuration);
      return () => clearTimeout(timer);
    }
  }, [visible, autoClose, autoCloseDuration, onClose]);

  if (!visible) return null;

  const iconColor = type === 'success' ? '#52C41A' : '#FF4D4F';
  const progressColor = type === 'success' ? '#52C41A' : '#FF4D4F';

  return (
    <div className="alert-overlay">
      <div className="alert-container">
        {/* Icono */}
        <div className="alert-icon">
          {type === 'success' ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="9" fill={iconColor} />
              <path
                d="M8.5 12L11 14.5L15.5 9.5"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="9" fill={iconColor} />
              <path
                d="M15 9L9 15M9 9L15 15"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </div>

        {/* Contenido de texto */}
        <div className="alert-content">
          <div className="alert-title">{title}</div>
          <div className="alert-message">{message}</div>
        </div>

        {/* Botón de cerrar */}
        <button className="alert-close-button" onClick={onClose}>
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            <path
              d="M16 6L6 16M6 6L16 16"
              stroke="rgba(0, 0, 0, 0.45)"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        {/* Barra de progreso inferior */}
        <div className="alert-progress-bar">
          <div className="alert-progress-blur" style={{ backgroundColor: progressColor }}></div>
          <div className="alert-progress-solid" style={{ backgroundColor: progressColor }}></div>
        </div>
      </div>
    </div>
  );
};
