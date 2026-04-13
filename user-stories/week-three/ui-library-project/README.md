# 🧩 UI Library - M5.4S3

Sistema de componentes reutilizables construido con React y TypeScript, enfocado en la consistencia visual y la seguridad de tipos.

## 🛠️ Componentes Incluidos

### 1. Button
Componente de acción versátil.
- **Props:** `variant` (primary, secondary, danger), `size` (sm, md, lg), `loading`, `disabled`, `leftIcon`, `rightIcon`.

### 2. Badge
Indicador de estado o etiquetas.
- **Props:** `label`, `status` (success, warning, info, error, neutral), `icon`.

### 3. Card
Contenedor principal que organiza la información.
- **Props:** `title`, `type` (green, white, black), `imageUrl`, `footer`.

## 💻 Ejemplo de Uso

```tsx
<Card 
  title="Mi Título" 
  type="black" 
  statusLabel="Activo" 
  statusType="success"
  footer={<Button text="Click aquí" variant="primary" />}
>
  Contenido de la tarjeta...
</Card>