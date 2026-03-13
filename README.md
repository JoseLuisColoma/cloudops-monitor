# CloudOps Monitor

CloudOps Monitor es una aplicación full-stack orientada a operaciones y monitorización, diseñada como una consola interna para gestionar incidencias y despliegues de forma estructurada y profesional.

La aplicación permite registrar incidencias operativas, registrar deployments, visualizar el estado general del sistema y trabajar con una interfaz guiada más cercana a una herramienta real de operación DevOps/SRE que a una simple demo CRUD.

---

## Funcionalidades principales

### 1. Gestión de incidencias
La aplicación permite registrar incidencias con campos normalizados:

- tipo de incidencia
- servicio afectado
- severidad
- estado
- región
- owner
- descripción

Además, permite:

- listar incidencias
- filtrar por severidad, estado y owner
- buscar por texto
- cambiar rápidamente el estado de una incidencia
- eliminar incidencias

### 2. Gestión de deployments
La aplicación permite registrar deployments con estructura profesional:

- servicio
- tipo de deployment
- versión
- entorno
- estado
- owner
- ventana de despliegue

Además, permite:

- listar deployments
- filtrar por entorno, estado y owner
- buscar por texto
- cambiar rápidamente el estado de un deployment
- eliminar deployments

### 3. Dashboard operativo
La interfaz incluye indicadores de alto nivel para dar contexto operativo inmediato:

- número de servicios
- incidencias activas
- incidencias críticas
- deployments en ejecución
- deployments en producción

### 4. Interfaz mejorada para operación
La UI está pensada para ser más usable por operadores:

- formularios guiados
- selectores con opciones cerradas
- badges de color para estados y severidades
- acciones rápidas
- detalle visual ordenado por líneas
- numeración de incidencias y deployments

---

## Stack tecnológico

### Frontend
- React
- Vite

### Backend
- FastAPI
- SQLAlchemy

### Base de datos
- PostgreSQL

### Infraestructura
- Docker
- Docker Compose
- NGINX

---

## Arquitectura

La aplicación está compuesta por cuatro servicios principales:

### 1. `frontend`
Aplicación React que renderiza la interfaz de usuario y consume la API del backend.

### 2. `backend`
API REST construida con FastAPI. Se encarga de:

- exponer endpoints
- validar payloads
- interactuar con PostgreSQL
- gestionar incidencias y deployments

### 3. `db`
Contenedor PostgreSQL donde se almacenan los datos persistentes de la aplicación.

### 4. `nginx`
Punto de entrada de la aplicación. Actúa como reverse proxy:

- enruta la web al frontend
- enruta `/api/*` al backend

---

## Flujo de funcionamiento

1. El usuario accede a la aplicación a través de NGINX.
2. El frontend React carga la interfaz y solicita datos al backend.
3. FastAPI consulta PostgreSQL mediante SQLAlchemy.
4. El backend devuelve los datos en JSON.
5. React renderiza formularios, KPIs y listados.
6. Las operaciones de creación, actualización o borrado se envían a la API y persisten en base de datos.

---

## Estructura del proyecto

```text
cloudops-monitor/
├── backend/
│   ├── Dockerfile
│   ├── requirements.txt
│   └── app/
│       ├── __init__.py
│       ├── db.py
│       ├── main.py
│       ├── models.py
│       ├── schemas.py
│       └── routers/
│           ├── __init__.py
│           ├── services.py
│           ├── incidents.py
│           └── deployments.py
├── frontend/
│   ├── Dockerfile
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── App.jsx
│       └── main.jsx
├── nginx/
│   └── default.conf
├── docker-compose.yml
├── .env
└── README.md
```

---

## Modelo de datos

### Tabla `services`
Representa los servicios monitorizados.

Campos principales:

- `id`
- `name`
- `status`
- `region`
- `latency`

### Tabla `incidents`
Representa incidencias operativas normalizadas.

Campos principales:

- `id`
- `incident_type`
- `service_name`
- `severity`
- `status`
- `region`
- `owner`
- `description`

### Tabla `deployments`
Representa deployments registrados.

