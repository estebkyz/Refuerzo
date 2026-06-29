# Sistema de Gestión de Clientes — ADSO Trimestre 3

Aplicación **Full Stack** para gestionar clientes con autenticación JWT.

- **Backend:** Node.js + Express + MongoDB Atlas
- **Frontend:** React + Vite + Material UI

---

## ⚙️ Variables de Entorno

Crear el archivo `backend/.env` con el siguiente contenido:

```
PORT=4000
MONGO_URI=mongodb+srv://esteban:cGrmvQUqYU8BNWNE@cluster0.ugvp4gn.mongodb.net/refuerzo?appName=Cluster0
JWT_SECRET=supersecretkey
```

---

## 🚀 Cómo correr el proyecto

### 1. Backend
```bash
cd backend
npm install
node index.js
```
Debe aparecer:
```
Servidor en el puerto 4000
MongoDB conectado
```

### 2. Frontend
```bash
cd frontend
npm install
npm run dev
```
Abrir en el navegador: `http://localhost:5173`

---

## 👤 Crear el usuario administrador (solo la primera vez)

Usar **Thunder Client** o Postman:

- **Método:** `POST`
- **URL:** `http://localhost:4000/api/auth/register`
- **Body (JSON):**
```json
{
  "username": "admin",
  "password": "admin123"
}
```

---

## 📌 Endpoints de la API

### Autenticación

| Método | URL | Descripción |
|--------|-----|-------------|
| `POST` | `/api/auth/register` | Registrar usuario |
| `POST` | `/api/auth/login` | Iniciar sesión → devuelve Token |

### Clientes (requieren Token JWT en el header `Authorization: Bearer <token>`)

| Método | URL | Descripción |
|--------|-----|-------------|
| `GET` | `/api/clientes` | Obtener todos los clientes |
| `POST` | `/api/clientes` | Crear un cliente |
| `PUT` | `/api/clientes/:id` | Editar un cliente |
| `DELETE` | `/api/clientes/:id` | Eliminar un cliente |

### Body para crear / editar un cliente:
```json
{
  "documento": "1234567890",
  "nombre": "Juan Pérez",
  "direccion": "Calle 10 #5-20",
  "telefono": "3001234567"
}
```

---

## 🛠️ Tecnologías usadas

| Capa | Tecnología |
|------|-----------|
| Servidor | Node.js + Express |
| Base de datos | MongoDB Atlas (Mongoose) |
| Autenticación | JWT (jsonwebtoken) |
| Frontend | React + Vite |
| UI | Material UI (MUI v9) |
| HTTP requests | fetch API |
