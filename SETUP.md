# Setup Guide

## Local setup

1. Go to the `frontend` folder.
2. Install dependencies with `npm install`.
3. Create a `.env` file in `frontend` if you want local email sending:

```bash
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
TO_EMAIL=recipient-email@gmail.com
ADMIN_USERNAME=your-admin-username
ADMIN_PASSWORD=your-admin-password
ADMIN_SECRET=a-long-random-secret
PORT=5000
```

4. Start local development:

```bash
npm start
```

That command starts:

- React on port `3000`
- Express on port `5000`

The React dev server proxies `/api/*` requests to the local backend automatically.

## Netlify setup

1. Connect the repo to Netlify.
2. Netlify should detect `netlify.toml` automatically.
3. Add the required environment variables in the Netlify dashboard.
4. Deploy the site.

After deployment:

- direct page loads like `/products` and `/admin` will work
- `/api/contact` will use a Netlify Function
- admin data will be stored in Netlify Blobs and downloadable as Excel
