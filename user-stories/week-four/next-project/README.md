Este proyecto está creado con Next.js (plantilla de create-next-app).

Resumen rápido
------------

En este repositorio hay dos partes relevantes para levantar la aplicación localmente:

- Backend (bases de datos) usando Docker Compose (Postgres y MongoDB).
- Frontend (Next.js) que se ejecuta con Node (npm).

Requisitos
----------

- Git (opcional para clonar el repo)
- Docker y Docker Compose instalados
- Node.js (v18+) y npm

Levantar las bases de datos con Docker
------------------------------------

1. Abre una terminal en la carpeta del proyecto `next-project` (por ejemplo: C:\Users\\...\\week-four\\next-project).
2. Arranca los contenedores:

```powershell
docker compose up -d
```

Esto levantará dos servicios definidos en `docker-compose.yml`:

- `postgres_db` en el puerto 5432
- `mongo_db` en el puerto 27017

Puedes comprobar los contenedores con:

```powershell
docker compose ps
```

Parar y eliminar contenedores (si hace falta):

```powershell
docker compose down
```

Instalar dependencias y ejecutar el front (Next.js)
-----------------------------------------------

1. Desde la carpeta `next-project` instala las dependencias:

```powershell
npm install
```

2. Inicia la aplicación en modo desarrollo:

```powershell
npm run dev
```

3. Abre el navegador en http://localhost:3000.

Notas específicas
-----------------

- Si tu base de datos (Postgres o Mongo) requiere credenciales diferentes a las del `docker-compose.yml`, actualiza las variables de entorno en los servicios y en cualquier fichero de configuración (por ejemplo en `prisma` si lo usas).
- Si ya tienes puertos ocupados (5432 o 27017), cambia los mapeos en `docker-compose.yml`.

Quitar el icono de Next en el front
---------------------------------

Si quieres eliminar el icono de Next que aparece en la página de ejemplo, edita `src/app/page.tsx` y elimina o comenta la etiqueta <Image src="/next.svg" ... />. En este repo ya realicé ese cambio (se eliminó el componente Image que mostraba `/next.svg`).

Archivos importantes
-------------------

- `docker-compose.yml` — define los servicios de Postgres y MongoDB.
- `package.json` — scripts y dependencias del frontend.
- `src/app/page.tsx` — página de inicio del front (se ha eliminado el logo de Next por defecto).

Ayuda / problemas comunes
------------------------

- Error al lanzar Docker: asegúrate de tener Docker Desktop ejecutándose y con recursos suficientes.
- Errores de puertos en `npm run dev`: otro proceso puede estar usando el puerto 3000. Cambia el puerto con `PORT=3001 npm run dev` (en PowerShell: `$env:PORT=3001; npm run dev`).

Si quieres, puedo actualizar otras partes del README o eliminar también el logo de Vercel que aparece en la página de ejemplo.

¡Listo! Si quieres que aplique más cambios visuales en el front dímelo.
