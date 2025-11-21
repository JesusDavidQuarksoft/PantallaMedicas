import { useState } from 'react';
import { Tabs } from '../components/Tabs';
import { Badge } from '../components/Badge';
import { Alert } from '../components/Alert';
import { HistoryRecordsList } from '../components/HistoryRecordsList';
import './EvaluacionPage.css';

interface HistoryRecord {
  id: string;
  fecha: string;
  creadoPor: string;
  personalSalud: string;
  regIdoneidad: string;
  historiaEnfermedad: string;
  editadoPor?: boolean;
}

export const EvaluacionPage = () => {
  const [historiaEnfermedad, setHistoriaEnfermedad] = useState('');
  const [showAlert, setShowAlert] = useState(false);
  const [alertType, setAlertType] = useState<'success' | 'error'>('success');
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [editingRecord, setEditingRecord] = useState<HistoryRecord | null>(null);

  const handleGuardar = () => {
    if (historiaEnfermedad.length > 10) {
      // Obtener registros existentes
      const storedRecords = localStorage.getItem('historiaEnfermedadRecords');
      const records: HistoryRecord[] = storedRecords ? JSON.parse(storedRecords) : [];

      // Crear o actualizar registro
      if (editingRecord) {
        // Actualizar registro existente
        const updatedRecords = records.map(record =>
          record.id === editingRecord.id
            ? {
                ...record,
                historiaEnfermedad,
                fecha: new Date().toISOString(),
                editadoPor: true,
              }
            : record
        );
        localStorage.setItem('historiaEnfermedadRecords', JSON.stringify(updatedRecords));
        setEditingRecord(null);
      } else {
        // Crear nuevo registro
        const newRecord: HistoryRecord = {
          id: `record-${Date.now()}`,
          fecha: new Date().toISOString(),
          creadoPor: 'Dr. Juan Pérez González',
          personalSalud: 'Méndez Hernández, Maria Antonela',
          regIdoneidad: '8045',
          historiaEnfermedad,
        };
        records.push(newRecord);
        localStorage.setItem('historiaEnfermedadRecords', JSON.stringify(records));
      }

      // Mostrar alerta de éxito
      setAlertType('success');
      setShowAlert(true);
      
      // Limpiar formulario
      setHistoriaEnfermedad('');
      
      // Refrescar lista
      setRefreshTrigger(prev => prev + 1);
    } else {
      // Guardado fallido
      setAlertType('error');
      setShowAlert(true);
    }
  };

  const handleEdit = (record: HistoryRecord) => {
    setHistoriaEnfermedad(record.historiaEnfermedad);
    setEditingRecord(record);
    // Scroll al formulario
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelar = () => {
    setHistoriaEnfermedad('');
    setEditingRecord(null);
  };

  // Contenido de la pestaña "Historia de la enfermedad"
  const historiaContent = (
    <div className="historia-content">
      {/* Información de triaje */}
      <div className="triaje-section">
        <h3 className="section-title">Información de triaje</h3>
        <div className="triaje-grid">
          <div className="triaje-item">
            <label>Motivo de consulta</label>
            <p>Dolor abdominal agudo</p>
          </div>
          <div className="triaje-item">
            <label>Tiempo de enfermedad</label>
            <p>2 horas</p>
          </div>
          <div className="triaje-item">
            <label>Signos vitales</label>
            <p>PA: 120/80 mmHg, FC: 85 lpm, FR: 18 rpm, T: 36.5°C</p>
          </div>
          <div className="triaje-item">
            <label>Antecedentes relevantes</label>
            <p>Ninguno</p>
          </div>
        </div>
      </div>

      {/* Historia de la enfermedad */}
      <div className="historia-section">
        <h3 className="section-title">
          {editingRecord ? 'Editar historia de la enfermedad' : 'Historia de la enfermedad'}
        </h3>
        {editingRecord && (
          <div style={{ 
            padding: '8px 12px', 
            backgroundColor: '#e6f4ff', 
            border: '1px solid #91caff',
            borderRadius: '6px',
            marginBottom: '12px',
            fontSize: '14px',
            color: '#0958d9'
          }}>
            📝 Editando registro del {new Date(editingRecord.fecha).toLocaleDateString('es-ES')}
          </div>
        )}
        <textarea
          className="historia-textarea"
          placeholder="Ingrese la historia de la enfermedad del paciente..."
          value={historiaEnfermedad}
          onChange={(e) => setHistoriaEnfermedad(e.target.value)}
          rows={8}
        />
      </div>

      {/* Botones de acción */}
      <div className="form-actions">
        <button 
          className="btn-secondary"
          onClick={handleCancelar}
        >
          Cancelar
        </button>
        <button 
          className="btn-primary"
          onClick={handleGuardar}
          disabled={historiaEnfermedad.trim().length === 0}
        >
          {editingRecord ? 'Actualizar' : 'Guardar'}
        </button>
      </div>

      {/* Lista de registros históricos */}
      <HistoryRecordsList onEdit={handleEdit} refreshTrigger={refreshTrigger} />
    </div>
  );

  // Definir las pestañas
  const tabItems = [
    {
      id: 'historia-enfermedad',
      label: 'Historia de la enfermedad',
      content: historiaContent,
    },
    {
      id: 'examen-fisico',
      label: 'Examen físico',
      content: <div className="tab-placeholder">Contenido de Examen físico</div>,
    },
    {
      id: 'diagnostico',
      label: 'Diagnóstico',
      content: <div className="tab-placeholder">Contenido de Diagnóstico</div>,
    },
    {
      id: 'tratamiento',
      label: 'Tratamiento',
      content: <div className="tab-placeholder">Contenido de Tratamiento</div>,
    },
    {
      id: 'examenes',
      label: 'Exámenes auxiliares',
      content: <div className="tab-placeholder">Contenido de Exámenes auxiliares</div>,
    },
    {
      id: 'evolucion',
      label: 'Evolución',
      content: <div className="tab-placeholder">Contenido de Evolución</div>,
    },
  ];

  return (
    <div className="evaluacion-page">
      {/* Alerta de guardado */}
      {showAlert && (
        <Alert
          type={alertType}
          title={alertType === 'success' ? 'Registro exitoso' : 'Error al guardar'}
          message={
            alertType === 'success'
              ? 'La enfermedad actual se ha guardado con éxito. Fecha: 03-03-2024\nPersonal de salud: Méndez Hernández, Maria Antonela\nReg. de idoneidad: 8045'
              : 'Error al guardar la historia de la enfermedad.\nEl texto debe contener al menos 10 caracteres.\nPor favor, ingrese información válida.'
          }
          onClose={() => setShowAlert(false)}
        />
      )}

      {/* Panel de Encabezado */}
      <div className="header-panel">
        <div className="header-grid">
          {/* Columna 1: Unidad ejecutora */}
          <div className="header-section">
            <h2 className="header-title">Unidad ejecutora</h2>
            <div className="info-grid">
              <div className="info-item">
                <label>Servicio</label>
                <p>Urgencias</p>
              </div>
              <div className="info-item">
                <label>Médico responsable</label>
                <p>Dr. Juan Pérez González</p>
              </div>
              <div className="info-item">
                <label>Fecha de atención</label>
                <p>16/11/2025 14:30</p>
              </div>
              <div className="info-item">
                <label>Número de historia clínica</label>
                <p>HC-2025-001234</p>
              </div>
            </div>
          </div>

          {/* Columna 2: Datos del paciente */}
          <div className="header-section">
            <h2 className="header-title">Datos del paciente</h2>
            <div className="info-grid">
              <div className="info-item">
                <label>Nombre completo</label>
                <p>María Isabel García Rodríguez</p>
              </div>
              <div className="info-item">
                <label>Edad / Sexo</label>
                <p>35 años / Femenino</p>
              </div>
              <div className="info-item">
                <label>Documento de identidad</label>
                <p>DNI: 12345678</p>
              </div>
              <div className="info-item">
                <label>Seguro</label>
                <p>SIS - Seguro Integral de Salud</p>
              </div>
            </div>

            {/* Badges de estado */}
            <div className="status-badges">
              <Badge color="gold" border={true}>
                Triaje Amarillo
              </Badge>
              <Badge color="green" border={true}>
                Estado: En atención
              </Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Panel de Contenido con Pestañas */}
      <div className="content-panel">
        <Tabs items={tabItems} defaultActiveKey="historia-enfermedad" />
      </div>
    </div>
  );
};
