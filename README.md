# Apple React with Routing and MySQL

Apple-style React app with functional components, React Router, a YouTube API section, and a products API backed by MySQL.

## Features

- Apple homepage rebuilt with React
- iPhone listing and product detail routes
- Products served from Express, with MySQL or a JSON fallback
- Latest Apple videos loaded from the YouTube Data API

## Setup

1. Install dependencies:

```bash
cd server && npm install
cd ../react-apple && npm install
```

2. Copy `react-apple/.env.example` to `react-apple/.env` and add a YouTube Data API key.
3. Optional MySQL setup:
   - Import `server/sql/apple_products.sql`
   - Copy `server/.env.example` to `server/.env`
   - Set `USE_MYSQL=true` and add your database values

Without MySQL, the API uses `server/data/products.json`.

## Run

```bash
cd server
npm start
```

```bash
cd react-apple
npm run dev
```

The API runs on http://localhost:3001. Open the Vite URL shown in the terminal, then visit `/iphone` for the product pages.
