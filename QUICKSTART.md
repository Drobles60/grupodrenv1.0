# 📖 Quick Start Guide

Guía rápida para arrancar el proyecto en cualquier dispositivo.

## ⚡ Setup en 3 pasos

### 1️⃣ Instalar Node.js y pnpm

**Windows/Mac/Linux:**
- Descarga [Node.js 18+](https://nodejs.org)
- Instala pnpm:
```bash
npm install -g pnpm
```

### 2️⃣ Clonar y configurar proyecto

```bash
git clone https://github.com/Drobles60/grupodrenv1.0.git
cd grupodrenv1.0
pnpm install
```

### 3️⃣ Ejecutar servidor

```bash
pnpm dev
```

✨ **¡Listo!** Abre http://localhost:3000

---

## 🎯 Comandos principales

```bash
pnpm dev      # 🚀 Desarrollo
pnpm build    # 📦 Compilar producción
pnpm start    # ▶️  Ejecutar producción
pnpm lint     # 🔍 Verificar código
```

---

## 📁 Acceder a partes de la app

| URL | Descripción |
|-----|------------|
| `http://localhost:3000/` | Landing page |
| `http://localhost:3000/admin/contactos` | Dashboard |

---

## ✏️ Editar contenido

### Landing Page (`/`)
- **Archivo:** `app/page.tsx`
- **Componentes:** `components/landing/`

### Formulario de contacto
- **Archivo:** `components/landing/contact-form-section.tsx`

### Dashboard
- **Archivo:** `app/admin/contactos/page.tsx`
- **Componentes:** `components/admin/`

### Datos de contacto
- **Archivo:** `data/contacts.json`

### Estilos globales
- **Archivo:** `app/globals.css`

---

## 🐛 Errores comunes

| Error | Solución |
|-------|----------|
| `Cannot find module 'react'` | Reinicia TS Server (Ctrl+Shift+P) |
| `Port 3000 in use` | `pnpm dev -- -p 3001` |
| `Module resolution issues` | `pnpm install --force` |
| `Build fails` | Verifica `pnpm build` compila |

---

## 📚 Documentación

- 📖 [README](./README.md) - Documentación completa
- 🚀 [DEPLOYMENT](./DEPLOYMENT.md) - Cómo desplegar
- 🤝 [CONTRIBUTING](./CONTRIBUTING.md) - Contribuir al proyecto

---

## 💡 Tips útiles

### Formatear código
```bash
pnpm format
```

### Limpiar cache
```bash
rm -rf node_modules .next
pnpm install
```

### Ejecutar en otro puerto
```bash
pnpm dev -- -p 3001
```

### Exportar estática
```bash
# En next.config.mjs, añade:
output: 'export'

# Luego:
pnpm build
# Los archivos estáticos estarán en ./out
```

---

## 🔑 Variables de entorno

Actualmente no son necesarias. Si necesitas agregar:

1. Copia `.env.example` a `.env.local`
2. Edita con tus valores
3. Reinicia el servidor

---

## 🆘 Necesitas ayuda?

1. **Lee el [README](./README.md)**
2. **Busca en [GitHub Issues](https://github.com/Drobles60/grupodrenv1.0/issues)**
3. **Abre un nuevo issue** con detalles de tu error

---

## 🎓 Próximos pasos

1. Entiende la estructura en `README.md`
2. Personaliza `components/landing/` con tu contenido
3. Configura tu base de datos si necesitas persistencia
4. Deploy en [Vercel](./DEPLOYMENT.md#vercel-recomendado) o tu plataforma preferida

---

**Happy coding! 🚀**

*Última actualización: 22 de febrero de 2026*
