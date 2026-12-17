# BookHub
Aplicación web full stack para administrar el catálogo de una biblioteca y sus préstamos.

## Tecnologías
React, React Router, Vite, CSS, Node.js, Express y persistencia en archivo JSON.

## Instalación y ejecución
Requiere Node.js 18 o superior. Usar dos terminales.

    cd backend && npm install && npm start     # http://localhost:4000
    cd frontend && npm install && npm start    # http://localhost:5173

## Endpoints
| Método | Ruta | Función |
|---|---|---|
| GET | /api/libros?buscar=&categoria=&disponible= | Listar y filtrar |
| GET | /api/libros/:id | Obtener un libro |
| POST | /api/libros | Crear |
| PUT | /api/libros/:id | Actualizar |
| DELETE | /api/libros/:id | Eliminar |
| PUT | /api/libros/:id/prestar | Prestar (body: { "nombre": "Ana" }) |
| PUT | /api/libros/:id/devolver | Devolver |
