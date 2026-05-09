# Siryan Healthcare

A unified, modern hospital management platform built to empower hospitals, medical professionals, and patients with seamless bookings, consultations, and complete clinical oversight. Designed for clarity, built for care.

## 🚀 Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **UI Library**: React 19
- **Styling**: Tailwind CSS v4 with semantic CSS variables
- **Components**: Radix UI Primitives
- **Icons**: Lucide React, React Icons, Material Symbols Outlined
- **Language**: TypeScript

## ✨ Key Features

- **Role-Based Portals:** Dedicated dashboards for Patients, Doctors, and Administrators.
- **Premium Glassmorphic Design:** A highly polished "liquid glass" aesthetic that balances clinical serenity with a premium tech feel.
- **True Dark Mode:** Fully implemented semantic dark mode across all complex modules (like Inventory Management) ensuring visual coherence and accessibility.
- **Unified Architecture:** Centralized layouts to eliminate redundancy and provide consistent navigation.

## 🎨 Design System

The application utilizes a robust design system with a unique atmosphere:
- **Light Mode**: Expansive and soft, using subtle gradient backgrounds and white translucent overlays.
- **Dark Mode**: Deep, high-contrast experience with rich navy/slate backgrounds and vibrant neon pink (`#E8185F`) accents.
- **Typography**: Clean, highly legible `Manrope` sans-serif font.

For detailed design guidelines, please refer to [`design.md`](./design.md) and [`claude.md`](./claude.md).

## 🛠️ Getting Started

First, install the dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result..

## 📁 Project Structure

- `src/app/`: Next.js App Router containing all pages (Admin, Patient, Doctor, Auth, etc.)
- `src/components/`: Reusable React components organized by feature domain (e.g., `auth`, `dashboard`, `pharmacy`, `ui`)
- `src/lib/`: Utility functions and shared logic
- `src/types/`: Global TypeScript interfaces
- `src/app/globals.css`: Tailwind v4 theme configuration and semantic CSS variables

## 📜 Development Guidelines

- **Component Design**: Build components using Radix UI for accessibility, styled with Tailwind CSS, and merged using `clsx` and `tailwind-merge` (`cn` utility).
- **Styling Rules**: Avoid hardcoding hex colors. Always use the semantic CSS variables (e.g., `var(--surface)`, `bg-[var(--accent)]`) to ensure dark mode compatibility.
