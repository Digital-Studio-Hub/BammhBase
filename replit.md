# Bammhbase.co.za E-Commerce Platform

## Overview

Bammhbase.co.za is a mobile-first e-commerce marketplace designed for South African small businesses selling electronics and clothing. The platform connects local sellers with customers nationwide, similar to a scaled-down version of Takealot. The application emphasizes mobile performance, accessibility (WCAG 2.1 compliance), and trust indicators for local commerce.

**Owner**: Kamogelo Seema  
**Contact**: 072 966 2236 / 060 894 3214  
**Email**: info@bammhbase.co.za  
**Focus**: Electronics & clothing marketplace for South African small businesses

## Recent Changes

**October 27, 2025 (Latest)** - User Authentication System
- ✅ Database Migration: Fully migrated from in-memory (MemStorage) to PostgreSQL with DBStorage class
- ✅ Users table created with role-based schema (customer/seller/admin), email, password (bcrypt hashed), name, phone, address
- ✅ Session management: PostgreSQL session store using standard pg Pool (fixed Neon incompatibility)
- ✅ Passport.js authentication: Local strategy with bcrypt password hashing
- ✅ Authentication API routes: POST /api/auth/register, POST /api/auth/login, POST /api/auth/logout, GET /api/auth/me
- ✅ Protected routes middleware (requireAuth, requireRole) ready for role-based access control
- ✅ Frontend Login page (/login) with email/password validation
- ✅ Frontend Register page (/register) with name, email, password, role selection
- ✅ useAuth custom hook for managing authentication state
- ✅ Header component updated: Shows login/register buttons when unauthenticated, user dropdown menu when authenticated
- ✅ End-to-end authentication tests passing: registration, login, logout, session persistence
- 📦 Database seeded with 6 initial products (3 electronics, 3 clothing items)

**October 27, 2025** - Complete E-commerce Platform Implementation
- ✅ Full schema definition for products, categories, contacts in `shared/schema.ts`
- ✅ Complete frontend built: Header, Footer (with Lekker Network Level 1 Verified Badge), Hero carousel, Product listing, Product detail pages, Contact form with Google Maps, Cart, About, Terms, Privacy pages
- ✅ All backend API endpoints implemented: GET /api/products (with category filtering), GET /api/products/:id, POST /api/contact
- ✅ ZeptoMail integration for contact form submissions (sender: noreply@bammhbase.co.za, async non-blocking)
- ✅ Google Analytics 4 integration with page tracking and event tracking (WhatsApp clicks, form submissions, add-to-cart)
- ✅ Fixed category filtering bug - ProductList now properly filters by category using query parameters
- ✅ Fixed Add to Cart functionality - now shows success toast notification
- ✅ Footer with 5-column grid layout and Lekker Network Level 1 Verified Badge linking to https://lekker.network/the-lekker-network-verified
- ✅ Mobile-first responsive design with yellow/black brand colors, Inter/Poppins typography

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React with TypeScript using Vite as the build tool

**Routing**: Wouter (lightweight client-side routing)

**UI Component System**: Radix UI primitives with shadcn/ui component library configured in "new-york" style

**Styling Approach**:
- Tailwind CSS for utility-first styling
- Custom design tokens defined in CSS variables (HSL color system)
- Mobile-first responsive design (breakpoints: mobile → md → lg)
- Typography: Inter (body text) + Poppins (headings) from Google Fonts
- Spacing system: Tailwind units (2, 4, 6, 8, 12, 16, 20, 24)
- Brand colors: Blue theme
  - Primary Blue: #1A73E8 (HSL: 217 82% 51%) - Buttons, links, main brand elements
  - White: #FFFFFF - Backgrounds, primary text on blue
  - Accent Grey/Charcoal: #4A4A4A - Secondary text, borders
  - Secondary Blue (Light): #E8F0FE (HSL: 218 91% 95%) - Subtle backgrounds, hover states
  - Optional Accent: #FFD54F (HSL: 46 100% 65%) - Call-to-action highlights

**State Management**:
- TanStack Query (React Query) for server state management
- Local React state for UI interactions
- Custom hooks pattern for shared logic (e.g., `use-mobile`, `use-analytics`, `use-toast`)

**Form Handling**: React Hook Form with Zod validation resolvers

**Design Principles**:
- Mobile-first commerce with thumb-friendly navigation
- Product-centric layout with large imagery
- Trust indicators (seller credentials, ratings, Lekker Network badge)
- South African localization (payment methods, delivery info)

