# Grupo Odren - Landing Page & Admin Dashboard

Una aplicación Next.js moderna con landing page profesional y panel administrativo para gestionar contactos, construida con React 19, TypeScript, Tailwind CSS y componentes Radix UI.

## 📋 Características

- ✨ **Landing Page moderna** con hero section, características, CTA y formulario de contacto
- 📊 **Dashboard administrativo** para visualizar y gestionar mensajes de contacto
- 🎨 **Interfaz profesional** con Tailwind CSS v4 y componentes Radix UI
- 🔐 **Type-safe** con TypeScript 5.7
- ⚡ **Optimizado** con Next.js 16 y Turbopack
- 📱 **Responsive design** adaptado a todos los dispositivos
- 🎭 **Animaciones fluidas** con Framer Motion
- 🎯 **Validación de formularios** con React Hook Form y Zod

## 🚀 Inicio Rápido

### Requisitos previos

- **Node.js** 18.0 o superior
- **pnpm** 9.0 o superior (gestor de paquetes)
  - Instalar: `npm install -g pnpm`

### Instalación

1. **Clonar el repositorio**
```bash
git clone https://github.com/Drobles60/grupodrenv1.0.git
cd grupodrenv1.0
```

2. **Instalar dependencias**
```bash
pnpm install
```

3. **Ejecutar servidor de desarrollo**
```bash
pnpm dev
```

4. **Abrir en el navegador**
```
http://localhost:3000
```

## 📦 Comandos disponibles

```bash
# Desarrollo
pnpm dev              # Inicia servidor en http://localhost:3000

# Producción
pnpm build            # Compila la aplicación
pnpm start            # Inicia servidor de producción

# Linting (opcional)
pnpm lint             # Ejecuta ESLint
```

## 📁 Estructura del Proyecto

```
grupodrenv1.0/
├── app/                          # Aplicación Next.js
│   ├── actions/                  # Server actions
│   │   └── contact-actions.ts   # Lógica de formulario de contacto
│   ├── admin/                    # Rutas administrativas
│   │   ├── layout.tsx           # Layout del admin
│   │   └── contactos/
│   │       └── page.tsx         # Dashboard de contactos
│   ├── layout.tsx               # Layout global
│   ├── page.tsx                 # Landing page principal
│   └── globals.css              # Estilos globales
│
├── components/                   # Componentes React
│   ├── admin/                    # Componentes administrativos
│   │   ├── contact-detail-dialog.tsx
│   │   └── contacts-table.tsx
│   ├── landing/                  # Componentes de landing
│   │   ├── contact-form-section.tsx
│   │   ├── cta-section.tsx
│   │   ├── features-section.tsx
│   │   ├── floating-shapes.tsx
│   │   ├── hero-section.tsx
│   │   ├── navbar.tsx
│   │   ├── site-footer.tsx
│   │   └── technology-section.tsx
│   ├── ui/                       # Componentes UI reutilizables (Radix UI)
│   └── theme-provider.tsx        # Proveedor de temas
│
├── lib/                          # Utilidades y librerías
│   ├── animations.ts            # Animaciones Framer Motion
│   ├── contact-store.ts         # Gestión de contactos
│   ├── contact-types.ts         # Tipos de datos
│   ├── site-data.ts             # Datos de la página
│   └── utils.ts                 # Funciones auxiliares
│
├── data/                         # Datos locales
│   └── contacts.json            # Almacenamiento de contactos
│
├── public/                       # Archivos estáticos
│   ├── images/
│   └── [iconos].svg/png
│
├── styles/                       # Estilos globales
│   └── globals.css
│
├── hooks/                        # Custom React hooks
│   ├── use-mobile.ts            # Detectar dispositivo móvil
│   └── use-toast.ts             # Notificaciones toast
│
├── package.json                  # Dependencias del proyecto
├── pnpm-lock.yaml               # Lock file de pnpm
├── tsconfig.json                # Configuración TypeScript
├── next.config.mjs              # Configuración Next.js
├── postcss.config.mjs           # Configuración PostCSS
├── tailwind.config.js           # Configuración Tailwind CSS
└── README.md                    # Este archivo
```

## 🛠️ Tecnologías utilizadas

### Frontend
- **React 19.2.4** - Biblioteca de UI
- **Next.js 16.1.6** - Framework React con SSR
- **TypeScript 5.7.3** - Type safety
- **Tailwind CSS 4.2.0** - Utilidades CSS
- **Radix UI** - Componentes accesibles sin estilos

