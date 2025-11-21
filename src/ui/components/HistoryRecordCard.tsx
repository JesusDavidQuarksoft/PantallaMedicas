import './HistoryRecordCard.css';

interface HistoryRecord {
  id: string;
  fecha: string;
  creadoPor: string;
  personalSalud: string;
  regIdoneidad: string;
  historiaEnfermedad: string;
  editadoPor?: boolean;
}

interface HistoryRecordCardProps {
  record: HistoryRecord;
  onEdit: (record: HistoryRecord) => void;
}

export const HistoryRecordCard = ({ record, onEdit }: HistoryRecordCardProps) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  };

  return (
    <div className="history-card">
      <div className="history-card-top">
        <div className="history-card-info">
          <div className="history-card-field">
            <div className="history-card-label">Fecha</div>
            <div className="history-card-value">{formatDate(record.fecha)}</div>
          </div>

          <div className="history-card-field">
            <div className="history-card-label">
              {record.editadoPor ? 'Editado por' : 'Creado por'}
            </div>
            <div className="history-card-value">{record.creadoPor}</div>
          </div>

          <div className="history-card-field">
            <div className="history-card-label">Personal de salud</div>
            <div className="history-card-value">{record.personalSalud}</div>
          </div>

          <div className="history-card-field">
            <div className="history-card-label">Reg. de idoneidad</div>
            <div className="history-card-value">{record.regIdoneidad}</div>
          </div>
        </div>

        <button 
          className="history-card-edit-btn"
          onClick={() => onEdit(record)}
          title="Editar registro"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
            <path d="M12.854 2.854a.5.5 0 0 0-.708 0L3.5 11.5V14h2.5l8.646-8.646a.5.5 0 0 0 0-.708l-2-2zM11.5 2L14 4.5 5.5 13H3v-2.5L11.5 2z"/>
          </svg>
        </button>
      </div>

      {record.historiaEnfermedad && (
        <div className="history-card-content">
          <div className="history-card-content-label">
            Historia de la enfermedad
          </div>
          <div className="history-card-content-text">
            {record.historiaEnfermedad}
          </div>
        </div>
      )}
    </div>
  );
};
