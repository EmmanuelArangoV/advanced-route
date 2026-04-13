# Guía general del workspace "advanced-route"

Resumen breve
--------------
Este repositorio contiene varios proyectos y ejercicios organizados por carpetas. Esta guía cubre las cuatro carpetas principales:

- `first-hybrid-project` — Proyecto híbrido (Next.js backend + cliente TypeScript) que integra OpenAI y Pinecone para un ejercicio de "espejo" con personajes.
- `POO-workshop` — Taller de Programación Orientada a Objetos (TypeScript) con modelos y servicios educativos.
- `user-stories` — Colección de ejercicios y pequeños proyectos por semanas (ej.: ecommerce-lite, auth-decorators-project, ui-library-project).
- `users-crud` — Ejemplo CRUD con Next.js y un cliente TS; persiste datos en `data/db.json` usando una pequeña capa `jsonDb`.

Objetivo de esta guía
---------------------
Proveer una vista rápida de cada carpeta, cómo instalar y ejecutar cada subproyecto en desarrollo (comandos PowerShell listos), y notas prácticas sobre archivos importantes y mejoras recomendadas.

Checklist (lo que cubriremos)
- [ ] Resumen por carpeta
- [ ] Comandos para instalar y ejecutar (PowerShell)
- [ ] Archivos y rutas clave
- [ ] Notas de configuración (env vars, puertos)
- [ ] Recomendaciones y troubleshooting

-----

1) first-hybrid-project
------------------------
Propósito: aplicación híbrida con un backend Next.js que consume OpenAI y Pinecone y un cliente ligero en `ts-app`.

Estructura relevante:
- `first-hybrid-project/next-app` — Next.js (API routes en `src/app/api/`)
  - `src/services/mirrorService.ts` — lógica que usa OpenAI y Pinecone.
  - `src/lib/openai.ts`, `src/lib/pinecone.ts` — inicialización de clientes.
  - `src/app/api/seed/route.ts` — endpoint para poblar el índice de Pinecone.
  - `src/app/api/match/route.ts` — endpoint para generar matches.
- `first-hybrid-project/ts-app` — cliente Vite/TS que consume `POST /api/match`.

Requisitos y variables de entorno (en `next-app`):
- `OPENAI_API_KEY` — clave OpenAI
- `PINECONE_API_KEY` — clave Pinecone

Comandos PowerShell (desde la raíz del workspace):

```powershell
# Ejecutar backend Next.js
cd C:\Users\E2112\Riwi\advanced-route\first-hybrid-project\next-app; npm install; npm run dev

# En otra terminal: ejecutar cliente Vite
cd C:\Users\E2112\Riwi\advanced-route\first-hybrid-project\ts-app; npm install; npm run dev
```

Notas:
- Antes de ejecutar `GET /api/seed` crea o configura el índice `mirror-of-erised` en Pinecone o ajusta el código.
- CORS: `src/middleware.ts` permite `http://localhost:63342` por defecto; actualiza según donde sirvas el cliente.

2) POO-workshop
---------------
Propósito: ejercicios de POO en TypeScript (modelo de Cuenta Bancaria, servicios, validaciones).

Estructura relevante:
- `POO-workshop/src/models/CuentaBancaria.ts` — modelo de la cuenta
- `POO-workshop/src/services/CajeroService.ts` — lógica de negocio
- `POO-workshop/src/utils/validaciones.ts` — utilidades de validación

Comandos PowerShell:

```powershell
cd C:\Users\E2112\Riwi\advanced-route\POO-workshop; npm install; # si hay package.json con scripts
# Si no hay scripts, puedes compilar con tsc si el proyecto tiene TypeScript configurado
```

Notas:
- Revisa `package.json` y `tsconfig.json` dentro de la carpeta para ver scripts y opciones de compilación.

3) user-stories
----------------
Propósito: colección de proyectos por semanas (mini apps React, UI library, etc.).

Estructura relevante (ejemplos):
- `user-stories/week-one/ecommerce-lite` — app React con Vite/CRA
- `user-stories/week-two/auth-decorators-project` — proyecto con ejercicios de autenticación
- `user-stories/week-three/ui-library-project` — librería de UI

Comandos generales (cada subcarpeta puede tener sus propios scripts):

```powershell
cd C:\Users\E2112\Riwi\advanced-route\user-stories\week-one\ecommerce-lite; npm install; npm run dev
```

Notas:
- Abre `package.json` en la subcarpeta específica para ver scripts y puertos. Cada proyecto puede usar diferentes herramientas (Vite, Create React App, etc.).

4) users-crud
-------------
Propósito: ejemplo CRUD con Next.js (API) y cliente TypeScript; persiste datos en `data/db.json`.

Estructura relevante:
- `users-crud/next-app/src/app/api/users` y `.../clients` — endpoints CRUD
- `users-crud/next-app/src/lib/jsonDb.ts` — capa de lectura/escritura de `data/db.json`
- `users-crud/ts-app` — cliente ejemplo

Comandos PowerShell:

```powershell
# Ejecutar API Next
cd C:\Users\E2112\Riwi\advanced-route\users-crud\next-app; npm install; npm run dev

# Ejecutar cliente (si aplica)
cd C:\Users\E2112\Riwi\advanced-route\users-crud\ts-app; npm install; npm run dev
```

Notas importantes:
- `data/db.json` se modifica por las operaciones POST/PUT/DELETE; revisa permisos de archivo si las operaciones no persisten.
- `jsonDb` no implementa locking robusto: no usar en producción sin mejoras.

Recomendaciones generales
------------------------
- Revisa `package.json` de cada subcarpeta para confirmar scripts y versiones.
- Usa variables de entorno donde las claves/índices estén hardcodeadas (p. ej. Pinecone index en `first-hybrid-project`).
- Para proyectos con acceso a APIs externas (OpenAI/Pinecone) verifica límites y costos antes de ejecutar procesos de seed masivos.
- Añade validación de entradas (por ejemplo `zod`) y tests unitarios para las funciones de negocio.

Troubleshooting rápido
---------------------
- Puertos ocupados: cambia puerto en la configuración o detén procesos previos.
- Errores al instalar dependencias: ejecuta `npm cache clean --force; npm install` o revisa la versión de Node.
- Permisos de escritura en `db.json`: en Windows, ejecuta la terminal como usuario con permisos o ajusta atributos del archivo.

¿Quieres que haga algo más?
-------------------------
Puedo:

- Añadir scripts de arranque en la raíz para levantar los cuatro proyectos desde un solo comando.
- Crear un script de verificación que valide que las variables de entorno necesarias existen antes de arrancar `first-hybrid-project`.
- Aplicar mejoras sugeridas en cualquiera de los subproyectos (parametrizar índices, añadir validaciones o tests).

Indica qué prefieres y lo implemento.

