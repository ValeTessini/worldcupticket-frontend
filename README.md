# WorldCupTicket — Frontend

Aplicación React + Vite + TypeScript + Tailwind para compra de entradas del Mundial 2026. El panel de administración usa MUI; el sitio público usa Tailwind.

## Requisitos

- Node.js 20+
- Backend `worldcupticket` corriendo en el puerto 8080

## Ejecutar

```bash
npm install
npm run dev
```

La app queda en `http://localhost:3000`. Vite proxya `/api` hacia `http://localhost:8080`, por lo que `VITE_API_URL` puede quedar vacío en desarrollo.

## Variables

```env
VITE_API_URL=
```

Para apuntar a un backend remoto, usar la URL del Gateway.

## Funcionalidades

- Catálogo de partidos y estadios, filtros y mapa de sectores.
- Carrito con máximo 6 entradas por orden.
- Checkout con MercadoPago sandbox.
- Páginas de resultado de pago.
- Historial de compras y “Mis entradas”.
- Un QR y PDF descargable por entrada individual.
- Edición de perfil y logout.
- Panel admin MUI en `/admin`:
  - Dashboard de ventas.
  - ABM de partidos, precios y pausa de ventas.
  - Edición de sectores, capacidad y VIP.

## Scripts

```bash
npm run dev
npm run lint
npm run build
npm run preview
```

## Acceso admin

Iniciar sesión con el usuario definido por `ADMIN_EMAIL` / `ADMIN_PASSWORD` en el `.env` del backend. El link “Panel admin” aparece en el menú de cuenta.
