# CLAUDE.md

## Project: Práctica Obligatoria 2 — SPA con gestión CRUD

Single-page application built from scratch for the module **Desarrollo Web en Entorno Cliente** (2º DAW, IES Hermanos Machado). This is an **individual** assignment. The goal is to design and implement a web app autonomously — not to clone the guided `TechInventory` project.

The app must provide **integral CRUD management** of a single entity of my own choosing, applying the component architecture and patterns learned in class.

## Stack

- **React** + **TypeScript** (SPA)
- **Styling**: free choice (CSS nativo, CSS Modules, Tailwind, Material UI, Chakra UI, etc.)
- **Persistence**: **Firebase Firestore** (cloud — `localStorage`/in-memory arrays are NOT acceptable as the sole store)
- **Deployment**: **Vercel** (Hobby/free plan), auto-deploy on `git push` via GitHub integration

## Theme

Free choice. Must be a functional information-management app (inventory, directory, tracker, collection, etc.). Originality and real-world usefulness are valued.

## Hard requirements

### A. Data model (`types.ts`)
- Define the main **interface** in a dedicated `types.ts` file.
- The main object has **at least 4 attributes** (not counting the auto-generated ID).
- Include a variety of types: **at minimum** one `string`, one `number`, and one closed-selection/category field (a **union type** or **enum**).

### B. UI / UX
- **Responsive**: must render correctly on both mobile and desktop.
- **Loading feedback**: show a spinner or "Cargando..." while waiting on data.
- **Operation feedback**: show visual confirmations or error messages when an operation succeeds/fails.

### C. Functionality & logic
- Correct use of React Hooks (`useState`, `useEffect`) for state and side effects.
- **CRUD** — the first three are mandatory, Update is optional but recommended:
  - **Create** — form to add new items.
  - **Read** — list items in cards or a table.
  - **Delete** — remove an item from the database.
  - **Update** *(optional / bonus)* — edit an existing item.
- Data persists in Firestore (cloud).

### D. Deployment
- Must be publicly accessible over the internet — no `localhost`-only delivery.
- Deployed on **Vercel** free tier; pushes to GitHub trigger automatic redeploys.

## Recommended build order

1. **Diseño** — pick the theme, define the interface in `types.ts` (this is the guide).
2. **Estática** — build visual components (Card, List, Navbar) against `mockData`; focus on looks.
3. **Lógica** — build the form, wire it to local React state.
4. **Nube** — connect Firebase; replace local state with Firestore (SDK or REST API via `fetch`).
5. **Pulido** — add UX details (loading messages, delete confirmations, error handling).
6. **Final** — push to GitHub, connect Vercel, get the public URL.

## Deliverables (Campus Virtual)

Two mandatory links:
1. **Source code** — public **GitHub** repo.
2. **Deployed app** — live **Vercel** URL (e.g. `https://mi-proyecto.vercel.app`).

The repo must include a **`README.md`** with:
- A short description of the app and its purpose.
- Which styling technology was chosen.
- The Vercel deployment URL.

## Grading rubric (10 pts total, 2 pts each)

Each criterion scored Mal (0) / Aceptable (1) / Bien (2):
- Create-Delete-Read
- Update
- Diseño
- Despliegue
- Originalidad-Utilidad-Usabilidad

## Key dates

- **Apertura**: jueves 12 feb 2026, 00:00
- **Cierre**: viernes 20 feb 2026, 15:00
- **Fecha límite (entrega tardía)**: martes 16 jun 2026, 15:00
