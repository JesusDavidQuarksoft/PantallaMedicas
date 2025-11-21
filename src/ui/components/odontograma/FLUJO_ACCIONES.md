# Flujo de Acciones en Proceso - Odontograma

## Descripción General

Este documento describe el flujo completo implementado para la selección de dientes con acciones en proceso en el odontograma, basado en los diseños de Figma:
- **node-id=16042-647044**: Vista de odontograma con acciones en proceso
- **node-id=16047-680788**: Modal de vista previa del diente

## Componentes Creados

### 1. ToothPreviewModal.tsx
Modal de vista previa que se muestra cuando un usuario hace clic en un diente que tiene acciones registradas.

**Características:**
- Diagramas visuales del diente (con caries y restaurado)
- Tabla de procedimientos con símbolos de diagnóstico
- Estado de procedimientos (ejecutado/no ejecutado)
- Botones de Editar y Cerrar
- Leyenda completa de 25+ diagnósticos

**Props:**
```typescript
interface ToothPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onEdit: () => void;
  toothNumber: number;
  procedures: ToothProcedure[];
}
```

### 2. ToothPreviewModal.css
Estilos para el modal de vista previa con diseño responsive.

**Características:**
- Animaciones suaves (fadeIn, slideUp)
- Grid layout para diagramas
- Tabla responsive con estados visuales
- Leyenda de diagnósticos en grid
- Soporte para dispositivos móviles

### 3. types/toothActions.ts
Tipos y utilidades para gestionar acciones de dientes.

**Interfaces principales:**
```typescript
interface ToothDiagnosis {
  name: string;
  symbol: string;
  sections: string[];
  color?: string;
}

interface ToothProcedure {
  id: string;
  nombre: string;
  diagnosticos: ToothDiagnosis[];
  estado: 'ejecutado' | 'no-ejecutado';
  fecha?: string;
  observaciones?: string;
  tipo: 'preventivo' | 'curativo';
}

interface ToothAction {
  toothNumber: number;
  procedures: ToothProcedure[];
  lastModified?: string;
}
```

**Diagnósticos disponibles (25):**
- **Manchas**: Mancha blanca, Mancha blanca cavitada, Mancha blanca remineralizada
- **Caries**: Caries insipiente, Caries incipiente dentina, Caries localizada, Caries cervical, Surco profundo caries dentinaria
- **Sellantes**: Sellante aceptable, Sellante no aceptable, Surco profundo, Surco remineralizado
- **Restauraciones**: Restauración aceptable, Restauración no aceptable, Restauración temporal, Restauraciones cervicales
- **Coronas**: Corona completa buen estado, Corona mal estado
- **Endodoncia**: Endodoncia finalizada, Instrumentación conductos
- **Extracciones**: Extracción seriada, Extracción indicada, Pieza ausente
- **Fracturas**: Fractura derecha, Fractura izquierda

**Funciones helper:**
- `hasInProgressActions(toothAction)`: Verifica si hay acciones pendientes
- `getProcedureStats(toothAction)`: Obtiene estadísticas de procedimientos
- `getToothStatusColor(toothAction)`: Obtiene color según estado (verde=completado, naranja=en proceso)

## Modificaciones a Componentes Existentes

### 1. CircularToothComponent.tsx
**Cambios:**
- Nueva prop: `toothAction?: ToothAction`
- Indicadores visuales para dientes con acciones
- Clase CSS `has-actions` para dientes con procedimientos
- Clase CSS `has-in-progress` para acciones pendientes
- Border color dinámico según estado
- Box shadow para acciones en proceso

### 2. CircularToothComponent.css
**Cambios:**
- Estilos para `.has-actions`: Punto indicador verde
- Estilos para `.has-in-progress`: Punto indicador naranja con animación de pulso
- Animación `pulseAction` para llamar la atención sobre acciones pendientes

### 3. OdontogramaModal.tsx
**Cambios principales:**
1. Nuevo estado: `toothActions: Map<number, ToothAction>`
2. Nuevo estado: `showPreviewModal` y `previewToothNumber`
3. Lógica de click modificada en `handleToothClick`:
   ```typescript
   // Si el diente tiene acciones, mostrar preview modal
   const action = toothActions.get(toothNumber);
   if (action && action.procedures.length > 0) {
     setPreviewToothNumber(toothNumber);
     setShowPreviewModal(true);
   }
   ```
