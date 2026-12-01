# TravelTrucks — Camper Rental Web Application

**TravelTrucks** is a modern web application for browsing, filtering, and booking campervans and motorhomes across Ukraine. Built with **Next.js (App Router)**, **TypeScript**, and **Zustand**, the platform provides a fast catalog with server-backed filtering, an interactive camper-matching quiz, and detailed vehicle galleries.

---

## Key Features

- **Home & Interactive Camper Quiz (`/`):**
  - Hero banner with direct catalog access and an embedded **"Вибери камперз саме для тебе!"** quiz widget.
  - 3-step personality & preference quiz modal that maps user answers directly to vehicle filters (`engine`, `form`, `transmission`) in global state and redirects to pre-filtered catalog results.
- **Camper Catalog (`/catalog`):**
  - Dynamic filtering by **location**, **vehicle form** (`alcove`, `panel_van`, `integrated`, `semi_integrated`), **engine type** (`diesel`, `petrol`, `hybrid`, `electric`), and **transmission** (`automatic`, `manual`).
  - Synchronized filter sidebar state via `useFilterStore` (Zustand) with instant reset and empty-state recovery.
  - Paginated / load-more catalog browsing powered by **TanStack Query** and **Axios**.
  - Persistent favorites list saved in browser storage.
- **Camper Details & Booking (`/catalog/[id]`):**
  - Interactive photo gallery with synchronized thumbnail navigation built with **Swiper** and optimized `next/image` loading.
  - Detailed technical specifications (`Form`, `Length`, `Width`, `Height`, `Tank`, `Consumption`) and equipment badges.
  - Customer reviews with star ratings and a validated booking form with date selection.

---

## Tech Stack

- **Framework:** Next.js 16 (App Router) & React 19
- **Language:** TypeScript
- **State Management:** Zustand (`useFilterStore`, favorites store)
- **Data Fetching:** TanStack Query (React Query) & Axios
- **UI & Media:** CSS Modules, Swiper, `next/image`
- **Backend API:** `https://campers-api.goit.study`
- **Deployment:** Vercel

---

## Project Structure

```text
├── app/                     # Next.js App Router pages and layouts
│   ├── catalog/             # Catalog page & dynamic [id] camper details page
│   └── page.tsx             # Home page (Hero + Quiz trigger)
├── components/              # Modular UI components
│   ├── catalog/             # Catalog list, CamperCard, FilterSidebar
│   ├── camper/              # CamperGallery, specs, reviews, booking form
│   ├── common/              # Reusable Button, Modal, Loader, EmptyState
│   ├── Header/              # Top navigation bar
│   ├── Hero/                # Landing Hero section & quiz card widget
│   └── quiz/                # CamperQuizModal & step logic
├── services/                # Axios API client and endpoint helpers
├── store/                   # Zustand global stores
├── types/                   # TypeScript interfaces & union types
└── public/images/           # Static assets and quiz visuals