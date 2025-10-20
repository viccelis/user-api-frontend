Frontend del proyecto de perfiles de usuario — React + Vite.

Requisitos:
- Node.js 16 o superior
- Backend corriendo en http://localhost:3000

Instalacion:
npm install

Ejecución:
npm run dev
Luego abre http://localhost:5173


Descripción:

Consume la API GET /users y POST /users.

Permite crear nuevos perfiles que se muestran inmediatamente sin recargar.

Los datos son manejados en memoria (sin base de datos).

Estructura:

src/
 ├── components/
 │   ├── Form.jsx
 │   ├── Users.jsx
 │   └── User.jsx
 ├── App.jsx
 ├── main.jsx
 └── index.css

 