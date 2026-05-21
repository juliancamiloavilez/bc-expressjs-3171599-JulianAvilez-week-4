# 🎮 Arcade Machines API

API REST desarrollada con Express + TypeScript para administrar máquinas arcade de una sala de videojuegos.

---

# 🚀 Tecnologías utilizadas

- Node.js
- Express
- TypeScript
- Zod
- Winston
- Morgan
- PNPM

---

# 📋 Dominio asignado

Sala de videojuegos / Arcade Machines

---

# 🕹️ Recurso principal

ArcadeMachine

---

# 📦 Campos del schema

| Campo | Tipo | Validación |
|---|---|---|
| name | string | Obligatorio |
| game | string | Obligatorio |
| tokensRequired | number | Entero positivo |
| available | boolean | Obligatorio |
| lastMaintenance | string | Opcional |

---

# ✅ Funcionalidades

- CRUD básico de máquinas arcade
- Validación de datos con Zod
- Manejo estructurado de errores con AppError
- Logging profesional con Winston y Morgan
- Middleware para rutas inexistentes
- Arquitectura en capas:
  - Routes
  - Controllers
  - Services
  - Repositories

---

# 📁 Estructura del proyecto

```txt
src/
├── config/
├── controllers/
├── errors/
├── middlewares/
├── repositories/
├── routes/
├── schemas/
├── services/
├── app.ts
├── server.ts
└── types.ts
```

---

# ⚙️ Instalación

Clonar el repositorio:

```bash
git clone URL_DEL_REPOSITORIO
```

Entrar al proyecto:

```bash
cd arcade-api-week4
```

Instalar dependencias:

```bash
pnpm install
```

---

# ▶️ Ejecutar proyecto

```bash
pnpm dev
```

Servidor:

```txt
http://localhost:3000
```

---

# 📌 Endpoints

| Método | Endpoint | Descripción |
|---|---|---|
| GET | /api/v1/items | Obtener todas las máquinas |
| GET | /api/v1/items/:id | Obtener máquina por ID |
| POST | /api/v1/items | Crear máquina arcade |

---

# 🧪 Ejemplo POST

## Endpoint

```http
POST /api/v1/items
```

## Body

```json
{
  "name": "Neo Arcade",
  "game": "Street Fighter",
  "tokensRequired": 2,
  "available": true
}
```

---

# ❌ Manejo de errores

## Body inválido → 400

```json
{
  "issues": []
}
```

## ID inválido → 400

```json
{
  "issues": []
}
```

## ID inexistente → 404

```json
{
  "message": "Machine not found"
}
```

## Ruta inexistente → 404

```json
{
  "message": "Route not found"
}
```

---

# 📝 Logs

La aplicación utiliza:

- Winston
- Morgan

Para registrar:
- requests HTTP
- errores
- inicio del servidor

---

# Imagenes 
https://docs.google.com/document/d/1FRiTrYHS7XuyvISWQ7RZeQ3OiFqWwyD_k9JS5FeNGXk/edit?usp=sharing

# 👨‍💻 Autor

Julian Camilo Avilez Caviedes