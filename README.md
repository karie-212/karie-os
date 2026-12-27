# Karie

A macOS/iOS desktop-simulation portfolio built with Next.js (App Router), React, TypeScript, Tailwind CSS, and Framer Motion.

## Tech Stack

- Next.js 16 (App Router, static export)
- React 19
- TypeScript 5
- Tailwind CSS v4
- Framer Motion
- Lucide React

## Prerequisites

- Node.js 20 or later
- npm 10 or later

## Getting Started

1. Clone the repository:

```bash
git clone https://github.com/karie-212/portfolio.git
cd portfolio
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local Next.js development server |
| `npm run build` | Build the production static export into `out/` |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint across the codebase |
| `npx tsc --noEmit` | Run TypeScript type checking |

## Project Structure

```text
app/          Next.js App Router pages, root layout, and global styles
components/   UI modules grouped by apps, desktop, icons, mobile, and window
config/       Unified app registry, dock config, desktop icons, and site content
hooks/        Reusable React hooks (clock, date, media query, escape key, icon positions)
lib/          Shared utilities and layout/animation constants
providers/    Window manager and toast context providers
types/        Shared TypeScript definitions
public/       Static image and icon assets (kebab-case)
```

## Static Export

This project is configured with `output: "export"` and `images: { unoptimized: true }` in `next.config.ts`. Running `npm run build` generates a static site in `out/` that can be deployed to any static hosting provider.
