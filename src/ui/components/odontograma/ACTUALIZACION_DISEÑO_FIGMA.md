# Actualización del Modal de Vista Previa según Diseño Figma

## 📋 Referencia de Diseño
**Node ID:** `16047-680788` - "ECLI 805 / Vista previa"

---

## ✨ Cambios Implementados

### 1. **Estructura del Modal**
El modal ahora sigue fielmente el diseño del Figma con las siguientes secciones:

#### **Head Section (Diagramas de Dientes)**
- **Disposición:** Horizontal (flex) en lugar de grid
- **Espaciado:** 40px entre diagramas
- **Tamaño de SVG:** 200x200px (aumentado desde 120px)
- **Diseño de Dientes:** 
  - Círculos concéntricos (Bullseye) con 9 secciones
  - Anillos en r=28, r=18, r=9
  - Cruz divisoria para secciones cardinales
  - Indicadores de caries (rojo) y restauraciones (verde) por sección

#### **Table Section (Procedimientos)**
- Mantiene la tabla de procedimientos registrados
- Columnas: Procedimiento | Diagnósticos | Estado | Fecha
- Estados con badges: "Ejecutado" (verde) / "No ejecutado" (naranja)
- Símbolos de diagnósticos en cuadros de 32x32px

#### **Legend Section (Leyenda de Diagnósticos)**
- **Layout:** Grid de 3 columnas (en lugar de auto-fill)
- **Espaciado:** 16px gap vertical, 24px gap horizontal
- **Items:** Sin bordes, hover con fondo #fafafa
- **Símbolos:** 32x32px con borde sutil #e8e8e8

