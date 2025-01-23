# Previred Frontend Test - Agenda de contactos

## Introducción

Este proyecto consiste en un registro y mantenimiento de una lista de contactos para el cliente

### Instalación y Configuración

- Requisitos Previos:
    - Node.js.
    - npm.

### Servidor

Para iniciar este proyecto, primero debe iniciar el servidor. Para ello, sólo debe ejecutar en línea de comandos (ubicado en este proyecto) el comando
```npm run start-server```

Una vez levantado el servidor, podrá proceder a ejecutar la aplicación web.

### Aplicación web

Para levantar la aplicación, existen tres opciones:

1 Modo prod: El proyecto ya se encuentra compilado (por propósitos del desafío, se incluye la compilación en los commit, esto no debe hacerse en un proyecto real)
Para abrir el proyecto, sólo entrar a `react-usuarios/dist` y abrir el archivo index.html en su navegador de preferencia

2 Hacer build de prod: También se puede ejecutar el build en modo producción, entrando a la carpeta `react-usuarios`, ejecutando primeramente `npm install` y ejecutando el comando `npm run build`

3 Ejecutar la app en modo dev: La última opción es ejecutar el proyecto en modo dev, entrando a la carpeta `react-usuarios` y ejecutando primeramente `npm install`, luego continuar con el siguiente comando: `npm run dev` y luego abrir el link que proporciona vite en la línea de comandos

### Arquitectura

El proyecto fue desarrollado en un modelo de arquitectura hecha en capas, para dividir las responsabilidades de lo que es estrictamente trabajo de vistas, componentes, hooks, y la lógica de negocio y los tipados de datos.

Las tecnologías usadas fueron React + Typescript utilizando como empaquetador a Vite, y ciñendoce a un modo estricto en el tipado de los datos utilizando ESLint para mantener un correcto uso de Typescript y un óptimo orden en el código. Se ha configurado también una identación estándar de 4 espacios para un tabulador en ESLint

También se utilizó la librería Ant Design para los componentes visuales.

#### Estructura de carpetas y responsabilidades

La estructura del proyecto es la siguiente:
```
.
|-- public -- Archivos públicos para página web
`-- src
    |-- adapters -- Capa de adaptadores, usada para comunicar sistema web con apis externas (cualquier software externo). Se encarga de preparar estos clientes para su uso en la capa de hooks o servicios
    |   `-- api
    |       |-- clients -- iniciación de clientes que se podrán usar en los adaptadores de api
    |       `-- errors -- Excepciones personalizadas de este adapter
    |-- assets
    |-- components -- componentes visuales de react para usar en las views
    |   |-- main-container
    |   `-- usuario
    |       |-- drawer-usuario -- formulario de usuario en Drawer
    |       |-- user-context-provider -- Implementación de API Context en componente reutilizable
    |       `-- usuarios -- Componente de lista de usuarios y registro más eliminación
    |-- errors -- Excepciones o errores personalizados
    |-- helpers -- Archivos con funcionalidades que se puedan utilizar en otras capas, funcionalidades generales
    |-- hooks -- Hooks de react para utilizar en components y en views
    |-- interface -- Definición de estructura de datos, aquí van todas las definiciones de las interfaces o contratos con que interactuará la lógica de negocio en los components y las views, esta capa se utiliza para estandarizar los datos y lograr independizar los datos externos de los internos
    |   |-- adapters -- interfaces de adaptadores
    |   `-- hooks -- interfaces de hooks
    |-- store -- Declaración de tipos y lógica de contextos (uso de api context)
    |-- styles -- Estilos SASS
    `-- views -- Todas las vistas que se renderizarán al usuario
        |-- app
        `-- home

```

### Descripción de arquitectura

![Diagrama de flujo](Diagrama_flujo_arquitectura.svg)

#### Capa de adaptadores

La lógica de la diferenciación en capas es simple pero poderosa, el crear una capa de adaptadores permite a la lógica de negocio funcionar de manera independiente de los datos externos o librerías externas, cualquier uso de apis o librerías externas irá aquí para desligar de la responsabiliad de futuros cambios en estas apis o
librerías que hagan fallar al sistema y prevenga la mantenibilidad.

En caso de cambios en estas apis o librerías, el único trabajo relacionado iría en esta capa de adaptadores, que podría cambiar tanto como se ciña a las estructuras de datos definida en la capa de interfaces (o entidades del dominio).

Como ejemplo, podemos ver la interface http_client_adapter_interface, que define el contrato entre las apis externas y nuestro sistema, esta interface se usa luego para ser implementada en cualquier clase que logre cumplir esos contratos (metodos get, post, put y delete), en este caso, se creó un cliente de axiosInstance para los llamados a la API REST, pero bien se puede crear otro http_client_adapter con otro cliente que cumpla el contrato de la interface mencionada, así, podemos pasar fácilmente del uso de axios a fetch, y cualquier otra librería que cumpla las mismas funciones. Esto facilita la mantenibilidad del código, liberando de la responsabilidad de librerías y apis externas a las capas que no tienen que ver con ello, en este caso, los hooks y servicios que usarán estos adapters.

#### Capa de hooks y servicios:
Los hooks y servicios cumplen el rol (aunque no necesariamente siempre los hooks) de utilizar los adapters y crear la lógica relacionada a las entidades.

En este caso, tenemos la entidad más importante que es el user (usuario), la cual devuelve nuestra API Rest, y de la cual nos trae información el http_client_adapter.

Para comunicar una vista y el http_client_adapter, no se recomienda usar directamente un adaptador en la vista, puesto que hace muy dependiente a la vista de el adapter.

Para quitarle esta responsabilidad, se utiliza la capa de hooks o de servicios, en este caso, se utilizó el hook useHttpClient (y no un servicio) porque era menester guardar la instancia del HttpClientAdapter en un memo (para evitar re-renderizaciones del componente del api context provider).

Este hook simplemente inicializa la clase HttpClientAdapter obedeciendo al contrato de su interface declarada, y devuelve los métodos necesarios. Luego, este hook se utiliza para darle mayor relevancia para la vista en el hook de useUserHttpClient, en donde se utiliza el HttpClient para hacer las llamadas a la API de usuarios, obtener, paginar, crear y eliminar usuarios.

Crear el hook de useUserHttpClient da versatilidad en el código y permite la correcta mantenibilidad, y también permite crear otro hook con el mismo contrato (UserHttpClientHookInterface) pero utilizando otra lógica, y así, este puede sufrir cambios sin perjudicar a la vista.

#### Capa de views y components:

Finalmente, esta capa sólo se encarga de utilizar los hooks, helpers y servicios y visualizar contenido, para darle interactividad al sitio web. Esta capa NO debe por ningún motivo comunicarse con la capa de adaptadores, sólo con las anteriormente mencionadas, para mantener una correcta relación entre las capas de la arquitectura y 
favorecer la mantenibiliad del software.

#### Variables de entorno
El proyecto cuenta con un archivo de variables de entorno (.env) en donde posee la URL de la API utilizada, en caso de que necesite que la API se ejecute en otro puerto o en un servidor, debe cambiar la variable relacionada en el archivo .env

### Funcionalidad de la app

La app consta de una vista principal que lista los clientes de la API REST, permite buscar, ordenar la tabla por sus cabeceras, agregar y eliminar clientes.

La app consta de un control de errores mediante mensajes de alerta (message de antd) ordenadamente controlado.

Se permite también el uso de una paginación de los datos mediante la tabla de ant design.