4. Actualización de `handleToothDiagramApply` para registrar acciones:
   ```typescript
   // Crear procedimiento y agregarlo a toothActions
   const newProcedure: ToothProcedure = {
     id: Date.now().toString(),
     nombre: option,
     diagnosticos: [],
     estado: 'no-ejecutado',
     fecha: new Date().toLocaleDateString('es-ES'),
     tipo: 'curativo',
   };
   ```
5. Integración del `ToothPreviewModal` al final del componente

## Flujo de Usuario

### Escenario 1: Diente sin acciones
1. Usuario hace clic en un diente sin acciones
2. El diente se selecciona visualmente
3. Usuario puede agregar procedimientos mediante botones

### Escenario 2: Agregar procedimiento a un diente
1. Usuario selecciona un diente
2. Hace clic en "Agregar diente supernumerario"
3. Se abre `CircularToothDiagramPanel`
4. Selecciona secciones y diagnóstico
5. Al aplicar, se crea un `ToothProcedure` con estado "no-ejecutado"
6. Se agrega a `toothActions` para ese diente
7. El diente muestra un indicador naranja (acción en proceso)

### Escenario 3: Ver vista previa de diente con acciones
1. Usuario hace clic en un diente con indicador naranja/verde
2. Se abre `ToothPreviewModal` automáticamente
3. Modal muestra:
   - Número del diente
   - Diagramas visuales (con caries y restaurado)
   - Tabla de procedimientos con símbolos
   - Estados (ejecutado/no ejecutado)
   - Fechas de registro
4. Usuario puede:
   - Ver la información completa
   - Hacer clic en "Editar" para modificar (abre `CircularToothDiagramPanel`)
   - Hacer clic en "Cerrar" para salir

## Indicadores Visuales

### Estados de Dientes
1. **Sin acciones**: Borde normal (#f0f0f0)
2. **Con acciones completadas**: Punto verde (#52c41a)
3. **Con acciones en proceso**: Punto naranja (#faad14) con animación de pulso
4. **Seleccionado**: Borde azul (#1890ff)
5. **Activo**: Fondo degradado azul

### Símbolos de Diagnóstico
Cada diagnóstico tiene un símbolo único:
- `○` - Mancha blanca
- `●` - Caries incipiente dentina
- `■` - Restauración aceptable
- `□` - Restauración no aceptable
- `✓` - Endodoncia finalizada
- `✗` - Extracción seriada
- (25 símbolos en total)

## Consideraciones Técnicas

### TypeScript
- Uso de tipos estrictos para todas las interfaces
- Importaciones de tipo separadas cuando es necesario
- Mapas tipados para almacenar acciones por número de diente

### Rendimiento
- Estado local con `useState` y `Map` para acceso O(1)
- Animaciones con CSS para mejor rendimiento
- Lazy rendering del modal de vista previa

### Accesibilidad
- Títulos descriptivos en botones de dientes
- Estados visuales claros
- Focus states para navegación por teclado
- Aria labels implícitos en los títulos

## Próximas Mejoras Sugeridas

1. **Persistencia de datos**: Guardar `toothActions` en backend
2. **Historial**: Mostrar historial de cambios por diente
3. **Filtros**: Filtrar dientes por estado (completado/pendiente)
4. **Exportación**: Generar reportes PDF del odontograma
5. **Notificaciones**: Alertas para acciones próximas a vencer
6. **Edición inline**: Permitir cambiar estado desde el modal de vista previa
7. **Imágenes reales**: Cargar imágenes radiográficas del diente
8. **Multi-diagnóstico**: Permitir múltiples diagnósticos por sección

## Archivos Creados/Modificados

### Creados
- `ToothPreviewModal.tsx` (220 líneas)
- `ToothPreviewModal.css` (360 líneas)
- `types/toothActions.ts` (135 líneas)

### Modificados
- `CircularToothComponent.tsx` (+15 líneas)
- `CircularToothComponent.css` (+30 líneas)
- `OdontogramaModal.tsx` (+80 líneas)

**Total**: ~840 líneas de código nuevo/modificado