#### **Footer (Botones de Acción)**
- **Orden:** Editar (izquierda) → Regresar (derecha)
- **Estilo:** Ambos botones primarios azules (#1890ff)
- **Tamaño:** padding 9px 16px, min-width 100px
- **Efectos:** box-shadow 0 2px 0 rgba(5,145,255,0.1)

---

## 🎨 Estilos Actualizados

### **Overlay del Modal**
```css
background: rgba(0, 0, 0, 0.45)  /* Reducido de 0.6 */
backdrop-filter: Removido
```

### **Contenedor Principal**
```css
max-width: 971px  /* Específico del diseño Figma */
border-radius: 8px  /* Reducido de 12px */
box-shadow: Sombras multicapa del diseño system de Figma
  - 0 9px 28px 8px rgba(0,0,0,0.05)
  - 0 3px 6px -4px rgba(0,0,0,0.12)
  - 0 6px 16px 0 rgba(0,0,0,0.08)
```

### **Diagramas de Dientes**
```css
.tooth-diagrams-section {
  display: flex;              /* Cambio de grid a flex */
  gap: 40px;                  /* Aumentado de 24px */
  justify-content: center;
}

.tooth-diagram-svg {
  width: 200px;               /* Aumentado de 120px */
  height: 200px;
  border: 1px solid #f0f0f0;
  border-radius: 8px;
  padding: 20px;
  background: #fafafa;
}
```

### **Leyenda de Diagnósticos**
```css
.diagnosis-legend-grid {
  grid-template-columns: repeat(3, 1fr);  /* Fijo en 3 columnas */
  gap: 16px 24px;
}

.legend-item {
  padding: 8px;
  border: none;               /* Removido borde */
}

.legend-item:hover {
  background: #fafafa;
  border-radius: 4px;
}
```

### **Botones del Footer**
```css
.btn-preview-secondary,
.btn-preview-primary {
  padding: 9px 16px;
  min-width: 100px;
  font-size: 16px;
  font-weight: 400;           /* Reducido de 500/600 */
  color: #ffffff;
  background: #1890ff;        /* Ambos azules primarios */
  border: none;
  border-radius: 8px;
  line-height: 24px;
  box-shadow: 0 2px 0 rgba(5,145,255,0.1);
}
```

---

## 🔄 Mejoras en Componente TSX

### **Renderizado de Diagramas de Dientes**

Ahora los diagramas muestran:
1. **Estructura Bullseye de 9 secciones:**
   - Centro (r=9)
   - Anillo medio (r=9 a r=18)
   - Anillo exterior (r=18 a r=28)
   - Secciones cardinales: superior, inferior, izquierda, derecha
   - Secciones diagonales: superior-izquierda, superior-derecha, inferior-izquierda, inferior-derecha

2. **Posicionamiento Preciso de Indicadores:**
   ```typescript
   const sectionPositions: Record<string, { cx: number; cy: number }> = {
     'superior': { cx: 30, cy: 10 },
     'inferior': { cx: 30, cy: 50 },
     'izquierda': { cx: 10, cy: 30 },
     'derecha': { cx: 50, cy: 30 },
     'centro': { cx: 30, cy: 30 },
     'superior-izquierda': { cx: 15, cy: 15 },
     'superior-derecha': { cx: 45, cy: 15 },
     'inferior-izquierda': { cx: 15, cy: 45 },
     'inferior-derecha': { cx: 45, cy: 45 },
   };
   ```

3. **Indicadores Visuales:**
   - **Caries:** Círculos rojos (#ff4d4f) con r=3 y opacity=0.8
   - **Restauraciones:** Círculos verdes (#52c41a) con r=3.5 y opacity=0.7

---

## 📱 Responsive Design

### **Mobile (< 768px)**
- Diagramas en columna (`flex-direction: column`)
- Gap reducido a 24px
- SVG reducido a 150x150px
- Leyenda en 1 columna
- Botones con `min-width: 80px`

---

## 🎯 Cambios Clave Comparados con Versión Anterior

| Aspecto | Antes | Ahora |
|---------|-------|-------|
| **Layout Diagramas** | Grid 2 columnas | Flex horizontal centrado |
| **Tamaño SVG** | 120x120px | 200x200px |
| **Leyenda Columnas** | Auto-fill (variable) | 3 columnas fijas |
| **Botones Footer** | Secondary blanco + Primary azul | Ambos Primary azules |
| **Texto Botón Cerrar** | "Cerrar" | "Regresar" |
| **Orden Botones** | Cerrar → Editar | Editar → Regresar |
| **Borde Leyenda Items** | Con borde 1px | Sin borde, hover con bg |
| **Max-width Modal** | 900px | 971px (Figma spec) |
| **Border Radius** | 12px | 8px |
| **Backdrop Filter** | blur(4px) | Removido |

---

## 📊 Mapeo de Secciones del Diente

Las 9 secciones del diseño Bullseye se mapean a posiciones específicas:

```
┌─────────────────┐
│  SI  │  S  │ SD │   SI = Superior Izquierda (15,15)
├──────┼─────┼────┤   S  = Superior (30,10)
│  I   │  C  │  D │   SD = Superior Derecha (45,15)
├──────┼─────┼────┤   I  = Izquierda (10,30)
│  II  │ INF │ ID │   C  = Centro (30,30)
└─────────────────┘   D  = Derecha (50,30)
                      II = Inferior Izquierda (15,45)
                      INF= Inferior (30,50)
                      ID = Inferior Derecha (45,45)
```

---

## 🚀 Resultado Final

El modal ahora replica fielmente el diseño del Figma node-id=16047-680788 con:

✅ Diagramas de dientes horizontales con diseño Bullseye de 9 secciones  
✅ Tamaños y espaciados precisos según especificaciones de Figma  
✅ Leyenda organizada en 3 columnas con hover effects sutiles  
✅ Botones primarios azules con sombras y estados hover/active  
✅ Estructura visual limpia y profesional  
✅ Responsive design para dispositivos móviles  
✅ Indicadores de caries y restauraciones por sección específica  

---

## 📝 Notas Técnicas

- Los diagramas SVG usan viewBox="0 0 60 60" con coordenadas absolutas
- Las secciones afectadas se marcan con círculos de colores en posiciones exactas
- El número del diente se muestra centrado con fontSize=11 y color #595959
- Los anillos concéntricos tienen strokeWidth=0.5 para sutileza
- Las líneas divisorias usan el mismo grosor para consistencia visual
