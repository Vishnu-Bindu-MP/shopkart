# Shopkart

A full-stack online shopping app: a React storefront on top of a Node.js and Express REST API with a PostgreSQL database. Customers can browse 25 products in 4 categories, sign up, fill a cart, apply promo codes and check out. The backend is covered by automated tests and the whole app runs on free hosting.

**Live demo:** https://shopkart-93ue.onrender.com

> Free hosting: the first load can take about a minute while the server wakes up.

![Home page](docs/screenshots/home.png)

| Shop | Cart with promo code | Profile and orders |
|---|---|---|
| ![Shop](docs/screenshots/shop.png) | ![Cart](docs/screenshots/cart.png) | ![Profile](docs/screenshots/profile.png) |

## Try it

Sign up with any email (it does not need to be real), add a few products to the cart, and apply the promo code `SAVE10` on an order above ₹500 before you check out.

## Tech stack

- **Frontend:** React (Vite)
- **Backend:** Node.js and Express 5
- **Database:** PostgreSQL (Neon)
- **Auth and security:** JWT, bcrypt, helmet, express-rate-limit
- **Tests:** Jest and Supertest, 50+ tests with the database mocked
- **Hosting:** Render (one free service serves both the API and the React build)

## Features

- Product catalogue with categories and low-stock labels
- Signup and login, with hashed passwords and JWT sessions
- Cart saved per user: add, change quantity, remove, live totals
- Promo codes with rules: validity dates, usage limits, minimum order, percentage or fixed discount
- Checkout inside a database transaction: stock is locked, reduced, and rolled back if anything fails
- Order history, with the price and discount saved at purchase time
- Admin role: only admins can create products
- Profile page with order details

## API

| Method | Path | Auth | What it does |
|---|---|---|---|
| GET | /api/products | No | List products |
| GET | /api/products/:id | No | One product |
| POST | /api/products | Admin | Create a product |
| POST | /api/auth/signup | No | Create an account (rate limited) |
| POST | /api/auth/login | No | Log in and get a token (rate limited) |
| GET | /api/auth/me | Yes | My profile |
| GET | /api/cart | Yes | View my cart with totals |
| POST | /api/cart/items | Yes | Add an item (adds to the quantity if it exists) |
| PUT | /api/cart/items/:productId | Yes | Set an item's quantity |
| DELETE | /api/cart/items/:productId | Yes | Remove an item |
| POST | /api/cart/promo | Yes | Preview a promo code on my cart |
| POST | /api/orders | Yes | Check out, with an optional promoCode |
| GET | /api/orders | Yes | My orders |
| GET | /api/orders/:id | Yes | One of my orders, with items |

Protected routes need the header `Authorization: Bearer <token>`.
Status codes used: 200, 201, 204, 400, 401, 403, 404, 409, 429, 500.

## Project structure

```
routes/        match an address and method to a controller
controllers/   read the request, call a service, send the response
services/      business rules and database queries
middleware/    JWT check, admin check, rate limiter, central error handler
utils/         custom error classes that carry status codes
tests/         Jest and Supertest tests
client/        React app (Vite)
schema.sql     database tables
seed.sql       sample products and promo codes
```

## Design decisions

- **Layered backend:** rules live in services, so they are easy to test and change.
- **Parameterised queries** (`$1`, `$2`) protect against SQL injection.
- **Transactional checkout** with row locks, so stock cannot be oversold and a failed order leaves no partial changes.
- **Order items copy the unit price**, so past orders keep the price that was paid.
- **Two guards:** authentication (401, who are you) and authorisation (403, are you allowed).
- **Login returns the same error** for a wrong email or a wrong password, so attackers cannot discover which emails exist.

## Security

- Passwords hashed with bcrypt and never returned by the API
- JWT signed with a secret from the environment, algorithm pinned to HS256, 1 day expiry
- Rate limit on login and signup (429 after 10 failed attempts in 15 minutes)
- Security headers with helmet, and a 10 KB request body limit
- Signup ignores any `role` sent by the client, so nobody can sign up as admin
- The server refuses to start if `JWT_SECRET` is missing or shorter than 32 characters

Known limits: the rate limiter keeps its counters in memory (a shared store would be needed for several servers), and the token is kept in localStorage, which a cross-site scripting bug could read.

## Run it locally

1. Install Node.js and create a free PostgreSQL database (for example on Neon).
2. Copy `.env.example` to `.env` and fill in `DATABASE_URL` and a `JWT_SECRET` of at least 32 characters.
3. Create the tables by running `schema.sql`, then add sample data with `seed.sql`.
4. Make an admin: sign up, then run `UPDATE users SET role = 'admin' WHERE email = 'you@example.com';`
5. Start it:

```
npm install
npm run build
npm start
```

Then open http://localhost:3000.

For development, run `npm start` in one terminal and `npm run dev` inside `client/` in another, then open http://localhost:5173.

Run the tests with `npm test`.

## What I would add next

- An admin screen in React for creating and editing products
- Search, pagination and product images
- Order cancellation that restores stock
- React Router, so pages have their own addresses
- A shared rate-limit store and an httpOnly cookie for the token