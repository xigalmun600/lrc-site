# LRC Library

SPA para gestionar una biblioteca de **letras sincronizadas** (archivos `.lrc`).
Cada entrada guarda el título, el artista, la duración, el idioma y el texto de la
letra con sus marcas de tiempo. Puedes **crear**, **listar**, **editar** y **borrar**
entradas, y **descargar** la letra como archivo `.lrc` listo para usar en un
reproductor.

Práctica Obligatoria 2 — *Desarrollo Web en Entorno Cliente* (2º DAW).

## Estilado

**CSS nativo** (una sola hoja de estilos `src/index.css`, sin frameworks).

## Stack

- React + TypeScript (Vite)
- Firebase Firestore vía su API REST con `fetch` (persistencia en la nube)
- Despliegue en Vercel

## Despliegue

URL pública: _(pendiente de desplegar en Vercel)_

## Funcionalidades

- **Crear**: formulario para añadir una letra nueva.
- **Leer**: listado de letras en tarjetas.
- **Editar**: modifica una letra existente (reutiliza el formulario).
- **Borrar**: elimina una letra (con confirmación).
- **Descargar**: genera y descarga el archivo `.lrc`.
- Indicador de carga ("Cargando...") y mensajes de éxito/error.
- Diseño responsive (móvil y escritorio).

## Configuración local

1. Instala las dependencias:
   ```bash
   npm install
   ```
2. Copia `.env.example` a `.env` y rellena la configuración de tu proyecto de
   Firebase:
   ```bash
   cp .env.example .env
   ```
   ```
   VITE_FIREBASE_API_KEY=...
   VITE_FIREBASE_PROJECT_ID=...
   ```
3. Arranca el servidor de desarrollo:
   ```bash
   npm run dev
   ```

En Firestore se usa una colección llamada `lrc-entries`.

## Despliegue en Vercel

1. Sube el repositorio a GitHub.
2. Importa el repo en Vercel.
3. Añade las mismas variables `VITE_FIREBASE_*` en *Settings → Environment Variables*.
4. Cada `git push` despliega automáticamente.