### Formularios & Validación
- **React Hook Form 7.54** - Gestión de formularios
- **Zod 3.24** - Validación de esquemas
- **@hookform/resolvers** - Integradores para React Hook Form

### Animaciones & UI
- **Framer Motion 11.18** - Animaciones declarativas
- **Lucide React 0.564** - Iconos SVG
- **Sonner 1.7** - Notificaciones toast
- **Embla Carousel 8.6** - Carousel de imágenes

### Gráficos
- **Recharts 2.15.0** - Gráficos en React

### Utilidades
- **date-fns 4.1.0** - Manipulación de fechas
- **class-variance-authority 0.7.1** - Utilidades para clases
- **clsx 2.1.1** - Concatenación de clases CSS
- **next-themes 0.4.6** - Gestión de temas

## 🌐 Rutas de la Aplicación

| Ruta | Descripción |
|------|-------------|
| `/` | Landing page principal |
| `/admin/contactos` | Dashboard de contactos |

## 📝 Formulario de Contacto

El formulario de contacto incluye los siguientes campos:

- **Nombre completo** (mínimo 2 caracteres)
- **Email** (válido)
- **Teléfono** (mínimo 7 caracteres)
- **Empresa** (mínimo 2 caracteres)
- **Asunto** (selector de opciones)
- **Mensaje** (mínimo 10 caracteres)

Los datos se guardan en `data/contacts.json` y se pueden visualizar en el dashboard administrativo.

## 🎨 Temas

La aplicación soporta temas claro y oscuro. El cambio de tema está disponible en la barra de navegación.

## 📚 Componentes Principales

### ContactsTable
Tabla responsiva para mostrar y filtrar contactos por estado.

**Estados disponibles:**
- `nuevo` - Contacto nuevo (azul)
- `leido` - Contacto leído (gris)
- `respondido` - Contacto respondido (verde)
- `archivado` - Contacto archivado (ámbar)

### ContactFormSection
Formulario de contacto con validación y envío de datos.

### CtaSection
Sección de llamada a la acción en la landing page.

### HeroSection
Sección hero con presentación principal del sitio.

## ⚙️ Configuración

### Tailwind CSS
La configuración de Tailwind está en `tailwind.config.js` y usa las clases modernas:
- Gradientes: `bg-linear-to-r`, `bg-linear-to-b`, etc.
- Anchos máximos: `max-w-35`, `max-w-45`, etc.

### TypeScript
Configurado con `strict: true` para máxima seguridad de tipos.

### Next.js
Optimizado con:
- Turbopack para compilación rápida
- Imagen optimization deshabilitada para compatibilidad máxima

## 🐛 Solución de Problemas

### Error de módulos no encontrados
Si ves errores "Cannot find module" en VS Code:
1. Presiona `Ctrl+Shift+P`
2. Escribe "TypeScript: Restart TS Server"
3. Presiona Enter

### Puerto 3000 en uso
Si el puerto 3000 está en uso, puedes especificar otro:
```bash
pnpm dev -- -p 3001
```

### Problemas con dependencias
Limpia el cache y reinstala:
```bash
pnpm install --force
```

## 📱 Responsive Design

La aplicación está optimizada para:
- 📱 Móviles (320px+)
- 📱 Tablets (768px+)
- 💻 Desktops (1024px+)
- 🖥️ Large screens (1280px+)

## 🔐 Seguridad

- TypeScript para prevenir errores en tiempo de compilación
- Validación de formularios con Zod
- Server actions para operaciones seguras

## 📄 Variables de entorno

Actualmente el proyecto no requiere variables de entorno. Si necesitas agregar alguna:

1. Crea un archivo `.env.local` en la raíz
2. Agrega tus variables: `NEXT_PUBLIC_API_URL=...`

## 🚀 Deploy

### Vercel (Recomendado)
```bash
# Conecta tu repositorio en Vercel
# El deploy es automático con cada push a main
```

### Otros proveedores
```bash
# Build para producción
pnpm build

# Iniciar servidor
pnpm start
```

## 📧 Contacto & Soporte

Para reportar bugs o sugerencias, abre un issue en:
[GitHub Issues](https://github.com/Drobles60/grupodrenv1.0/issues)

## 📄 Licencia

Este proyecto está bajo licencia privada. Todos los derechos reservados a Grupo Odren.

---

**Última actualización:** 22 de febrero de 2026

**Versión:** 0.1.0

**Autor:** Diego Robles (Drobles60)
