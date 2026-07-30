# Modern Agency Website

A full-stack, bilingual marketing website built with React, Vite, Tailwind CSS, and Express.

## Tech Stack
- Frontend: React 18+, Vite, React Router v6, Tailwind CSS v4, Framer Motion, react-i18next
- Backend: Express, Node.js (integrated into a single full-stack setup)
- Forms: react-hook-form + Zod

## Development
To start the application locally:
```bash
npm install
npm run dev
```

## Deployment on Render
This repository includes a `server.ts` configured to serve both the Express API and the built Vite React app as a single service.

1. **Push your code to GitHub.**
2. **Connect your repository to Render.**
3. **Create a new Web Service.**
   - Build Command: `npm install && npm run build`
   - Start Command: `npm start`
   - Environment Variables:
     - `NODE_ENV`: `production`

Note: Alternatively, you can deploy the frontend as a Static Site on Render and the backend as a separate Web Service by splitting the codebase. This setup runs them together for simplicity and cost-efficiency.
