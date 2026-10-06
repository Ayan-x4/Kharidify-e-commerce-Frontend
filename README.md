# Kharidify — E-Commerce Frontend

Kharidify is a clothing-store frontend built with React, Vite, and Tailwind CSS. It provides a shopping experience for men's, women's, and kids' collections, from browsing products and selecting sizes to managing a cart, checking out, and viewing orders.

The storefront connects to a separate backend API for products, authentication, saved carts, orders, and Stripe payments.

## Features

- **Storefront:** Hero banner, latest collection, best sellers, and store-policy sections.
- **Product discovery:** Search by product name, filter by Men/Women/Kids and Topwear/Bottomwear/Winterwear, and sort by price.
- **Product details:** Image gallery, descriptions, prices, size selection, and related products.
- **Shopping cart:** Add products by size, change quantities, remove items, and view subtotal, shipping, and total.
- **Account forms:** Sign-up and login connected to the backend, token storage in `localStorage`, and logout.
- **Saved carts:** Backend cart retrieval and updates for authenticated users; guest carts are held in frontend state.
- **Checkout:** Delivery-address form, cash-on-delivery order submission, and Stripe Checkout redirection with payment verification.
- **Order history:** Purchased items, quantities, sizes, dates, payment methods, and order status, with a button to refresh the latest status.
- **Responsive interface:** Mobile navigation and layouts that adapt to different screen sizes.
- **Store information:** About and Contact pages, a newsletter form, and toast notifications for feedback.

## Tech Stack

| Technology | Purpose |
| --- | --- |
| React 19 | Component-based UI and hooks |
| Vite 8 | Development server and production builds |
| Tailwind CSS 4 | Utility-first styling through the Vite plugin |
| React Router 7 | Client-side routing |
| React Context API | Shared product, cart, search, and authentication state |
| Axios | Backend HTTP requests |
| React Toastify | Toast notifications |
| Oxlint | JavaScript and React linting |

## Getting Started

### Prerequisites

- Node.js **22.12+**, or **20.19+ within the 20.x release line**, as required by Vite 8.
- npm.
- A running backend that exposes the API endpoints listed below.

Run the following commands from the `Frontend` directory.

### 1. Install dependencies

```bash
npm ci
```

### 2. Configure the backend URL

Create a `.env` file in the frontend root, alongside `package.json`:

```env
VITE_BACKEND_URL=http://localhost:4000
```

The URL above is an example. Replace it with your backend's actual base URL, without a trailing slash. The frontend appends paths such as `/api/product/list` to this value.

The backend must allow requests from the frontend's origin, such as `http://localhost:5173`. Restart the development server after changing environment variables.

### 3. Start the development server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). The configured development port is `5173`; Vite may choose another port if it is already in use.

Products are loaded from the backend on startup. The live catalog uses the API response rather than the sample product data in `src/assets/assets.js`.

## Available Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run Oxlint |

## Application Routes

| Route | Page |
| --- | --- |
| `/` | Home, latest collection, and best sellers |
| `/collection` | Product catalog with search, filters, and sorting |
| `/product/:productId` | Product details and size selection |
| `/cart` | Shopping cart and totals |
| `/login` | Login and sign-up forms |
| `/place-order` | Delivery information and payment selection |
| `/orders` | User order history and status |
| `/verify` | Stripe payment verification callback |
| `/about` | Store information |
| `/contact` | Contact information |

## Project Structure

```text
Frontend/
├── public/                    # Public icons and favicon
├── src/
│   ├── assets/                # Images, icons, and sample product data
│   ├── components/            # Reusable storefront components
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── LatestCollection.jsx
│   │   ├── Bestseller.jsx
│   │   ├── Product_item.jsx
│   │   ├── RelatedProducts.jsx
│   │   ├── Searchbar.jsx
│   │   ├── Carttotal.jsx
│   │   └── ...
│   ├── context/
│   │   └── Shopcontext.jsx    # Shared state and product/cart API calls
│   ├── pages/                 # Home, Collection, Product, Cart, Login,
│   │                         # Placeorder, Orders, Verify, About, Contact
│   ├── App.jsx                # Routes and shared page layout
│   ├── main.jsx               # Router and context-provider setup
│   └── index.css              # Tailwind import, fonts, and global styles
├── .gitignore
├── .oxlintrc.json
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## Backend Integration

The backend base URL comes from `VITE_BACKEND_URL`. Authenticated cart and order requests include the user's token in a `token` HTTP header.

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/product/list` | Retrieve the product catalog |
| POST | `/api/user/register` | Create an account |
| POST | `/api/user/login` | Sign in |
| POST | `/api/cart/add` | Add a product and size to the saved cart |
| POST | `/api/cart/update` | Update a cart item's quantity |
| POST | `/api/cart/get` | Retrieve the user's saved cart |
| POST | `/api/order/place` | Place a cash-on-delivery order |
| POST | `/api/order/stripe` | Create a Stripe Checkout session |
| POST | `/api/order/verifyStripe` | Verify a Stripe payment result |
| POST | `/api/order/userorders` | Retrieve the user's orders |

Product records used by the storefront include `_id`, `name`, `description`, `price`, `image` (an array of image URLs), `category`, `subCategory`, `sizes`, and `bestseller`.

The product-list response supplies `success` and `products`; cart retrieval supplies `success` and `cartData`; order history supplies `success` and `orders`. Authentication responses provide a `token`, and successful Stripe session creation provides a `session_url` for redirection.

The Stripe return flow uses `/verify` with `success` and `orderId` query parameters. The frontend sends those values to the verification endpoint, then redirects to Orders on success or Cart otherwise.

## Store Configuration

The currency symbol and delivery fee are defined in `src/context/Shopcontext.jsx`:

```js
const currency = '₹';
const delivery_fee = 10;
```

Update these values to change the displayed currency and the delivery charge used in cart totals and order submission. Store images and icons are managed through `src/assets/assets.js`.

## Current Implementation Notes

- Cash on delivery and Stripe have order-submission handlers. Razorpay appears in the payment selector, but its checkout handler has not been implemented.
- The newsletter form currently prevents the default submission and has no subscription API integration.
- “Forgot your password?” and “My Profile” are UI placeholders without connected flows.
- Product ratings and review text are static display content rather than a backend-powered review system.

## Production Build and Deployment

Set `VITE_BACKEND_URL` to the deployed backend URL before building, then run:

```bash
npm run build
npm run preview
```

Deploy the generated `dist/` directory to a static hosting service. Configure the host to serve `index.html` for client-side routes so direct visits to pages such as `/collection`, `/orders`, and `/verify` work correctly.

Vite includes the environment variable in the build, so changing the backend URL requires a new build. Configure the backend's allowed frontend origin and Stripe return URLs to match the deployed storefront.
