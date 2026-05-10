# Portfolio Project Architecture & Structure

This document outlines the entire architecture, technology stack, and directory structure of the premium Bento Grid developer portfolio. It serves as a central reference for maintaining and scaling the application.

## 1. Technology Stack

- **Core Framework**: Next.js 15 (App Router)
- **UI Library**: React 19
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Scrolling**: Lenis (Smooth, inertial scrolling)
- **Icons**: Lucide React
- **Theming**: next-themes (Dark mode support)
- **Utility Libraries**: `tailwind-merge`, `clsx`

## 2. Directory Structure

```text
c:\Somya\
├── public/                 # Static assets (images, PDFs, fonts)
├── src/
│   ├── app/                # Next.js App Router
│   │   ├── layout.tsx      # Global layout, providers, and fonts
│   │   ├── page.tsx        # Main entry point assembling all sections
│   │   └── globals.css     # Global styles and Tailwind directives
│   │
│   ├── components/         # React Components
│   │   ├── ThemeProvider.tsx # Dark mode context provider
│   │   ├── theme-toggle.tsx  # Button to switch themes
│   │   ├── icons.tsx         # Centralized Lucide icons map
│   │   │
│   │   ├── sections/       # Major page sections (Bento Grid tiles)
│   │   │   ├── Hero.tsx
│   │   │   ├── about.tsx
│   │   │   ├── arsenal.tsx (Skills)
│   │   │   ├── experience.tsx
│   │   │   ├── projects.tsx
│   │   │   ├── Qualifications.tsx (Education)
│   │   │   ├── interests.tsx
│   │   │   └── footer.tsx
│   │   │
│   │   └── ui/             # Reusable UI primitives
│   │       ├── bento-card.tsx
│   │       ├── BentoTile.tsx
│   │       ├── ContactPortal.tsx
│   │       ├── Dock.tsx
│   │       └── spatial-background.tsx
│   │
│   └── config/
│       └── site.ts         # Single Source of Truth for all portfolio data
│
├── tailwind.config.ts      # Tailwind themes, colors, and custom animations
├── package.json            # Project dependencies and scripts
└── postcss.config.mjs      # PostCSS configuration
```

## 3. Core Design Philosophy

- **Bento Grid Architecture**: The UI is divided into modular cards of varying sizes. This allows for a clean, dashboard-like presentation of information.
- **Single Source of Truth**: All text, links, and content are driven by `src/config/site.ts`. To update a project, skill, or job experience, you only need to modify `site.ts`—the UI components map over this data automatically.
- **Liquid Glass Aesthetic**: Heavy reliance on `backdrop-blur`, semi-transparent backgrounds (`bg-background/50`), and subtle 1px glowing borders (`border-border`) to create a "glassmorphic" feel.
- **Micro-Interactions**: Every card features subtle `transform`, `perspective`, and `rotate` CSS utilities combined with Framer Motion for highly interactive hover states (e.g., 3D flipping project cards).

## 4. Key Components Breakdown

### `src/config/site.ts`
The brain of the portfolio. Contains:
- `name`, `role`, `social links`
- `about`: Headline, summary, and 'What I Do'.
- `experience`: Array of work history objects.
- `projects`: Array of projects (title, desc, tech stack, github link).
- `arsenal`: Categorized skills (languages, tools, methodologies).
- `education` & `interests`.

### `src/components/sections/projects.tsx`
Renders a grid of projects mapped from `siteConfig`. Utilizes CSS 3D transforms (`[perspective:1000px]`, `[transform:rotateX(180deg)]`) to flip cards on hover, revealing descriptions on the back face. The entire card acts as a hyperlink to the project repository.

### `src/components/sections/Hero.tsx`
The top-level introductory tile. Features responsive layouts, a profile image placeholder, the user's title, and an integrated social link stack.

## 5. Development Workflows

### Running Locally
```bash
npm run dev
```
Starts the development server on `localhost:3000`.

### Adding a New Project
1. Open `src/config/site.ts`.
2. Add a new object to the `projects` array.
3. The UI will automatically render the new Bento card.

### Updating the Theme
Modifications to colors and fonts should be made in `tailwind.config.ts` under the `theme.extend` object, or by adjusting the CSS variables in `globals.css` if using a variable-driven approach.
