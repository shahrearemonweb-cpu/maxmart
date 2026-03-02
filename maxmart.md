# NexMart — Premium Multi-Vendor eCommerce Platform
### Product Requirements Document (PRD) · Version 1.0.0 · Confidential

---

| Attribute | Value |
|---|---|
| Classification | Confidential — Internal Use Only |
| Document Type | Product Requirements Document (PRD) |
| Platform | NexMart — Enterprise Multi-Vendor eCommerce |
| Version | 1.0.0 — Initial Release |
| Stack | React.js · Laravel · MySQL · JWT/Sanctum · AWS |
| Comparable To | Amazon · Daraz · Alibaba · Etsy |
| Design Standard | Apple · Stripe · Shopify — Premium SaaS |

---

## Table of Contents

1. [Product Overview](#1-product-overview)
2. [UI/UX Design System](#2-uiux-design-system)
3. [User Roles & Permissions](#3-user-roles--permissions)
4. [Core Functional Modules](#4-core-functional-modules)
5. [Advanced Features](#5-advanced-features)
6. [Non-Functional Requirements](#6-non-functional-requirements)
7. [Database Design Overview](#7-database-design-overview)
8. [API Structure](#8-api-structure)
9. [Premium UI Pages Breakdown](#9-premium-ui-pages-breakdown)
10. [Future Scalability Plan](#10-future-scalability-plan)

---

## 1. Product Overview

### 1.1 Vision

> **To become the most trusted, beautifully designed, and technologically superior multi-vendor eCommerce platform in the market — empowering entrepreneurs and delighting customers through innovation, transparency, and seamless commerce.**

### 1.2 Mission

NexMart's mission is to democratize commerce by providing vendors of all sizes with enterprise-grade tools while delivering customers an unmatched premium shopping experience. We build infrastructure that scales from a solo artisan to a multinational brand.

### 1.3 Target Audience

| Segment | Profile | Key Need |
|---|---|---|
| Vendors / Sellers | SMEs, Artisans, Brands, Importers | Easy store setup, analytics, payouts |
| End Customers | 18–45 Urban Shoppers, Deal Hunters | Trust, fast checkout, great UX |
| Delivery Agents | Logistics partners, Freelance couriers | Route clarity, proof of delivery |
| Platform Admin | Operations & Growth Teams | Full control, fraud prevention |
| Support Staff | CS Representatives | Quick resolution, ticket management |

### 1.4 Business Model — Hybrid Revenue Architecture

| Revenue Stream | Mechanism | Target Share |
|---|---|---|
| Commission | 5–15% per transaction by category | 60% of revenue |
| Vendor Subscriptions | Basic / Pro / Enterprise tiers | 25% of revenue |
| Featured Listings | Paid placement & homepage slots | 8% of revenue |
| Affiliate Commissions | Partner referral program | 4% of revenue |
| Payment Processing | 0.5% platform fee on gateways | 3% of revenue |

> **Investor Note:** Hybrid model ensures revenue resilience. Commission revenue scales organically with GMV while subscription revenue provides predictable ARR. At 5,000 active vendors and $2M monthly GMV, projected platform revenue is **$180K–$240K/month**.

---

## 2. UI/UX Design System

> **Design Philosophy:** Design that earns trust before the first purchase. Every pixel, animation, and interaction is intentional — borrowing from Apple's precision, Stripe's clarity, and Shopify's merchant empathy. We design for emotion first, conversion second, because emotion drives conversion.

### 2.1 Design Philosophy — Three Pillars

- **Minimal Luxury** — Remove everything that doesn't serve the user. What remains must be beautiful.
- **High-Trust Commerce** — Social proof, clear policies, and brand consistency at every touchpoint.
- **Conversion Science** — Heatmap-informed layouts, F-pattern scanning, and urgency psychology applied ethically.

### 2.2 Color Strategy

| Token | Hex | Usage |
|---|---|---|
| `--color-brand` | `#4F46E5` Indigo 600 | Primary CTAs, active states, links |
| `--color-brand-dark` | `#3730A3` Indigo 800 | Hover states, deep accents |
| `--color-accent` | `#06B6D4` Cyan 500 | Badges, sale tags, highlights |
| `--color-surface` | `#F8FAFC` Slate 50 | Page background |
| `--color-card` | `#FFFFFF` | Card backgrounds |
| `--color-text-primary` | `#0F172A` Slate 900 | Headlines, body copy |
| `--color-text-muted` | `#64748B` Slate 500 | Secondary text, metadata |
| `--color-success` | `#059669` Emerald 600 | Order confirmed, stock available |
| `--color-warning` | `#D97706` Amber 600 | Low stock, pending states |
| `--color-danger` | `#DC2626` Red 600 | Errors, out of stock, alerts |
| `--color-gold` | `#B45309` Amber 700 | Premium badges, vendor tier stars |

**Dark Mode:** Full dark mode support via CSS custom properties. Dark palette: Surface `#0F172A`, Card `#1E293B`, Border `#334155`, Text `#F1F5F9`. Toggle persists via `localStorage`. System preference respected via `prefers-color-scheme` media query.

### 2.3 Typography System

| Role | Font | Weight / Size | Usage |
|---|---|---|---|
| Display | Inter / Plus Jakarta Sans | 800 / 56–72px | Hero headlines, major CTAs |
| Heading 1 | Inter | 700 / 36–48px | Section titles |
| Heading 2 | Inter | 600 / 28–32px | Sub-sections |
| Heading 3 | Inter | 600 / 22–24px | Card titles, module heads |
| Body Large | Inter | 400 / 18px | Product descriptions |
| Body Base | Inter | 400 / 16px | General UI text |
| Body Small | Inter | 400 / 14px | Metadata, timestamps |
| Caption | Inter | 500 / 12px | Labels, badges, tags |
| Mono | JetBrains Mono | 400 / 14px | Order IDs, SKUs, codes |

- **Line height:** 1.6 for body, 1.1–1.2 for display text
- **Letter-spacing:** `-0.02em` for headings, `0.05em` for ALL-CAPS labels
- **Fluid typography:** via `clamp()` function for responsive scaling

### 2.4 Spacing & Grid System (8px Base)

| Token | Value & Context |
|---|---|
| Base unit | 8px — all spacing is a multiple of 8 |
| 4px | Micro gaps: icon-to-text, inline badge padding |
| 8px | Component internal padding, list gaps |
| 16px (2×) | Card padding small, form field gaps |
| 24px (3×) | Section padding, card padding standard |
| 32px (4×) | Component separation within sections |
| 48px (6×) | Section breaks, large card padding |
| 64px (8×) | Page section vertical rhythm |
| 96–128px | Hero section vertical padding |
| Grid | 12-column grid, 24px gutters, 1440px max-width container |
| Breakpoints | xs: 375px / sm: 640px / md: 768px / lg: 1024px / xl: 1280px / 2xl: 1536px |

### 2.5 Micro-interactions & Animation System

**Motion Principles:**
- All motion uses `cubic-bezier` easing — never linear. Default: `cubic-bezier(0.16, 1, 0.3, 1)`
- Duration scale: Instant `0ms` / Fast `150ms` / Base `250ms` / Slow `400ms` / Dramatic `600ms`
- Reduced motion: All animations respect `prefers-reduced-motion` media query

**Page Transitions:**
- Route changes: Fade + 8px upward slide (400ms, Framer Motion `AnimatePresence`)
- Modal opens: Scale `0.96→1.0` + fade (250ms)
- Drawer panels: Slide from edge + overlay fade

**Loading States — Skeleton & Shimmer:**
- All data-fetching UIs show skeleton screens — never a loading spinner alone
- Shimmer: `linear-gradient` animation `#E2E8F0 → #F1F5F9 → #E2E8F0`, 1.5s loop
- Product card skeletons: Aspect-ratio-preserved image placeholder + 3 line text shimmer

**Button Interaction States:**

| State | Effect |
|---|---|
| Rest | Base color, 0 shadow, scale 1.0 |
| Hover | 8% darker bg, `shadow-md`, scale 1.01 |
| Active | scale 0.97, shadow-none, 50ms — tactile feedback |
| Loading | Spinner + "Processing..." text, disabled pointer-events |
| Success | Checkmark SVG path animation, background → green |

**Hover States — Product Cards:**
- Card lifts: `translateY(-4px)` + `shadow-xl (0 20px 40px rgba(0,0,0,0.12))`
- Image: `scale(1.04)` with `overflow: hidden` — subtle zoom
- Quick-action buttons fade in from card image bottom (Add to Cart, Wishlist, Quick View)

**Glassmorphism & Soft Shadows:**
- Sticky header: `backdrop-filter: blur(20px)`, `background: rgba(255,255,255,0.85)`
- Modal overlays: `backdrop-filter: blur(8px) saturate(180%)`
- Floating cart: Glassmorphism panel — `blur(24px)` + rgba white 90% + soft shadow
- Shadow scale: `sm` → `md` → `lg` → `xl` → `2xl`

**Border Radius System:**

| Token | Value & Usage |
|---|---|
| `--radius-sm` | 6px — Input fields, small badges |
| `--radius-md` | 12px — Standard cards, dropdowns |
| `--radius-lg` | 16px — Product cards, modals |
| `--radius-xl` | 24px — Hero banners, feature sections |
| `--radius-2xl` | 32px — Large hero cards |
| `--radius-full` | 9999px — Pill buttons, avatars, toggles |

### 2.6 Accessibility (WCAG 2.1 AA Compliant)

- **Color contrast:** All text meets 4.5:1 ratio minimum (7:1 for critical UI)
- **Focus indicators:** 3px brand-colored ring — never removed
- **Keyboard navigation:** Full tab flow, modal focus trapping, skip-to-content link
- **Screen reader:** Semantic HTML5, ARIA labels, live regions for dynamic content
- **Images:** Descriptive alt text required; decorative images use `alt=""`
- **Forms:** Associated labels, errors linked via `aria-describedby`, autocomplete attributes
- **Motion:** `prefers-reduced-motion` reduces all animations to opacity fades
- **Touch targets:** Minimum 44×44px on all interactive elements

### 2.7 Conversion-Focused Psychology

| Pattern | Implementation | Impact |
|---|---|---|
| Social Proof | Live purchase ticker, review count, "X viewed today" | High |
| Scarcity | Low stock warning (<5 units), flash sale countdown | High |
| Authority | Verified vendor badges, press logos, security seals | Medium |
| Reciprocity | First-order discount popup, free shipping threshold bar | High |
| Loss Aversion | "Your items are selling fast" cart abandonment | High |
| Progress Effect | Checkout step progress bar, "3 steps to done" | Medium |
| Trust Anchors | SSL badge, money-back guarantee, easy returns banner | High |
| FOMO | Flash sale live timer, "Limited offer" badge | High |

---

## 3. User Roles & Permissions

NexMart implements a **5-tier RBAC** system with granular permission flags. Roles are enforced at API middleware (Laravel Gates/Policies) and frontend route guards (React Router protected routes).

### 3.1 Super Admin

> Full platform authority. Manages all platform configuration, vendors, financials, and system settings.

**Permissions:**
- Manage all users, vendors, orders, products
- Configure commission rates, subscription plans, payment gateways
- Access full financial reports, platform analytics, audit logs
- Manage categories, brands, CMS pages, blog content
- Configure shipping zones, tax rules, notifications
- Approve / reject / suspend vendor accounts
- Dispute resolution — final authority
- System configuration: caching, CDN, email, SMS settings

### 3.2 Vendor / Seller

> Independent business operators with their own storefront. Permissions are scoped exclusively to their own data.

**Permissions:**
- Manage own products, variants, pricing, inventory
- View and manage own orders, fulfillment, shipping
- Access own analytics dashboard — revenue, traffic, conversion
- Configure own store page — banner, logo, bio, policies
- Respond to customer reviews and messages
- Manage promotions and coupons for own store
- View own wallet balance, request payouts
- Manage own team sub-accounts with limited permissions

### 3.3 Customer

> Registered shoppers who browse, purchase, and review products. Guest checkout supported.

**Permissions:**
- Browse all public products and vendors
- Add to cart, checkout, manage saved addresses and payment methods
- Track orders, request returns and refunds
- Write reviews (verified purchase only) and Q&A
- Manage wishlist, product comparisons
- Participate in affiliate program
- Access personal account — order history, wallet, coupons
- Chat with vendors via platform messaging

### 3.4 Delivery Agent

> Last-mile delivery partners. Access limited to delivery management and proof of delivery.

**Permissions:**
- View assigned delivery manifests and route maps
- Update delivery status in real-time
- Upload proof of delivery (photo + signature)
- Access customer contact for delivery coordination (masked number)
- Report delivery exceptions — failed attempts, damaged goods
- View own earnings and delivery history

### 3.5 Support Staff

> Customer service representatives with read access to orders and limited write access for resolution.

**Permissions:**
- View customer orders, profiles, and communication history
- Initiate refunds up to defined threshold (Admin approval above threshold)
- Manage support tickets and live chat queue
- Escalate disputes to Admin
- Apply manual discounts and order adjustments with audit trail
- Access knowledge base and internal documentation

---

## 4. Core Functional Modules

### 4.1 Authentication & Authorization

| Feature | Implementation |
|---|---|
| Technology | Laravel Sanctum (API token) + JWT for SPA |
| Registration | Email / Phone / Social OAuth (Google, Facebook) |
| Verification | Email OTP + SMS OTP (dual verification) |
| 2FA | TOTP (Google Authenticator) + SMS fallback |
| Session Mgmt | Refresh token rotation, 15-min access token, 7-day refresh |
| Password Reset | Secure token via email, time-limited (1 hour), single-use |
| Account Lockout | 5 failed attempts → 15-min lockout, 10 attempts → account freeze |
| Token Storage | HttpOnly Secure cookies (XSS protection), never localStorage |
| Social Login | Laravel Socialite — Google, Facebook, Apple (planned) |
| Impersonation | Admin can impersonate any user with full audit log |

### 4.2 Vendor Registration & KYC

Multi-step vendor onboarding with built-in KYC to prevent fraud and build platform trust.

| Step | Fields / Actions | Status Gate |
|---|---|---|
| Step 1 — Basic Info | Business name, category, description, logo | Auto-approved |
| Step 2 — Contact | Email, phone (OTP verify), business address | OTP required |
| Step 3 — Documents | NID/Passport, Trade license, Tax ID, Bank details | Admin review |
| Step 4 — Store Setup | Store banner, policies, social links, operating hours | Auto-approved |
| Step 5 — Agreement | Platform ToS, commission schedule, digital signature | Required |
| KYC Review | Admin dashboard review with approve/reject + reason notification | Manual |

### 4.3 Vendor Dashboard — Modern Analytics UI

A premium, data-rich dashboard designed to feel like a Bloomberg terminal for commerce.

**Dashboard Widgets & Metrics:**
- **Hero KPI Strip:** Today's Revenue, Total Orders, Pending Shipments, AOV — with sparkline trend indicators
- **Revenue Chart:** Recharts area chart — daily/weekly/monthly toggle, comparison vs prior period
- **Order Funnel:** Placed → Confirmed → Shipped → Delivered → Reviewed conversion visualization
- **Top Products:** Revenue-sorted table with thumbnail, stock indicator, quick reorder link
- **Customer Geography:** Choropleth map showing order distribution
- **Review Sentiment:** Star distribution bar chart + recent review cards
- **Wallet Summary:** Current balance, pending payouts, next payout date, transaction history
- **Store Health Score:** Composite metric — fulfillment rate, response time, review score, return rate

### 4.4 Product Management

| Product Type | Features | Notes |
|---|---|---|
| Simple | Single SKU, price, stock, images, description | Most common |
| Variable | Attributes (Size, Color, etc.) generating SKU matrix | Up to 3 attributes, 100 variants |
| Digital | File upload, download link, delivery automation | No shipping required |
| Subscription | Recurring billing interval, access duration, renewal logic | Stripe Billing integration |

**Product Editor Features:**
- Rich text description editor (Tiptap / Quill) with embedded video support
- Drag-and-drop image upload with crop, reorder, and alt-text fields
- Bulk CSV import / export with validation and error reporting
- AI-assisted product description generation (GPT-4 API integration)
- SEO meta fields — title, description, canonical URL, Open Graph image
- Related products, cross-sell, and upsell configuration
- Product scheduling — set publish and unpublish dates
- Duplicate product as template for rapid catalog building

### 4.5 Order Management — Multi-Vendor Split Logic

When a customer purchases from multiple vendors in one checkout, the order is intelligently split into vendor sub-orders while maintaining a unified customer order experience.

| Order State | Trigger | Notification Sent To |
|---|---|---|
| Placed | Customer completes payment | Customer, All Vendors, Admin |
| Confirmed | Vendor accepts within 24h | Customer |
| Processing | Vendor marks items being prepared | Customer |
| Shipped | Tracking number added | Customer (with tracking link) |
| Out for Delivery | Delivery agent scans last checkpoint | Customer (push notification) |
| Delivered | Delivery agent marks complete + photo | Customer, Vendor, Admin |
| Return Requested | Customer initiates return | Vendor, Admin |
| Refunded | Admin/Vendor approves refund | Customer |
| Cancelled | Customer or Vendor cancels pre-ship | Customer, Vendor, Admin |

### 4.6 Commission Engine

- Category-based commission rates configured by Admin (range: 2%–20%)
- Vendor tier discounts — Gold vendors get 2% commission reduction
- Commission calculated on item subtotal (excluding shipping and tax)
- Real-time ledger entry on order delivery confirmation
- Chargeback handling — commission reversal on approved refunds
- Monthly payout schedule — automated bank transfer via payment gateway

### 4.7 Wallet System

| Component | Details |
|---|---|
| Vendor Wallet | Accumulated commissions minus platform fee. Payout requests processed within 3 business days. |
| Customer Wallet | Store credits from refunds, loyalty rewards, referral bonuses. Usable at checkout. |
| Transaction Types | Credit (sale, bonus, refund received) / Debit (payout, purchase, fee) |
| Ledger | Immutable double-entry ledger — every wallet transaction has a corresponding debit/credit entry |
| Security | Payout requires re-authentication, payout limits per day, fraud scoring on large withdrawals |

### 4.8 Coupon & Promotion Engine

- **Coupon types:** Percentage off, Fixed amount, Free shipping, Buy X Get Y, Bundle discount
- **Scope:** Platform-wide (Admin) or store-specific (Vendor)
- **Rules:** Minimum order value, product/category restrictions, user eligibility, usage limits
- **Stack rules:** Max one vendor coupon + one platform coupon per order (configurable)
- **Flash Sales:** Time-limited deals with live countdown, stock reservation, price rollback on expiry
- **Automatic promotions:** Triggered by cart value thresholds without a code

### 4.9 Return & Refund System

| Stage | Actor | Action |
|---|---|---|
| Request | Customer | Selects items, reason, condition, uploads photos |
| Review | Vendor | Accepts or disputes within 48 hours |
| Escalation | Admin | Intervenes if vendor disputes or misses SLA |
| Collection | Delivery | Return pickup scheduled via logistics API |
| Inspection | Vendor | Confirms item condition on receipt |
| Refund | System | Automatic refund to original payment or wallet |

### 4.10 Advanced Search & Filtering

ElasticSearch-ready architecture with MySQL full-text search as default, easy migration path to ES for scale.

- Full-text search with fuzzy matching, typo tolerance, stemming
- Faceted filtering: Category, Brand, Price range, Rating, Availability, Vendor, Shipping speed
- Sort options: Relevance, Price (asc/desc), Rating, Newest, Best Selling, Discount
- Search autocomplete with trending suggestions and recent searches
- Visual search: Image upload → product similarity matching (planned v2)
- Search analytics: Null result tracking, click-through rates, conversion by search term

### 4.11 Cart & Checkout — Premium UX Flow

Frictionless 3-step checkout designed to maximize conversion. Guest checkout fully supported.

| Step | UI Experience | Technical Detail |
|---|---|---|
| Cart Review | Animated cart drawer with live quantity update, vendor grouping, savings summary | Optimistic UI updates, debounced API sync |
| Address & Shipping | Saved addresses autocomplete, map pin verification, shipping method comparison with ETA | Google Maps API, shipping rate API |
| Payment | Stripe Elements inline form, PayPal button, saved cards, wallet balance toggle | PCI-compliant, 3DS ready |
| Confirmation | Success animation (lottie confetti), order number, estimated delivery, cross-sell | Email/SMS triggered immediately |

### 4.12 Payment Gateway Integration

| Gateway | Capabilities |
|---|---|
| Stripe | Card payments, Apple Pay, Google Pay, 3DS, saved payment methods, refunds, payouts |
| PayPal | PayPal balance, PayPal Credit, international buyers, dispute integration |
| SSLCommerz | Local Bangladesh market — bKash, Nagad, Rocket, all local bank cards |
| COD | Cash on Delivery — configurable per zone and order value threshold |
| Wallet | Platform wallet balance — instant, no gateway fees |
| Webhooks | Real-time payment events — charge.succeeded, payment_intent.created, dispute.created |
| Reconciliation | Daily automated reconciliation report — gateway statement vs platform ledger |

### 4.13 Notification System

| Channel | Provider | Key Triggers |
|---|---|---|
| Email | AWS SES / Mailgun | Order placed, shipped, delivered, refund, account events |
| SMS | Twilio / Vonage | OTP, order updates, delivery alerts |
| Push | Firebase FCM | Flash sales, price drops on wishlisted items, delivery ETA |
| In-App | Custom + WebSocket | Real-time notification bell, unread count badge |
| Webhook | Platform-native | Vendor integration — custom endpoint for order events |

### 4.14 Real-Time Chat (Customer ↔ Vendor)

- **WebSocket server:** Laravel Echo + Pusher (or self-hosted Soketi)
- **Features:** Message delivery receipts, typing indicators, image/file attachments (S3 stored)
- **Pre-order chat:** Inquiry before purchase, quote requests for bulk orders
- **Auto-responses:** Vendors configure away messages and FAQ quick-replies
- **Moderation:** Admin can view flagged conversations, hate speech filter (Perspective API)
- **Chat history:** Persistent, searchable, archived per order (evidence for disputes)

### 4.15 Dispute Resolution

Structured mediation process with SLA timers and Admin final authority. All disputes are documented with timestamp-locked evidence.

1. Customer files dispute with evidence — photos, description, expected resolution
2. System assigns dispute ID and notifies vendor — 48-hour response window
3. Vendor responds with counterevidence or accepts resolution proposal
4. If unresolved in 72h, Admin escalation is automatic
5. Admin reviews full communication history, makes binding decision
6. Resolution executed: Refund issued or vendor dispute dismissed

### 4.16 Analytics & Reporting

Beautiful, interactive analytics dashboards powered by Recharts (React) with export to PDF/Excel.

| Report | Chart Type | Audience |
|---|---|---|
| Revenue Trend | Area chart — daily/weekly/monthly | Admin, Vendor |
| Order Volume | Bar chart with status breakdown | Admin, Vendor |
| Top Products | Horizontal bar chart with thumbnail | Admin, Vendor |
| Customer Acquisition | Funnel chart — source → purchase | Admin |
| Category Performance | Treemap by GMV | Admin |
| Commission Ledger | Table with summary cards | Admin |
| Vendor Performance | Scatter plot — revenue vs satisfaction | Admin |
| Return Rate Analysis | Line chart by category/vendor | Admin, Vendor |
| Search Analytics | Word cloud + CTR table | Admin |
| Geographic Revenue | Choropleth heatmap | Admin |

---

## 5. Advanced Features

### 5.1 AI-Powered Product Recommendations

| Component | Detail |
|---|---|
| Engine | Collaborative filtering (user-based + item-based) + content-based hybrid |
| Data Signals | View history, purchase history, wishlist, cart abandonment, search queries, ratings |
| Placement | Homepage personalized feed, Product detail page, Cart page (YMAL), Email campaigns |
| Cold Start | New users see trending + category bestsellers until 3+ interactions recorded |
| A/B Testing | Recommendation algorithm variants tested via platform-native split testing |
| Tech Stack | Python microservice (FastAPI) consuming Laravel events → ML model → Redis cached results |
| Fallback | Rule-based "Frequently Bought Together" from order association mining |

### 5.2 Flash Sales System

- Admin-configurable flash sale slots — time window, discount, per-user quantity limit
- Real-time countdown timer (React) with server-time synchronization (prevents client clock manipulation)
- Stock reservation: Redis-based atomic decrement (`INCR/DECR`) prevents overselling
- Queue system: Laravel Horizon with Redis — handles sale start burst traffic
- Animated deal reveal — cards flip/transition at sale start for visual excitement
- Waitlist: Users can join waitlist for sold-out flash items — notified if stock returns

### 5.3 Affiliate System

| Feature | Detail |
|---|---|
| Signup | Any registered user can become an affiliate — instant approval |
| Tracking | Unique referral code + UTM-tracked short link (bit.ly-style slugs) |
| Attribution | 30-day cookie window, last-click attribution model |
| Commission | Configurable per category: 3–8% of referred order value |
| Payout | Monthly to affiliate wallet, minimum $25 threshold |
| Dashboard | Clicks, conversions, pending commissions, top performing links |
| Fraud Detection | IP velocity checks, suspicious pattern flagging, manual review queue |

### 5.4 Vendor Subscription Plans

| Plan | Monthly Price | Product Limit | Commission | Features |
|---|---|---|---|---|
| Starter | $0 | 50 products | Standard | Basic analytics, standard support |
| Growth | $29 | 500 products | −1% | Advanced analytics, priority support, bulk tools |
| Pro | $79 | 5,000 products | −2% | All features, dedicated support, API access, custom domain |
| Enterprise | Custom | Unlimited | Negotiated | SLA, account manager, white-label options, custom integration |

### 5.5 Multi-Language & Multi-Currency

- **i18n:** `react-i18next` with lazy-loaded language JSON bundles. Launch languages: EN, AR, BN, ZH, ES
- **RTL support:** Automatic layout flip for Arabic using `dir="rtl"` and Tailwind RTL plugin
- **Currency:** Display prices in user-selected currency via live exchange rate API (ExchangeRate.host)
- **Note:** Currency conversion is display-only — all transactions processed in base currency (USD)
- **Date/Time:** Moment.js timezone-aware formatting based on user locale settings

### 5.6 SEO Architecture

- React SPA with SSR via server rendering for critical pages (product, category, home)
- Dynamic meta tags: `react-helmet-async` for per-page title, description, OG tags, Twitter Cards
- Structured data: JSON-LD for Product (price, availability, reviews), BreadcrumbList, Organization
- Sitemap: Auto-generated XML sitemap (Laravel command, cached, submitted to Google Search Console)
- Canonical URLs: Enforced across pagination, sorting, and filtering to prevent duplicate content
- Core Web Vitals optimized: LCP <2.5s, FID <100ms, CLS <0.1 — validated via Lighthouse CI in CI/CD

### 5.7 Blog & CMS

- Headless CMS: Custom Laravel-based CMS with React frontend rendering
- Content types: Blog posts, landing pages, banners, promotional content, FAQ pages
- WYSIWYG editor with image upload, video embed, product linking
- SEO-first: Each content piece has dedicated meta management
- Categories, tags, author profiles, related posts, social sharing
- Scheduled publishing and content expiration for time-limited campaigns

---

## 6. Non-Functional Requirements

### 6.1 Performance Targets

| Metric | Target | Tool |
|---|---|---|
| Lighthouse Score | 90+ (Performance, SEO, Accessibility, Best Practices) | Lighthouse CI / PageSpeed Insights |
| First Contentful Paint | < 1.2 seconds | Core Web Vitals |
| Largest Contentful Paint | < 2.5 seconds | Core Web Vitals |
| Time to Interactive | < 3.5 seconds | WebPageTest |
| API Response Time (p95) | < 200ms read, < 500ms write | New Relic / Datadog |
| Concurrent Users | 10,000+ without degradation | k6 load testing |
| Uptime SLA | 99.95% (< 4.4 hours downtime/year) | UptimeRobot / Pingdom |
| Database Query Time | < 50ms for standard queries | Laravel Telescope |

### 6.2 Scalability Architecture

- **Horizontal scaling:** Stateless Laravel app servers behind AWS ALB
- **Database:** MySQL on AWS RDS with read replicas for reporting queries
- **Cache:** Redis ElastiCache — session store, queue backend, page fragment cache, rate limiter
- **CDN:** CloudFront for static assets (React build), product images (S3 + CloudFront)
- **Queue:** Laravel Horizon on Redis — email, order processing, report generation, notifications
- **Search:** MySQL full-text → ElasticSearch migration path prepared (Scout driver abstraction)

### 6.3 Security (OWASP Top 10 Compliance)

| Threat | Mitigation |
|---|---|
| SQL Injection | Laravel Eloquent ORM + parameterized queries exclusively |
| XSS | React's default JSX escaping + Content Security Policy headers |
| CSRF | Laravel Sanctum CSRF protection for SPA + SameSite cookie policy |
| Authentication Bypass | JWT with RS256 asymmetric signing, short expiry, rotation on use |
| Sensitive Data Exposure | AES-256 encryption at rest, TLS 1.3 in transit, no PII in logs |
| Broken Access Control | Laravel Gates & Policies enforced on every controller method |
| Rate Limiting | Login: 5/min, API: 60/min, Checkout: 10/min |
| File Upload Attacks | Strict MIME type validation, virus scan (ClamAV), S3 storage |
| Dependency Vulnerabilities | Dependabot automated PR alerts, Snyk scanning in CI/CD |
| Audit Logging | All privileged actions logged with actor, IP, user-agent, timestamp |

### 6.4 GDPR & Privacy Compliance

- **Lawful basis:** Consent management with granular opt-in for marketing, analytics, personalization
- **Right to erasure:** Automated data anonymization workflow — PII scrubbed, orders retained anonymized
- **Data portability:** Customer data export (JSON/CSV) within 30 days of request
- **Privacy by design:** Minimum data collection principle enforced at form level
- **Vendor DPA:** Data processing agreement template included in onboarding
- **Cookie banner:** Consent management platform (Cookiebot / OneTrust compatible)

### 6.5 Backup & Disaster Recovery

| Component | Strategy |
|---|---|
| Database Backup | Automated daily snapshots via AWS RDS. Point-in-time recovery up to 35 days. Cross-region replication. |
| File Storage | S3 versioning enabled. S3 Cross-Region Replication to DR region. |
| RTO | Recovery Time Objective: < 4 hours for full platform restore |
| RPO | Recovery Point Objective: < 1 hour (continuous DB transaction logs) |
| DR Testing | Quarterly disaster recovery drill — document and verify restore procedures |
| App Backup | GitLab/GitHub source of truth. Terraform for rapid re-provisioning |

### 6.6 Monitoring & Observability

- **Application:** New Relic APM or Datadog — error rates, response times, throughput
- **Infrastructure:** CloudWatch metrics — CPU, memory, disk, network on all EC2/RDS instances
- **Log aggregation:** AWS CloudWatch Logs + ElasticSearch (ELK stack) for log search
- **Alerting:** PagerDuty integration for critical alerts — 5xx spike, high error rate, slow queries
- **Synthetic monitoring:** Uptime Robot checking key user flows every 60 seconds
- **Business metrics:** Custom Grafana dashboard for GMV, orders/hour, active sessions

---

## 7. Database Design Overview

MySQL with InnoDB engine. All tables use UUID or auto-increment primary keys (UUID for distributed readiness). Foreign key constraints enforced. Soft deletes (`deleted_at`) on all primary entities. Migrations tracked via Laravel migrations.

### 7.1 Core Tables & Relationships

| Table | Key Columns | Relationships |
|---|---|---|
| `users` | id, name, email, phone, role, status, email_verified_at | Has many: orders, addresses, reviews, wallet_transactions |
| `vendors` | id, user_id, store_name, slug, status, tier, commission_rate | Belongs to: users. Has many: products, orders |
| `products` | id, vendor_id, category_id, brand_id, name, slug, type, status, price | Belongs to: vendors, categories. Has many: variants, images, reviews |
| `product_variants` | id, product_id, sku, price, stock_qty, attributes (JSON) | Belongs to: products |
| `categories` | id, parent_id, name, slug, icon, commission_rate | Self-referencing (parent_id). Has many: products |
| `orders` | id, user_id, status, total, shipping_total, discount_total, payment_method | Has many: order_items, order_status_logs |
| `order_items` | id, order_id, product_id, variant_id, vendor_id, qty, price, status | Commission calculated here |
| `vendor_sub_orders` | id, order_id, vendor_id, status, total, shipping_status | Tracks per-vendor fulfillment |
| `transactions` | id, user_id, type, amount, reference, gateway, status | Payment audit log |
| `wallet_ledger` | id, user_id, type (credit/debit), amount, balance_after, reference | Immutable financial ledger |
| `coupons` | id, vendor_id (null=platform), code, type, value, rules (JSON), uses | Polymorphic scope |
| `reviews` | id, user_id, product_id, order_item_id, rating, body, verified | Only verified purchases can review |
| `addresses` | id, user_id, type, lat, lng, line1, city, state, postal, is_default | Geocoded for delivery routing |
| `disputes` | id, order_item_id, filed_by, status, resolution, resolved_by | Has many: dispute_messages |
| `notifications` | id, user_id, type, data (JSON), read_at, channel | Polymorphic notification log |
| `commissions` | id, order_item_id, vendor_id, gross, rate, amount, status, paid_at | Financial reconciliation |
| `shipping_zones` | id, name, countries (JSON), methods (JSON), base_rate | Shipping matrix |
| `vendor_subscriptions` | id, vendor_id, plan, status, billing_cycle, next_billing_date | Subscription lifecycle |

### 7.2 Performance Optimization

- Composite indexes on all foreign keys and frequently filtered columns (`status`, `created_at`, `vendor_id`)
- Full-text indexes on `products.name`, `products.description` for search
- Partitioning: `orders` table partitioned by `created_at` year for historical data management
- Read replicas: Reporting queries directed to replica via Laravel's read/write connection config
- Query optimization: All N+1 queries eliminated using Eager Loading (`with()` relations). Monitored via Telescope

---

## 8. API Structure

### 8.1 REST Endpoint Design Principles

- **Base URL:** `https://api.nexmart.com/v1/`
- **Versioning:** URI versioning (`/v1/`, `/v2/`) — non-breaking changes via deprecation notices in response headers
- **Authentication:** `Bearer` token in `Authorization` header
- **Content-Type:** `application/json` for all request/response bodies
- **Pagination:** Cursor-based for feeds, offset-based for admin lists. Response includes `meta.pagination` object
- **Rate limiting:** `X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset` headers

### 8.2 Key Endpoint Groups

| Module | Endpoints (Sample) | Auth Required |
|---|---|---|
| Auth | `POST /auth/login`, `POST /auth/register`, `POST /auth/refresh`, `POST /auth/logout` | No / Token |
| Products | `GET /products`, `GET /products/{slug}`, `POST /products` (vendor), `PUT/DELETE` (vendor) | No / Vendor |
| Cart | `GET /cart`, `POST /cart/items`, `PUT /cart/items/{id}`, `DELETE /cart/items/{id}` | Optional |
| Orders | `POST /orders` (checkout), `GET /orders`, `GET /orders/{id}`, `POST /orders/{id}/cancel` | Customer |
| Vendors | `GET /vendors/{slug}`, `POST /vendors` (register), `PATCH /vendors/me/store` | No / Vendor |
| Reviews | `GET /products/{id}/reviews`, `POST /products/{id}/reviews` | No / Customer |
| Wishlist | `GET /wishlist`, `POST /wishlist`, `DELETE /wishlist/{product_id}` | Customer |
| Search | `GET /search?q=&category=&price_min=&price_max=&sort=&page=` | No |
| Admin | `GET /admin/vendors`, `PATCH /admin/vendors/{id}/status`, `GET /admin/reports/*` | Admin |
| Payments | `POST /payments/intent`, `POST /payments/confirm`, `POST /webhooks/stripe` | Customer / Public |

### 8.3 Standard Response Format

**Success Response:**
```json
{
  "success": true,
  "data": { "..." },
  "meta": {
    "pagination": {
      "current_page": 1,
      "last_page": 10,
      "per_page": 20,
      "total": 200
    }
  },
  "message": "Products retrieved successfully"
}
```

**Error Response:**
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "The given data was invalid.",
    "details": {
      "email": ["The email has already been taken."]
    }
  },
  "trace_id": "req_xyz123"
}
```

### 8.4 Error Code System

| HTTP Status | Error Code | Meaning |
|---|---|---|
| 400 | `VALIDATION_ERROR` | Request data failed validation rules |
| 401 | `UNAUTHENTICATED` | Missing or invalid authentication token |
| 403 | `UNAUTHORIZED` | Authenticated but insufficient permissions |
| 404 | `RESOURCE_NOT_FOUND` | Requested resource does not exist |
| 409 | `CONFLICT` | Resource state conflict (e.g., duplicate SKU) |
| 422 | `BUSINESS_LOGIC_ERROR` | Valid request but business rule violated (e.g., insufficient stock) |
| 429 | `RATE_LIMIT_EXCEEDED` | Too many requests — slow down |
| 500 | `INTERNAL_ERROR` | Server error — logged with trace_id for debugging |
| 503 | `SERVICE_UNAVAILABLE` | Planned maintenance or upstream dependency failure |

---

## 9. Premium UI Pages Breakdown

### 9.1 Homepage Layout

| Section | Component | Design Detail |
|---|---|---|
| Sticky Header | Logo, Nav, Search Bar, Cart, Auth, Dark Mode toggle | Glass morphism on scroll, search expands full-width on focus |
| Hero Banner | Full-width slider (Swiper.js) with auto-play + pause on hover | Bold typography, CTA button, animated product imagery |
| Category Grid | Icon cards in 6-8 column horizontal scroll (mobile) / grid | Gradient backgrounds, hover lift effect |
| Flash Sale Strip | Live countdown, product cards in horizontal scroll | Red accent, fire emoji, urgency typography |
| Featured Products | 4-column product grid — "Staff Picks" | Premium card design, lazy loading, wishlist hover action |
| Brand Showcase | Horizontal logo strip — verified brands | Grayscale → color on hover |
| Vendor Spotlight | 3 featured vendor cards with store preview | Store banner, rating, product count, "Visit Store" CTA |
| Value Propositions | 4 icons: Free shipping, Secure payment, Easy returns, 24/7 support | Animated icons on scroll (Framer Motion) |
| Newsletter CTA | Full-width section with email input | Gradient background, social proof ("Join 50,000+ shoppers") |
| Footer | Multi-column: Links, App downloads, Social, Payment logos | Dark background, clean grid layout |

### 9.2 Product Detail Page — Luxury Layout

| Zone | Component | UX Detail |
|---|---|---|
| Image Gallery | Large main image + thumbnail strip, zoom on hover, pinch-zoom mobile | Lazy load, WebP format, blur-up placeholder |
| Product Title Zone | Brand badge, product name (H1), rating summary, review count, SKU | Trust anchors immediately visible |
| Pricing | Current price (large), original price strikethrough, savings badge | Price anchoring psychology |
| Variant Selector | Color swatches (image-based) + size buttons with availability | Out-of-stock variants grayed with strikethrough |
| Add to Cart | Quantity stepper + "Add to Cart" (primary) + "Buy Now" (secondary) | Button full-width on mobile, sticky at bottom on scroll |
| Trust Badges | Verified seller, secure checkout, return policy, authenticity guarantee | Inline icons, quick-read format |
| Vendor Card | Vendor avatar, name, rating, response rate, "Visit Store" link | Builds secondary trust layer |
| Shipping Estimator | Postcode input → delivery date estimate + shipping cost | Real-time API call, result animation |
| Description | Rich text with highlights, spec table, embedded video, size guide | Collapsible on mobile, anchored TOC |
| Reviews Section | Rating breakdown bar chart + paginated reviews with verified badge | Photo reviews prioritized, helpful votes |
| Q&A Section | Customer questions, vendor answers, "Ask a Question" form | Builds confidence for edge case concerns |
| Related Products | AI-recommended "You May Also Like" horizontal scroll | Basket extension, prevents exit |

### 9.3 Vendor Store Page

- **Hero:** Full-width customizable store banner with logo overlay, store name, tagline, rating summary, follower count, "Follow" button
- **Tabs:** Products, About, Reviews, Policies — sticky tab navigation
- **Product grid** with vendor-specific filtering and sorting
- **Store stats sidebar:** Total sales, member since, response rate, satisfaction score
- **Featured categories:** Vendor-curated collection highlights
- **"Contact Vendor" button:** Opens in-platform chat without exposing contact details

### 9.4 Cart & Checkout Pages

- **Cart:** Split view by vendor, savings breakdown, free shipping progress bar, related upsells, promo code field with validation animation
- **Checkout Step 1 (Addresses):** Saved addresses as selectable cards, "Add New" inline form with autocomplete, shipping method selection with ETA
- **Checkout Step 2 (Payment):** Stripe Elements card form, saved payment methods, wallet toggle, order summary sticky sidebar
- **Checkout Step 3 (Review):** Final order summary before confirm — cannot be skipped
- **Order Confirmation:** Lottie success animation, order number, estimated delivery, "Continue Shopping" and "Track Order" CTAs

### 9.5 Admin Panel Design Structure

| Panel | Key Elements |
|---|---|
| Overview Dashboard | GMV card, order volume, new vendor signups, active disputes, revenue chart, top categories treemap |
| Vendor Management | Searchable table with status filters, KYC queue with document viewer, approval workflow |
| Product Catalog | All-vendor product list, flag for review, bulk approve/reject, featured product management |
| Order Operations | Multi-filter order table, order detail drawer, manual status override, refund initiation |
| Financial Center | Commission ledger, payout queue with bank details, reconciliation report, dispute financials |
| User Management | Customer list, vendor list, support staff management, role assignment, impersonation |
| Promotions Hub | Platform coupon builder, flash sale scheduler, featured listing management |
| System Config | Commission rates by category, subscription plan editor, payment gateway config, notification templates |
| Analytics Hub | Multi-chart reporting center with date range picker, export to PDF/Excel |
| Audit Log | Immutable action log — searchable by actor, action type, date, IP address |

---

## 10. Future Scalability Plan

### 10.1 Microservices Migration Path

NexMart is designed **monolith-first** with clear domain boundaries that map directly to future microservices. This approach enables fast initial development while preserving a clear extraction path at scale.

| Domain Service | Extracted From | Technology | Timeline |
|---|---|---|---|
| Identity Service | Auth module | Laravel + Redis | Phase 2 (Year 2) |
| Product Catalog | Product management | Laravel + ES | Phase 2 |
| Order Service | Order management | Laravel + MySQL | Phase 2 |
| Notification Service | Notifications | Node.js + SQS | Phase 2 |
| Payment Service | Payment module | Laravel + Stripe | Phase 3 |
| Recommendation Engine | AI recommendations | Python + FastAPI | Phase 1 (separate) |
| Search Service | Product search | ElasticSearch | Phase 2 |
| Analytics Service | Reporting | Python + ClickHouse | Phase 3 |
| Media Service | File uploads | Node.js + S3 | Phase 2 |

### 10.2 Event-Driven Architecture

Transition from synchronous API calls to event-driven communication for improved resilience and decoupling.

- **Message broker:** AWS SQS / RabbitMQ / Apache Kafka (at enterprise scale)
- **Key events:** `OrderPlaced`, `PaymentConfirmed`, `InventoryReserved`, `OrderShipped`, `ReviewSubmitted`, `DisputeFiled`
- **Event sourcing:** Critical financial events stored as immutable event log — enables full audit trail and state replay
- **CQRS:** Read models (Elasticsearch, Redis) updated from write events — scales reads independently
- **Sagas:** Distributed transaction management for multi-step processes (checkout, refund, commission calculation)

### 10.3 Horizontal Scaling Strategy

| Component | Scaling Approach | Trigger Metric |
|---|---|---|
| Web Servers | Auto Scaling Group (ASG) behind ALB — min 2, max 20 instances | CPU > 70% or request queue depth |
| Laravel Workers | Separate ASG for queue workers — scales with queue depth | SQS queue depth > 1,000 messages |
| MySQL | Read replicas (up to 5) for read traffic. Writer stays single primary. | Read replica lag > 30s |
| Redis | Redis Cluster mode for cache sharding. Sentinel for HA. | Memory utilization > 70% |
| ElasticSearch | ES cluster with dedicated master, data, and ingest nodes | Index size, query latency |
| CDN | CloudFront already global — no scaling action needed | N/A — inherently scalable |

### 10.4 Infrastructure as Code & DevOps

- **Infrastructure:** Terraform for all AWS resources — VPC, EC2, RDS, ElastiCache, S3, CloudFront
- **Configuration management:** Ansible for server configuration and deployment
- **CI/CD:** GitHub Actions — test → lint → build → deploy pipeline. Blue-green deployment for zero-downtime releases
- **Containers:** Docker Compose for local development. ECS (Fargate) for containerized production deployment (Phase 2)
- **Environment management:** `.env` files never committed. AWS Secrets Manager for production secrets
- **Feature flags:** Laravel Pennant for controlled feature rollouts — enables safe A/B testing in production

### 10.5 Growth Milestones & Technical Thresholds

| Stage | GMV / Month | Vendors | Key Infrastructure Action |
|---|---|---|---|
| Launch | < $50K | < 100 | Single server setup, managed MySQL, basic monitoring |
| Growth | $50K – $500K | 100–1K | Auto-scaling, read replicas, Redis, CDN |
| Scale | $500K – $5M | 1K–10K | ElasticSearch, queue workers ASG, service extraction begins |
| Enterprise | $5M – $50M | 10K–100K | Microservices, Kafka, CQRS, multi-region |
| Hyper-scale | $50M+ | 100K+ | Full distributed architecture, custom infrastructure |

---

> **Final Note — Investor Summary**
>
> NexMart is architected for the long game. The technology decisions made today — modular monolith, API-first, cloud-native, RBAC — are deliberate investments that preserve optionality. We move fast without accumulating technical debt that blocks scale. Every design decision is a business decision: premium UX drives conversion, solid infrastructure drives reliability, and reliability drives trust. Trust drives growth.

---

*NexMart PRD v1.0.0 · Confidential · © 2026 NexMart. All rights reserved.*