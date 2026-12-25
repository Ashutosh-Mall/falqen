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

The root `docker-compose.yml` starts the frontend and auth service. MySQL remains external. Nginx serves the frontend and forwards `/api/auth/` and `/api/user/` to the backend.

```sh
docker compose up --build
```

React Router routes fall back to `index.html`. Add another Nginx `upstream` and `location` when you add a backend service.

## Source layout

- `src/pages/` contains the public pages and dashboard overview, profile, and repository pages.
- `src/components/dashboard/` contains the dashboard sidebar, content panel, and protected layout.
- Profile and repository pages fetch their `/api/user/` data directly and cache responses in local storage.
- `src/components/` contains the shared navigation, footer, home sections, and authentication form.
- `src/data/content.js` contains editable home-page content arrays.
- `src/api/refreshToken.js` sends the refresh-token request. Auth pages send login/signup requests and save auth data in local storage.
- `src/components/AuthRefresh.jsx` refreshes the access token one minute before it expires.
