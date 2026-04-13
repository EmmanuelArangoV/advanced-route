# 🛡️ Auth, CRUD & Decorators - React + TypeScript

Este proyecto ha sido desarrollado como parte del entrenamiento en **Riwi**, enfocado en la implementación de patrones de diseño avanzados, Programación Orientada a Objetos (POO) y metaprogramación con TypeScript.

## 🚀 Criterios de Aceptación Cumplidos

### TASK 1: Autenticación Modular
- [x] **CA_01:** Definición de la interfaz `User` en `src/interfaces/User.ts`.
- [x] **CA_02:** Creación de un array de usuarios mock en `src/data/users.ts`.
- [x] **CA_03:** Implementación de la función `authenticate` en el módulo `src/utils/auth.ts`.
- [x] **CA_04:** Validación de credenciales en el componente `Login`.
- [x] **CA_05:** Gestión de mensajes de éxito y error en la interfaz.
- [x] **CA_06:** Simulación de redirección tras login exitoso.

### TASK 2: Operaciones CRUD y Simulación HTTP
- [x] **CA_07:** Implementación de la clase `UserStore` en `src/utils/UserStore.ts`.
- [x] **CA_08:** Métodos `list`, `findByName`, `create`, `update` y `remove`.
- [x] **CA_09:** Logs de consola simulando verbos HTTP (`GET`, `POST`, `PATCH`, `DELETE`).
- [x] **CA_10:** Operaciones persistentes sobre el estado de la clase.

### TASK 3: Extensibilidad con Decoradores
- [x] **CA_11:** Creación del decorador en `src/utils/decorators.ts`.
- [x] **CA_12:** Decoración del método `create` dentro de `UserStore`.
- [x] **CA_13:** Inyección automática de propiedades `role: "user"` y `createdAt: Date.now()`.
- [x] **CA_14:** Validación de extensibilidad sin modificar la lógica base del método.

---

## 📂 Estructura del Proyecto

```text
src/
├── components/     # UI: Login.tsx y UserForm.tsx
├── data/           # Mock data: users.ts
├── interfaces/     # Modelos: User.ts
├── utils/          # Lógica: auth.ts, UserStore.ts y decorators.ts
├── App.tsx         # Orquestador de la aplicación
└── App.css         # Estilos globales y clases de componentes