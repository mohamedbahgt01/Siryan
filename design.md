# Design System: Siryan Healthcare
**Project ID:** hospital-managment-sys

## 1. Visual Theme & Atmosphere
**Clinical Serenity meets Premium Tech**
The design philosophy of Siryan Healthcare is airy, modern, and highly polished, leveraging a signature "liquid glass" aesthetic (glassmorphism). The atmosphere balances the reassuring, serene feel necessary for a healthcare platform with a premium, high-tech vibe. 
Light mode is expansive and soft, using subtle gradient backgrounds and white translucent overlays. Dark mode provides a deep, high-contrast experience with rich navy/slate backgrounds and vibrant neon pink accents. Layers are distinctly separated by translucent surfaces and soft background blurs.

## 2. Color Palette & Roles

### Brand Core
* **Neon Rose / Primary** (`#D4145A` Light / `#E8185F` Dark) - Used for primary actions, active states, selections, and vibrant accents.
* **Muted Navy / Text Primary** (`#17283A`) - Used for primary typography in light mode and the Admin sidebar background.
* **Airy Slate / Text Secondary** (`#64748B` Light / `#94A3B8` Dark) - Used for secondary text and muted icons.

### Backgrounds & Surfaces
* **Light Gradient Background** (`#f8f9fb` to `#f3f2fb`) - The foundational background for light mode.
* **Dark Gradient Background** (`#060d14` to `#080f1a`) - The foundational background for dark mode.
* **Glass Surface Light** (`rgba(255, 255, 255, 0.72)`) - Used for cards and panels in light mode, over the gradient background.
* **Glass Surface Dark** (`rgba(22, 35, 54, 0.80)`) - Used for cards and panels in dark mode.

### Semantic Status Colors
* **Confirmed / Available** (`#059669`) - Emerald green for positive states.
* **Pending / Busy** (`#d97706`) - Amber for warning or ongoing states.
* **Cancelled / Surgery** (`#dc2626`) - Crimson red for critical or cancelled states.
* **Completed** (`#2563eb`) - Royal blue for finished processes.
* **No Show / Leave** (`#6b7280`) - Neutral gray for inactive states.
* **Rounds** (`#7c3aed`) - Purple for specific medical workflows.

## 3. Typography Rules
* **Primary Typeface:** `Manrope` (Sans-serif)
* **Character:** Clean, highly legible, and modern. 
* **Hierarchy:** Relies heavily on font-weight and color muting (Primary vs Secondary text) rather than pure size to establish hierarchy within dashboard cards and tables.

## 4. Component Stylings

* **Cards & Containers (Glassmorphism):**
  * **Shape:** Subtly rounded to generously rounded corners (`1rem` to `1.5rem` / `rounded-2xl` to `rounded-3xl`).
  * **Surface:** Translucent backgrounds with heavy backdrop blurs (`blur-20px` to `blur-24px`).
  * **Borders:** Whisper-soft, semi-transparent borders (`rgba(255, 255, 255, 0.20)` in light, `rgba(255, 255, 255, 0.08)` in dark) to define edges without adding visual weight.
  * **Elevation:** Soft, diffused shadows in light mode (`rgba(23, 40, 58, 0.07)`); slightly heavier drop shadows in dark mode (`rgba(0, 0, 0, 0.30)`).

* **Sidebars & Navigation:**
  * Uses the "Liquid Glass" effect. High blur (`24px`) with a distinct translucent background.
  * Admin sidebar maintains a dark navy contrast even in light mode, providing a grounded anchor for the layout.

* **Interactive Elements:**
  * **Selections:** Highlighted with the primary Neon Rose color.
  * **Scrollbars:** Custom stylized scrollbars with pill-shaped thumbs (`#BDC9C8` resting, `#5F6F72` hover).

## 5. Layout Principles
* **Role-Based Shells:** The application uses centralized shell layouts (e.g., `DashboardLayout`) providing consistent topbars and sidebars.
* **Layering Strategy:** The UI relies on a fixed gradient background. Content is layered on top using translucent glass panels, allowing the gradient to subtly show through, creating depth without solid drop-shadows.
* **Whitespace:** Open, airy spacing inside cards to prevent data density from feeling overwhelming. Generous padding around main layout regions.
