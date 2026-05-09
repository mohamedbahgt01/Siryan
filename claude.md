# Siryan Healthcare - Project Documentation

## 1. Project Overview
**Name**: Siryan Healthcare (Internal: `hospital-managment-sys`)
**Description**: A unified hospital management platform empowering hospitals and patients with bookings, consultations, and complete clinical oversight. Designed for clarity, built for care.

## 2. Technology Stack
- **Framework**: Next.js 16.2.4 (App Router)
- **UI Library**: React 19.2.4
- **Styling**: Tailwind CSS v4 (`@tailwindcss/postcss`) with heavy reliance on CSS variables and custom theming.
- **Components**: Radix UI Primitives (`@radix-ui/react-*`), custom components.
- **Icons**: Lucide React (`lucide-react`), React Icons (`react-icons`), Material Symbols Outlined.
- **Charts/Data Visualization**: Recharts (`recharts`).
- **Theming**: Next-themes (`next-themes`) for light/dark mode support.
- **Language**: TypeScript (`typescript` ^5).
- **Tooling**: ESLint, PostCSS.

## 3. Project Architecture
The project follows a modular, feature-based architecture utilizing the Next.js App Router.

### Directory Structure
```
c:\My_Work\Siryan
├── .vscode/               # VSCode configuration
├── public/                # Static assets
├── src/
│   ├── app/               # Next.js App Router (Pages, Layouts, API routes)
│   │   ├── Admin/         # Admin Console routes (e.g., Inventory Management)
│   │   ├── doctor_dashboard_detailed/ # Doctor Dashboard routes
│   │   ├── patient/       # Patient Portal routes
│   │   ├── login/         # Authentication: Login
│   │   ├── register/      # Authentication: Register
│   │   ├── forgot-password/# Authentication: Password recovery
│   │   ├── globals.css    # Global stylesheet and Tailwind v4 theme configuration
│   │   ├── layout.tsx     # Root layout (ThemeProvider, Font)
│   │   └── page.tsx       # Landing Page
│   ├── assets/            # Static media and assets
│   ├── components/        # Reusable React components organized by feature/domain
│   │   ├── appointments/  # Appointment booking UI
│   │   ├── auth/          # Authentication UI components
│   │   ├── dashboard/     # Shared dashboard components
│   │   ├── doctors/       # Doctor-specific components
│   │   ├── landing/       # Landing page sections (Hero, Features, FAQ, etc.)
│   │   ├── layout/        # Layout wrappers (e.g., Topbar, Sidebar)
│   │   ├── layouts/       # Centralized role-based shell layouts (e.g., DashboardLayout)
│   │   ├── pharmacy/      # Pharmacy/Storefront components
│   │   ├── providers/     # Context providers (e.g., ThemeProvider)
│   │   ├── ui/            # Base UI components (Buttons, Inputs, Dialogs via Radix)
│   │   └── users/         # User management components
│   ├── data/              # Mock data and static content (e.g., landing-data.ts)
│   ├── lib/               # Utility functions, helpers, and shared logic
│   │   ├── patient-data.ts
│   │   ├── utils.ts       # Common utilities (e.g., class merging with clsx/tailwind-merge)
│   └── types/             # Global TypeScript interface and type definitions
├── package.json           # Dependencies and scripts
├── tailwind.config.ts / postcss.config.mjs # Styling configs
└── tsconfig.json          # TypeScript configuration
```

## 4. Design System & Styling
The project utilizes a highly customized **Tailwind CSS v4** setup combined with a robust CSS variable architecture defined in `src/app/globals.css`.

### Key Characteristics
- **Theme Configuration (`@theme`)**: Tailwind v4's `@theme` directive is used to define static design tokens (e.g., `--color-brand-primary: #D4145A`).
- **Light/Dark Mode**: Fully implemented using `.dark` class strategies and `next-themes`. Semantic tokens (like `--surface`, `--text-primary`, `--background`) are mapped differently for `:root` and `.dark`.
- **Color Palette**:
  - Primary/Accent: Neon Pink / Rose (`#D4145A` / `#E8185F`).
  - M3 "Clinical Serenity" theme tokens are integrated to ensure consistency across patient-facing views.
  - Status Colors: Semantic colors for statuses like `confirmed`, `pending`, `cancelled`, `completed`, `noshow`, etc.
- **Glassmorphism**: Extensive use of glass-effect utilities (`.glass-card`, `.glass-sidebar`, `.glass-panel`) incorporating `backdrop-filter: blur()`, translucent backgrounds, and borders. This is a signature aesthetic of the project.
- **Typography**: Uses the `Manrope` font via `next/font/google`.

## 5. Core Application Modules
1. **Landing Page**: A premium, scroll-animated entry point featuring a Hero section, Features, Departments, Testimonials, and FAQs.
2. **Authentication**: Role-based login (Patient, Doctor, Admin) with split-screen desktop experiences and warm-toned forms.
3. **Admin Console**: Complex dashboards, including an **Inventory Management** module that fully supports dark mode, data tables, and alerts. Uses a specialized Sidebar and Topbar.
4. **Patient Portal**: Dedicated interfaces for patients to book appointments online, view medical history, and access pharmacy features. Standardized under a unified `DashboardLayout`.
5. **Doctor Dashboard**: Interfaces for medical professionals to manage schedules, view patient details, and handle clinical workflows.

## 6. Recent Architectural Shifts (from Conversation History)
- **Layout Unification**: Legacy patient-facing pages are being migrated to a centralized, role-based `DashboardLayout` shell to eliminate redundant code and wrappers.
- **Dark Mode Completeness**: Ensuring all complex modules (like Inventory Management) have a "True Dark" implementation using semantic CSS variables rather than hardcoded colors.
- **UI Stabilization**: Continuous refinement of "liquid glass" effects on the Admin Sidebar, fixing visual overlaps, and persisting sidebar collapsed states using `localStorage`.
- **Path Reconciliation**: Active maintenance of route links and absolute/relative imports (`@/components/...`) as folder structures evolve.

## 7. Development Guidelines
- **Commands**:
  - `npm run dev` (starts the Next.js development server)
  - `npm run build`
  - `npm run lint`
- **Component Design**: Build components using Radix UI for accessibility, styled with Tailwind CSS, and merged using `clsx` and `tailwind-merge` (`cn` utility pattern).
- **Styling Rules**: Avoid hardcoding hex colors in components. Always use the semantic CSS variables (`var(--surface)`, `bg-[var(--accent)]`, etc.) to ensure dark mode compatibility.
