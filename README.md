# 💰 Finanzas del Hogar

App de control de finanzas para Diego y Julieta.

---

## 📁 Estructura de archivos

```
finanzas-hogar/
  server.js          ← servidor Node.js
  package.json       ← dependencias
  public/
    index.html       ← la app web
  .data/             ← se crea automáticamente (datos)
  README.md
```

---

## 🚀 OPCIÓN A: Deploy en Render.com (recomendado)

### Paso 1 — Subir archivos a GitHub

1. Creá una cuenta en https://github.com si no tenés
2. Creá un repositorio nuevo (ej: `finanzas-hogar`), que sea **privado**
3. Subí todos los archivos (server.js, package.json, y la carpeta public/)

Forma más fácil de subir archivos sin saber git:
- En el repositorio nuevo, hacé clic en "uploading an existing file"
- Arrastrá todos los archivos y carpetas

### Paso 2 — Crear cuenta en Render

1. Entrá a https://render.com y creá una cuenta gratuita
2. En el dashboard, hacé clic en **"New +"** → **"Web Service"**
3. Conectá tu cuenta de GitHub y seleccioná el repositorio `finanzas-hogar`

### Paso 3 — Configurar el servicio

En la pantalla de configuración de Render:

| Campo | Valor |
|-------|-------|
| Name | `finanzas-hogar` |
| Region | `Ohio (US East)` o el más cercano |
| Branch | `main` |
| Runtime | `Node` |
| Build Command | `npm install` |
| Start Command | `node server.js` |
| Instance Type | `Free` |

### Paso 4 — Agregar disco persistente (MUY IMPORTANTE)

Sin esto los datos se borran al reiniciar el servidor.

1. En la misma pantalla, bajá hasta **"Disks"**
2. Hacé clic en **"Add Disk"**
3. Completá:
   - Mount Path: `/data`
   - Size: `1 GB` (es gratis en el tier gratuito)
4. Agregá la variable de entorno:
   - Key: `DATA_DIR`
   - Value: `/data`

### Paso 5 — Variables de entorno (opcional pero recomendado)

En la sección **"Environment Variables"** podés cambiar las contraseñas sin tocar el código:

| Key | Value |
|-----|-------|
| `PASS_DIEGO` | tu nueva contraseña |
| `PASS_JULIETA` | tu nueva contraseña |
| `SESSION_SECRET` | cualquier string largo y aleatorio |

### Paso 6 — Deploy

Hacé clic en **"Create Web Service"**. Render va a construir e instalar la app.
En 2-3 minutos vas a tener una URL del estilo:
`https://finanzas-hogar.onrender.com`

¡Esa URL funciona desde cualquier dispositivo!

> **Nota sobre el plan gratuito de Render:** El servidor se "duerme" después de 15 minutos sin uso.
> La primera vez que entrés puede tardar 30-60 segundos en despertar. Si querés que siempre esté activo,
> el plan Starter cuesta USD 7/mes.

---

## 🎨 OPCIÓN B: Deploy en Glitch.com (más simple, sin GitHub)

### Paso 1 — Crear proyecto

1. Entrá a https://glitch.com y creá una cuenta gratuita
2. Hacé clic en **"New Project"** → **"glitch-hello-node"**

### Paso 2 — Subir los archivos

1. En el editor de Glitch, borrá los archivos que vienen por defecto
2. Creá los archivos nuevos con el mismo contenido:
   - `server.js`
   - `package.json`
   - `public/index.html`

Los datos se van a guardar automáticamente en la carpeta `.data/` (que Glitch persiste).

### Paso 3 — ¡Listo!

Glitch te da una URL del estilo `https://finanzas-hogar.glitch.me`

> **Nota sobre Glitch gratuito:** El proyecto se "duerme" después de 5 minutos sin uso.
> Tarda unos segundos en despertar. Para proyectos siempre activos, Glitch Pro cuesta USD 8/mes.

---

## 🔧 Cambiar contraseñas

### En Render (con variables de entorno):
1. Ir a tu servicio en Render → Environment
2. Cambiar `PASS_DIEGO` o `PASS_JULIETA`
3. El servidor se reinicia automáticamente

### Directamente en el código (server.js):
Buscar estas líneas y cambiar los valores:
```js
const USERS = {
  diego:   process.env.PASS_DIEGO   || '23Oct22',
  julieta: process.env.PASS_JULIETA || '23Oct22',
};
```

---

## 💻 Usar localmente (en tu computadora)

Si tenés Node.js instalado:

```bash
npm install
node server.js
```

Luego abrí http://localhost:3000 en el navegador.

---

## 📱 Acceso desde el celular

Una vez deployado, entrás a la misma URL desde cualquier dispositivo.
Para tenerlo como app en el celular:
- **iPhone/iPad:** Safari → botón compartir → "Agregar a pantalla de inicio"
- **Android:** Chrome → menú (3 puntos) → "Agregar a pantalla de inicio"
