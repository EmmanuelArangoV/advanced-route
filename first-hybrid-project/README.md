
# first-hybrid-project — Análisis y guía

Breve recibo: voy a documentar y analizar el proyecto `first-hybrid-project`, describiendo su arquitectura, cómo ejecutarlo, endpoints principales, variables de entorno necesarias, y recomendaciones.

Plan de trabajo (checklist):
- Resumen del propósito del proyecto
- Estructura de carpetas y archivos clave
- Instrucciones para instalar y ejecutar `next-app` y `ts-app`
- Variables de entorno y dependencias externas
- Descripción de los endpoints y flujo de datos
- Modelos y tipos usados
- Problemas comunes, pruebas rápidas y recomendaciones

---

## Resúmen

`first-hybrid-project` es un proyecto híbrido con dos sub-aplicaciones principales:

- `next-app`: una aplicación Next.js que expone API routes para "sembrar" (seed) datos de personajes de Harry Potter en un índice de Pinecone y para generar "matches" entre un texto del usuario y los personajes (usando embeddings de OpenAI y consulta a Pinecone). Contiene la lógica del backend y la integración con OpenAI y Pinecone.
- `ts-app`: una pequeña aplicación cliente (Vite + TypeScript) que consume la API del Next.js (`/api/match`) para obtener el resultado del "espejo".

El dominio funcional: generar un embedding a partir del texto del usuario, consultarlo contra un índice de Pinecone poblado con embeddings de personajes (obtenidos mediante OpenAI), y devolver el "mentor", "rival" y la casa más representativa.

---

## Estructura relevante del proyecto

- `next-app/`
  - `src/app/api/seed/route.ts` — Endpoint GET que realiza un "seed" de personajes desde https://hp-api.onrender.com y guarda embeddings en Pinecone.
  - `src/app/api/match/route.ts` — Endpoint POST que recibe `{ userText }`, genera embedding y busca análisis en Pinecone.
  - `src/services/mirrorService.ts` — Lógica principal: llamadas a OpenAI (chat y embeddings), guardado en Pinecone, consulta y agregación de resultados.
  - `src/lib/openai.ts` — Inicializa cliente OpenAI usando `process.env.OPENAI_API_KEY`.
  - `src/lib/pinecone.ts` — Inicializa cliente Pinecone usando `process.env.PINECONE_API_KEY` y usa el índice `mirror-of-erised`.
  - `src/models/character.ts` — Tipos y modelos TypeScript para los personajes y la respuesta de match.
  - `src/middleware.ts` — Middleware Next que aplica cabeceras CORS a las rutas `/api/*` (origen permitido: `http://localhost:63342`).
  - `package.json` — Dependencias: `next`, `openai`, `@pinecone-database/pinecone`, `axios`, etc.

- `ts-app/`
  - `src/services/api.ts` — Método `getMirrorMatch` que hace POST a `http://localhost:3000/api/match`.
  - `src/models/responseModels.ts` — Tipos esperados en la respuesta.
  - `package.json` — Vite + TypeScript para el cliente ligero.

---

## Requisitos y variables de entorno

Variables de entorno necesarias para `next-app` (colócalas en `.env.local` durante desarrollo):

- `OPENAI_API_KEY` — clave de OpenAI para crear embeddings y llamadas de chat.
- `PINECONE_API_KEY` — clave de Pinecone para operar el índice.

Notas:
- El nombre del índice Pinecone está hardcodeado en `src/lib/pinecone.ts` como `mirror-of-erised`. Asegúrate de crear este índice en tu proyecto de Pinecone o cambia el código para usar uno configurable.
- El servicio usa el modelo `text-embedding-3-small` para embeddings y `gpt-4o-mini` para generación de bio en `mirrorService.ts`. Verifica que tu cuenta/tipo de API soporte esos modelos o cámbialos por modelos disponibles.

---

## Cómo ejecutar el proyecto (desarrollo)

1) Preparar variables de entorno (en la raíz de `next-app` crear `.env.local`):

```powershell
# En next-app/.env.local
OPENAI_API_KEY=sk-...
PINECONE_API_KEY=pn-...
```

2) Instalar dependencias y ejecutar `next-app` (desde `next-app`):

```powershell
cd C:\Users\E2112\Riwi\advanced-route\first-hybrid-project\next-app; npm install; npm run dev
```

Por defecto Next arrancará en http://localhost:3000 (confirma en la salida de `next dev`).

3) Ejecutar el cliente `ts-app` (desde `ts-app`):

```powershell
cd C:\Users\E2112\Riwi\advanced-route\first-hybrid-project\ts-app; npm install; npm run dev
```

Vite suele arrancar en http://localhost:5173. El cliente realiza peticiones a `http://localhost:3000/api/match`.

4) Sembrar datos (seed):

Con el `next-app` en ejecución, visita:

