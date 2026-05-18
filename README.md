# MYŌGI — Asian Restaurant | Marrakech

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?logo=tailwind-css)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)

A cinematic, dark-themed website for **MYŌGI** — a premium Japanese, Thai & Chinese fusion restaurant in the heart of Marrakech, Morocco. Open daily from 12:00 to 02:00.

![MYŌGI Preview](https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?w=1200&q=80)

## ✨ Features

- **5 fully built pages** — Home, Menu (100+ real dishes), Concept, Gallery, Reservation
- **Dark cinematic theme** — "Tokyo Noir × Marrakech Night" aesthetic with ember red, gold leaf, and jade accents
- **Complete bilingual menu** — French + English, with real prices in Moroccan Dirhams
- **Reservation system** — Form with validation + WhatsApp quick booking
- **Responsive design** — Mobile-first, optimized for the 80% mobile audience
- **Lightweight & fast** — Zero animation libraries, pure CSS transitions
- **WhatsApp integration** — Floating CTA button with pre-filled message
- **Google Maps embed** — Dark-themed map matching the site aesthetic
- **Masonry gallery** — Filterable image grid with lightbox navigation

## 🏢 About MYŌGI

| | |
|---|---|
| **Cuisine** | Japanese · Thai · Chinese Fusion |
| **Location** | Boulevard Mohamed 6, Résidence Koutoubia 2, Marrakech |
| **Hours** | Every day 12:00 → 02:00 |
| **Concept** | Show cooking · Refined setting · No alcohol |
| **Price range** | 40–60 EUR per person |

## 🛠️ Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Styling:** Tailwind CSS 4 with CSS custom properties
- **Typography:** Shippori Mincho + Outfit + DM Serif Display (Google Fonts)
- **Language:** TypeScript
- **Animations:** Pure CSS keyframes (no JS animation libraries)
- **Forms:** Native React state management

## 🚀 Getting Started

```bash
# Clone the repository
git clone https://github.com/edothecreator/MYOGI.git
cd MYOGI

# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## 📂 Project Structure

```
myogi-restaurant/
├── app/
│   ├── layout.tsx            # Root layout with fonts & metadata
│   ├── page.tsx              # Homepage
│   ├── globals.css           # Theme variables & base styles
│   ├── menu/page.tsx         # Full menu (100+ dishes)
│   ├── concept/page.tsx      # Story & Chef Omar
│   ├── galerie/page.tsx      # Filterable photo gallery
│   └── reservation/page.tsx  # Booking form + WhatsApp
├── components/
│   ├── Navbar.tsx            # Transparent → solid on scroll
│   ├── Hero.tsx              # Cinematic hero with CSS animations
│   ├── ConceptCards.tsx      # 3 universe cards
│   ├── DishCarousel.tsx      # Horizontal scroll dishes
│   ├── AboutTeaser.tsx       # Chef spotlight section
│   ├── MenuTabs.tsx          # Tabbed menu preview
│   ├── Testimonials.tsx      # Customer reviews
│   ├── CTABanner.tsx         # Hours + contact CTAs
│   ├── WhatsAppButton.tsx    # Floating WhatsApp button
│   └── Footer.tsx            # 4-column footer
├── public/
│   └── favicon.svg           # MYŌGI lotus icon
├── tailwind.config.ts        # Custom colors & animations
└── next.config.ts            # Image domains config
```

## 🎨 Design System

### Color Palette

| Token | Hex | Usage |
|-------|-----|-------|
| `void` | `#0A0705` | Page background |
| `deep-ink` | `#120E0A` | Card backgrounds |
| `lacquer` | `#1C1410` | Navbar, footer |
| `ember` | `#C4391A` | Primary accent (CTA, links) |
| `gold-leaf` | `#C8963E` | Prices, secondary accent |
| `jade` | `#3D7A5F` | Vegetarian badges, success |
| `cream` | `#F5EDD8` | Body text |
| `muted` | `#8A7A6A` | Secondary text |

### Typography

- **Display:** Shippori Mincho — Japanese-influenced serif for headings
- **Body:** Outfit — Clean geometric sans-serif
- **Accent:** DM Serif Display — Prices and large numbers

## 📱 Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Hero, concept cards, dish carousel, testimonials |
| Menu | `/menu` | Full bilingual menu with sidebar navigation |
| Concept | `/concept` | Brand story, Chef Omar, show cooking process |
| Gallery | `/galerie` | Masonry grid with category filters & lightbox |
| Reservation | `/reservation` | Form + WhatsApp booking + Google Maps |

## 📋 Key Differentiators

- **Open until 2AM** — Prominently displayed, rare in Marrakech
- **Show cooking** — Chef Omar performs live in front of guests
- **No alcohol** — Mocktails, fresh juices, detox smoothies
- **Family-friendly** — Kids menu despite upscale positioning
- **WhatsApp-first** — Primary booking channel for Moroccan market

## 📄 License

This project is proprietary. Built for MYŌGI Asian Restaurant, Marrakech.

---

*Built with precision. Served with passion. 🍣*
