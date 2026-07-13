# Wilson Tenis Argentina

Proyecto final de React JS. Es un eCommerce de productos de tenis con catálogo,
detalle de producto, carrito de compras, autenticación de usuarios y panel de
gestión de productos.

## Tecnologías

- React + Vite
- React Router
- Context API
- Firebase Authentication
- Cloud Firestore
- React-Bootstrap / Bootstrap
- styled-components
- React Icons
- React Helmet Async

## Instalación

```bash
npm install --legacy-peer-deps
```

## Configuración de Firebase

Crear un archivo `.env` en la raíz del proyecto usando como base `.env.example`.

```bash
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```

En Firebase hay que tener habilitado:

- Authentication con Email/Password.
- Cloud Firestore.

Para cargar el catálogo inicial en Firestore:

```bash
npm run seed
```

## Usuario de prueba

Si no se configura Firebase, se puede probar el acceso con:

```bash
Email: usuario@demo.com
Contraseña: 123456
```

## Comandos

```bash
npm run dev
npm run build
npm run preview
npm run lint
```

## Notas

El proyecto incluye rutas públicas y privadas. El carrito y el panel de gestión
requieren iniciar sesión.
