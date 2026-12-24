# Falqen frontend

Falqen is a responsive React app built with Vite, React Router, Tailwind CSS, and React Icons.

## Development

```sh
npm install
npm run dev
```

## Validation

```sh
npm run lint
npm run build
```

## Docker

The root `docker-compose.yml` starts the frontend and auth service. MySQL remains external. Nginx serves the frontend and forwards `/api/auth/` to the backend.

```sh
docker compose up --build
```

React Router routes fall back to `index.html`. Add another Nginx `upstream` and `location` when you add a backend service.

## Source layout

- `src/pages/` contains the home, authentication, and not-found routes.
- `src/components/layout/` contains the shared navigation and footer.
- `src/components/landing/` contains reusable landing-page sections.
- `src/components/auth/` contains authentication form components.
- `src/data/` and `src/utils/` hold reusable page content and theme helpers.
- `src/store/` contains the small Zustand store for shared app state.
- `src/index.css` loads Tailwind and defines the shared light/dark theme tokens.