- GET http://localhost:3000/api/seed

Esto descargará personajes de la API pública de HP, generará bios con OpenAI, embeddings y guardará en Pinecone. Revisa la consola del servidor para ver el progreso.

5) Probar match:

- POST http://localhost:3000/api/match
  - Body JSON: `{ "userText": "Quiero ser valiente y aventurero" }`

Ejemplo con curl (PowerShell):

```powershell
curl -Method POST -Uri http://localhost:3000/api/match -Headers @{'Content-Type'='application/json'} -Body '{"userText":"Me fascinan los libros y las ideas"}'
```

Respuesta esperada (ejemplo):

```json
{
  "mentor": { "name": "Albus Dumbledore", "image": "...", "score": 0.98 },
  "rival": { "name": "Draco Malfoy", "image": "...", "score": 0.12 },
  "house": "Gryffindor"
}
```

---

## Endpoints principales

- `GET /api/seed` — llena (seed) el índice de Pinecone con personajes (usa OpenAI para generar bio y embeddings). Archivo: `src/app/api/seed/route.ts`.
- `POST /api/match` — recibe `{ userText }`, genera embedding y consulta Pinecone para devolver `mentor`, `rival` y `house`. Archivo: `src/app/api/match/route.ts`.

---

## Flujo de datos (alto nivel)

1. `GET /api/seed`:
   - Trae personajes desde https://hp-api.onrender.com
   - Para cada personaje con `image`: genera una bio con OpenAI (`getCharacterBio`), genera embedding (`generateEmbedding`) y guarda en Pinecone (`saveToPinecone`).

2. `POST /api/match`:
   - Recibe `userText` desde el cliente.
   - Genera embedding con OpenAI (`generateEmbedding`).
   - Consulta Pinecone (`hpIndex.query`) para obtener los matches más cercanos.
   - Calcula `mentor` (match más similar) y `rival` (el menos similar de los retornados) y determina la casa con mejor puntaje promedio entre matches.

---

## Modelos / Tipos

- `HPCharacter` — representación de un personaje (id, name, house, wand, patronus, image, bio).
- `HPCharacterAnalysis` — respuesta del servicio con `mentor`, `rival` y `house`.

Archivos relevantes: `src/models/character.ts` (Next) y `src/models/responseModels.ts` (ts-app cliente).

---

## Consideraciones, problemas comunes y recomendaciones

- Variables de entorno: sin `OPENAI_API_KEY` o `PINECONE_API_KEY` el proyecto fallará. Verifica también los límites y permisos de tu cuenta de OpenAI y Pinecone.
- Índice Pinecone: el nombre `mirror-of-erised` está en `pinecone.ts`. Si no existe, crea uno con la dimensión apropiada (coincidente con `text-embedding-3-small`, por ejemplo 1536 o la dimensión que OpenAI devuelva) o parametrízalo.
- Modelo OpenAI: `gpt-4o-mini` y `text-embedding-3-small` están referenciados; si no están disponibles para tu cuenta, cámbialos por modelos soportados (por ejemplo `gpt-4o`, `text-embedding-3-large` u otros según disponibilidad).
- Límite de requests: la ruta `seed` hace muchas llamadas a OpenAI y Pinecone en un loop; para evitar costos y límites, reduce el número de personajes o agrega control de rate limit y/o batching.
- Seguridad/CORS: `src/middleware.ts` activa CORS sólo para `http://localhost:63342`. Si el cliente se sirve desde otra URL/puerto, actualiza `allowedOrigins` o usa cabecera dinámica segura.
- Manejo de errores: `mirrorService` asume que `matches[0]` y `matches[matches.length - 1]` existen; agregar validaciones para cuando `matches` esté vacío.

Mejoras sugeridas (priorizadas):
1. Hacer el nombre del índice y el host/namespace de Pinecone configurables vía variables de entorno.
2. Validaciones al leer `matches` en `findMagicAnalysis` y manejo de casos vacíos.
3. Usar batching y retry con backoff para el proceso de seed.
4. Añadir tests unitarios para `mirrorService` (mock de OpenAI y Pinecone).
5. Externalizar configuración de modelos a variables de entorno.

---

## Pruebas rápidas y debugging

- Si `GET /api/seed` responde 500: revisa la consola de Next y valida las claves de OpenAI y Pinecone.
- Si `POST /api/match` devuelve error o un objeto vacío: confirma que el índice contiene registros (usa Pinecone console o logs de `seed`).
- Para depurar embbedings/consulta de Pinecone, añade console.log del tamaño del vector y la respuesta completa de `hpIndex.query` en `mirrorService.ts`.

---

Si quieres, puedo:

- Añadir una mejora puntual (por ejemplo, parametrizar el nombre del índice y añadir validaciones de `matches`).
- Preparar un simple script para seed con batching y control de rate limit.

Fin del análisis.

