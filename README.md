# nextjs-dashboard-starter

> A clean, production-ready admin dashboard starter built with Next.js 14 App Router, TypeScript, and Tailwind CSS.

![Next.js](https://img.shields.io/badge/Next.js-14-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8)

---

## Features

- **Next.js 14 App Router** — file-based routing, server components by default
- **TypeScript** — strict mode enabled
- **Tailwind CSS** — utility-first styling with dark mode support
- **Recharts** — responsive charts (line, bar, pie — ready to extend)
- **Sidebar navigation** — active state, collapsible-ready
- **Stats cards** — with trend indicators
- **Data table** — sortable, with status badges
- **Clean layout** — header, sidebar, main content area

---

## Getting Started

```bash
git clone https://github.com/YOUR_USERNAME/nextjs-dashboard-starter.git
cd nextjs-dashboard-starter
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Landing page
│   └── dashboard/
│       ├── layout.tsx      # Dashboard shell (sidebar + header)
│       └── page.tsx        # Dashboard home
├── components/
│   ├── layout/
│   │   ├── Sidebar.tsx
│   │   └── Header.tsx
│   ├── charts/
│   │   └── RevenueChart.tsx
│   └── ui/
│       ├── StatCard.tsx
│       └── OrdersTable.tsx
└── lib/
    ├── utils.ts            # cn(), formatters
    └── mock-data.ts        # Replace with real API calls
```

---

## Extending This Starter

- **Connect real data** — replace `lib/mock-data.ts` with API calls or database queries
- **Add auth** — wire up [NextAuth.js](https://next-auth.js.org/) using `AUTH_SECRET` in `.env`
- **More pages** — add files under `src/app/dashboard/` (Orders, Customers, etc.)
- **More charts** — Recharts supports Bar, Pie, Area, Scatter and more
- **Dark mode** — toggle `dark` class on `<html>` and add `dark:` variants in Tailwind

---

## Tech Stack

| Package | Version | Purpose |
|---------|---------|---------|
| next | 14 | Framework |
| react | 18 | UI |
| typescript | 5 | Type safety |
| tailwindcss | 3 | Styling |
| recharts | 2 | Charts |
| clsx + tailwind-merge | latest | Class utilities |

## License

MIT
