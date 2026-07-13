# Wilson Tenis Argentina — eCommerce (Proyecto Final React JS)

eCommerce de tenis desarrollado con **React + Vite**. Incluye carrito con Context API,
autenticación y CRUD de productos con **Firebase**, rutas privadas, búsqueda en tiempo
real, paginación, diseño responsive con **React-Bootstrap** y **styled-components**,
íconos con **React Icons** y SEO dinámico con **React Helmet**.

## Stack y tecnologías

- **React 19** + **Vite**
- **React Router DOM** (ruteo y rutas privadas)
- **Context API** (carrito y autenticación)
- **Firebase** (Authentication + Cloud Firestore, SDK oficial modular v9+)
- **React-Bootstrap** + **Bootstrap 5** (grillas, Card, Form, Modal, Spinner, Alert, Pagination)
- **styled-components** (componentes estilizados)
- **React Icons** (iconografía)
- **React Helmet Async** (títulos y metadatos por página)

## Requerimientos cubiertos

1. **Carrito + autenticación**: `CartContext`/`useCart`, `AuthContext`/`useAuth`,
   login y registro con Firebase Authentication, rutas privadas (`/carrito`, `/admin`)
   mediante `PrivateRoute`.
2. **CRUD de productos con Firebase**: alta, edición y baja sobre Cloud Firestore,
   formulario controlado con validaciones, **modal de confirmación** antes de eliminar,
   spinners de carga y mensajes de error/éxito.
3. **Diseño y responsividad**: grilla de React-Bootstrap, styled-components,
   íconos de React Icons y metadatos dinámicos con React Helmet.
4. **Búsqueda y paginación**: barra de búsqueda en tiempo real y paginador.
5. **Despliegue**: build de producción con Vite, README y `.env.example`.

## Instalación

> ⚠️ El proyecto usa React 19. Algunas librerías declaran React 18 como *peer
> dependency*, por lo que la instalación debe hacerse con `--legacy-peer-deps`
> para evitar conflictos.

```bash
npm install --legacy-peer-deps
```

Si preferís, podés crear un archivo `.npmrc` en la raíz con el contenido
`legacy-peer-deps=true` y luego correr `npm install` normal.

### Si `npm install` se cuelga en Windows

Si el comando queda colgado (sin salida y termina con error):

1. Evitá correrlo desde un disco externo o de red (`I:\`, USB, etc.). Copiá el
   proyecto a un disco local (`C:\`) y probá de nuevo.
2. Verificá el registry y proxy: `npm config get registry` (debe ser
   `https://registry.npmjs.org/`), `npm config get proxy` y `npm config get https-proxy`
   (deben ser `null`).
3. Limpiá la caché: `npm cache clean --force`.
4. Alternativa: usar `pnpm install` o `yarn`.

## Variables de entorno (Firebase)

Copiá `.env.example` como `.env` y completá con las credenciales de tu proyecto
(Consola de Firebase → *Project Settings* → *General* → *Tus apps* → *SDK config*):

```bash
VITE_FIREBASE_API_KEY=tu_api_key
VITE_FIREBASE_AUTH_DOMAIN=tu_proyecto.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=tu_project_id
VITE_FIREBASE_STORAGE_BUCKET=tu_proyecto.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=tu_sender_id
VITE_FIREBASE_APP_ID=tu_app_id
```

En la consola de Firebase, habilitá **Authentication → Email/Password** y creá una
base de datos **Cloud Firestore**.

### Carga inicial del catálogo

Para poblar Firestore con el catálogo de ejemplo (una sola vez), ejecutá:

```bash
npm run seed
```

El script lee `public/productos.json` y crea la colección `products`. Si la
colección ya tiene datos, no hace nada (evita duplicados).

### Modo demo (sin Firebase)

Si dejás el `.env` vacío, la app arranca igual en modo demo:

- El catálogo se lee de `public/productos.json`.
- Podés iniciar sesión con **usuario@demo.com** / **123456** para probar el flujo privado.

## Comandos

```bash
npm run dev       # entorno de desarrollo
npm run build     # build de producción
npm run preview   # previsualizar el build
npm run lint      # linter
```

## Estructura

```
src/
├── components/     # Layout, productos, carrito, auth
├── context/        # CartContext y AuthContext (Context API)
├── firebase/       # Inicialización del SDK (auth y firestore)
├── pages/          # Home, catálogo, detalle, RF, login, registro, admin, carrito
├── services/       # productsService (CRUD con Firestore)
├── styles/         # styled-components
└── utils/          # helpers del formulario de productos
```

## Pruebas de compatibilidad

Antes de entregar, verificar en Chrome, Edge y Firefox, y revisar las vistas
mobile/tablet desde las herramientas de desarrollo del navegador. Confirmar que
`npm run lint` y `npm run build` finalizan sin errores.
