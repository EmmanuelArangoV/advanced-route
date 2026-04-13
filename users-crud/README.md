# users-crud — Proyecto ejemplo (Next.js + pequeño cliente)

Este subproyecto contiene dos partes principales:

- `next-app`: una API construida con Next.js (app router) que expone endpoints para gestionar usuarios y clientes. Usa un JSON plano (`data/db.json`) como "base de datos" y una pequeña capa `jsonDb` para leer/escribir.
- `ts-app`: una pequeña aplicación cliente (Vite + TypeScript) que puede consumir la API.

Este README documenta la estructura, cómo ejecutar el proyecto en local, los endpoints disponibles, ejemplos de peticiones y recomendaciones.

---

## Estructura principal

- `next-app/`
  - `src/app/api/users/route.ts` — Endpoints para listar, crear y manipular usuarios (raíz `/api/users`).
  - `src/app/api/users/[id]/route.ts` — Endpoints para operaciones sobre un usuario por `id` (GET, PUT, DELETE).
  - `src/app/api/clients/route.ts` — Endpoints para clientes en general.
  - `src/app/api/clients/[id]/route.ts` — Operaciones sobre cliente por `id`.
  - `src/lib/jsonDb.ts` — Pequeña utilidad para leer y escribir `data/db.json`.
  - `src/middleware.ts` — Middleware (CORS) aplicado a rutas `/api/*`.
  - `data/db.json` — Archivo JSON con datos iniciales (usuarios/clients). Actúa como almacenamiento persistente simple.
  - `package.json` — Dependencias y scripts para la app Next.

- `ts-app/` — Cliente ligero (Vite + TypeScript) con `src/main.ts` que consume la API.

---

## Requisitos

- Node.js (recomendado >= 18) y npm.
- No se requiere base de datos externa; la persistencia se realiza en el archivo `next-app/src/data/db.json`.

---

## Instalación y ejecución (desarrollo)

1) Instalar y ejecutar `next-app` (API):

```powershell
cd C:\Users\E2112\Riwi\advanced-route\users-crud\next-app
npm install
npm run dev
```

Por defecto Next arrancará en `http://localhost:3000` (ver salida de `npm run dev`).

2) Instalar y ejecutar `ts-app` (cliente):

```powershell
cd C:\Users\E2112\Riwi\advanced-route\users-crud\ts-app
npm install
npm run dev
```

Vite suele arrancar en `http://localhost:5173`.

---

## Endpoints disponibles (resumen)

Asumiendo que la app Next corre en `http://localhost:3000`:

- GET `/api/users` — Lista todos los usuarios.
- POST `/api/users` — Crea un usuario. Body: JSON con campos esperados (ver modelos).
- GET `/api/users/:id` — Obtiene usuario por id.
- PUT `/api/users/:id` — Actualiza usuario por id. Body: JSON parcial o completo.
- DELETE `/api/users/:id` — Elimina usuario por id.

- GET `/api/clients` — Lista clientes.
- POST `/api/clients` — Crea cliente.
- GET `/api/clients/:id` — Obtiene cliente por id.
- PUT `/api/clients/:id` — Actualiza cliente.
- DELETE `/api/clients/:id` — Elimina cliente.

Nota: revisa los controladores en `next-app/src/app/api/*/route.ts` para confirmar los campos exactos que esperan en cada body.

---

## Ejemplos de peticiones (PowerShell)

1) Obtener usuarios:

```powershell
Invoke-RestMethod -Method GET -Uri http://localhost:3000/api/users
```

2) Crear usuario (ejemplo):

```powershell
Invoke-RestMethod -Method POST -Uri http://localhost:3000/api/users -Headers @{'Content-Type'='application/json'} -Body '{"name":"Alicia","email":"alicia@example.com"}'
```

3) Obtener usuario por id:

```powershell
Invoke-RestMethod -Method GET -Uri http://localhost:3000/api/users/1
```

4) Actualizar usuario:

```powershell
Invoke-RestMethod -Method PUT -Uri http://localhost:3000/api/users/1 -Headers @{'Content-Type'='application/json'} -Body '{"email":"nuevo@example.com"}'
```

5) Eliminar usuario:

```powershell
Invoke-RestMethod -Method DELETE -Uri http://localhost:3000/api/users/1
```

Puedes usar `curl` o Postman si lo prefieres; los ejemplos anteriores usan PowerShell nativo (`Invoke-RestMethod`).

---

## Modelos / Tipos (referencia)

Revisa `next-app/src/models/types.ts` y `ts-app/src/models/types.ts` (si existen) para conocer la forma exacta de `User` y `Client`. En general, espera campos como:

- User: `{ id: string | number, name: string, email: string, ... }`
- Client: campos análogos para clientes (id, nombre, contacto, etc.)

Si trabajas desde el cliente, ajusta los tipos para que coincidan con los retornados por la API.

---

## Persistencia y `jsonDb` (cómo funciona)

- `src/lib/jsonDb.ts` es una capa mínima que abstrae lectura/escritura de `data/db.json`.
- Ten en cuenta que varias escrituras simultáneas pueden causar condiciones de carrera en entornos concurrentes; este enfoque es únicamente para demos/local.
- Para uso real en producción se recomienda una base de datos (SQLite, Postgres, MongoDB, etc.).

---

## Middleware y CORS

- `src/middleware.ts` aplica cabeceras CORS para rutas `/api/*`. Si tu cliente corre en otro origen que no esté permitido, actualiza `allowedOrigins`.

---

## Debugging y problemas comunes

- Si al arrancar ves errores de puertos ocupados, confirma que `3000` (Next) y `5173` (Vite) estén libres o cambia los puertos.
- Si las peticiones POST/PUT no persisten cambios, verifica permisos de escritura sobre `next-app/data/db.json`.
- Si ves datos corruptos en `db.json`, revisa que las funciones de `jsonDb` manejen correctamente JSON.parse/JSON.stringify y los locks.

---

## Mejoras sugeridas

- Reemplazar `jsonDb` por una base de datos real o un archivo con bloqueo (file lock) para evitar race conditions.
- Añadir validaciones de input (p. ej. usando `zod` o `joi`) en los endpoints.
- Añadir paginación/filtrado a los endpoints de listado.
- Añadir tests (unitarios e integraciones) y CI.

---

Si quieres, puedo:

- Inspeccionar y documentar los modelos exactos en `next-app/src/models/*.ts` si me pides que lea esos archivos.
- Añadir ejemplos concretos de requests desde el `ts-app` o implementar validaciones/locks en `jsonDb`.

Gracias — dime qué prefieres que haga a continuación (documentar modelos con detalle, añadir validaciones o convertir `jsonDb` a una versión con bloqueo/atomic writes).

