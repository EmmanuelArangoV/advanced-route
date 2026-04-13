# Taller: Sistema de Cajero Automático (POO + TypeScript)

Proyecto de ejemplo que implementa un cajero automático en TypeScript usando POO y una arquitectura por capas.

Estructura

- src/models: Clase `CuentaBancaria` (modelo de dominio)
- src/services: `CajeroService` (lógica de negocio)
- src/utils: funciones genéricas de ayuda (validaciones)
- src/index.ts: puntos de prueba manuales en consola

Por qué arquitectura por capas

La arquitectura por capas separa responsabilidades: los modelos solo representan datos y comportamiento estrechamente relacionado; los servicios contienen la lógica del cajero; y las utilidades alojan funciones reutilizables. Para un taller pequeño y didáctico esta separación facilita comprensión, pruebas y escalabilidad.

Generics en este proyecto

- `assertNotNull<T>` y `findBy<T>` en `src/utils/validaciones.ts` son funciones genéricas. Permiten reutilizarlas con cualquier tipo manteniendo la información de tipos en tiempo de compilación.

Cómo ejecutar

1. Instalar dependencias (TypeScript ya está en devDependencies):

```powershell
npm install
```

2. Compilar:

```powershell
npx tsc
```

3. Ejecutar (Node) el archivo compilado:

```powershell
node dist/index.js
```

O simplemente usar ts-node si está instalado.

Notas

- Código escrito con `strict: true` en `tsconfig.json`.
- Los métodos lanzan errores con mensajes claros cuando fallan validaciones (saldo insuficiente, cajero sin efectivo, etc.).

