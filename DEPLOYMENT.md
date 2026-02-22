# 🚀 Guía de Deploy

Instrucciones detalladas para desplegar la aplicación en diferentes plataformas.

## Vercel (Recomendado)

Vercel es la opción recomendada ya que es la plataforma oficial de Next.js.

### Opción 1: Deploy automático desde GitHub

1. **Accede a [Vercel](https://vercel.com)**
2. **Haz login** con tu cuenta de GitHub
3. **Click en "New Project"**
4. **Selecciona el repositorio** `grupodrenv1.0`
5. **Vercel detectará automáticamente** que es un proyecto Next.js
6. **Click en Deploy**

✅ **¡Listo!** Tu sitio estará disponible en `https://grupodrenv1.0.vercel.app`

### Opción 2: Deploy con Vercel CLI

```bash
# Instalar Vercel CLI
npm install -g vercel

# Acceder a la carpeta del proyecto
cd grupodrenv1.0

# Deploy
vercel
```

### Variables de entorno en Vercel
1. Ve a **Settings → Environment Variables**
2. Agrega cualquier variable que necesites (si hay)
3. Redeploy automático

## Netlify

### Deploy con Netlify CLI

```bash
# Instalar Netlify CLI
npm install -g netlify-cli

# Build
pnpm build

# Deploy
netlify deploy --prod --dir=.next
```

### Deploy automático desde GitHub
1. Conecta tu repositorio en [Netlify](https://netlify.com)
2. Configura:
   - **Build command:** `pnpm build`
   - **Publish directory:** `.next`
3. Deploy automático con cada push

## Railway

```bash
# Instalar Railway CLI
npm install -g railway

# Login
railway login

# Inicializar proyecto
railway init

# Deploy
railway up
```

## Render

1. Conecta tu repositorio en [Render](https://render.com)
2. Crea un nuevo servicio web
3. Configura:
   - **Build command:** `pnpm install && pnpm build`
   - **Start command:** `pnpm start`
   - **Node version:** 18+

## DigitalOcean App Platform

1. Ve a [DigitalOcean](https://www.digitalocean.com)
2. **Apps → Create App**
3. **Conecta tu repositorio GitHub**
4. Configura las siguientes variables:
   - **Build command:** `npm run build`
   - **Run command:** `npm start`

## Serverless (AWS Lambda, Google Cloud, etc)

Para desplegar en plataformas serverless, necesitarás usar la exportación estática:

### Pasos:

1. **Actualiza `next.config.mjs`:**
```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
```

2. **Build:**
```bash
pnpm build
```

3. **Sube la carpeta `out/` a tu servicio de hosting**

## Docker

Si prefieres usar Docker:

### 1. Crea un `Dockerfile`:

```dockerfile
FROM node:18-alpine

WORKDIR /app

# Copiar archivos de configuración
COPY package.json pnpm-lock.yaml ./

# Instalar dependencias
RUN npm install -g pnpm && pnpm install --frozen-lockfile

# Copiar código
COPY . .

# Build
RUN pnpm build

# Exponer puerto
EXPOSE 3000

# Comando de inicio
CMD ["pnpm", "start"]
```

### 2. Construir y ejecutar:

```bash
# Build de imagen
docker build -t grupodrenv1.0 .

# Ejecutar contenedor
docker run -p 3000:3000 grupodrenv1.0
```

### 3. Desplegar en cloud:

```bash
# Docker Hub
docker tag grupodrenv1.0 tu-usuario/grupodrenv1.0
docker push tu-usuario/grupodrenv1.0

# Luego puedes usar la imagen en cualquier servicio
```

## Localhost (Desarrollo Local)

### En otra máquina:

1. **Clona el repositorio:**
```bash
git clone https://github.com/Drobles60/grupodrenv1.0.git
cd grupodrenv1.0
```

2. **Instala dependencias:**
```bash
pnpm install
```

3. **Inicia el servidor:**
```bash
pnpm dev
```

4. **Accede a:**
```
http://localhost:3000
```

## Checklist de Deploy

Antes de desplegar a producción:

- [ ] Todo compila sin errores: `pnpm build`
- [ ] No hay warnings en consola
- [ ] Tested en navegadores modernos
- [ ] Responsive en móvil (DevTools F12)
- [ ] Formularios funcionan correctamente
- [ ] Dashboard administrativo es accesible
- [ ] Las imágenes se cargan correctamente
- [ ] Los enlaces internos funcionan
- [ ] Las animaciones funcionan suavemente
- [ ] Performance es aceptable (Lighthouse score > 80)

## Monitoreo Post-Deploy

Después de desplegar:

1. **Verifica que el sitio esté activo**
2. **Prueba el formulario de contacto**
3. **Accede al dashboard administrativo**
4. **Revisa los logs** en el panel de tu plataforma
5. **Monitorea el performance** con herramientas como:
   - Google Analytics
   - Sentry (error tracking)
   - UptimeRobot (uptime monitoring)

## Troubleshooting

### Error: "Cannot find module"
Asegúrate de que `pnpm install` se ejecutó correctamente.

### Error: "Port already in use"
Cambia el puerto:
```bash
pnpm dev -- -p 3001
```

### Build lento
- Limpia node_modules: `rm -rf node_modules && pnpm install`
- Aumenta memoria: `NODE_OPTIONS=--max-old-space-size=4096 pnpm build`

### Formulario no envía datos
Verifica que el archivo `data/contacts.json` tiene permisos de escritura.

---

¿Necesitas ayuda? Abre un [issue en GitHub](https://github.com/Drobles60/grupodrenv1.0/issues)

**Última actualización:** 22 de febrero de 2026
