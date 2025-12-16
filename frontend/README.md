# Frontend - Agenda de Contactos ✅

Implementación del frontend en **React 17 + TypeScript + Ant Design**. Esta aplicación muestra una lista paginada de contactos y un formulario en un Drawer para crear/editar contactos usando la API incluida en el repo.

---

## ✨ Arquitectura (resumen)

Se utiliza **Hexagonal / Ports & Adapters** para mantener el dominio independiente de infraestructuras externas.

- Domain: contiene modelos y contratos (interfaces/ports) que representan el núcleo del negocio (ej. `User`, `UserRepository`).
- Adapters: implementaciones concretas de los ports para comunicarse con APIs u otros sistemas (ej. `UserApiAdapter`).
- Application: lógica de aplicación (hooks, DTOs, types, context) que orquesta llamadas y transformaciones.
- Components: UI (presentational y containers) que consumen el Application layer.
- Services: infraestructuras genéricas (cliente `http`, interceptors, utilidades).

Flujo típico: Component -> Application (hook/context) -> Adapter -> Service -> API

---

## 📁 Estructura del proyecto (detallada)

- src/
  - domain/
    - models/ (p. ej. `User`) — modelos de negocio
    - ports/ (p. ej. `UserRepository`) — contratos que define el dominio
  - adapters/
    - api/ (p. ej. `UserApiAdapter`) — implementaciones de los ports que llaman la API
  - application/
    - context/ (`UsersContext`) — provider y value shape para UI
    - hooks/ (`useUsers`, `useUsersContext`) — hooks reutilizables
    - dtos/ (`UserDtos`) — shapes de datos intercambiados con la API
    - types/ (`UserFormTypes`) — tipos de props compartidos
  - components/
    - ConnectedUserForm/ (`ConnectedUserForm`, `UserForm`) — drawer + form
    - UsersList/ (`UsersList`) — listado, buscador, paginación
  - services/
    - http.ts — axios configurado para la API
  - types/
    - global.d.ts — declaraciones globales para assets/estilos
  - main.tsx, App.tsx, etc.

---

## 🚀 Cómo correrlo (local)

1. Levantar la API (desde la raíz del repo):

```bash
node server.js
# la API estará en http://localhost:9000
```

2. En una nueva terminal, instalar dependencias y arrancar el frontend:

```bash
cd frontend
npm install
npm run dev
# Vite abrirá la app en http://localhost:5173 (por defecto)
```

- Vite está configurado para proxear `/api` a `http://localhost:9000` (ver `vite.config.ts`), por eso no necesitas cambiar URLs en el código.
- También puedes ejecutar `npm run build` y `npm run preview` para ver la versión de producción localmente.

---

## 🧩 Notas de desarrollo y estilo

- TypeScript: `strict: true` para mayor seguridad.
- Estilos: Ant Design para componentes; importación global en `main.tsx` (`antd/dist/antd.css`). Si TypeScript reclama por importación de CSS, revisa `src/types/global.d.ts` (declaraciones ya incluidas).
- DTOs y transformations:
  - Los DTOs (p. ej. `CreateUserDto`) viven en `application/dtos` y son usados por adapters.
  - El dominio usa `domain/models/User` como fuente de verdad.
- Errores: los adapters y servicios propagan errores; UI los muestra mediante `notification` o `message` de Ant.

---

## ✅ Buenas prácticas (recomendadas)

- Mantener la lógica de negocio en `domain` y orquestación en `application`.
- Adaptadores realizan transformaciones DTO ⇄ Domain.
- Componentes no deberían llamar la API directamente; usen hooks/context (p. ej. `useUsers` o `useUsersContext`).
- Agregar tests (unitarios con `vitest`) para: adapters, hooks, y componentes clave.

---

## 🧪 Tests y scripts

- `npm run dev` — correr en modo desarrollo (Vite)
- `npm run build` — crear build de producción
- `npm run preview` — vista previa del build
- `npm run test` — correr pruebas (vitest) — aún por implementar tests

## 🧭 Diagrama de dependencias

Diagrama (simple, útil para lectura rápida):

```
+------------+      +--------------+      +-----------+      +--------+
| Components | ---> | Application  | ---> | Adapters  | ---> |  API   |
| (UI)       |      | (hooks,ctx)  |      | (http)    |      | server |
+------------+      +--------------+      +-----------+      +--------+
       ^                                           ^
       |                                           |
       +---------------------+  Domain (models/ports) |
                             |                      |
                             +----------------------+
```
Comandos útiles:

```bash
# Type check
npx tsc --noEmit

# Build
cd frontend && npm run build

# Run tests (si hay tests)
cd frontend && npm run test
```
