# Product Management Dashboard

A beginner-friendly **React + TypeScript Product Management Dashboard** built with Vite, React Router, Redux Toolkit, and SCSS.

The project currently uses **mock JSON data and localStorage** instead of a real backend API.

## Features

* Login / Logout
* Mock JWT authentication
* Protected routes
* Dashboard statistics
* Product CRUD
* Category CRUD
* Search and filters
* Pagination
* Confirmation modal
* Reusable UI components
* TypeScript
* SCSS

## Tech Stack

* React
* TypeScript
* Vite
* React Router
* Redux Toolkit
* React Redux
* SCSS
* JSON mock data
* localStorage

## Setup

Install dependencies:

```bash
npm install
```

Start development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

Run lint:

```bash
npm run lint
```

## Demo Login

```text
Email:    admin@example.com
Password: admin123
```

These credentials are only for the mock/demo authentication flow.

## How Login Works

```text
Login Page
   ↓
authService.login()
   ↓
Check demo credentials
   ↓
Find user in users.json
   ↓
Return user + mock token
   ↓
Redux auth state
   ↓
Save auth data to localStorage
   ↓
Dashboard
```

Authentication files:

```text
src/services/auth/authService.ts
src/store/auth/authSlice.ts
src/store/auth/authThunks.ts
src/utils/auth/authStorage.ts
src/mocks/users.json
```

The token is a placeholder (`mock-jwt-token`), not a real JWT.

## Mock API

There is currently no backend.

Mock data is stored in:

```text
src/mocks/
├── users.json
├── products.json
└── categories.json
```

Services provide an API-like layer:

```text
src/services/
├── auth/
├── product/
└── category/
```

JSON files provide the initial data. CRUD changes are currently handled in Redux state.

## Folder Structure

```text
src/
├── assets/
├── components/
│   ├── common/
│   └── layout/
├── constants/
├── hooks/
├── mocks/
├── pages/
├── routes/
├── services/
├── store/
├── styles/
└── utils/
```

### Main folders

* `components/` — reusable UI and layout components
* `pages/` — application pages
* `routes/` — routing and protected routes
* `services/` — authentication and mock API services
* `store/` — Redux slices and thunks
* `mocks/` — local JSON data
* `styles/` — SCSS files
* `utils/` — helper utilities

## Path Alias

`@` points to the `src` directory.

Instead of:

```ts
import { useAppDispatch } from "../../hooks/redux";
```

use:

```ts
import { useAppDispatch } from "@/hooks/redux";
```

## Note

This project is intended for learning/demo purposes. The authentication and mock API should be replaced with a real backend before using the application in production.
