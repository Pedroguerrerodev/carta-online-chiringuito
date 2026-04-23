# Carta Online Chiringuito

Landing inmersiva para la carta online de un chiringuito de Malaga, construida con Next.js y pensada con una direccion visual tipo Awwwards.

## Stack

- Next.js 16
- React 19
- TypeScript
- Tailwind CSS 4
- Framer Motion

## Desarrollo local

Requisitos:

- Node.js 20 o superior
- pnpm

Instalacion:

```bash
pnpm install
```

Servidor de desarrollo:

```bash
pnpm dev
```

La aplicacion queda disponible en `http://localhost:3000`.

## Scripts

```bash
pnpm dev
pnpm build
pnpm start
pnpm lint
```

## Estructura principal

- `app/`: rutas, layout global y metadata
- `components/immersive/`: secciones principales de la experiencia
- `lib/`: i18n, datos de carta y utilidades
- `public/mardeluz/`: imagenes del proyecto

## Despliegue

Este proyecto puede desplegarse en plataformas compatibles con Next.js como Netlify o Vercel.

Para produccion:

```bash
pnpm build
```

## Estado actual

- Navegacion inmersiva en desktop
- Ajustes especificos para experiencia movil
- Carta interactiva con preview de platos en desktop y movil
