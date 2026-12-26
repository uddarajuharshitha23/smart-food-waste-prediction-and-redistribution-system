# Verdant — food redistribution demo

A frontend-only React demonstration of a food surplus and redistribution platform. All accounts, listings, requests, predictions, and settings use local React state; no backend, API, or machine-learning service is connected.

## Run locally

```bash
npm install
npm run dev
```

Use the landing page to open the demo login. Enter any valid email address and select **Login as Demo** to open the full workspace; no password, Firebase connection, or account registration is required. The entered email appears in the profile. Changes are temporary and reset when the page is refreshed.

## Production build

```bash
npm run build
npm run preview
```

The interface uses React, CSS/Tailwind, Recharts, and Lucide React. Marketplace photography is loaded from Unsplash.
