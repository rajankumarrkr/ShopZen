# 🛍️ ShopZen — React E-Commerce Application

A **production-quality** React e-commerce storefront built with **Vite**, **React Router**, **Context API**, and **Tailwind CSS**. Designed to be recruiter-ready with clean code, professional UI, and scalable architecture.

---

## ✨ Features

| Feature | Details |
|---|---|
| 🛒 Cart Management | Add, remove, increase/decrease quantity, clear cart |
| 🔍 Real-time Search | Instant filtering by title, description, or category |
| 🗂️ Category Filter | One-click category tabs derived from live API data |
| 💾 LocalStorage Persistence | Cart survives page refreshes |
| 💀 Skeleton Loaders | Smooth loading experience while data fetches |
| ⚠️ Error Handling | Network failures show user-friendly recovery UI |
| 📱 Responsive Design | Mobile-first, adapts from 1 to 4 columns |
| 🎨 Dark Theme | Premium dark UI with indigo/purple gradient accents |
| ✅ Active Cart Badge | Navbar badge updates instantly on every cart change |
| 🔒 Order Summary | Shipping threshold, tax, grand total with trust signals |

---

## 🧱 Tech Stack

- **React 19** — Functional components, hooks
- **Vite 8** — Lightning-fast dev server & build
- **React Router v7** — Client-side routing (`/`, `/cart`)
- **Context API + useReducer** — Global cart state management
- **Tailwind CSS 3** — Utility-first styling
- **FakeStore API** — [`https://fakestoreapi.com/products`](https://fakestoreapi.com/products)
- **JavaScript (ES2022)** — No TypeScript

---

## 📁 Folder Structure

```
src/
├── components/
│   ├── Navbar.jsx        # Fixed nav with cart badge
│   ├── ProductCard.jsx   # Product card with hover effects
│   ├── CartItem.jsx      # Cart row with qty controls
│   ├── SearchBar.jsx     # Search input + category tabs
│   ├── Loader.jsx        # Skeleton card grid
│   └── EmptyState.jsx    # Empty / error state UI
│
├── pages/
│   ├── Home.jsx          # Product listing page
│   └── Cart.jsx          # Cart + order summary page
│
├── context/
│   └── CartContext.jsx   # CartProvider + cartReducer
│
├── hooks/
│   └── useCart.js        # useCart() hook
│
├── services/
│   └── productService.js # FakeStore API calls
│
├── routes/
│   └── AppRoutes.jsx     # BrowserRouter + route tree
│
├── utils/
│   └── helpers.js        # formatPrice, truncateText, localStorage…
│
├── App.jsx               # Root component
├── main.jsx              # ReactDOM entry point
└── index.css             # Tailwind + global styles
```

---

## 🚀 Installation

### Prerequisites
- **Node.js** ≥ 18
- **npm** ≥ 9

### Steps

```bash
# 1. Clone the repository
git clone https://github.com/your-username/shopzen.git
cd shopzen

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env
```

---

## 🔧 Environment Setup

Create a `.env` file in the root directory (based on `.env.example`):

```ini
VITE_API_URL=https://fakestoreapi.com
```

### Fallback Behavior
If `VITE_API_URL` is not defined in the environment, the application will gracefully fall back to the public FakeStore API (`https://fakestoreapi.com`) automatically.

### Production/Vercel Configuration
When deploying to platforms like Vercel or Netlify, add `VITE_API_URL` as an Environment Variable in the deployment settings page.

---

## 🏃 Run Commands

```bash
# Start development server (with HMR)
npm run dev

# Lint source files
npm run lint
```

The app will be available at **http://localhost:3000**

---

## 🔨 Build Commands

```bash
# Production build → output in /dist
npm run build

# Preview the production build locally
npm run preview
```

---

## ☁️ Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Or connect the GitHub repo at [vercel.com](https://vercel.com) — it auto-detects Vite.

### Netlify

```bash
# Build command:  npm run build
# Publish dir:    dist
```

Add a `_redirects` file inside `/public`:
```
/*  /index.html  200
```

### GitHub Pages

```bash
# Install gh-pages
npm install -D gh-pages

# Add to package.json scripts:
# "deploy": "gh-pages -d dist"

npm run build
npm run deploy
```

> **Note:** Set `base: '/shopzen/'` in `vite.config.js` for GitHub Pages subdirectory hosting.

---

## 🌐 API Reference

Base URL: `https://fakestoreapi.com`

| Endpoint | Description |
|---|---|
| `GET /products` | Fetch all products |
| `GET /products/:id` | Fetch single product |
| `GET /products/categories` | Fetch all categories |

---

## 🎨 Design System

| Token | Value |
|---|---|
| Background | `#0a0b14` |
| Surface | `#12131f` |
| Card | `#1a1b2e` |
| Border | `#2a2b3d` |
| Primary | `indigo-500 → purple-600` |
| Font | Inter (Google Fonts) |

---

## 📸 Pages

- **`/`** — Browse all products with search & category filtering
- **`/cart`** — Review cart items, see order totals, checkout

---

## 📝 License

MIT © 2025 ShopZen