### Backend Architecture

**Server Framework**: Express.js with TypeScript

**Module System**: ES Modules (type: "module" in package.json)

**API Structure**: RESTful endpoints under `/api` prefix
- `GET /api/products` - Product listing with optional category filtering (?category=electronics or ?category=clothing)
- `GET /api/products/:id` - Individual product details
- `POST /api/contact` - Contact form submissions (sends emails asynchronously via ZeptoMail)
- `POST /api/send-mail` - Internal email sending endpoint using ZeptoMail API
- `GET /api/structured-data/:type` - JSON-LD structured data (organization, product, localbusiness, breadcrumblist)
- `GET /sitemap.xml` - Dynamic sitemap generation
- `GET /robots.txt` - Robots.txt for SEO

**Data Storage**: 
- Currently using in-memory storage (`MemStorage` class) with seeded sample data
- Designed with interface abstraction (`IStorage`) to support future database implementation
- Drizzle ORM configured for PostgreSQL migration (schema defined, not yet connected)

**Development Server**: Custom Vite middleware integration for HMR in development

### Database Design (Prepared Schema)

**ORM**: Drizzle ORM configured for PostgreSQL with Neon serverless adapter

**Schema Structure**:

**Products Table**:
- UUID primary key (auto-generated)
- Product information: title, description, category, brand, seller
- Pricing: price, originalPrice
- Inventory: stock, inStock boolean
- Social proof: rating (real), reviewCount (integer)
- Media: images array (text[])
- Additional: specifications (JSON string), delivery info, featured flag

**Contact Submissions Table**:
- UUID primary key
- Contact fields: name, email, phone, subject, message
- Timestamp: submittedAt (auto-generated)

**Schema Validation**: Zod schemas generated from Drizzle tables for runtime validation

**Migration Strategy**: Drizzle Kit configured with migrations output directory

### Authentication & Authorization

**Current State**: No authentication implemented

**Design Consideration**: Session management infrastructure present (connect-pg-simple for PostgreSQL sessions) but not actively used

### Performance Optimizations

**Image Handling**:
- WebP format preferred
- Target: ≤150kb per image
- Lazy loading for all media

**Page Load Goals**:
- Target: <1.5 seconds
- Minified CSS/JS in production build
- Code splitting via Vite

**Build Process**:
- Client: Vite build → `dist/public`
- Server: esbuild bundle → `dist/index.js`
- Production mode: Node.js serves static assets + API

### SEO & Analytics

**Structured Data**: JSON-LD schema markup implemented
- Organization schema with logo and contact information
- Product schema for product pages
- LocalBusiness schema for South African context
- BreadcrumbList for navigation hierarchy

**Analytics**: Google Analytics 4 integration (COMPLETE)
- Initialized in App.tsx with measurement ID from environment variable
- Page view tracking with route changes via custom useAnalytics hook
- Event tracking implemented:
  - `whatsapp_click` - Header and product page WhatsApp button clicks
  - `add_to_cart` - Product added to cart events
  - `form_submit` - Contact form submissions
  - `whatsapp_seller` - Contact seller via WhatsApp
- Environment variable: `VITE_GA_MEASUREMENT_ID`

**Meta Tags**: Comprehensive SEO setup in index.html (description, keywords, Open Graph tags, viewport)

### Accessibility

**WCAG 2.1 Compliance** (IMPLEMENTED):
- Contrast-compliant color system (yellow on black, white on dark)
- Alt text for all images (logo, product images, badges)
- Keyboard navigation support for all interactive elements
- Semantic HTML structure (header, nav, main, footer, article)
- ARIA labels for forms and interactive elements
- Test IDs for automated testing (`data-testid` attributes on all interactive elements)

### Email Integration

**ZeptoMail Configuration** (COMPLETE):
- API endpoint: `POST /api/send-mail`
- Sender: noreply@bammhbase.co.za
- Environment variable: `ZEPTOMAIL_TOKEN` (Zoho-enczapikey format)
- Contact form sends two emails:
  1. Admin notification to raymond@digitalstudiohub.com
  2. Customer confirmation email
- Async, non-blocking implementation - form submission succeeds even if email fails
- Professional HTML email templates with brand styling

### Trust & Verification

