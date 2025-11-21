// types/toothActions.ts - Tipos para acciones y diagnósticos de dientes

export interface ToothDiagnosis {
  name: string;
  symbol: string;
  sections: string[]; // Secciones del diente donde se aplica
  color?: string; // Color para visualización
}

export interface ToothProcedure {
  id: string;
  nombre: string;
  diagnosticos: ToothDiagnosis[];
  estado: 'ejecutado' | 'no-ejecutado';
  fecha?: string;
  observaciones?: string;
  tipo: 'preventivo' | 'curativo'; // Tipo de procedimiento
}

export interface ToothAction {
  toothNumber: number;
  procedures: ToothProcedure[];
  lastModified?: string;
}

// Mapeo de diagnósticos con sus símbolos según Figma node-id=16047-680788
export const diagnosisSymbolMap: Record<string, string> = {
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

// Opciones de diagnóstico disponibles para seleccionar
export const availableDiagnoses: string[] = [
  'Mancha blanca',
  'Mancha blanca cavitada',
  'Surco profundo',
  'Mancha blanca remineralizada',
  'Caries insipiente',
  'Caries incipiente dentina',
  'Surco remineralizado',
  'Sellante aceptable',
  'Sellante no aceptable',
  'Caries localizada',
  'Caries cervical',
  'Restauración aceptable',
  'Restauración no aceptable',
  'Corona completa buen estado',
  'Corona mal estado',
  'Endodoncia finalizada',
  'Instrumentación conductos',
  'Extracción seriada',
  'Restauración temporal',
  'Fractura derecha',
  'Fractura izquierda',
  'Restauraciones cervicales',
  'Pieza ausente',
  'Surco profundo caries dentinaria',
  'Extracción indicada',
];

// Categorías de diagnósticos para organización
export const diagnosisCategories: Record<string, string[]> = {
  Manchas: ['Mancha blanca', 'Mancha blanca cavitada', 'Mancha blanca remineralizada'],
  Caries: [
    'Caries insipiente',
    'Caries incipiente dentina',
    'Caries localizada',
    'Caries cervical',
    'Surco profundo caries dentinaria',
  ],
  Sellantes: ['Sellante aceptable', 'Sellante no aceptable', 'Surco profundo', 'Surco remineralizado'],
  Restauraciones: [
    'Restauración aceptable',
    'Restauración no aceptable',
    'Restauración temporal',
    'Restauraciones cervicales',
  ],
  Coronas: ['Corona completa buen estado', 'Corona mal estado'],
  Endodoncia: ['Endodoncia finalizada', 'Instrumentación conductos'],
  Extracciones: ['Extracción seriada', 'Extracción indicada', 'Pieza ausente'],
  Fracturas: ['Fractura derecha', 'Fractura izquierda'],
};

// Helper para verificar si un diente tiene acciones pendientes
export const hasInProgressActions = (toothAction?: ToothAction): boolean => {
  if (!toothAction) return false;
  return toothAction.procedures.some((proc) => proc.estado === 'no-ejecutado');
};

// Helper para obtener el número de procedimientos ejecutados/no ejecutados
export const getProcedureStats = (toothAction?: ToothAction): { ejecutados: number; noEjecutados: number } => {
  if (!toothAction) return { ejecutados: 0, noEjecutados: 0 };
  
  const ejecutados = toothAction.procedures.filter((proc) => proc.estado === 'ejecutado').length;
  const noEjecutados = toothAction.procedures.filter((proc) => proc.estado === 'no-ejecutado').length;
  
  return { ejecutados, noEjecutados };
};

// Helper para obtener el color del diente según su estado
export const getToothStatusColor = (toothAction?: ToothAction): string | undefined => {
  if (!toothAction || toothAction.procedures.length === 0) return undefined;
  
  const allExecuted = toothAction.procedures.every((proc) => proc.estado === 'ejecutado');
  const someInProgress = toothAction.procedures.some((proc) => proc.estado === 'no-ejecutado');
  
  if (allExecuted) return '#52c41a'; // Verde - Todos ejecutados
  if (someInProgress) return '#faad14'; // Naranja - Algunos en proceso
  
  return undefined;
};
