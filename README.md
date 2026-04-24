# Peguita.cl 🚀

**Peguita.cl** es una plataforma moderna diseñada para conectar de manera rápida y eficiente a personas que necesitan ayuda con tareas específicas (peguitas) con trabajadores locales dispuestos a realizarlas.

![Peguita Platform](https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&q=80&w=1200&h=400)

## ✨ Características Principales

- **Publicación de Peguitas**: Interfaz intuitiva para describir tareas, establecer presupuestos y seleccionar ubicaciones.
- **Feed en Tiempo Real**: Visualización de ofertas de trabajo disponibles con filtrado avanzado por categoría, comuna y rango de pago.
- **Gestión de Perfiles**: Perfiles de usuario personalizados con historial de trabajos publicados y tomados.
- **Geolocalización**: Sistema basado en regiones y comunas de Chile.
- **Diseño Premium**: Interfaz fluida con animaciones suaves (Framer Motion) y estética moderna (Glassmorphism).

## 🛠️ Stack Tecnológico

### Frontend
- **React 19** (Vite)
- **TypeScript**
- **Framer Motion** (Animaciones)
- **Lucide React** (Iconografía)
- **CSS Vanilla** (Custom Design System)

### Backend
- **Node.js** & **Express**
- **TypeScript**
- **PostgreSQL** (Persistencia de datos)
- **Repository Pattern** (DAO) para acceso a datos limpio y mantenible.

## 🚀 Instalación y Configuración

### Requisitos Previos
- Node.js (v18+)
- PostgreSQL (v14+)
- npm o yarn

### 1. Clonar el repositorio
```bash
git clone https://github.com/davidvp16/peguita-web.git
cd peguita-web
```

### 2. Configuración del Backend
```bash
cd server
npm install
```

Crea un archivo `.env` en la carpeta `server/` con las siguientes variables:
```env
PORT=4000
DB_HOST=localhost
DB_USER=tu_usuario
DB_PASSWORD=tu_password
DB_NAME=peguita_db
DB_PORT=5432
```

Inicia el servidor de desarrollo:
```bash
npm run dev
```

### 3. Configuración del Frontend
```bash
# Desde la raíz del proyecto
npm install
npm run dev
```

El frontend estará disponible en `http://localhost:5173` y se conectará al backend en `http://localhost:4000/api`.

## 📂 Estructura del Proyecto

```text
peguita-web/
├── server/               # Backend Express
│   ├── src/
│   │   ├── config/      # Configuración de DB
│   │   ├── controllers/  # Lógica de manejo de peticiones
│   │   ├── repositories/ # Capa de acceso a datos (SQL)
│   │   ├── routes/       # Definición de endpoints
│   │   └── index.ts      # Punto de entrada
├── src/                  # Frontend React
│   ├── components/      # Componentes reutilizables
│   ├── context/         # Estados globales (Auth, Jobs)
│   ├── pages/           # Vistas principales
│   ├── services/        # Llamadas a la API
│   └── data.ts          # Interfaces de TypeScript
```

## 🔌 API Endpoints (Resumen)

### Jobs
- `GET /api/jobs` - Obtener todos los trabajos (Paginado).
- `GET /api/jobs/:id` - Detalles de un trabajo específico.
- `POST /api/jobs` - Publicar una nueva peguita.
- `GET /api/jobs/user/:userId` - Trabajos de un usuario específico.
- `PATCH /api/jobs/:id/discard` - Marcar peguita como descartada.

### Users
- `GET /api/users/:id` - Perfil de usuario.
- `PUT /api/users/:id` - Actualizar información de perfil.

### Metadata
- `GET /api/metadata/categories` - Listado de categorías.
- `GET /api/metadata/regions` - Listado de regiones.
- `GET /api/metadata/communes` - Listado de comunas.

## 🤝 Contribuir

1. Haz un Fork del proyecto.
2. Crea tu rama de característica (`git checkout -b feature/AmazingFeature`).
3. Haz commit de tus cambios (`git commit -m 'Add some AmazingFeature'`).
4. Haz Push a la rama (`git push origin feature/AmazingFeature`).
5. Abre un Pull Request.

## 📄 Licencia

Distribuido bajo la Licencia MIT. Ver `LICENSE` para más información.

---
Desarrollado con ❤️ por la comunidad de Peguita.cl
