# Medical App - Arquitectura Hexagonal

Aplicación médica desarrollada con React, Vite, TypeScript y Arquitectura Hexagonal.

## 🏗️ Arquitectura

Este proyecto sigue los principios de **Arquitectura Hexagonal** (también conocida como Puertos y Adaptadores), que promueve:

- **Separación de responsabilidades**: Dominio, Aplicación, Infraestructura y UI claramente separados
- **Independencia del framework**: La lógica de negocio no depende de React u otras librerías
- **Testabilidad**: Fácil de probar cada capa de forma independiente
- **Flexibilidad**: Fácil cambiar implementaciones sin afectar el núcleo de la aplicación

### Estructura de carpetas

```
src/
├── modules/              # Módulos de la aplicación
│   └── auth/            # Ejemplo: módulo de autenticación
│       ├── domain/      # Entidades, Value Objects, Interfaces de repositorio
│       ├── application/ # Casos de uso
│       └── infrastructure/ # Implementaciones (API, Storage, etc.)
├── shared/              # Código compartido entre módulos
│   ├── domain/          # Entidades base, Value Objects, Errores
│   └── infrastructure/  # HttpClient, LocalStorage, etc.
├── ui/                  # Capa de presentación
│   ├── components/      # Componentes React
│   │   └── layout/      # Navbar, Sidebar, MainLayout
│   ├── pages/           # Páginas de la aplicación
│   └── hooks/           # Custom hooks
└── config/              # Configuración de la aplicación
```

## 🎨 Diseño

El diseño está basado en el mockup de Figma proporcionado, implementando:

### Navbar (Header)
- **Tema oscuro** (#001529)
- **Botón de menú** para colapsar/expandir sidebar
- **Barra de búsqueda** integrada
- **Notificaciones** con badge de contador
- **Avatar de usuario**

### Sidebar
- **Navegación vertical** con tema oscuro
- **Colapsable** para optimizar espacio
- **Ítem activo** resaltado con color azul (#1677ff)
- **Transiciones suaves** al colapsar/expandir

## 🚀 Inicio Rápido

### Instalación

```bash
npm install
```

### Desarrollo

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

### Construcción para producción

```bash
npm run build
```

### Preview de producción

```bash
npm run preview
```

## 📦 Tecnologías

- **React 18** - Librería de UI
- **TypeScript** - Tipado estático
- **Vite** - Build tool y dev server
- **CSS Modules** - Estilos modulares

## 🔧 Configuración

Las variables de entorno se pueden configurar en un archivo `.env`:

```env
VITE_API_URL=http://localhost:3000/api
```

## 📚 Ejemplos de uso

### Crear un nuevo módulo

1. Crear carpeta en `src/modules/nombre-modulo/`
2. Crear subcarpetas: `domain/`, `application/`, `infrastructure/`
3. Implementar entidades en `domain/`
4. Implementar casos de uso en `application/`
5. Implementar adaptadores en `infrastructure/`

### Crear un nuevo componente

```typescript
import './MiComponente.css';

export const MiComponente = () => {
  return (
    <div className="mi-componente">
      {/* contenido */}
    </div>
  );
};
```

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto es privado y confidencial.

## ✨ Características implementadas

- ✅ Navbar con tema oscuro
- ✅ Sidebar colapsable
- ✅ Layout responsive
- ✅ Arquitectura hexagonal completa
- ✅ TypeScript configurado
- ✅ Estructura de carpetas escalable

## 🔜 Próximas características

- [ ] Autenticación de usuarios
- [ ] Gestión de pacientes
- [ ] Sistema de citas
- [ ] Historias clínicas digitales
- [ ] Dashboard con estadísticas
- [ ] Módulo de urgencias

## 📞 Contacto

Para más información sobre este proyecto, contacta al equipo de desarrollo