**Lekker Network Integration** (COMPLETE):
- Level 1 Verified Badge displayed in footer
- Badge links to: https://lekker.network/the-lekker-network-verified
- 5-column footer grid layout:
  1. Company info with logo and contact details
  2. Quick Links (Shop Electronics, Shop Clothing, About Us, Contact Us)
  3. Customer Service (Track Order, Returns, FAQs, Shipping Info)
  4. Policies (Terms & Conditions, Privacy Policy, Refund Policy)
  5. Connect with us (Social media links, Lekker Network badge)

## External Dependencies

### Third-Party UI Libraries

**Radix UI Primitives** (v1.x - v2.x): Unstyled, accessible component primitives
- Dialog, Dropdown Menu, Select, Toast, Tooltip, etc.
- Navigation Menu, Accordion, Tabs
- Form controls: Checkbox, Radio Group, Switch, Slider

**Embla Carousel**: Carousel/slider functionality for product images and hero section

**cmdk**: Command menu component (keyboard-driven navigation)

**Lucide React**: Icon library for UI elements

**React Icons**: Additional icon set (includes brand icons like WhatsApp, Facebook, Instagram, X/Twitter)

### Database & ORM

**@neondatabase/serverless**: Neon PostgreSQL serverless driver (configured but not actively used with in-memory storage)

**Drizzle ORM**: Type-safe database toolkit
- drizzle-orm: Core ORM functionality
- drizzle-kit: Migration and schema management
- drizzle-zod: Zod schema generation from database models

**connect-pg-simple**: PostgreSQL session store for Express (configured, not actively used)

### Validation & Forms

**Zod**: TypeScript-first schema validation

**React Hook Form**: Performant form state management

**@hookform/resolvers**: Zod resolver for React Hook Form

### Styling & Design

**Tailwind CSS**: Utility-first CSS framework
- PostCSS for processing
- Autoprefixer for browser compatibility

**class-variance-authority**: Component variant management

**clsx + tailwind-merge**: Conditional className utilities

**Google Fonts**: Inter and Poppins font families

### State Management & Data Fetching

**TanStack Query (React Query)**: Server state management and caching

### Email Services

**zeptomail**: Email client for transactional emails (configured and working)

### Development Tools

**TypeScript**: Type safety across stack

**Vite**: Frontend build tool and dev server
- @vitejs/plugin-react
- Custom Replit plugins for development

**esbuild**: Server bundling for production

**tsx**: TypeScript execution for development server

### Runtime Dependencies

**Express**: Web server framework

**Wouter**: Lightweight client-side router

**nanoid**: Unique ID generation

**date-fns**: Date manipulation utilities

### Environment Configuration

**Required Environment Variables**:
- `VITE_GA_MEASUREMENT_ID`: Google Analytics 4 measurement ID (configured)
- `ZEPTOMAIL_TOKEN`: ZeptoMail API token for email delivery (configured)
- `SESSION_SECRET`: Session secret for Express sessions (configured)
- `DATABASE_URL`: PostgreSQL connection string (prepared for future use, not currently active)

**Development vs Production**:
- `NODE_ENV`: Controls build mode and server behavior
- Development: Vite dev server with HMR
- Production: Static file serving from `dist/public`

## Application Pages

### Public Pages
- **/** - Home page with hero carousel, featured products, and category grid
- **/products/electronics** - Electronics product listing with filtering and sorting
- **/products/clothing** - Clothing product listing with filtering and sorting
- **/product/:id** - Individual product detail page with image gallery, pricing, add to cart, WhatsApp seller
- **/contact** - Contact form with Google Maps embed and business information
- **/about** - About page with company mission, vision, and owner information
- **/cart** - Shopping cart page
- **/terms** - Terms & Conditions
- **/privacy** - Privacy Policy

## Key Features

### Implemented ✅
- Mobile-first responsive design with yellow/black brand theme
- Product catalog with category filtering (electronics, clothing)
- Product detail pages with image galleries
- Shopping cart with add to cart functionality (toast notifications)
- Contact form with ZeptoMail integration (async email delivery)
- Google Analytics 4 event tracking
- Footer with Lekker Network Level 1 Verified Badge
- SEO optimization with meta tags and structured data
- Accessibility compliance (WCAG 2.1)
- WhatsApp integration for customer support and seller contact

### Future Enhancements
- User authentication and accounts
- Checkout and payment processing (PayFast, Ozow for South African payments)
- Order management and tracking
- Seller dashboard for product management
- Product reviews and ratings
- Wishlist functionality
- Advanced search with filters
- Mobile app (React Native)