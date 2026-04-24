# Galeria Interactiva

Aplicacion web desarrollada con Angular que permite visualizar una galeria de imagenes, agregar nuevas fotos mediante una URL, dar likes y eliminar elementos de la lista.

## Tecnologias utilizadas

- Angular 21
- TypeScript
- HTML
- CSS
- Tailwind CSS 4
- Angular Forms
- Vitest para pruebas unitarias
- Yarn como manejador de paquetes

## Requisitos previos

Antes de ejecutar el proyecto, asegurate de tener instalado:

- Node.js
- Yarn
- Angular CLI

## Pasos de instalacion

1. Clona este repositorio.
2. Entra a la carpeta del proyecto:

```bash
cd galeria_interactiva
```

3. Instala las dependencias:

```bash
yarn install
```

4. Inicia el servidor de desarrollo:

```bash
yarn start
```

5. Abre la aplicacion en tu navegador en:

```bash
http://localhost:4200/
```

## Scripts disponibles

```bash
yarn start
```

Ejecuta la aplicacion en modo desarrollo.

```bash
yarn build
```

Genera la version de produccion en la carpeta `dist/`.

```bash
yarn test
```

Ejecuta las pruebas unitarias del proyecto.

## Que hace la app actualmente

Actualmente la aplicacion permite:

- Mostrar una galeria inicial con fotos precargadas.
- Agregar nuevas imagenes usando un titulo y una URL.
- Validar que los campos del formulario sean obligatorios.
- Dar likes a cada foto de forma individual.
- Ver el total de fotos y el total acumulado de likes.
- Eliminar fotos de la galeria.
- Mantener los cambios mientras dura la sesion del navegador usando `sessionStorage`.
- Adaptar la interfaz a pantallas de escritorio y movil.

## Vista de la aplicacion

### Escritorio

![Vista en escritorio](images/desktop.png)

### Movil

![Vista en movil](images/mobile.png)

## Notas

- Las imagenes agregadas se guardan solo durante la sesion actual del navegador.
- Si la sesion termina o se limpia el almacenamiento de la pestana, la galeria vuelve al estado inicial.
