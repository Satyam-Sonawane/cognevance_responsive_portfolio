# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Contact API configuration

The frontend reads `VITE_API_URL` at build time and appends `/api/contact`. The production build uses the deployed Render backend origin from `.env.production`; override `VITE_API_URL` in the Vercel project settings if the backend URL changes. For local development, it defaults to `http://localhost:5000` when the variable is not set.

Configure the backend deployment with `MONGO_URI`, `FRONTEND_ORIGIN` (the exact deployed frontend origin), and `NODE_ENV=production`. The hosting platform may provide `PORT`; the backend falls back to `5000`. Start the backend with `npm start` from `backend/`, and build the frontend with `npm run build` from `frontend/`.