Campos principales:

- `id`
- `service_name`
- `deployment_type`
- `version`
- `environment`
- `status`
- `owner`
- `window`

---

## Endpoints disponibles

### Healthcheck
- `GET /api/health`

### Services
- `GET /api/services/`

### Incidents
- `GET /api/incidents/`
- `GET /api/incidents/{incident_id}`
- `POST /api/incidents/`
- `PUT /api/incidents/{incident_id}`
- `DELETE /api/incidents/{incident_id}`

### Deployments
- `GET /api/deployments/`
- `GET /api/deployments/{deployment_id}`
- `POST /api/deployments/`
- `PUT /api/deployments/{deployment_id}`
- `DELETE /api/deployments/{deployment_id}`

---

## Cómo levantar el proyecto

### Requisitos previos
Necesitas tener instalado:

- Docker
- Docker Compose

### Arranque desde cero

Desde la raíz del proyecto:

```bash
docker compose down -v --remove-orphans
docker compose up --build
```

Esto:

1. elimina contenedores y volúmenes anteriores
2. reconstruye imágenes
3. levanta la base de datos
4. espera a que PostgreSQL esté disponible
5. arranca backend, frontend y nginx

---

## URLs de acceso

### Aplicación web
```text
http://localhost:9999
```

### API backend
```text
http://localhost:8000
```

### Healthcheck
```text
http://localhost:8000/api/health
```

---

## Ejemplos de uso con curl

### Healthcheck
```bash
curl http://localhost:8000/api/health
```

### Crear una incidencia
```bash
curl -X POST http://localhost:8000/api/incidents/ \
  -H "Content-Type: application/json" \
  -d '{
    "incident_type": "CPU saturation",
    "service_name": "Orders Worker",
    "severity": "critical",
    "status": "identified",
    "region": "eu-west-1",
    "owner": "Jose Luis",
    "description": "High CPU detected in production worker nodes"
  }'
```

### Listar incidencias
```bash
curl http://localhost:8000/api/incidents/
```

### Crear un deployment
```bash
curl -X POST http://localhost:8000/api/deployments/ \
  -H "Content-Type: application/json" \
  -d '{
    "service_name": "Customer Portal",
    "deployment_type": "feature release",
    "version": "v2.4.0",
    "environment": "dev",
    "status": "running",
    "owner": "Jose Luis",
    "window": "afternoon"
  }'
```

### Listar deployments
```bash
curl http://localhost:8000/api/deployments/
```

---

## Configuración de Docker Compose

El entorno se levanta mediante `docker-compose.yml` con los siguientes servicios:

- `db`
- `backend`
- `frontend`
- `nginx`

### Características destacadas
- PostgreSQL con volumen persistente
- healthcheck en base de datos
- backend dependiente del estado healthy de PostgreSQL
- NGINX como reverse proxy
- frontend y backend desacoplados

---

## Notas de desarrollo

### Base de datos
La aplicación usa PostgreSQL dentro de Docker y SQLAlchemy para la persistencia.

### Creación de tablas
Las tablas se crean al arrancar el backend.

### Importante
Si cambias el modelo de datos durante desarrollo, puede ser necesario reiniciar volúmenes:

```bash
docker compose down -v
docker compose up --build
```

---

## Posibles mejoras futuras

### Backend
- añadir `created_at` y `updated_at`
- migraciones con Alembic
- validaciones más estrictas
- autenticación JWT
- roles de usuario

### Frontend
- edición completa de incidencias y deployments
- tablas más avanzadas
- paginación
- modales de edición
- notificaciones visuales
- dashboard más visual con gráficas

### DevOps
- tests automatizados
- CI/CD con GitHub Actions
- despliegue en cloud
- monitorización con Prometheus y Grafana

---

## Objetivo del proyecto

Este proyecto sirve como base para una consola interna de operaciones, pensada para practicar y demostrar conocimientos en:

- desarrollo full-stack
- arquitectura con contenedores
- APIs REST
- Docker Compose
- modelado de datos
- operaciones DevOps/SRE

---

## Autor

Proyecto desarrollado por jocodev.

