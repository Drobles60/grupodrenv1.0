# 📋 Developer Checklist

Checklist para desarrolladores que clonan el proyecto en un nuevo dispositivo.

## ✅ Configuración Inicial

- [ ] Node.js 18+ instalado
  ```bash
  node --version  # Debe mostrar v18.0.0 o superior
  ```

- [ ] pnpm instalado
  ```bash
  pnpm --version
  ```

- [ ] Git configurado
  ```bash
  git config --list | grep user
  ```

- [ ] Repositorio clonado
  ```bash
  git clone https://github.com/Drobles60/grupodrenv1.0.git
  cd grupodrenv1.0
  ```

## ✅ Instalación de Dependencias

- [ ] Dependencias instaladas
  ```bash
  pnpm install
  ```

- [ ] Verificar instalación exitosa
  - No hay errores en la consola
  - Carpeta `node_modules/` existe
  - Archivo `pnpm-lock.yaml` no cambió

## ✅ Configuración del Proyecto

- [ ] Variables de entorno configuradas (si es necesario)
  ```bash
  cp .env.example .env.local
  # Edita .env.local con tus valores
  ```

- [ ] TypeScript funcionando
  ```bash
  npx tsc --noEmit
  ```

## ✅ Ejecutar el Proyecto

- [ ] Servidor de desarrollo funciona
  ```bash
  pnpm dev
  # Debe mostrar: ✓ Ready in Xms
  ```

- [ ] Acceder a http://localhost:3000
  - ✓ Landing page carga correctamente
  - ✓ El sitio es responsive
  - ✓ No hay errores en consola

- [ ] Rutas funcionan
  - ✓ `/` - Landing page
  - ✓ `/admin/contactos` - Dashboard

## ✅ Verificar Funcionalidades

### Landing Page
- [ ] Navbar visible y responsive
- [ ] Hero section con contenido
- [ ] Secciones de características
- [ ] Sección CTA
- [ ] Formulario de contacto funciona
- [ ] Footer con información

### Dashboard Administrativo
- [ ] Tabla de contactos se carga
- [ ] Filtros funcionan (por estado)
- [ ] Búsqueda por nombre/email funciona
- [ ] Al hacer click en contacto se abre detalles
- [ ] Dialog de detalle muestra información correcta

### Formulario
- [ ] Campos de formulario son accesibles
- [ ] Validación funciona (campos requeridos)
- [ ] Mensaje de éxito/error aparece
- [ ] Los datos se guardan en `data/contacts.json`

## ✅ Compilación

- [ ] Build de producción funciona
  ```bash
  pnpm build
  ```
  - ✓ Sin errores
  - ✓ Compila en menos de 30s
  - ✓ Crea carpeta `.next/`

- [ ] Servidor de producción funciona
  ```bash
  pnpm start
  ```

## ✅ Calidad de Código

- [ ] TypeScript sin errores
  ```bash
  npx tsc --noEmit
  ```

- [ ] No hay console.log() en el código final
  ```bash
  grep -r "console.log" --include="*.ts" --include="*.tsx" src/ || echo "Sin console.log"
  ```

- [ ] Código formateado (si usas Prettier)
  ```bash
  # Si tienes Prettier configurado:
  pnpm format
  ```

## ✅ Git & Versionado

- [ ] Git remoto configurado
  ```bash
  git remote -v
  ```

- [ ] Rama main actualizada
  ```bash
  git pull origin main
  ```

- [ ] Crear rama para tus cambios
  ```bash
  git checkout -b feature/nombre-feature
  ```

## ✅ IDE/Editor Setup

- [ ] VS Code (opcional pero recomendado)
  - [ ] Extensión "ESLint" instalada
  - [ ] Extensión "Tailwind CSS IntelliSense" instalada
  - [ ] Extensión "TypeScript Vue Plugin" (si usas TS)

- [ ] Configurar TypeScript en VS Code
  - [ ] Ctrl+Shift+P → "TypeScript: Select TypeScript Version" → Workspace version
  - [ ] Ctrl+Shift+P → "TypeScript: Restart TS Server"

## ✅ Documentación Leída

- [ ] README.md leído
- [ ] QUICKSTART.md leído
- [ ] CONTRIBUTING.md leído (si vas a contribuir)
- [ ] DEPLOYMENT.md leído (si vas a desplegar)

## ✅ Troubleshooting

Si algo no funciona:

- [ ] Limpiar y reinstalar
  ```bash
  rm -rf node_modules pnpm-lock.yaml
  pnpm install
  ```

- [ ] Reiniciar TS Server
  ```bash
  Ctrl+Shift+P → "TypeScript: Restart TS Server"
  ```

- [ ] Limpiar cache de Next.js
  ```bash
  rm -rf .next
  pnpm dev
  ```

- [ ] Verificar puerto 3000
  ```bash
  # Windows
  netstat -ano | findstr :3000
  
  # Mac/Linux
  lsof -i :3000
  ```

## ✅ Primeros Cambios (Opcional)

Si quieres hacer cambios pequeños para confirmar que todo funciona:

- [ ] Cambiar un texto en la landing page
  - Archivo: `components/landing/hero-section.tsx`
  - Ver cambio en http://localhost:3000

- [ ] Cambiar un color
  - Archivo: `app/globals.css`
  - Ver cambio reflejado instantáneamente

- [ ] Crear un nuevo componente
  - Crea en `components/`
  - Importa en donde necesites
  - El dev server hot reload automáticamente

## 📋 Checklist Final

Antes de empezar a desarrollar:

- [ ] Todos los pasos anteriores completados
- [ ] El proyecto está funcionando localmente
- [ ] Leíste la documentación
- [ ] Tienes acceso a GitHub
- [ ] Entiendes la estructura del proyecto
- [ ] Estás listo para empezar a desarrollar 🚀

---

## 🆘 Ayuda Rápida

| Problema | Solución |
|----------|----------|
| "Command not found: pnpm" | Instala pnpm: `npm install -g pnpm` |
| "Cannot find module X" | Ejecuta: `pnpm install` |
| "Port 3000 already in use" | Ejecuta en otro puerto: `pnpm dev -- -p 3001` |
| "TS Server errors" | Reinicia: Ctrl+Shift+P → "TypeScript: Restart TS Server" |
| "Cambios no se reflejan" | Presiona F5 para refrescar o mata/reinicia dev server |

---

**Última actualización:** 22 de febrero de 2026

**¡Si completaste este checklist, ¡felicidades! Estás listo para desarrollar.** 🎉
