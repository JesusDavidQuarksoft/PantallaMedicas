import { useState } from 'react';
import { Badge } from '../Badge';
import { OdontogramaModal } from './OdontogramaModal';
import './OdontogramaTable.css';

interface OdontogramaRecord {
  id: string;
  fechaCreacion: string;
  profesionalCreador: string;
  ultimaActualizacion: string;
  ultimoProfesional: string;
  estado: 'Completado' | 'En proceso' | 'Pendiente';
}

interface OdontogramaBucodentalRecord {
  id: string;
  localizacion: string;
  procedimientoPreventivo: string;
  procedimientoCurativo: string;
  observaciones: string;
  estado: 'Completado' | 'En proceso' | 'Pendiente';
}

interface OdontogramaPiezaDentalRecord {
  id: string;
  localizacion: string;
  procedimientoPreventivo: string;
  procedimientoCurativo: string;
  observaciones: string;
  estado: 'Completado' | 'En proceso' | 'Pendiente';
}

interface OdontogramaData {
  bucodental: OdontogramaBucodentalRecord[];
  piezaDental: OdontogramaPiezaDentalRecord[];
}

export const OdontogramaTable: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Datos de ejemplo
  const records: OdontogramaRecord[] = [
    {
      id: '1',
      fechaCreacion: '15/11/2024 10:30',
      profesionalCreador: 'Dr. Juan Pérez González',
      ultimaActualizacion: '15/11/2024 14:20',
      ultimoProfesional: 'Dr. Juan Pérez González',
      estado: 'Completado',
    },
    {
      id: '2',
      fechaCreacion: '10/11/2024 09:15',
      profesionalCreador: 'Dra. María López Sánchez',
      ultimaActualizacion: '12/11/2024 11:45',
      ultimoProfesional: 'Dr. Carlos Ramírez',
      estado: 'En proceso',
    },
    {
      id: '3',
      fechaCreacion: '05/11/2024 15:00',
      profesionalCreador: 'Dr. Pedro Martínez',
      ultimaActualizacion: '05/11/2024 15:00',
      ultimoProfesional: 'Dr. Pedro Martínez',
      estado: 'Pendiente',
    },
  ];

  const filteredRecords = records.filter(record =>
    record.profesionalCreador.toLowerCase().includes(searchTerm.toLowerCase()) ||
    record.ultimoProfesional.toLowerCase().includes(searchTerm.toLowerCase()) ||
    record.estado.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getEstadoBadgeType = (estado: string): 'success' | 'warning' | 'default' => {
    switch (estado) {
      case 'Completado': return 'success';
      case 'En proceso': return 'warning';
      default: return 'default';
    }
  };

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleSaveOdontograma = (data: OdontogramaData) => {
    console.log('Datos del odontograma guardados:', data);
    // Aquí se implementaría la lógica para guardar el registro
  };

  return (
    <>
      <div className="odontograma-table-container">
      <div className="table-header">
        <h3 className="table-title">Registros de Odontograma</h3>
        <div className="table-actions">
          <div className="search-box">
            <svg className="search-icon" width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M7.33333 12.6667C10.2789 12.6667 12.6667 10.2789 12.6667 7.33333C12.6667 4.38781 10.2789 2 7.33333 2C4.38781 2 2 4.38781 2 7.33333C2 10.2789 4.38781 12.6667 7.33333 12.6667Z" stroke="#8C8C8C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M14 14L11.1 11.1" stroke="#8C8C8C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <input
              type="text"
              className="search-input"
              placeholder="Buscar registros..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="btn-agregar" onClick={handleOpenModal}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M8 3.33334V12.6667" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M3.33334 8H12.6667" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Agregar
          </button>
        </div>
      </div>

      <div className="table-wrapper">
        <table className="odontograma-table">
          <thead>
            <tr>
              <th>Fecha de Creación</th>
              <th>Profesional Creador del Registro</th>
              <th>Última Fecha de Actualización</th>
              <th>Último Profesional en Actualizar</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filteredRecords.length === 0 ? (
              <tr>
                <td colSpan={6} className="empty-state">
                  <div className="empty-content">
                    <svg width="64" height="64" viewBox="0 0 64 64" fill="none">
                      <path d="M32 58.6667C46.7276 58.6667 58.6667 46.7276 58.6667 32C58.6667 17.2724 46.7276 5.33334 32 5.33334C17.2724 5.33334 5.33334 17.2724 5.33334 32C5.33334 46.7276 17.2724 58.6667 32 58.6667Z" stroke="#D9D9D9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M32 21.3333V32" stroke="#D9D9D9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M32 42.6667H32.0267" stroke="#D9D9D9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    <p>No se encontraron registros</p>
                  </div>
                </td>
              </tr>
            ) : (
              filteredRecords.map((record) => (
                <tr key={record.id}>
                  <td>{record.fechaCreacion}</td>
                  <td>{record.profesionalCreador}</td>
                  <td>{record.ultimaActualizacion}</td>
                  <td>{record.ultimoProfesional}</td>
                  <td>
                    <Badge text={record.estado} type={getEstadoBadgeType(record.estado)} />
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button className="btn-action btn-view" title="Ver">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                          <path d="M1 8C1 8 3.54545 3 8 3C12.4545 3 15 8 15 8C15 8 12.4545 13 8 13C3.54545 13 1 8 1 8Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                          <path d="M8 10C9.10457 10 10 9.10457 10 8C10 6.89543 9.10457 6 8 6C6.89543 6 6 6.89543 6 8C6 9.10457 6.89543 10 8 10Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </button>
                      <button className="btn-action btn-edit" title="Editar">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                          <path d="M11.3334 2.00004C11.5084 1.82494 11.7164 1.68605 11.9451 1.59129C12.1738 1.49653 12.4189 1.44775 12.6667 1.44775C12.9145 1.44775 13.1596 1.49653 13.3883 1.59129C13.617 1.68605 13.825 1.82494 14 2.00004C14.1751 2.17513 14.314 2.38311 14.4088 2.61182C14.5035 2.84053 14.5523 3.08564 14.5523 3.33337C14.5523 3.58111 14.5035 3.82622 14.4088 4.05493C14.314 4.28364 14.1751 4.49162 14 4.66671L5.00001 13.6667L1.33334 14.6667L2.33334 11L11.3334 2.00004Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </button>
                      <button className="btn-action btn-delete" title="Eliminar">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                          <path d="M2 4H3.33333H14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                          <path d="M5.33334 4V2.66667C5.33334 2.31305 5.47381 1.97391 5.72386 1.72386C5.97391 1.47381 6.31305 1.33334 6.66668 1.33334H9.33334C9.68697 1.33334 10.0261 1.47381 10.2762 1.72386C10.5262 1.97391 10.6667 2.31305 10.6667 2.66667V4M12.6667 4V13.3333C12.6667 13.687 12.5262 14.0261 12.2762 14.2761C12.0261 14.5262 11.687 14.6667 11.3333 14.6667H4.66668C4.31305 14.6667 3.97391 14.5262 3.72386 14.2761C3.47381 14.0261 3.33334 13.687 3.33334 13.3333V4H12.6667Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      
      <OdontogramaModal 
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSave={handleSaveOdontograma}
      />
    </div>
    </>
  );
};
