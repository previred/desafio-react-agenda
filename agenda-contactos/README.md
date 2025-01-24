# Agenda Previred - Mi Agenda de Contactos Laboral

Este proyecto es una aplicación web de gestión de contactos laborales, construida con React y Ant Design. Permite agregar, eliminar y visualizar contactos, con un formulario para ingresar los detalles de cada contacto, incluyendo una URL de imagen de perfil.

## Características

- **Agregar Contacto**: Formulario para agregar nuevos contactos con campos como nombre, descripción y URL de imagen de perfil.
- **Lista de Contactos**: Visualización de todos los contactos con opciones para eliminar.
- **Búsqueda de Contactos**: Permite buscar contactos por nombre.
- **Interfaz moderna**: Utiliza Ant Design para componentes como `Drawer`, `Button`, `Form`, y `Table`.

## Tecnologías Utilizadas

- **React**: Librería para construir la interfaz de usuario.
- **Ant Design**: Framework de componentes UI para React.
- **Axios**: Para realizar peticiones HTTP al backend.
- **React Context API**: Para gestionar el estado global de los usuarios.
- **Hooks personalizados**: Para manejar la lógica del formulario de usuarios.


## Estructura del Proyecto

```bash
agenda-previred/
│
├── public/                   # Archivos públicos
├── src/                      # Código fuente
│   ├── components/           # Componentes de la UI (UserList, AddUserDrawer, etc.)
│   ├── context/              # Contexto para gestión de usuarios
│   ├── hooks/                # Hooks personalizados (useAddUserForm)
│   ├── apiConfig.js          # Configuración de API (baseURL, axios)
│   ├── App.js                # Componente principal
│   ├── App.css               # Estilos principales
└── package.json              # Información sobre el proyecto y dependencias
