# Gestor de Productos — Frontend

Cliente web para la API [Gestor de Productos](https://github.com/Porfirio-Ramirez/gestor-productos) (Spring Boot). Permite iniciar sesión, registrarse, verificar el email, recuperar la contraseña, explorar el catálogo y, para usuarios `ADMIN`, administrar productos, categorías, marcas y usuarios.

> La interfaz está en inglés; la documentación y el código están en español.

## Stack tecnológico

- **React** + **Vite**
- **Tailwind CSS v4** (colores personalizados con `@theme`, fuente Outfit)
- **React Router** para la navegación y rutas protegidas
- **Axios** con interceptor que añade el JWT a cada petición
- **jwt-decode** para leer rol, email y expiración del token
- **lucide-react** para los iconos

## Características

- Login, registro, verificación de email y recuperación/reseteo de contraseña
- Checklist en vivo de requisitos de contraseña (registro y reseteo)
- Rutas protegidas por rol (`USER` / `ADMIN`)
- Cierre de sesión automático al expirar el token, con aviso "Tu sesión expiró" en el login
- Catálogo de productos con filtro por categoría y búsqueda
- Panel de administración: productos, categorías, marcas y usuarios (buscar por email, habilitar/deshabilitar, cambiar rol, eliminar)
- Formularios en modales, diálogos de confirmación y notificaciones (toasts)

## Requisitos previos

- Node.js (versión LTS)
- Backend corriendo en `http://localhost:8080` (el CORS del backend permite los puertos `5173` y `3000`)

## Cómo levantar el proyecto

```bash
npm install
npm run dev
```

La app queda en `http://localhost:5173`.

Si `npm install` falla con un error `ERESOLVE`:

```bash
npm install --legacy-peer-deps
```

## Configuración de la API

La URL base del backend está en `src/api/axios.js`. Si el backend corre en otra dirección, cámbiala ahí.

## Rutas

| Ruta                | Descripción                              | Acceso  |
|---------------------|-------------------------------------------|---------|
| `/login`            | Inicio de sesión                          | Público |
| `/register`         | Registro                                  | Público |
| `/verify-email`     | Confirma el email (llega por correo)      | Público |
| `/forgot-password`  | Solicita recuperación de contraseña       | Público |
| `/reset-password`   | Define la nueva contraseña (token en URL) | Público |
| `/products`         | Catálogo de productos                     | Autenticado |
| `/admin/users`      | Administración de usuarios                | ADMIN   |
| `/admin/categories` | Administración de categorías              | ADMIN   |
| `/admin/brands`     | Administración de marcas                  | ADMIN   |

Los enlaces de los correos de verificación y reseteo apuntan a `http://localhost:5173`.

## Crear el primer administrador

Todo usuario nuevo se registra con rol `USER`. Para el primer `ADMIN`:

1. Regístrate desde `/register`.
2. Verifica el email con el enlace que llega al correo.
3. En MySQL ejecuta:

   ```sql
   UPDATE app_users SET role = 'ADMIN' WHERE email = 'tu@correo.com';
   ```

4. Cierra sesión y vuelve a entrar: el rol viaja dentro del token, así que hace falta uno nuevo.

Después, ese admin puede promover a otros usuarios desde `/admin/users`.

## Cómo funciona la autenticación

- Al hacer login, el JWT se guarda en `localStorage`.
- Un interceptor de Axios lo envía en el header `Authorization: Bearer <token>`.
- El rol y la expiración se leen del token con `jwt-decode`. Esto **solo sirve para ajustar la interfaz**: la seguridad real la aplica el backend en cada endpoint.
- `AuthContext` programa un temporizador con la expiración; al vencer, limpia la sesión y redirige al login.
- Nota: `localStorage` es vulnerable a XSS; en producción conviene usar cookies `httpOnly`.

## Estructura del proyecto

```
src/
├── api/          # Llamadas al backend (axios, auth, products, categories, brands, users)
├── components/   # NavBar, Modal, ConfirmDialog, ProductCard, ProductForm, UserRow, CatalogAdmin...
├── context/      # AuthContext y ToastContext (instancia, provider y hook por separado)
├── pages/        # Login, Register, ForgotPassword, ResetPassword, VerifyEmail, Products, UsersAdmin, Categories, Brands
├── utils/        # token.js, passwordRules.js
├── App.jsx       # Definición de rutas
├── main.jsx      # Punto de entrada (BrowserRouter > AuthProvider > ToastProvider > App)
└── index.css     # Tailwind y tema de colores
```

## Scripts

| Comando           | Descripción                          |
|-------------------|---------------------------------------|
| `npm run dev`     | Servidor de desarrollo con HMR        |
| `npm run build`   | Build de producción en `dist/`        |
| `npm run preview` | Sirve el build localmente             |
| `npm run lint`    | Ejecuta ESLint                        |