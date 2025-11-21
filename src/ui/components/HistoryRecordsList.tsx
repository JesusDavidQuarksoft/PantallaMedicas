import { useState, useEffect } from 'react';
import { HistoryRecordCard } from './HistoryRecordCard';
import './HistoryRecordsList.css';

interface HistoryRecord {
  id: string;
  fecha: string;
  creadoPor: string;
  personalSalud: string;
  regIdoneidad: string;
  historiaEnfermedad: string;
  editadoPor?: boolean;
}

interface HistoryRecordsListProps {
  onEdit: (record: HistoryRecord) => void;
  refreshTrigger?: number;
}

export const HistoryRecordsList = ({ onEdit, refreshTrigger }: HistoryRecordsListProps) => {
  const [records, setRecords] = useState<HistoryRecord[]>([]);

  useEffect(() => {
    try {
      const storedRecords = localStorage.getItem('historiaEnfermedadRecords');
      if (storedRecords) {
        const parsedRecords = JSON.parse(storedRecords) as HistoryRecord[];
        // Ordenar por fecha descendente (más reciente primero)
        const sortedRecords = parsedRecords.sort((a, b) => 
          new Date(b.fecha).getTime() - new Date(a.fecha).getTime()
        );
        setRecords(sortedRecords);
      } else {
        setRecords([]);
      }
    } catch (error) {
      console.error('Error al cargar registros:', error);
      setRecords([]);
    }
  }, [refreshTrigger]);

  return (
    <div className="history-records-section">
      <h3 className="history-records-title">
        Historial de registros
      </h3>
      
      {records.length === 0 ? (
        <div className="history-records-empty">
          <div className="history-records-empty-icon">📋</div>
          <p>No hay registros guardados</p>
        </div>
      ) : (
        <div className="history-records-list">
          {records.map((record) => (
            <HistoryRecordCard 
              key={record.id} 
              record={record} 
              onEdit={onEdit}
            />
          ))}
        </div>
      )}
    </div>
  );
};
