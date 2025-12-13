# Agenda de contactos — Refactor profesional (React + TypeScript)

Aplicación de ejemplo que implementa una agenda de contactos usando **React**, **TypeScript**, **Ant Design** y una **API simulada con json-server**.

Este repositorio es una versión **profesional y refactorizada** del ejercicio **"Previred Frontend Test - Agenda de contactos"**, aplicando buenas prácticas de **arquitectura**, **tipado**, **manejo de estado**, **testing** y **documentación**.

---

## Tabla de contenidos

- [Características](#características)
- [Tecnologías](#tecnologías)
- [Requisitos](#requisitos)
- [Instalación y ejecución](#instalación-y-ejecución)
- [Variables de entorno](#variables-de-entorno)
- [Estructura del proyecto](#estructura-del-proyecto)
- [API (endpoints)](#api-endpoints)
- [Scripts útiles](#scripts-útiles)
- [Testing](#testing)
- [Lint y formato](#lint-y-formato)

---

## Características

- Listado de usuarios **paginado** con búsqueda por texto
- Agregar usuarios mediante formulario en **Drawer**
- Eliminación de usuarios con confirmación
- UI basada en **Ant Design**
- **Responsive design** (mobile-first)
- TypeScript con **tipado estricto**
- Manejo de estado global con **Context API + useReducer**
- Hooks personalizados (`useDebounce`, `useToggle`)
- Capa de servicios centralizada con **Axios**
- Tests unitarios con **Vitest**

---

## Tecnologías

- React 18
- TypeScript 5
- Vite
- Ant Design
- Axios
- json-server (API mock)
- Vitest + Testing Library
- ESLint + Prettier

---

## Requisitos

- Node.js **18+** (recomendado)
- npm / yarn / pnpm

---

## Instalación y ejecución

1. Instala las dependencias:

```bash
npm install
```

2. Inicia el servidor de la API simulada (json-server):

```bash
npm run server
# o manualmente
node server.js
```

3. En otra terminal, inicia la aplicación (Vite dev server):

```bash
npm run start
```

4. Abre la aplicación en tu navegador:

```
http://localhost:5173
```

5. Para desarrollo rápido, usa el script que ejecuta **API + app** en paralelo:

```bash
npm run dev
```

---

## Variables de entorno

Las variables de entorno pueden configurarse en un archivo `.env` en la raíz del proyecto.

- `VITE_API_BASE_URL` — URL base del API (por defecto `http://localhost:9000/api`)
- `PORT` — Puerto del json-server si se inicia manualmente (por defecto `9000`)

Ejemplo `.env`:

```env
VITE_API_BASE_URL=http://localhost:9000/api
```

---

## Estructura del proyecto

```
server/            # json-server y db.json
src/
 ├─ components/    # UI y vistas (UsersPage, UsersList, AddUserDrawer, SearchBar)
 ├─ context/       # Context API (UsersContext)
 ├─ hooks/         # Hooks personalizados (useDebounce, useToggle)
 ├─ services/      # Acceso a datos y Axios
 ├─ types/         # Tipos compartidos
 ├─ App.tsx        # Root component
 └─ main.tsx       # Bootstrap de la app
```

Archivos clave:

- `server.js` — Wrapper de json-server (expone `/api`)
- `package.json` — Dependencias y scripts

---

## API (endpoints)

La API mock expone rutas bajo `/api`:

- `GET /api/users` — Listar usuarios
  - Paginación: `_page`, `_limit`
  - Búsqueda: `q`
  - Ordenamiento: `_sort`, `_order`
  - Ejemplo:

    ```
    /api/users?_page=1&_limit=10&q=John
    ```

- `POST /api/users` — Crear usuario
- `DELETE /api/users/:id` — Eliminar usuario

El header `X-Total-Count` se utiliza para obtener el total de elementos al paginar.

---

## Scripts útiles

- `npm install` — Instala dependencias
- `npm run start` — Inicia Vite (dev server)
- `npm run server` — Inicia json-server
- `npm run dev` — Corre API y app en paralelo
- `npm run build` — Build de producción
- `npm run preview` — Preview de la build
- `npm run test` — Ejecuta tests
- `npm run lint` — Ejecuta ESLint

---

## Testing

El proyecto utiliza **Vitest** y **Testing Library** para pruebas unitarias y de componentes.

```bash
npm test
```

La cobertura puede ampliarse configurando `vitest --coverage`.

---

## Lint y formato

Se utilizan **ESLint** y **Prettier** para mantener consistencia y calidad de código:

```bash
npm run lint
```
