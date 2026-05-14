# Ambarsari Chaska Website - Specification

## Project Overview
- **Project Name:** Ambarsari Chaska - Luxury Street Food Website
- **Type:** Multi-page cinematic website with scroll-driven animation
- **Target Users:** Event planners, corporate clients, families seeking catering services in Birmingham, UK

## Tech Stack
- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- Shadcn UI
- HTML5 Canvas API (scroll-driven animation)
- Lucide React (icons)
- Framer Motion (page transitions)

## UI/UX Specification

### Design System (Lamborghini-Inspired)
- **Primary Background:** True Black (#000000)
- **Secondary Background:** Charcoal (#202020)
- **Primary Accent:** Lamborghini Gold (#FFC000)
- **Secondary Accent:** Dark Gold (#917300)
- **Text Primary:** Pure White (#FFFFFF)
- **Text Secondary:** Ash Gray (#7D7D7D)

### Typography
- **Display Font:** Bebas Neue (uppercase headlines)
- **Body Font:** Inter
- **Hero Size:** 120px uppercase
- **Section Titles:** 54-80px uppercase

### Component Rules
- **Zero border-radius** on all elements (sharp, angular)
- **Buttons:** Gold fill (#FFC000) with black text
- **Cards:** Charcoal background with gold border on hover

## Page Structure
1. Home - Hero scroll animation + About + Services + CTA
2. Menu - Signature items (Kulhad Pizza, Momos, Chai, etc.)
3. Services - All 10 catering services
4. Gallery - Food photos, event setups
5. About - Brand story, Chef background
6. Contact - Quote form, contact details

## Animation Spec
- Scroll-driven canvas (500vh total height)
- 3-Act story: Perfect (0-28%) → Explode (30-68%) → Reassemble (72-100%)
- Frame preloading on load

## Acceptance Criteria
- [ ] Scroll animation plays smoothly on hero
- [ ] All 6 pages functional
- [ ] Mobile responsive
- [ ] Loading screen with frame preloading
- [ ] Lamborghini color system applied
- [ ] Zero border-radius throughout