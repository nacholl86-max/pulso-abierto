# Pulso Abierto — Actividad 4 · Programación Web

Aplicación académica desarrollada con React, TypeScript y Vite para consultar los precios de Bitcoin, Ethereum y Solana en dólares estadounidenses mediante la API pública de CoinGecko. Permite buscar y filtrar resultados, navegar a páginas de detalle y marcar favoritos que se conservan después de recargar.

## Tecnologías

React, TypeScript, Vite, React Router, Zustand (con `persist` en `localStorage`), Zod, Vitest y Testing Library.

## Instalación y ejecución local

Requiere Node.js 20.19+ o 22.12+ y npm.

```bash
npm ci
npm run dev
```

Abrir la dirección local indicada por Vite.

## Pruebas y compilación

```bash
npm run test
npm run typecheck
npm run build
npm run preview
```

Abrir la dirección local indicada por `preview` para comprobar el build. Este proyecto no dispone de un script `lint`, por lo que `npm run lint` no corresponde a la configuración actual. Las pruebas usan mocks y no realizan consultas reales a CoinGecko.

## API y rutas

API: `https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=usd`.

Rutas: `/` (consulta y listado) y `/criptomonedas/:id` (detalle de una criptomoneda). El archivo `vercel.json` redirige las rutas del navegador al HTML de la aplicación para que React Router pueda resolverlas cuando se abre o recarga un enlace directo.

No se requieren variables de entorno para la API pública utilizada. Nunca deben agregarse claves secretas a archivos enviados al navegador.

## Mejora de mantenibilidad — Actividad 4

**Problema:** los nombres, identificadores y símbolos de las tres criptomonedas estaban duplicados entre `src/data/coins.ts` y los datos de demostración de `HomePage.tsx`.

**Cambio realizado:** `HomePage` ahora genera los datos de demostración a partir del catálogo `COINS`, manteniendo separados únicamente los precios ficticios. Esto deja una sola fuente para los datos identificatorios y conserva el comportamiento previsto de los botones de simulación.

**Verificación antirregresión:** pendiente de confirmar en un entorno con dependencias instaladas mediante `npm run test`, `npm run build`, `npm run preview` y los recorridos manuales (consulta, detalle, regreso, favoritos, recarga, validación y diseño móvil/escritorio). Registrar resultados reales aquí antes de entregar.

## Publicación

Repositorio de GitHub: **PENDIENTE — pegar enlace real**.

Aplicación pública en Vercel: **PENDIENTE — pegar enlace real**.

Configuración de Vercel: framework Vite; build `npm run build`; directorio de salida `dist`. Importar el repositorio que contiene este proyecto.

## Verificación final

- Pruebas ejecutadas: **PENDIENTE** (anotar resultado real de `npm run test`).
- Build generado correctamente: **PENDIENTE** (anotar resultado real de `npm run build`).
- Preview comprobado: **PENDIENTE**.
- Despliegue realizado: **PENDIENTE**.
- Verificación de URL pública, API, detalle directo, favoritos, formulario y responsividad: **PENDIENTE**.
- Fecha de verificación: **PENDIENTE**.
