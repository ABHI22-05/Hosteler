# Hosteler

> Next.js 15 · TypeScript · Tailwind CSS · App Router

The frontend for **Hosteler** — a hostel & PG rent collection and management platform.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS + Custom CSS |
| State | React Hooks |
| Build | Turbopack |

---

## Portals

| Portal | Route | Description |
|---|---|---|
| Auth | `/auth` | Login / Register for both Landlord & Resident |
| Landlord | `/landlord` | Dashboard, Rooms, Residents, Rent Tracker, Maintenance, Notices |
| Resident | `/resident` | Dashboard, Payments, Maintenance, Community |

---

## Running the App

```bash
npm install
npm run dev
```

App starts on **http://localhost:3000**

---

## Backend

The REST API backend lives in the [`Hosteler-Backend`](https://github.com/ABHI22-05/Hosteler-Backend) repository.
