# Saleem Cloth — Frontend

A responsive static storefront prototype built with React, Vite and TypeScript.

## Current scope
- Responsive home page and navigation
- Gents, Ladies and Fragrances collections
- Product cards and client-side category filters
- Demo bag counter and newsletter interaction
- English wordmark with Urdu brand lettering

## Important production notes
This is a frontend-only prototype. Product prices and imagery are sample content. Cart, checkout, customer accounts, inventory, newsletter subscriptions and order processing are not connected to a backend. Do not accept real payments or customer orders until those services are implemented and tested.

## Run locally
```bash
npm install
npm run dev
```

## Quality checks and production build
```bash
npm run lint
npm run build
npm run preview
```

Vite outputs production static files to `dist/`. These are the files that will later be deployed to a private S3 bucket behind CloudFront.

## Before public launch
- Replace sample product data, prices and imagery with approved brand assets.
- Add real contact, returns, shipping, privacy and terms pages.
- Confirm Urdu brand spelling and obtain a proper calligraphic logo asset.
- Implement backend services before enabling checkout or collecting customer information.
- Add tests, accessibility review, security headers and CI/CD.
