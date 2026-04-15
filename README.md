# Shree Samarth Engineering Frontend

This project is set up for a Netlify deployment with:

- React SPA routing for pages like `/products`, `/contact`, and `/admin`
- Netlify Functions for the `/api/*` backend routes
- Netlify Blobs storage for contact submissions
- Admin Excel export generated on demand

## Local development

Install dependencies:

```bash
npm install
```

Run the React app and local Express server together:

```bash
npm start
```

The frontend runs on `http://localhost:3000` and proxies `/api/*` requests to the local Express server on `http://localhost:5000`.

## Netlify deployment

This repo includes a root-level `netlify.toml` that configures:

- build base: `frontend`
- publish directory: `build`
- functions directory: `netlify/functions`
- SPA fallback for page reloads
- `/api/*` rewrites to the Netlify function

## Required environment variables

Set these in Netlify before deploying:

```bash
ADMIN_USERNAME=your-admin-username
ADMIN_PASSWORD=your-admin-password
ADMIN_SECRET=a-long-random-secret
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
TO_EMAIL=recipient-email@gmail.com
```

If the email variables are omitted, contact submissions will still be stored, but email notifications will be skipped.
