# TravelTrucks — Camper Rental Web Application

**TravelTrucks** is a web application for browsing, filtering, and booking campervans and motorhomes across Ukraine. Built with **Next.js (App Router)**, **TypeScript**, **TanStack Query**, and **Zustand**, the platform delivers server-backed catalog filtering, an interactive camper-matching quiz, and detailed vehicle galleries.

**Live Demo:** [TravelTrucks on Vercel](https://travel-trucks-2026.vercel.app)

---

## Key Features

- **Home & Interactive Camper Quiz (`/`):**
  - Hero section with direct catalog navigation and an embedded **"Вибери камперз саме для тебе!"** quiz widget.
  - Multi-step preference quiz modal that maps user answers directly to vehicle filter parameters (`form`, `engine`, `transmission`) in global state and redirects to pre-filtered catalog results.
- **Camper Catalog (`/catalog`):**
  - Server-side filtering by **location** (dynamic dropdown populated from available backend locations), **vehicle form** (`alcove`, `panel_van`, `integrated`, `semi_integrated`), **engine type** (`diesel`, `petrol`, `hybrid`, `electric`), and **transmission** (`automatic`, `manual`).
  - Synchronized filter sidebar state managed via `useFilterStore` (Zustand) with instant filter reset and empty-state recovery.
  - Paginated catalog browsing powered by **TanStack Query** and **Axios**.
- **Camper Details & Booking (`/catalog/[id]`):**
  - Interactive photo gallery with synchronized thumbnail navigation built with **Swiper** and optimized `next/image` rendering.
  - Complete technical specifications (`Form`, `Length`, `Width`, `Height`, `Tank`, `Consumption`) and vehicle equipment badges.
  - Customer reviews with five-star ratings and a validated booking request form with toast notifications.

---

## Tech Stack

- **Framework:** Next.js 16 (App Router) & React 19
- **Language:** TypeScript
- **State Management:** Zustand (`useFilterStore`)
- **Data Fetching & Caching:** TanStack Query (React Query) & Axios
- **UI & Media:** CSS Modules, Swiper, React Icons, `next/image`
- **Backend API:** `https://campers-api.goit.study`
- **Deployment:** Vercel

---

## Project Structure











































```text
├── app/                     # Next.js App Router pages, layouts, and SEO metadata
│   ├── catalog/             # Catalog page & dynamic [id] camper details page
│   ├── globals.css          # Global styles and CSS custom properties
│   ├── layout.tsx           # Root layout with Header and QueryClient provider
│   ├── page.tsx             # Home page (Hero + Quiz widget)
│   └── robots.ts            # Search engine crawler configuration
├── components/              # Modular UI components
│   ├── catalog/             # Catalog list, CamperCard, FilterSidebar
│   ├── camper/              # CamperGallery, specifications, reviews, booking form
│   ├── common/              # Reusable Button, Modal, Loader, EmptyState
│   ├── Header/              # Top navigation bar
│   ├── Hero/                # Landing Hero section & quiz trigger card
│   ├── LocationSelect/      # Dynamic city autocomplete dropdown
│   └── quiz/                # CamperQuizModal & step mapping logic
├── services/                # Axios API client and endpoint helpers (api.ts)
├── store/                   # Zustand global stores (useFilterStore)
├── types/                   # TypeScript interfaces & union types
├── utils/                   # Formatting helpers (formatLocation)
└── public/images/           # Static assets and quiz visuals


Getting Started

Prerequisites
Node.js 20+

npm
```











## Getting Started

### Prerequisites

* Node.js 20+
* npm




### Installation & Local Development

1. **Clone the repository:**
   **Bash**

   ```
   git clone [https://github.com/OlexaGryschenko/TravelTrucks-2026.git](https://github.com/OlexaGryschenko/TravelTrucks-2026.git)
   cd TravelTrucks-2026
   ```
2. **Install dependencies:**
   **Bash**

   ```
   npm install
   ```
3. **Configure environment variables:**
   Create a `.env.local` file in the root directory and add the backend API URL:
   **Code snippet**

   ```
   NEXT_PUBLIC_API_URL=[https://campers-api.goit.study](https://campers-api.goit.study)
   ```
4. **Run the development server:**
   **Bash**

   ```
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

* `npm run dev` — Starts the local development server
* `npm run build` — Creates an optimized production build
* `npm run start` — Starts the production server
* `npm run lint` — Runs ESLint checks across the codebase
