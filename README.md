# erty

**Recopila feedback de tus usuarios en 2 minutos.** Un widget embebible + panel de administración para recoger comentarios, reportes de errores y solicitudes de funcionalidades en cualquier sitio web o aplicación.

---

## El Problema

Toda empresa, app o sitio web necesita escuchar a sus usuarios. Pero las soluciones existentes como Canny ($400+/mes) o UserVoice son caras, complejas y almacenan los datos en servidores ajenos.

## La Solución: erty

- **1 línea de código** para instalar el widget en tu sitio
- **Panel de administración** incluido para gestionar todo el feedback
- **Self-hosted**: tus datos son tuyos (compatible GDPR)
- **Ligero**: sin dependencias pesadas, arranca en segundos
- **Multi-idioma**: soporte para español e inglés de serie

---

## Inicio Rápido

### Opción 1: Docker (recomendado)

```bash
git clone <repo-url> && cd erty
docker compose up -d
```

Abre `http://localhost:3000` y crea tu cuenta de administrador.

### Opción 2: Node.js

```bash
git clone <repo-url> && cd erty
npm install
npm start
```

Requisitos: Node.js 18+

---

## Cómo Funciona

### 1. Crea un proyecto

Entra al panel (`/dashboard`), ve a **Projects** y crea un proyecto nuevo. Recibirás una API key.

### 2. Instala el widget

Copia el snippet y pégalo en tu sitio web, justo antes de `</body>`:

```html
<script src="https://tu-servidor.com/widget/erty.js" data-key="erty_tu_api_key"></script>
```

### 3. Recibe feedback

Tus usuarios verán un botón flotante. Al hacer clic, pueden enviar:
- **Comentarios** generales
- **Reportes de errores** (bugs)
- **Solicitudes** de funcionalidades

### 4. Gestiona todo desde el panel

- Filtra por proyecto, tipo y estado
- Cambia el estado: Abierto → En Progreso → Resuelto → Cerrado
- Exporta todo a CSV
- Estadísticas y gráficas de actividad

---

## Configuración del Widget

El widget se personaliza con atributos `data-*`:

| Atributo | Descripción | Default |
|---|---|---|
| `data-key` | API key del proyecto (obligatorio) | — |
| `data-position` | Posición: `bottom-right`, `bottom-left`, `top-right`, `top-left` | `bottom-right` |
| `data-color` | Color principal del widget (hex) | `#6C5CE7` |
| `data-lang` | Idioma: `en`, `es` | `en` |

Ejemplo con personalización:

```html
<script
  src="https://tu-servidor.com/widget/erty.js"
  data-key="erty_xxx"
  data-position="bottom-left"
  data-color="#E74C3C"
  data-lang="es"
></script>
```

---

## API

### Endpoints públicos (requieren API key)

| Método | Ruta | Descripción |
|---|---|---|
| `POST` | `/api/feedback` | Enviar feedback (usado por el widget) |

### Endpoints de administración (requieren token de sesión)

| Método | Ruta | Descripción |
|---|---|---|
| `POST` | `/api/auth/setup` | Crear cuenta admin inicial |
| `POST` | `/api/auth/login` | Iniciar sesión |
| `GET` | `/api/projects` | Listar proyectos |
| `POST` | `/api/projects` | Crear proyecto |
| `GET` | `/api/feedback/admin` | Listar feedback (con filtros y paginación) |
| `PATCH` | `/api/feedback/admin/:id` | Actualizar estado |
| `GET` | `/api/feedback/admin/stats` | Estadísticas del dashboard |
| `GET` | `/api/feedback/admin/export` | Exportar feedback a CSV |

### Ejemplo: enviar feedback con curl

```bash
curl -X POST https://tu-servidor.com/api/feedback \
  -H "Content-Type: application/json" \
  -H "x-api-key: erty_tu_api_key" \
  -d '{"type": "bug", "message": "El botón de pago no funciona", "email": "user@mail.com"}'
```

---

## Arquitectura

```
erty/
├── server/              # Backend API (Express + SQLite)
│   ├── index.js         # Servidor principal
│   ├── database.js      # SQLite con better-sqlite3
│   ├── routes/
│   │   ├── auth.js      # Autenticación admin
│   │   ├── projects.js  # CRUD de proyectos
│   │   └── feedback.js  # Feedback público + admin
│   └── middleware/
│       └── auth.js      # Middleware de autenticación
├── widget/
│   └── erty.js          # Widget embebible (vanilla JS, 0 deps)
├── dashboard/
│   ├── index.html       # Panel de administración (SPA)
│   ├── style.css
│   └── app.js
├── Dockerfile
├── docker-compose.yml
└── package.json
```

---

## Por Qué Elegir erty

| | erty | Canny | UserVoice |
|---|---|---|---|
| **Precio** | Gratis (self-hosted) | Desde $400/mes | Desde $699/mes |
| **Datos** | Tuyos, en tu servidor | En sus servidores | En sus servidores |
| **Instalación** | 1 línea de código | SDK complejo | SDK complejo |
| **GDPR** | Totalmente compatible | Requiere DPA | Requiere DPA |
| **Personalización** | Total (código abierto) | Limitada | Limitada |
| **Dependencias** | Node.js + SQLite | — | — |

---

## Variables de Entorno

| Variable | Descripción | Default |
|---|---|---|
| `PORT` | Puerto del servidor | `3000` |
| `ERTY_DB_PATH` | Ruta al archivo de base de datos SQLite | `./data/erty.db` |

---

## Licencia

MIT
