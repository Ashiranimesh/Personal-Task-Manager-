# TaskFlow – Personal Task Manager

> A responsive single-page application built with **React + TypeScript + Vite** for the
> 5COSC026W Advanced Client-Side Development coursework (University of Westminster, 2026/27).

| | |
|---|---|
| **Student name** | N.P. Ashira Nimesh |
| **Student ID** | w2181787 |
| **Module** | 5COSC026W Advanced Client-Side Development |
| **Domain** | Personal Task Manager |
| **Repository** | https://github.com/Ashiranimesh/Personal-Task-Manager- |
| **Live demo (GitHub Pages)** | |

---

## Table of Contents

1. [Overview](#1-overview)
2. [Tech Stack](#2-tech-stack)
3. [Setup and Installation](#3-setup-and-installation)
4. [Running the Application](#4-running-the-application)
5. [Demo Login](#5-demo-login)
6. [Implemented Features](#6-implemented-features)
7. [Project Structure](#7-project-structure)
8. [Routes](#8-routes)
9. [JSON Data Structure](#9-json-data-structure)
10. [State Management](#10-state-management)
11. [Authentication and Security Limitations](#11-authentication-and-security-limitations)
12. [Testing](#12-testing)
13. [Deployment](#13-deployment)
14. [Screenshots](#14-screenshots)
15. [Reflection](#15-reflection)
16. [AI Tools Declaration](#16-ai-tools-declaration)

---

## 1. Overview

TaskFlow is a personal task manager that lets a signed-in user view, search, filter, create,
edit and delete tasks. Initial task data is loaded from a static JSON file in `public/data/`
with `fetch()`, through a service layer that simulates network latency and returns Promises,
as a real API client would.

> ⚠️ **Note on data persistence:** there is no backend. Create, update and delete operations
> change client-side state only, so **changes are lost when the page is refreshed**. The app
> shows a notice about this on the Tasks page.

---

## 2. Tech Stack

| Area | Technology |
|---|---|
| Framework | React 18 (functional components and hooks) |
| Language | TypeScript (strict mode) |
| Build tool | Vite |
| Routing | React Router v6 (`HashRouter` for GitHub Pages) |
| Global state | Zustand |
| Server state | Service layer + custom hooks (`useState` loading/error/data) |
| Styling | CSS Modules / custom CSS (responsive, mobile-first) |
| Testing | Vitest + React Testing Library + jsdom |
| Deployment | GitHub Pages (`gh-pages` package) |

---

## 3. Setup and Installation

**Prerequisites:** Node.js 18 or later and npm 9 or later.

```bash
# 1. Clone the repository
git clone https://github.com/Ashiranimesh/Personal-Task-Manager-.git

# 2. Move into the project folder
cd Personal-Task-Manager-

# 3. Install dependencies
npm install
```

---

## 4. Running the Application

| Command | Description |
|---|---|
| `npm run dev` | Start the Vite development server at http://localhost:5173 |
| `npm run build` | Type-check and build for production into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm test` | Run all unit and component tests once (Vitest) |
| `npm run test:watch` | Run tests in watch mode |
| `npm run lint` | Run ESLint |
| `npm run deploy` | Build and publish `dist/` to the `gh-pages` branch |

---

## 5. Demo Login

Authentication is **simulated**. Use these demo credentials (not real credentials):

| Field | Value |
|---|---|
| Email | `demo@taskflow.dev` |
| Password | `Demo1234` |

---

## 6. Implemented Features

### Minimum required features

| # | Feature | Status | Where it lives |
|---|---|---|---|
| 1 | React + TypeScript (typed props and state) | ✅ | Whole project, `src/types/` |
| 2 | Routing (3+ routes) | ✅ | `src/routes/AppRouter.tsx` |
| 3 | Data consumption via `fetch()` | ✅ | `src/services/taskService.ts` |
| 4 | Loading and error states | ✅ | `Spinner`, `ErrorMessage`, `EmptyState` |
| 5 | CRUD operations | ✅ | `TaskListPage`, `TaskFormPage`, `useTaskStore` |
| 6 | Forms and validation (controlled, 4+ rules) | ✅ | `TaskForm`, `src/utils/validation.ts` |
| 7 | Authentication (login, protected routes, logout) | ✅ | `LoginPage`, `ProtectedRoute`, `useAuthStore` |
| 8 | State management (`useState` + Zustand) | ✅ | `src/store/` |
| 9 | Responsive design (375 px and 1280 px) | ✅ | `src/styles/` |
| 10 | Accessibility (semantic HTML, labels, ARIA, keyboard) | ✅ | Throughout |
| 11 | Reusable components (each used 2+ times) | ✅ | `src/components/common/` |
| 12 | Testing (5+ tests) | ✅ | `src/__tests__/` |
| 13 | GitHub repository with meaningful commits | ✅ | This repository |
| 14 | GitHub Pages deployment | ✅ | See live demo link |
| 15 | Documentation and evidence | ✅ | This README + evidence PDF |

### Task features

- View all tasks as responsive cards
- View a single task's details (dynamic route `/tasks/:id`)
- **Create** a task with title, description, priority, status, category and due date
- **Update** a task with a pre-populated edit form
- **Delete** a task after a confirmation dialog
- Search tasks by title
- Filter by status (`todo`, `in-progress`, `done`) and priority (`low`, `medium`, `high`)
- Sort by due date or priority
- Dashboard summary (total, completed, overdue)

### Validation rules

1. Title is required
2. Title must be 3–80 characters
3. Description must be 500 characters or fewer
4. Due date is required and cannot be in the past (for new tasks)
5. Priority and status must be selected

Errors appear inline under each field, and the submit button stays disabled while the form is invalid.

### Optional extensions

- [ ] Custom hooks (`useTasks`, `useDebounce`)
- [ ] Pagination
- [ ] Toast notifications
- [ ] Error boundary
- [ ] Lazy-loaded routes (`React.lazy` + `Suspense`)
- [ ] Token-expiry handling
- [ ] React Hook Form + Zod

*(Tick the ones you implement.)*

---

## 7. Project Structure

```
Personal-Task-Manager-/
├── public/
│   ├── data/
│   │   └── tasks.json              # Seed data (10+ task records)
│   └── favicon.svg
│
├── src/
│   ├── assets/                     # Images and icons used in the UI
│   │
│   ├── components/
│   │   ├── common/                 # Reusable, domain-agnostic components
│   │   │   ├── Button.tsx
│   │   │   ├── Modal.tsx           # Used for delete confirmation and dialogs
│   │   │   ├── Spinner.tsx         # Loading state
│   │   │   ├── ErrorMessage.tsx    # Error state
│   │   │   ├── EmptyState.tsx      # Empty list or no results
│   │   │   ├── FormField.tsx       # Label + input + error message
│   │   │   └── Badge.tsx           # Status and priority labels
│   │   │
│   │   ├── layout/                 # Shared page layout
│   │   │   ├── Layout.tsx          # Header + <Outlet /> + footer
│   │   │   ├── Header.tsx
│   │   │   ├── NavBar.tsx
│   │   │   └── Footer.tsx
│   │   │
│   │   └── tasks/                  # Task-specific components
│   │       ├── TaskCard.tsx
│   │       ├── TaskList.tsx
│   │       ├── TaskForm.tsx        # Shared by create and edit
│   │       ├── TaskFilters.tsx     # Search, filter and sort controls
│   │       └── TaskStats.tsx
│   │
│   ├── pages/                      # One component per route
│   │   ├── HomePage.tsx
│   │   ├── LoginPage.tsx
│   │   ├── DashboardPage.tsx
│   │   ├── TaskListPage.tsx
│   │   ├── TaskDetailPage.tsx
│   │   ├── TaskFormPage.tsx        # /tasks/new and /tasks/:id/edit
│   │   └── NotFoundPage.tsx
│   │
│   ├── routes/
│   │   ├── AppRouter.tsx           # Route definitions (HashRouter)
│   │   └── ProtectedRoute.tsx      # Redirects unauthenticated users to /login
│   │
│   ├── services/                   # All data access goes through here
│   │   ├── apiClient.ts            # fetch wrapper, base URL, error handling
│   │   ├── taskService.ts          # getTasks, getTaskById, create, update, delete
│   │   └── authService.ts          # Simulated login returning a fake token
│   │
│   ├── store/                      # Zustand global state
│   │   ├── useAuthStore.ts         # user, token, login(), logout()
│   │   └── useTaskStore.ts         # tasks, addTask(), updateTask(), deleteTask()
│   │
│   ├── hooks/                      # Custom hooks
│   │   ├── useTasks.ts             # Loading / error / data for the task list
│   │   ├── useTask.ts              # Single task by id
│   │   └── useDebounce.ts          # Debounced search input
│   │
│   ├── types/                      # Shared TypeScript types
│   │   ├── task.ts                 # Task, TaskStatus, TaskPriority, TaskFormData
│   │   └── auth.ts                 # User, AuthState, LoginCredentials
│   │
│   ├── utils/
│   │   ├── validation.ts           # Pure validation functions (easy to test)
│   │   ├── formatDate.ts
│   │   └── constants.ts            # DATA_URL, SIMULATED_DELAY, etc.
│   │
│   ├── styles/
│   │   ├── global.css              # Reset, CSS variables, base typography
│   │   └── breakpoints.css         # Mobile-first media queries
│   │
│   ├── __tests__/                  # Vitest + React Testing Library
│   │   ├── TaskCard.test.tsx
│   │   ├── TaskForm.test.tsx
│   │   ├── ProtectedRoute.test.tsx
│   │   ├── taskService.test.ts
│   │   ├── useTaskStore.test.ts
│   │   └── validation.test.ts
│   │
│   ├── setupTests.ts               # jest-dom matchers for Vitest
│   ├── App.tsx
│   ├── main.tsx
│   └── vite-env.d.ts
│
├── .gitignore                      # node_modules/, dist/, .env, coverage/
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── vite.config.ts                  # base: '/Personal-Task-Manager-/' + Vitest config
├── eslint.config.js
└── README.md
```

**Why this structure:** each folder has a single responsibility. UI (`components/`, `pages/`)
is kept separate from data access (`services/`), state (`store/`, `hooks/`) and types
(`types/`). Components never call `fetch()` directly. The JSON path is defined once in
`utils/constants.ts`.

---

## 8. Routes

| Path | Page | Access |
|---|---|---|
| `/` | `HomePage` | Public |
| `/login` | `LoginPage` | Public |
| `/dashboard` | `DashboardPage` | 🔒 Protected |
| `/tasks` | `TaskListPage` | 🔒 Protected |
| `/tasks/new` | `TaskFormPage` (create) | 🔒 Protected |
| `/tasks/:id` | `TaskDetailPage` (dynamic) | 🔒 Protected |
| `/tasks/:id/edit` | `TaskFormPage` (edit) | 🔒 Protected |
| `*` | `NotFoundPage` | Public |

All routes render inside a shared `Layout` component with `<Outlet />`. Navigation uses
React Router's `<Link>` and `<NavLink>`, never `<a href>`.

---

## 9. JSON Data Structure

**File:** `public/data/tasks.json` (12 records)

```json
[
  {
    "id": "t-001",
    "title": "Finish React coursework README",
    "description": "Write setup steps, features list and reflection.",
    "status": "in-progress",
    "priority": "high",
    "category": "University",
    "dueDate": "2027-01-05",
    "createdAt": "2026-12-01T09:30:00Z",
    "completed": false
  }
]
```

| Field | Type | Description |
|---|---|---|
| `id` | `string` | Unique identifier, used in the dynamic route |
| `title` | `string` | Short task name (3–80 characters) |
| `description` | `string` | Optional details (max 500 characters) |
| `status` | `"todo" \| "in-progress" \| "done"` | Workflow state |
| `priority` | `"low" \| "medium" \| "high"` | Importance |
| `category` | `string` | e.g. University, Work, Personal, Health |
| `dueDate` | `string` (ISO date) | Deadline |
| `createdAt` | `string` (ISO datetime) | Creation timestamp |
| `completed` | `boolean` | Shortcut for `status === "done"` |

The matching TypeScript type is defined in `src/types/task.ts`.

---

## 10. State Management

| State | Where | Why |
|---|---|---|
| Authenticated user and token | Zustand `useAuthStore` | Needed app-wide (header, protected routes, logout) |
| Task collection after fetch + CRUD changes | Zustand `useTaskStore` | Shared by list, detail, dashboard and form pages |
| Loading and error status of the fetch | `useTasks` hook (`useState`) | Server-state request status belongs with the request |
| Form field values and validation errors | `useState` in `TaskForm` | Only the form needs them |
| Search text, filters, sort order | `useState` in `TaskListPage` | Local UI concern |
| Delete-confirmation modal open or closed | `useState` | Local UI concern; it should not be global |

**Server-state approach:** a service layer (`taskService.ts`) wraps `fetch()` and returns
Promises with a short simulated delay. The `useTasks` hook handles loading, error and empty
states, then seeds the Zustand task store once so CRUD changes are visible on every page
without a refresh.

---

## 11. Authentication and Security Limitations

- Login is **simulated**. `authService.login()` checks the demo credentials and returns a fake
  token (e.g. `"fake-jwt-<timestamp>"`) and a user object after a short delay.
- The token is stored in the Zustand auth store. *(State your choice: memory only, or
  `sessionStorage` / `localStorage` through Zustand `persist`.)*
- `ProtectedRoute` checks the token and redirects to `/login`, remembering the page the user
  was trying to reach.
- Logout clears the token and user from the store (and from storage, if used) and redirects to `/login`.

**Limitations:**

- All client-side code is visible to the user, so client-only authentication **cannot
  really secure anything**. Real authentication must happen on a server.
- Tokens in `localStorage` or `sessionStorage` can be read by any JavaScript on the page, so an
  **XSS** vulnerability could steal them. In production, an `HttpOnly`, `Secure`, `SameSite`
  cookie set by the server is safer, because JavaScript cannot read it.
- Keeping the token only in memory reduces XSS exposure, but the user has to log in again after a refresh.
- No real passwords, API keys or secrets are stored in this repository.

---

## 12. Testing

Tests use **Vitest** with **React Testing Library** and the **jsdom** environment.

```bash
npm test
```

| Test file | What it covers |
|---|---|
| `TaskCard.test.tsx` | Renders title, status and priority badges; edit/delete buttons fire callbacks |
| `TaskForm.test.tsx` | Shows inline errors for invalid input; submit button disabled until valid; pre-populates in edit mode |
| `ProtectedRoute.test.tsx` | Redirects to `/login` when unauthenticated; renders child when authenticated |
| `taskService.test.ts` | Fetches and parses JSON (mocked `fetch`); throws a readable error on non-OK response |
| `useTaskStore.test.ts` | `addTask`, `updateTask`, `deleteTask` update state correctly |
| `validation.test.ts` | Each validation rule returns the expected error message |

**Vitest configuration** (in `vite.config.ts`):

```ts
test: {
  globals: true,
  environment: 'jsdom',
  setupFiles: './src/setupTests.ts',
}
```

---

## 13. Deployment

The app is deployed to **GitHub Pages**: 

**Configuration:**

1. `vite.config.ts` sets `base: '/Personal-Task-Manager-/'` to match the repository name.
2. The app uses `HashRouter`, so deep links such as `/#/tasks/t-001` work on static hosting
   without a 404.
3. JSON is fetched with `` `${import.meta.env.BASE_URL}data/tasks.json` `` so the path is
   correct both locally and on GitHub Pages.
4. Deploy with:

```bash
npm run deploy     # runs "predeploy": "npm run build", then "gh-pages -d dist"
```

5. In the repository: **Settings → Pages → Source:** `gh-pages` branch, `/ (root)`.

---

## 14. Screenshots

> Save images in `docs/screenshots/` and update the paths below.

| Page | Mobile (≈375 px) | Laptop (≈1280 px) |
|---|---|---|
| Home | ![Home mobile](docs/screenshots/home-mobile.png) | ![Home desktop](docs/screenshots/home-desktop.png) |
| Login (with validation errors) | ![Login mobile](docs/screenshots/login-mobile.png) | ![Login desktop](docs/screenshots/login-desktop.png) |
| Task list | ![Tasks mobile](docs/screenshots/tasks-mobile.png) | ![Tasks desktop](docs/screenshots/tasks-desktop.png) |
| Task detail | ![Detail mobile](docs/screenshots/detail-mobile.png) | ![Detail desktop](docs/screenshots/detail-desktop.png) |
| Create / edit form | ![Form mobile](docs/screenshots/form-mobile.png) | ![Form desktop](docs/screenshots/form-desktop.png) |
| Delete confirmation | ![Delete mobile](docs/screenshots/delete-mobile.png) | ![Delete desktop](docs/screenshots/delete-desktop.png) |
| 404 page | ![404 mobile](docs/screenshots/404-mobile.png) | ![404 desktop](docs/screenshots/404-desktop.png) |

---

## 15. Reflection

*(250–400 words. Write this yourself, in your own words. The same text may be reused in the
evidence PDF. Cover each of the following points.)*

- **What I built and why:** …
- **Technical challenges and how I solved them:** …
- **What I learned:** …
- **What I would improve with more time:** …
- **AI tools used and how they contributed:** …
- **Token-storage choice and its security implications:** …

---

## 16. AI Tools Declaration

| Tool | Purpose | Approximate influence on submitted code |
|---|---|---|
| Claude (Anthropic) | Drafted this README template and the initial folder structure | `<e.g. ~5%>` |
| `<Tool>` | `<e.g. reviewed my useEffect logic>` | `<%>` |

I have checked, tested and understood all AI-assisted code and can explain any part of this
submission.

---

© 2026 N.P. Ashira Nimesh – submitted for 5COSC026W at the University of Westminster.
