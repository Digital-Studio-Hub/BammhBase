# Bammhbase.co.za E-Commerce Design Guidelines

## Design Principles
**Reference-Based Approach**: Inspired by Takealot, Shopify, and Amazon, adapted for South African small business marketplace.

**Core Principles**:
1. Mobile-first commerce with thumb-friendly navigation
2. Trust indicators: Lekker Network verification, seller credentials
3. Product-centric: Large imagery, clear pricing, stock visibility
4. Local relevance: SA payment methods, delivery info, localized content

---

## Typography

**Fonts**: Inter (body) + Poppins (headings) via Google Fonts

**Scale**:
- H1: Poppins Bold, 2.5rem (mobile) / 3.5rem (desktop)
- H2: Poppins SemiBold, 2rem / 2.75rem
- H3: Poppins SemiBold, 1.5rem / 2rem
- H4: Poppins Medium, 1.25rem
- Body Large: Inter Regular, 1.125rem
- Body: Inter Regular, 1rem
- Small: Inter Regular, 0.875rem
- Buttons: Inter SemiBold, 1rem

---

## Layout & Spacing

**Tailwind Units**: 2, 4, 6, 8, 12, 16, 20, 24
- Micro: p-2, gap-2
- Standard: p-4, p-6, gap-4
- Sections: py-12 (mobile), py-20 (desktop)
- Grids: gap-8, gap-12

**Grid Systems**:
- Products: grid-cols-2 → md:grid-cols-3 → lg:grid-cols-4
- Categories: grid-cols-1 → md:grid-cols-2 → lg:grid-cols-3
- Footer: grid-cols-2 → md:grid-cols-3 → lg:grid-cols-5

**Containers**: max-w-7xl (sections), max-w-6xl (products), max-w-4xl (text)

---

## Navigation

**Desktop Header** (h-20, sticky):
- Left: Logo (h-12)
- Center: Search bar (min-w-400px)
- Right: Cart + badge, Account/Login, WhatsApp icon
- Secondary nav: Category links, delivery banner

**Mobile Header** (h-16, sticky):
- Hamburger (left), Logo (center), Cart + Search (right)
- Slide-out menu with full categories
- Search expands to full-width overlay

---

## Homepage Sections

**Hero**: Full-width carousel (70vh desktop, 50vh mobile)
- Auto-advance every 5s, pagination dots
- Text overlay with backdrop-blur CTAs

**Category Quick Access**: 2x2 grid (mobile) → 4 columns (desktop)
- 200px height cards, image backgrounds, hover lift

**Featured Products**: 4-column responsive grid (8-12 products)

**Seller Spotlight**: 3-column grid (seller logo, name, category, CTA)

**Trust Indicators**: 3-column feature grid (Secure Payments, Fast Delivery, Support Local)

**Newsletter**: Full-width banner with inline email + subscribe button

---

## Product Listing Pages

**Header**: Breadcrumbs, category title + count, grid/list toggle, filter toggle

**Filters** (Desktop: w-64 sidebar, Mobile: slide-up drawer):
- Accordions: Price, Brand, Condition, Rating, Stock
- Clear All + Apply Filters buttons

**Sort Dropdown**: Relevance, Price (Low-High/High-Low), Newest, Best Sellers

**Product Cards** (3:4 aspect ratio):
- Image, brand/seller, title (2-line truncate), price, rating, stock badge
- Hover: Quick View, Add to Wishlist
- Numbered pagination

---

## Product Detail Pages

**Two-Column Layout** (stack mobile):

**Left (60%)**: Image gallery
- Main image with zoom on hover/tap
- Thumbnail strip (4-6 images), swipe gestures

**Right (40%)**:
- Breadcrumbs, title (H1), rating + reviews, price, stock badge
- Quantity selector
- CTAs: "Add to Cart" (primary, full-width), "Buy Now" (outlined)
- WhatsApp seller button
- Accordions: Delivery info, Return policy
- Seller card (logo, name, ratings, "Visit Store")

**Tabs Below**: Description (≥300 words), Specifications (2-col table), Reviews (star distribution + cards), Shipping

**Related Products**: "Similar Products" carousel + "Frequently Bought Together"

---

## Cart & Checkout

**Cart Page**:
- Product table: image, title, price, quantity, subtotal, remove
- Sticky sidebar: Subtotal, delivery, promo code, total, "Proceed to Checkout"

**Checkout Flow** (multi-step with progress):
1. Delivery Details (SA address fields)
2. Delivery Method (speed/cost cards)
3. Payment (EFT, Card, PayFast)
4. Review & Confirm

---

## Footer (5-Column Grid)

**Col 1**: Logo (White Logo.png), description, contact (072 966 2236, 060 894 3214), WhatsApp

**Col 2**: Quick Links (Shop Electronics/Clothing, Become Seller, Track Order, Returns)

**Col 3**: Customer Service (FAQs, Shipping, Privacy, Terms, Contact)

**Col 4**: Newsletter signup, social icons, WhatsApp community

**Col 5**: Lekker Network Level 1 badge (clickable → https://lekker.network/the-lekker-network-verified)

**Bottom Bar**: © 2024 Bammhbase.co.za, payment icons, embedded Google Maps

---

## Contact Page

**Two-Column** (stack mobile):

**Left**: Contact form (Name, Email, Phone, Subject dropdown, Message textarea)
- Submit: "Send Message"
- Helper: "We typically respond within 24 hours"

**Right**: Business hours, phone (click-to-call), email, address, WhatsApp button, social links

**Below**: Full-width Google Maps embed (400px height)

---

## Component Library

**Buttons**:
- Primary: rounded-lg, px-6 py-3, semibold
- Secondary: Outlined, 2px border
- Icon: p-3, rounded-full
- Floating: WhatsApp chat (fixed bottom-right)

**Product Card**: p-4, rounded-lg, hover scale-105 + shadow-xl, badges absolute top-right

**Forms**:
- Inputs: rounded-md, border-2, px-4 py-3
- Labels: above, text-sm font-medium
- States: red border (error), green border (success)
- ARIA labels required

**Cards**: rounded-lg, p-6, shadow-md (standard) / shadow-xl (elevated)

**Badges**: rounded-full, px-3 py-1, text-xs, semi-transparent backgrounds

**Breadcrumbs**: text-sm, separator (/), last item not linked, mb-6

---

## Images

**Required**:
- Hero carousel: 3-4 images (WebP, ≤150kb)
- Categories: 4 header images
- Products: Min 4 angles (white background + lifestyle + detail shots)
- Seller spotlight: Owner photos/logos
- Trust icons: Heroicons
- Footer: Google Maps embed

**Optimization**: Lazy load below fold, skeleton loaders, blur-up technique, fixed aspect ratios

---

## Accessibility (WCAG 2.1)

- 44x44px minimum touch targets
- Skip to main content link
- Associated form labels
- Alt text format: "[Product name] - [key feature]"
- Visible focus states (ring-2)
- ARIA labels for icon buttons
- Semantic HTML: nav, main, aside, footer, article
- Text contrast ratio compliance

---

## Structured Data

- **Organization**: Footer
- **Website + SearchAction**: Header
- **BreadcrumbList**: All breadcrumb pages
- **Product**: Product detail pages
- **LocalBusiness**: Contact + footer
- **FAQPage**: FAQ section

---

**Performance**: Lazy loading, skeleton screens, progressive images, minimal layout shifts, deferred JS, inline critical CSS