import { useState } from 'react';
import './OdontogramaModal.css';
import { Alert } from '../common/Alert';
import { ProcedimientoModal } from './ProcedimientoModal';
import { CircularToothDiagramPanel } from './CircularToothDiagramPanel';
import { CircularToothComponent } from './CircularToothComponent';
import { ToothPreviewModal } from './ToothPreviewModal';
import type { ToothAction, ToothProcedure } from './types/toothActions';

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

interface OdontogramaModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: OdontogramaData) => void;
}

export const OdontogramaModal: React.FC<OdontogramaModalProps> = ({ isOpen, onClose, onSave }) => {
  const [bucodentalRecords, setBucodentalRecords] = useState<OdontogramaBucodentalRecord[]>([]);
  const [piezaDentalRecords, setPiezaDentalRecords] = useState<OdontogramaPiezaDentalRecord[]>([]);
  const [selectedTooth, setSelectedTooth] = useState<number | null>(null);
  const [selectedTeeth, setSelectedTeeth] = useState<Set<number>>(new Set());
  
  // Estado para las secciones de cada diente (ahora con 9 secciones circulares)
  const [toothSections, setToothSections] = useState<Map<number, CircularToothSection>>(new Map());
  
  // Estado para las acciones de cada diente
  const [toothActions, setToothActions] = useState<Map<number, ToothAction>>(new Map());
  
  // Estados para las alertas
  const [showAlert, setShowAlert] = useState(false);
  const [alertType, setAlertType] = useState<'success' | 'error'>('success');
  const [alertTitle, setAlertTitle] = useState('');
  const [alertMessage, setAlertMessage] = useState('');

  // Estados para el modal de procedimientos
  const [showProcedimientoModal, setShowProcedimientoModal] = useState(false);
  const [tipoProcedimiento, setTipoProcedimiento] = useState<'curativo' | 'no-curativo'>('no-curativo');

  // Estado para el panel de diagrama de diente
  const [showToothDiagramPanel, setShowToothDiagramPanel] = useState(false);

  // Estado para el modal de vista previa
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const [previewToothNumber, setPreviewToothNumber] = useState<number | null>(null);

  // Dientes permanentes (adultos) - Notación FDI según diseño de Figma
  // Cuadrante 1: Superior Derecho (18-11)
  // Cuadrante 2: Superior Izquierdo (21-28)
  // Cuadrante 3: Inferior Izquierdo (31-38)
  // Cuadrante 4: Inferior Derecho (41-48)
  const upperRightTeeth = [18, 17, 16, 15, 14, 13, 12, 11]; // Cuadrante 1
  const upperLeftTeeth = [21, 22, 23, 24, 25, 26, 27, 28]; // Cuadrante 2
  const lowerLeftTeeth = [31, 32, 33, 34, 35, 36, 37, 38]; // Cuadrante 3
  const lowerRightTeeth = [41, 42, 43, 44, 45, 46, 47, 48]; // Cuadrante 4

  // Dientes temporales (deciduos/de leche) - Notación FDI
  // Cuadrante 5: Superior Derecho (55-51)
  // Cuadrante 6: Superior Izquierdo (61-65)
  // Cuadrante 7: Inferior Izquierdo (71-75)
  // Cuadrante 8: Inferior Derecho (81-85)
  const upperRightTemporaryTeeth = [55, 54, 53, 52, 51]; // Cuadrante 5
  const upperLeftTemporaryTeeth = [61, 62, 63, 64, 65]; // Cuadrante 6
  const lowerLeftTemporaryTeeth = [71, 72, 73, 74, 75]; // Cuadrante 7
  const lowerRightTemporaryTeeth = [81, 82, 83, 84, 85]; // Cuadrante 8

  const handleToothClick = (toothNumber: number) => {
    setSelectedTooth(toothNumber);
    const newSelected = new Set(selectedTeeth);
    if (newSelected.has(toothNumber)) {
      newSelected.delete(toothNumber);
    } else {
      newSelected.add(toothNumber);
    }
    setSelectedTeeth(newSelected);

    // Si el diente tiene acciones registradas, mostrar modal de vista previa
    const action = toothActions.get(toothNumber);
    if (action && action.procedures.length > 0) {
      setPreviewToothNumber(toothNumber);
      setShowPreviewModal(true);
    }
  };

  const agregarRegistroBucodental = () => {
    setTipoProcedimiento('no-curativo');
    setShowProcedimientoModal(true);
  };

  const agregarRegistroPiezaDental = () => {
    setShowToothDiagramPanel(true);
  };

  const handleToothDiagramApply = (selectedSections: string[], option: string) => {
    if (!selectedTooth) {
      setAlertType('error');
      setAlertTitle('Error');
      setAlertMessage('Por favor selecciona un diente antes de aplicar las secciones.');
      setShowAlert(true);
      return;
    }

    // Convertir secciones seleccionadas a objeto CircularToothSection (9 secciones)
    const sectionsObj: CircularToothSection = {
      mesialOclusal: selectedSections.includes('Mesial Oclusal'),
      oclusal: selectedSections.includes('Oclusal'),
      distalOclusal: selectedSections.includes('Distal Oclusal'),
      mesial: selectedSections.includes('Mesial'),
      center: selectedSections.includes('Centro'),
      distal: selectedSections.includes('Distal'),
      mesialCervical: selectedSections.includes('Mesial Cervical'),
      cervical: selectedSections.includes('Cervical'),
      distalCervical: selectedSections.includes('Distal Cervical'),
    };

    // Guardar las secciones en el estado
    setToothSections(prev => {
      const newMap = new Map(prev);
      newMap.set(selectedTooth, sectionsObj);
      return newMap;
    });

    // Crear un procedimiento y agregarlo a las acciones del diente
    const newProcedure: ToothProcedure = {
      id: Date.now().toString(),
      nombre: option,
      diagnosticos: [],
      estado: 'no-ejecutado',
      fecha: new Date().toLocaleDateString('es-ES'),
      observaciones: `Secciones: ${selectedSections.join(', ')}`,
      tipo: 'curativo',
    };

    // Actualizar las acciones del diente
    setToothActions(prev => {
      const newMap = new Map(prev);
      const existingAction = newMap.get(selectedTooth);
      
      if (existingAction) {
        // Agregar el nuevo procedimiento a los existentes
        newMap.set(selectedTooth, {
          ...existingAction,
          procedures: [...existingAction.procedures, newProcedure],
          lastModified: new Date().toISOString(),
        });
      } else {
        // Crear una nueva acción para este diente
        newMap.set(selectedTooth, {
          toothNumber: selectedTooth,
          procedures: [newProcedure],
          lastModified: new Date().toISOString(),
        });
      }
      
      return newMap;
    });

    const nuevoRegistro: OdontogramaPiezaDentalRecord = {
      id: Date.now().toString(),
      localizacion: `Diente ${selectedTooth}`,
      procedimientoPreventivo: '',
      procedimientoCurativo: option,
      observaciones: `Secciones: ${selectedSections.join(', ')}`,
      estado: 'Pendiente',
    };
    setPiezaDentalRecords([...piezaDentalRecords, nuevoRegistro]);
    setShowToothDiagramPanel(false);
  };

  const handleProcedimientoExecute = (procedimiento: string, observaciones: string) => {
    if (tipoProcedimiento === 'no-curativo') {
      const nuevoRegistro: OdontogramaBucodentalRecord = {
        id: Date.now().toString(),
        localizacion: selectedTooth ? `Diente ${selectedTooth}` : '',
        procedimientoPreventivo: procedimiento,
        procedimientoCurativo: '',
        observaciones: observaciones,
        estado: 'Pendiente',
      };
      setBucodentalRecords([...bucodentalRecords, nuevoRegistro]);
    } else {
      const nuevoRegistro: OdontogramaPiezaDentalRecord = {
        id: Date.now().toString(),
        localizacion: selectedTooth ? `Diente ${selectedTooth}` : '',
        procedimientoPreventivo: '',
        procedimientoCurativo: procedimiento,
        observaciones: observaciones,
        estado: 'Pendiente',
      };
      setPiezaDentalRecords([...piezaDentalRecords, nuevoRegistro]);
    }
    setShowProcedimientoModal(false);
  };

  const eliminarRegistroBucodental = (id: string) => {
    setBucodentalRecords(bucodentalRecords.filter(r => r.id !== id));
  };

  const eliminarRegistroPiezaDental = (id: string) => {
    setPiezaDentalRecords(piezaDentalRecords.filter(r => r.id !== id));
  };

  const actualizarRegistroBucodental = (id: string, campo: keyof OdontogramaBucodentalRecord, valor: string) => {
    setBucodentalRecords(bucodentalRecords.map(r => 
      r.id === id ? { ...r, [campo]: valor } : r
    ));
  };

  const actualizarRegistroPiezaDental = (id: string, campo: keyof OdontogramaPiezaDentalRecord, valor: string) => {
    setPiezaDentalRecords(piezaDentalRecords.map(r => 
      r.id === id ? { ...r, [campo]: valor } : r
    ));
  };

  const handleSave = () => {
    try {
      // Validación básica
      if (bucodentalRecords.length === 0 && piezaDentalRecords.length === 0) {
        setAlertType('error');
        setAlertTitle('Error al guardar');
        setAlertMessage('Debe agregar al menos un registro antes de guardar.');
        setShowAlert(true);
        return;
      }

      onSave({
        bucodental: bucodentalRecords,
        piezaDental: piezaDentalRecords,
      });
      
      // Mostrar alerta de éxito
      setAlertType('success');
      setAlertTitle('Registro exitoso');
      setAlertMessage('El odontograma se ha guardado con éxito.');
      setShowAlert(true);
      
      // Cerrar el modal después de 2 segundos
      setTimeout(() => {
        onClose();
      }, 2000);
    } catch {
      // Mostrar alerta de error
      setAlertType('error');
      setAlertTitle('Error al guardar');
      setAlertMessage('El registro no pudo guardarse correctamente, por favor intente de nuevo.');
      setShowAlert(true);
    }
  };

  if (!isOpen) return null;

  return (
    <>
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal-container-large" onClick={(e) => e.stopPropagation()}>
          <div className="modal-header">
          <h2 className="modal-title">Registro de Odontograma</h2>
          <button className="modal-close" onClick={onClose}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M15 5L5 15M5 5L15 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

        <div className="modal-content-scroll">
          {/* Sección de Selección de Dientes */}
          <div className="tooth-selection-section">
            <div className="selection-controls">
              <div className="tooth-selector-group">
                <label className="tooth-selector-label">Número de diente</label>
                <select 
                  className="tooth-selector-input"
                  value={selectedTooth || ''}
                  onChange={(e) => setSelectedTooth(Number(e.target.value))}
                >
                  <option value="">Seleccionar diente</option>
                  <optgroup label="Dientes Permanentes">
                    <optgroup label="18-11 (Superior Derecho)">
                      {upperRightTeeth.map(tooth => (
                        <option key={tooth} value={tooth}>{tooth}</option>
                      ))}
                    </optgroup>
                    <optgroup label="21-28 (Superior Izquierdo)">
                      {upperLeftTeeth.map(tooth => (
                        <option key={tooth} value={tooth}>{tooth}</option>
                      ))}
                    </optgroup>
                    <optgroup label="31-38 (Inferior Izquierdo)">
                      {lowerLeftTeeth.map(tooth => (
                        <option key={tooth} value={tooth}>{tooth}</option>
                      ))}
                    </optgroup>
                    <optgroup label="41-48 (Inferior Derecho)">
                      {lowerRightTeeth.map(tooth => (
                        <option key={tooth} value={tooth}>{tooth}</option>
                      ))}
                    </optgroup>
                  </optgroup>
                  <optgroup label="Dientes Temporales">
                    <optgroup label="55-51 (Superior Derecho)">
                      {upperRightTemporaryTeeth.map(tooth => (
                        <option key={tooth} value={tooth}>{tooth}</option>
                      ))}
                    </optgroup>
                    <optgroup label="61-65 (Superior Izquierdo)">
                      {upperLeftTemporaryTeeth.map(tooth => (
                        <option key={tooth} value={tooth}>{tooth}</option>
                      ))}
                    </optgroup>
                    <optgroup label="71-75 (Inferior Izquierdo)">
                      {lowerLeftTemporaryTeeth.map(tooth => (
                        <option key={tooth} value={tooth}>{tooth}</option>
                      ))}
                    </optgroup>
                    <optgroup label="81-85 (Inferior Derecho)">
                      {lowerRightTemporaryTeeth.map(tooth => (
                        <option key={tooth} value={tooth}>{tooth}</option>
                      ))}
                    </optgroup>
                  </optgroup>
                </select>
              </div>

              <div className="action-buttons-container">
                <button className="btn-action-primary" onClick={agregarRegistroBucodental}>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M8 3.33334V12.6667M3.33334 8H12.6667" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  Agregar actividad bucodental
                </button>
                <button className="btn-action-primary" onClick={agregarRegistroPiezaDental}>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M8 3.33334V12.6667M3.33334 8H12.6667" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  Agregar diente supernumerario
                </button>
              </div>
            </div>

            {/* Odontograma Visual Interactivo - Diseño Circular con 9 Secciones según Figma */}
            <div className="odontogram-chart">
              <h3 className="chart-title">Odontograma - Diseño Circular</h3>
              
              {/* Dientes Permanentes */}
              <div className="teeth-section">
                <div className="teeth-section-label">Dientes Permanentes</div>
                <div className="teeth-quadrants">
                  <div className="quadrant-row">
                    {/* Cuadrante 1: Superior Derecho (18-11) */}
                    <div className="quadrant">
                      <div className="quadrant-label-top">18 - 11</div>
                      <div className="teeth-container">
                        {upperRightTeeth.map((tooth) => (
                          <CircularToothComponent
                            key={tooth}
                            toothNumber={tooth}
                            isSelected={selectedTeeth.has(tooth)}
                            isActive={selectedTooth === tooth}
                            sections={toothSections.get(tooth)}
                            toothAction={toothActions.get(tooth)}
                            onClick={() => handleToothClick(tooth)}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Cuadrante 2: Superior Izquierdo (21-28) */}
                    <div className="quadrant">
                      <div className="quadrant-label-top">21 - 28</div>
                      <div className="teeth-container">
                        {upperLeftTeeth.map((tooth) => (
                          <CircularToothComponent
                            key={tooth}
                            toothNumber={tooth}
                            isSelected={selectedTeeth.has(tooth)}
                            isActive={selectedTooth === tooth}
                            sections={toothSections.get(tooth)}
                            toothAction={toothActions.get(tooth)}
                            onClick={() => handleToothClick(tooth)}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="quadrant-divider"></div>

                  {/* Dientes Inferiores */}
                  <div className="quadrant-row">
                    {/* Cuadrante 4: Inferior Derecho (41-48) */}
                    <div className="quadrant">
                      <div className="teeth-container">
                        {lowerRightTeeth.map((tooth) => (
                          <CircularToothComponent
                            key={tooth}
                            toothNumber={tooth}
                            isSelected={selectedTeeth.has(tooth)}
                            isActive={selectedTooth === tooth}
                            sections={toothSections.get(tooth)}
                            toothAction={toothActions.get(tooth)}
                            onClick={() => handleToothClick(tooth)}
                          />
                        ))}
                      </div>
                      <div className="quadrant-label-bottom">48 - 41</div>
                    </div>

                    {/* Cuadrante 3: Inferior Izquierdo (31-38) */}
                    <div className="quadrant">
                      <div className="teeth-container">
                        {lowerLeftTeeth.map((tooth) => (
                          <CircularToothComponent
                            key={tooth}
                            toothNumber={tooth}
                            isSelected={selectedTeeth.has(tooth)}
                            isActive={selectedTooth === tooth}
                            sections={toothSections.get(tooth)}
                            toothAction={toothActions.get(tooth)}
                            onClick={() => handleToothClick(tooth)}
                          />
                        ))}
                      </div>
                      <div className="quadrant-label-bottom">31 - 38</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Dientes Temporales (Deciduos) */}
              <div className="teeth-section">
                <div className="teeth-section-label">Dientes Temporales (Deciduos)</div>
                <div className="teeth-quadrants">
                  <div className="quadrant-row">
                    {/* Cuadrante 5: Superior Derecho (55-51) */}
                    <div className="quadrant">
                      <div className="quadrant-label-top">55 - 51</div>
                      <div className="teeth-container teeth-container-temporary">
                        {upperRightTemporaryTeeth.map((tooth) => (
                          <CircularToothComponent
                            key={tooth}
                            toothNumber={tooth}
                            isSelected={selectedTeeth.has(tooth)}
                            isActive={selectedTooth === tooth}
                            sections={toothSections.get(tooth)}
                            toothAction={toothActions.get(tooth)}
                            onClick={() => handleToothClick(tooth)}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Cuadrante 6: Superior Izquierdo (61-65) */}
                    <div className="quadrant">
                      <div className="quadrant-label-top">61 - 65</div>
                      <div className="teeth-container teeth-container-temporary">
                        {upperLeftTemporaryTeeth.map((tooth) => (
                          <CircularToothComponent
                            key={tooth}
                            toothNumber={tooth}
                            isSelected={selectedTeeth.has(tooth)}
                            isActive={selectedTooth === tooth}
                            sections={toothSections.get(tooth)}
                            toothAction={toothActions.get(tooth)}
                            onClick={() => handleToothClick(tooth)}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="quadrant-divider"></div>

                  {/* Dientes Inferiores Temporales */}
                  <div className="quadrant-row">
                    {/* Cuadrante 8: Inferior Derecho (81-85) */}
                    <div className="quadrant">
                      <div className="teeth-container teeth-container-temporary">
                        {lowerRightTemporaryTeeth.map((tooth) => (
                          <CircularToothComponent
                            key={tooth}
                            toothNumber={tooth}
                            isSelected={selectedTeeth.has(tooth)}
                            isActive={selectedTooth === tooth}
                            sections={toothSections.get(tooth)}
                            toothAction={toothActions.get(tooth)}
                            onClick={() => handleToothClick(tooth)}
                          />
                        ))}
                      </div>
                      <div className="quadrant-label-bottom">85 - 81</div>
                    </div>

                    {/* Cuadrante 7: Inferior Izquierdo (71-75) */}
                    <div className="quadrant">
                      <div className="teeth-container teeth-container-temporary">
                        {lowerLeftTemporaryTeeth.map((tooth) => (
                          <CircularToothComponent
                            key={tooth}
                            toothNumber={tooth}
                            isSelected={selectedTeeth.has(tooth)}
                            isActive={selectedTooth === tooth}
                            sections={toothSections.get(tooth)}
                            toothAction={toothActions.get(tooth)}
                            onClick={() => handleToothClick(tooth)}
                          />
                        ))}
                      </div>
                      <div className="quadrant-label-bottom">71 - 75</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Información de selección */}
              {(selectedTooth || selectedTeeth.size > 0) && (
                <div className="selection-summary">
                  {selectedTooth && (
                    <div className="summary-item">
                      <span className="summary-label">Diente activo:</span>
                      <span className="summary-value">{selectedTooth}</span>
                    </div>
                  )}
                  {selectedTeeth.size > 0 && (
                    <div className="summary-item">
                      <span className="summary-label">Dientes seleccionados:</span>
                      <span className="summary-value">{Array.from(selectedTeeth).sort((a, b) => a - b).join(', ')}</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Separador */}
          <div className="main-divider"></div>

          {/* Tabla de Odontograma Bucodental */}
          <div className="odontograma-section">
            <div className="section-header">
              <h3 className="section-title-modal">Odontograma Bucodental</h3>
            </div>

            <div className="table-wrapper-modal">
              <table className="modal-table">
                <thead>
                  <tr>
                    <th>Localización</th>
                    <th>Procedimiento Preventivo</th>
                    <th>Procedimiento Curativo</th>
                    <th>Observaciones</th>
                    <th>Estado</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {bucodentalRecords.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="empty-state-modal">
                        <div className="empty-content-modal">
                          <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                            <path d="M24 44C35.0457 44 44 35.0457 44 24C44 12.9543 35.0457 4 24 4C12.9543 4 4 12.9543 4 24C4 35.0457 12.9543 44 24 44Z" stroke="#D9D9D9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            <path d="M24 16V24" stroke="#D9D9D9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            <path d="M24 32H24.02" stroke="#D9D9D9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                          <p>No hay registros de odontograma bucodental</p>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    bucodentalRecords.map((record) => (
                      <tr key={record.id}>
                        <td>
                          <input
                            type="text"
                            className="table-input"
                            placeholder="Ej: Cuadrante superior derecho"
                            value={record.localizacion}
                            onChange={(e) => actualizarRegistroBucodental(record.id, 'localizacion', e.target.value)}
                          />
                        </td>
                        <td>
                          <input
                            type="text"
                            className="table-input"
                            placeholder="Ej: Limpieza dental"
                            value={record.procedimientoPreventivo}
                            onChange={(e) => actualizarRegistroBucodental(record.id, 'procedimientoPreventivo', e.target.value)}
                          />
                        </td>
                        <td>
                          <input
                            type="text"
                            className="table-input"
                            placeholder="Ej: Obturación"
                            value={record.procedimientoCurativo}
                            onChange={(e) => actualizarRegistroBucodental(record.id, 'procedimientoCurativo', e.target.value)}
                          />
                        </td>
                        <td>
                          <input
                            type="text"
                            className="table-input"
                            placeholder="Observaciones adicionales"
                            value={record.observaciones}
                            onChange={(e) => actualizarRegistroBucodental(record.id, 'observaciones', e.target.value)}
                          />
                        </td>
                        <td>
                          <select
                            className="table-select"
                            value={record.estado}
                            onChange={(e) => actualizarRegistroBucodental(record.id, 'estado', e.target.value as 'Completado' | 'En proceso' | 'Pendiente')}
                          >
                            <option value="Pendiente">Pendiente</option>
                            <option value="En proceso">En proceso</option>
                            <option value="Completado">Completado</option>
                          </select>
                        </td>
                        <td>
                          <button
                            className="btn-delete-row"
                            onClick={() => eliminarRegistroBucodental(record.id)}
                            title="Eliminar"
                          >
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                              <path d="M2 4H3.33333H14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                              <path d="M5.33334 4V2.66667C5.33334 2.31305 5.47381 1.97391 5.72386 1.72386C5.97391 1.47381 6.31305 1.33334 6.66668 1.33334H9.33334C9.68697 1.33334 10.0261 1.47381 10.2762 1.72386C10.5262 1.97391 10.6667 2.31305 10.6667 2.66667V4M12.6667 4V13.3333C12.6667 13.687 12.5262 14.0261 12.2762 14.2761C12.0261 14.5262 11.687 14.6667 11.3333 14.6667H4.66668C4.31305 14.6667 3.97391 14.5262 3.72386 14.2761C3.47381 14.0261 3.33334 13.687 3.33334 13.3333V4H12.6667Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Separador */}
          <div className="section-divider"></div>

          {/* Tabla de Odontograma por Pieza Dental */}
          <div className="odontograma-section">
            <div className="section-header">
              <h3 className="section-title-modal">Odontograma por Pieza Dental</h3>
            </div>

            <div className="table-wrapper-modal">
              <table className="modal-table">
                <thead>
                  <tr>
                    <th>Localización</th>
                    <th>Procedimiento Preventivo</th>
                    <th>Procedimiento Curativo</th>
                    <th>Observaciones</th>
                    <th>Estado</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {piezaDentalRecords.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="empty-state-modal">
                        <div className="empty-content-modal">
                          <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                            <path d="M24 44C35.0457 44 44 35.0457 44 24C44 12.9543 35.0457 4 24 4C12.9543 4 4 12.9543 4 24C4 35.0457 12.9543 44 24 44Z" stroke="#D9D9D9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            <path d="M24 16V24" stroke="#D9D9D9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            <path d="M24 32H24.02" stroke="#D9D9D9" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          </svg>
                          <p>No hay registros de odontograma por pieza dental</p>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    piezaDentalRecords.map((record) => (
                      <tr key={record.id}>
                        <td>
                          <input
                            type="text"
                            className="table-input"
                            placeholder="Ej: Pieza dental 18"
                            value={record.localizacion}
                            onChange={(e) => actualizarRegistroPiezaDental(record.id, 'localizacion', e.target.value)}
                          />
                        </td>
                        <td>
                          <input
                            type="text"
                            className="table-input"
                            placeholder="Ej: Sellante"
                            value={record.procedimientoPreventivo}
                            onChange={(e) => actualizarRegistroPiezaDental(record.id, 'procedimientoPreventivo', e.target.value)}
                          />
                        </td>
                        <td>
                          <input
                            type="text"
                            className="table-input"
                            placeholder="Ej: Endodoncia"
                            value={record.procedimientoCurativo}
                            onChange={(e) => actualizarRegistroPiezaDental(record.id, 'procedimientoCurativo', e.target.value)}
                          />
                        </td>
                        <td>
                          <input
                            type="text"
                            className="table-input"
                            placeholder="Observaciones adicionales"
                            value={record.observaciones}
                            onChange={(e) => actualizarRegistroPiezaDental(record.id, 'observaciones', e.target.value)}
                          />
                        </td>
                        <td>
                          <select
                            className="table-select"
                            value={record.estado}
                            onChange={(e) => actualizarRegistroPiezaDental(record.id, 'estado', e.target.value as 'Completado' | 'En proceso' | 'Pendiente')}
                          >
                            <option value="Pendiente">Pendiente</option>
                            <option value="En proceso">En proceso</option>
                            <option value="Completado">Completado</option>
                          </select>
                        </td>
                        <td>
                          <button
                            className="btn-delete-row"
                            onClick={() => eliminarRegistroPiezaDental(record.id)}
                            title="Eliminar"
                          >
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                              <path d="M2 4H3.33333H14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                              <path d="M5.33334 4V2.66667C5.33334 2.31305 5.47381 1.97391 5.72386 1.72386C5.97391 1.47381 6.31305 1.33334 6.66668 1.33334H9.33334C9.68697 1.33334 10.0261 1.47381 10.2762 1.72386C10.5262 1.97391 10.6667 2.31305 10.6667 2.66667V4M12.6667 4V13.3333C12.6667 13.687 12.5262 14.0261 12.2762 14.2761C12.0261 14.5262 11.687 14.6667 11.3333 14.6667H4.66668C4.31305 14.6667 3.97391 14.5262 3.72386 14.2761C3.47381 14.0261 3.33334 13.687 3.33334 13.3333V4H12.6667Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Footer con botones */}
        <div className="modal-footer">
          <button className="btn-cancel" onClick={onClose}>
            Cancelar
          </button>
          <button className="btn-save" onClick={handleSave}>
            Guardar
          </button>
        </div>
      </div>
    </div>

      {/* Alerta de éxito/error */}
      <Alert
        type={alertType}
        title={alertTitle}
        message={alertMessage}
        visible={showAlert}
        onClose={() => setShowAlert(false)}
        autoClose={true}
        autoCloseDuration={5000}
      />

      {/* Modal de procedimientos */}
      <ProcedimientoModal
        isOpen={showProcedimientoModal}
        onClose={() => setShowProcedimientoModal(false)}
        onExecute={handleProcedimientoExecute}
        tipo={tipoProcedimiento}
      />

      {/* Panel de diagrama de diente circular con 9 secciones */}
      <CircularToothDiagramPanel
        isOpen={showToothDiagramPanel}
        onClose={() => setShowToothDiagramPanel(false)}
        onApply={handleToothDiagramApply}
      />

      {/* Modal de vista previa para dientes con acciones */}
      {previewToothNumber !== null && (
        <ToothPreviewModal
          isOpen={showPreviewModal}
          onClose={() => {
            setShowPreviewModal(false);
            setPreviewToothNumber(null);
          }}
          onEdit={() => {
            setShowPreviewModal(false);
            setShowToothDiagramPanel(true);
          }}
          toothNumber={previewToothNumber}
          procedures={toothActions.get(previewToothNumber)?.procedures || []}
        />
      )}
    </>
  );
};
