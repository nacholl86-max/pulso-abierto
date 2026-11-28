# Pulso Abierto — Actividad 4 · Programación Web

**Alumno:** Ignacio Llinás  
**Institución:** Teclab

## Descripción

Pulso Abierto es una aplicación web que permite consultar los precios de Bitcoin, Ethereum y Solana en dólares estadounidenses mediante la API pública de CoinGecko. Permite buscar, filtrar resultados, navegar entre vistas y guardar favoritos de forma persistente.

## Enlaces

- GitHub: https://github.com/nacholl86-max/pulso-abierto
- Aplicación publicada: https://pulso-abierto-beta.vercel.app/

## Tecnologías utilizadas

- React
- TypeScript
- Vite
- React Router
- Zustand y localStorage
- Zod
- Vitest y Testing Library
- Git, GitHub y Vercel

## Instalación y ejecución

Requiere Node.js 20.19+ de la rama 20, o 22.12+ de ramas compatibles, y npm.

Instalar dependencias:

```bash
npm ci
```

Ejecutar en desarrollo:

```bash
npm run dev
```

Ejecutar pruebas automatizadas:

```bash
npm run test
```

Generar el build productivo:

```bash
npm run build
```

Comprobar el build localmente:

```bash
npm run preview
```

## Mejora de mantenibilidad

Identifiqué una duplicación de los nombres y símbolos de las criptomonedas en los datos de demostración.

Centralicé esta información utilizando la definición existente de las criptomonedas, evitando mantener datos repetidos y reduciendo el riesgo de inconsistencias.

Comprobé que el proyecto continúa compilando, que las siete pruebas automatizadas siguen funcionando y que las consultas y la navegación conservan su comportamiento.

También corregí la configuración de Vitest para resolver correctamente la ruta del archivo de preparación de pruebas.

## Configuración del despliegue

- Plataforma: Vercel.
- Framework: Vite.
- Rama: main.
- Comando de compilación: npm run build.
- Directorio de salida: dist.
- Variables de entorno: no requeridas.

Se incorporó el archivo vercel.json para permitir el acceso directo y la recarga de las rutas administradas por React Router.

Los directorios node_modules y dist, los archivos temporales y las configuraciones locales están excluidos mediante .gitignore.

## Verificación final

Fecha de verificación: 28/11/2026.

- Pruebas automatizadas: 7 de 7 aprobadas.
- Archivos de pruebas: 4 de 4 aprobados.
- Build productivo: generado correctamente.
- Preview local: comprobado correctamente.
- Consulta a CoinGecko: exitosa.
- Navegación entre listado y detalle: correcta.
- Persistencia de favoritos: verificada.
- Validación del formulario: correcta.
- Diseño responsivo: comprobado en escritorio y vista móvil local de 375 x 667 píxeles.
- Adaptación a una ventana estrecha en producción: correcta.
- Consola del navegador: sin errores bloqueantes observados.
- Auditoría de dependencias de producción: 0 vulnerabilidades detectadas.
- Auditoría general: 3 vulnerabilidades en dependencias de desarrollo. No se forzaron actualizaciones incompatibles.
- Repositorio GitHub: publicado correctamente.
- Despliegue en Vercel: exitoso.
- Recarga directa de la ruta de detalle en producción: verificada.

La aplicación conserva las funcionalidades desarrolladas en los módulos anteriores y se encuentra publicada para su acceso público.
