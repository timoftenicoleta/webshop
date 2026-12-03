# Webshop

**Deployed app:** [webshop-th51.vercel.app/cart](https://webshop-th51.vercel.app/cart)

A responsive webshop built with React, React Router 7, TypeScript, Tailwind CSS, and Nx. Product data and authentication are provided by [DummyJSON](https://dummyjson.com/).

> This README documents the Shop app in `apps/shop`.

## Tech Stack

- React
- React Router (Framework Mode)
- TypeScript
- Tailwind CSS
- Nx (Monorepo)

## Getting Started

**Requirements:** Node.js and npm.

1. Clone the repository:

   ```bash
   git clone <REPOSITORY_URL>
   cd webshop
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the application from root:

   ```bash
   npx nx serve shop
   ```

4. Open the local URL displayed in the terminal.

All commands should be executed from the repository root (`webshop`).

## Project Structure

The project uses an Nx monorepo structure. The webshop application is located in `apps/shop`, while shared configuration and workspace files are maintained at the repository root.

```text
webshop/
├── apps/
│   └── shop/       # Webshop application
├── nx.json         # Nx workspace configuration
├── package.json    # Dependencies and scripts
└── README.md
```

## Login Credentials

Use the following DummyJSON test account:

- **Username:** `emilys`
- **Password:** `emilyspass`

No registration is required.

## Features

- Browse products and load more items.
- Log in and log out.
- Add products to the cart when authenticated.
- Update quantities and remove products.
- View cart count and order summary.
- Cart contents persist in browser localStorage, including across page refreshes and logout.

## Notes

- An internet connection is required to access the DummyJSON API.
- Cart data is stored locally in the browser and does not update the API or product stock.
- The application does not use the DummyJSON cart endpoint.