![Karie OS desktop UI](docs/screenshots/desktop.webp)

# Karie OS

**English** · [Tiếng Việt](README.vi.md) · [简体中文](README.zh.md)

Personal backend developer portfolio styled as a macOS & iOS desktop UI.

Built with Next.js static export, featuring simulated macOS windows, a magnified Dock, desktop stacks, live widgets, and an embedded SoundCloud playlist.

<details>
<summary><b>Table of contents</b></summary>

- [What is it](#what-is-it)
- [Quick start](#quick-start)
- [What's inside](#whats-inside)
- [Architecture](#architecture)
- [Star History](#star-history)

</details>

## What is it

Karie OS is my personal backend developer portfolio wrapped in a macOS &amp; iOS interface. Portfolio views and the embedded SoundCloud player are interactive, while the developer tool windows (`VS Code`, `Zed`, `Orca ADE`, `Terminal`, `Docker`, `Claude`, `Fork`, `App Store`) are simulated UI mockups showcasing my stack - not real working desktop applications.

<p align="center"><b>15</b> macOS windows · <b>21</b> Dock items · <b>14</b> desktop icons · <b>Static</b> export</p>

<table>
<tr>
<td width="33%" valign="top"><b>Personal Portfolio</b><br>Presents my backend profile, focus areas, 5-step delivery workflow, pricing benchmarks, and contact links inside macOS-style windows.</td>
<td width="33%" valign="top"><b>macOS Desktop UI</b><br>Top Menu Bar with Apple and View menus, Sleep overlay, right-click context menu, draggable icons saved to <code>localStorage</code>, and collapsible Stacks.</td>
<td width="33%" valign="top"><b>Responsive iOS UI</b><br>Switches below <code>768px</code> to an iOS-style Home Screen with status bar, 4-column app grid, bottom dock, and swipe-to-dismiss sheets.</td>
</tr>
<tr>
<td width="33%" valign="top"><b>Simulated Dev Windows</b><br>Mockup windows for VS Code, Zed, Orca ADE, Terminal, Docker, Claude, Fork, and App Store - UI showcase only, not real desktop apps.</td>
<td width="33%" valign="top"><b>Motion &amp; Layering</b><br>Spring-magnified Dock, draggable windows with dynamic z-index focus, backdrop blur, and Escape-to-close transitions via Framer Motion.</td>
<td width="33%" valign="top"><b>Static Export</b><br>Built with Next.js <code>output: "export"</code> so <code>npm run build</code> emits a pure static site in <code>out/</code> with no backend server required.</td>
</tr>
</table>

## Quick start

**Prerequisites:** Node.js `20.9+` and npm `10+`.

1. Clone the repository:

```bash
git clone https://github.com/karie-212/karie-os.git
cd karie-os
```

2. Install dependencies:

```bash
npm install
```

3. Start the local development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

<details>
<summary><b>Production build, static export, and Vercel deployment</b></summary>
<br>

This project sets `output: "export"` and `images: { unoptimized: true }` in [next.config.ts](next.config.ts).

```bash
npm run build
```

Running `npm run build` type-checks the project, compiles with Turbopack, and exports the static pages (`/`, `/privacy`, `/terms`, and `404`) into `out/`. To preview the exported build locally (since `next start` is not used with `output: "export"`):

```bash
npx serve out
```

- **Vercel:** Connect `karie-212/karie-os` with the default Next.js preset. Every push to `main` deploys automatically.
- **Any static host:** Upload or serve the generated `out/` folder directly.

</details>

## What's inside

<details>
<summary><b>Desktop Shell &amp; Widgets</b> · Menu Bar, Desktop Icons, Stacks, Calendar Widget, Analog Clock, Dock</summary>
<br>

*Interactive macOS desktop shell (`>= 768px`).*

- **Menu Bar** - Apple menu (`About Karie`, `Contact Karie...`, `Privacy Policy`, `Terms of Service`, `Sleep`, `Restart...`), quick shortcuts (`Work`, `Process & Pricing`, `Contact`), `View` menu (`Use Stacks`, `Clean Up`, `Sort By Name`, `Default Order`), availability indicator, and live date/time.
- **Desktop Icons &amp; Stacks** - 14 draggable icons persisted in `localStorage`, right-click context menu, sorting, and collapsible Stacks (`Portfolio`, `Workspace`, `Misc`).
- **Live Widgets** - Monthly calendar highlighting the current date and a real-time SVG analog clock.
- **Magnified Dock** - 21 items with cursor-proximity spring magnification, running-window indicator dots, and responsive sizing across desktop breakpoints.

</details>

<details>
<summary><b>Portfolio Windows</b> · About Me, Work, Process &amp; Pricing, Contact, Calendar, Photos</summary>
<br>

*Interactive portfolio views.*

- **About Me** - Clean profile card with avatar, concise backend developer bio, key details table, and legal links.
- **Work (Finder)** - Category filters (`All projects`, `APIs & Services`, `Systems & Data`, `Developer Tools`), shortcuts to other portfolio windows, and GitHub link.
- **Process &amp; Pricing** - `Workflow` and `Pricing` tabs with an interactive 5-step delivery stepper (`Discovery` -> `Launch & Handover`), handover deliverables, and starting price tiers.
- **Contact** - Clean macOS Contacts card with quick Email and Copy actions, direct channels (Email, GitHub, TikTok, Instagram), and project brief hints.
- **Calendar** - Interactive macOS Calendar with month navigation, mini sidebar calendar, category filters, and daily schedule preview.
- **Photos** - macOS Photos window with Library/Favorites/Albums sidebar, thumbnail density toggle, favorite heart pinning, and photo detail view.

</details>

<details>
<summary><b>Developer Windows</b> · App Store, VS Code, Zed, Orca ADE, Terminal, Docker, Claude, Fork</summary>
<br>

*Simulated macOS UI mockups - visual showcase of my daily stack, not functional desktop apps.*

- **App Store** - Filterable launcher (`Discover`, `Editors & AI`, `DevOps & Git`, `Installed`) that opens each simulated developer window.
- **VS Code** - Editor mockup showing file explorer, tabs, and TypeScript code from this repo.
- **Zed** - Lightweight editor mockup with breadcrumb bar, project tree, and TSX buffer.
- **Orca ADE** - Parallel git worktrees and AI coding agents workspace mockup.
- **Terminal (zsh)** - Shell window mockup with workspace path, git status, and blinking cursor.
- **Docker Desktop** - Local backend stack mockup (`karie-api`, `karie-postgres`, `karie-redis`, `karie-worker`).
- **Claude** - Conversation mockup reviewing a PostgreSQL composite index.
- **Fork (Git Client)** - Local branches sidebar and commit history mockup.

</details>

<details>
<summary><b>Media &amp; Social</b> · SoundCloud, GitHub, TikTok, Instagram, Telegram, Spotify</summary>
<br>

*Embedded playlist and external Dock actions.*

- **SoundCloud** - Dark macOS window embedding my SoundCloud playlist (`w.soundcloud.com/player`) with loading skeleton and an external **Open** button.
- **External Links** - Direct Dock launchers to GitHub, TikTok, and Instagram.
- **Playful Toasts** - Interactive toast messages for Telegram, Spotify, System Settings, and Trash.

</details>

<details>
<summary><b>Mobile iOS Shell &amp; Routes</b> · Home Screen, Bottom Sheets, /privacy, /terms</summary>
<br>

*Responsive mobile layout (`< 768px`) and standalone static pages.*

- **iOS Home Screen** - Status bar, availability pill, dismissible desktop hint, 4-column icon grid for all 15 windows, and bottom dock.
- **Swipeable Sheets** - Every window adapts automatically into a spring bottom sheet with drag-to-dismiss.
- **Static Routes** - Standalone `/privacy` and `/terms` pages linked across desktop and mobile.

</details>

## Architecture

### How the pieces fit

```mermaid
flowchart LR
  page["app/page.tsx"]
  providers["Providers: WindowManager + Toast"]

  subgraph shell["Responsive Shell"]
    menubar["MenuBar"]
    desktop["DesktopHero + DesktopWidgets"]
    dock["Dock"]
    mobile["MobileHome + MobileDock"]
  end

  subgraph windows["Window System"]
    layer["WindowsLayer"]
    frame["WindowFrame"]
    dwin["DesktopWindow"]
    msheet["MobileSheet"]
  end

  subgraph registry["Typed Config Registry"]
    apps["config/apps.ts (15 Windows)"]
    dockcfg["config/dock.ts (21 Dock Items)"]
    iconcfg["config/desktop-icons.ts (14 Icons)"]
    content["config/content.ts (Copy & Links)"]
  end

  page --> providers
  providers --> menubar
  providers --> desktop
  providers --> dock
  providers --> mobile
  providers --> layer

  layer --> frame
  frame --> dwin
  frame --> msheet

  apps --> menubar
  apps --> mobile
  apps --> layer
  dockcfg --> dock
  dockcfg --> mobile
  iconcfg --> desktop
  content --> apps
  content --> dockcfg
```

### Project layout

```text
karie-os/
├── app/
│   ├── privacy/            # /privacy static route
│   ├── terms/              # /terms static route
│   ├── globals.css         # Tailwind CSS v4 styles and theme variables
│   ├── layout.tsx          # Root layout, Inter font, and metadata
│   ├── page.tsx            # Main desktop and mobile shell entry
│   └── providers.tsx       # Root context provider wrapper
├── components/
│   ├── apps/               # 15 window UIs (portfolio, calendar, photos, simulated dev tools, SoundCloud)
│   ├── desktop/            # MenuBar, DesktopHero, DesktopWidgets, Dock, FolderIcon, Wallpaper
│   ├── icons/              # AppIcons, Avatar, IconImage, SystemIcon
│   ├── mobile/             # StatusBar, MobileHome, MobileDock, AppIcon, HomeIndicator
│   └── window/             # DesktopWindow, MobileSheet, WindowFrame, WindowsBackdrop, WindowsLayer
├── config/                 # Registries: apps.ts, dock.ts, desktop-icons.ts, content.ts
├── docs/
│   └── screenshots/        # README desktop preview (desktop.webp)
├── hooks/                  # use-clock, use-today, use-escape-key, use-icon-positions, use-media-query
├── lib/                    # cn.ts helper and constants.ts (springs, grid, storage keys)
├── providers/              # window-manager.tsx and toast-provider.tsx
├── public/                 # Wallpaper, avatar, and macOS app icons
├── types/                  # app.ts and content.ts
├── next.config.ts          # Static export and image config
└── package.json            # Scripts and dependencies
```

## Star History

<p align="center">
  <a href="https://star-history.com/#karie-212/karie-os&amp;Date">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=karie-212/karie-os&amp;type=Date&amp;theme=dark">
      <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=karie-212/karie-os&amp;type=Date">
      <img alt="Star history chart for karie-212/karie-os" src="https://api.star-history.com/svg?repos=karie-212/karie-os&amp;type=Date" width="100%">
    </picture>
  </a>
</p>
