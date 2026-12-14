# Zenith Laser

Zenith Laser is a Vite/React and Express monorepo for the public website,
user panel, web administration, shared UI components, and authenticated API.

## Web

The `web` workspace contains:

- `public-website`: Vite React public application
- `user-panel`: Vite React user application
- `web-admin`: Vite React administration application
- `shared-ui`: reusable Button, Input, and Modal components

Run the public website:

```powershell
cd web
npm install
npm run dev
```

Build every web application with `npm run build`.

## Backend

The `backend` workspace contains the Express server, Mongoose user model,
JWT/bcrypt authentication engine, middleware, routes, services, and jobs
folder.

Copy `backend/.env.example` to `backend/.env`, set the MongoDB Atlas URI and
JWT secret, then run:

```powershell
cd backend
npm install
npm run dev
```

The API exposes `GET /api/v1/health`, `POST /api/v1/auth/register`, and
`POST /api/v1/auth/login`.

Run the Postman collection through Newman with:

```powershell
cd backend
npm run test:postman
```
