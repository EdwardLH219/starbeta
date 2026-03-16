# StarBeta — Product & Engineering Specification

> **Version:** 1.0.0
> **Date:** 2026-03-16
> **Author:** Principal Architect
> **Status:** Draft

---

## Table of Contents

1. [Sitemap & Page Hierarchy](#1-sitemap--page-hierarchy)
2. [User Flows](#2-user-flows)
3. [Data Models](#3-data-models)
4. [API Requirements](#4-api-requirements)
5. [Component Inventory](#5-component-inventory)
6. [Page Templates](#6-page-templates)
7. [Tech Stack](#7-tech-stack)
8. [Performance Budgets](#8-performance-budgets)
9. [SEO Structure](#9-seo-structure)

---

## 1. Sitemap & Page Hierarchy

```
starbeta.ai
│
├── / ............................ Homepage (scrolling landing page)
│
├── /about ....................... About StarBeta
│   ├── /about/team ............. Leadership & Advisors
│   └── /about/press ............ Press & Media Kit
│
├── /platform ................... The Osh Platform
│   ├── /platform/features ...... Feature deep-dives
│   └── /platform/case-studies .. Case studies / portfolio
│
├── /founders ................... For Founders
│   ├── /founders/program ....... Accelerator program details
│   ├── /founders/faq ........... Frequently asked questions
│   └── /founders/resources ..... Guides, templates, playbooks
│
├── /apply ...................... Application flow
│   ├── /apply/step-1 ........... Founder profile
│   ├── /apply/step-2 ........... Venture details
│   ├── /apply/step-3 ........... Pitch & attachments
│   └── /apply/confirmation ..... Submission confirmation
│
├── /blog ....................... Blog / Insights
│   ├── /blog/[slug] ............ Individual article
│   └── /blog/category/[cat] .... Category filter
│
├── /contact .................... Contact page
│
├── /dashboard .................. Authenticated founder dashboard
│   ├── /dashboard/applications . Application status
│   ├── /dashboard/ventures ..... Active ventures
│   ├── /dashboard/osh .......... Osh Platform access
│   └── /dashboard/settings ..... Account settings
│
├── /auth ....................... Authentication
│   ├── /auth/signin ............ Sign in
│   ├── /auth/signup ............ Sign up
│   └── /auth/verify ............ Email verification
│
├── /admin ...................... Internal admin panel
│   ├── /admin/applications ..... Review applications
│   ├── /admin/ventures ......... Manage ventures
│   ├── /admin/users ............ User management
│   └── /admin/content .......... Blog / content CMS
│
├── /legal ...................... Legal
│   ├── /legal/privacy .......... Privacy policy
│   └── /legal/terms ............ Terms of service
│
└── /api ........................ API routes (internal)
    ├── /api/auth ............... Auth.js endpoints
    ├── /api/applications ....... Application CRUD
    ├── /api/ventures ........... Venture data
    ├── /api/contact ............ Contact form
    ├── /api/blog ............... Blog content
    ├── /api/osh ................ Osh platform proxy
    ├── /api/analytics .......... PostHog event relay
    └── /api/webhooks ........... Inbound webhooks
```

### Page Count Summary

| Category      | Pages |
|---------------|-------|
| Public        | 14    |
| Application   | 4     |
| Dashboard     | 4     |
| Auth          | 3     |
| Admin         | 4     |
| Legal         | 2     |
| **Total**     | **31** |

---

## 2. User Flows

### Flow 1: Discovery → Application (New Founder)

```
[Google / Referral / Social]
        │
        ▼
   Homepage (/)
   • Reads hero, scrolls through value props
   • Clicks "Apply Now" CTA
        │
        ▼
   /founders/program
   • Reviews accelerator details, timeline, what's included
   • Clicks "Start Your Application"
        │
        ▼
   /auth/signup
   • Creates account (email + password or OAuth)
   • Receives verification email
        │
        ▼
   /auth/verify
   • Clicks email link → account activated
        │
        ▼
   /apply/step-1
   • Fills founder profile (name, bio, LinkedIn, background)
   • Clicks "Continue"
        │
        ▼
   /apply/step-2
   • Describes venture (name, stage, sector, problem, solution)
   • Clicks "Continue"
        │
        ▼
   /apply/step-3
   • Uploads pitch deck, optional video link
   • Accepts terms
   • Clicks "Submit Application"
        │
        ▼
   /apply/confirmation
   • Sees confirmation + expected timeline
   • CTA → /dashboard/applications (track status)
        │
        ▼
   [Email: application received confirmation]
```

**Key metrics to track:**
- Funnel drop-off at each step
- Time-to-complete per step
- Application completion rate
- Source attribution (UTM)

---

### Flow 2: Returning Founder → Dashboard → Osh Platform

```
   [Email notification / Direct URL]
        │
        ▼
   /auth/signin
   • Signs in with credentials or OAuth
        │
        ▼
   /dashboard
   • Sees overview: application status, venture cards, notifications
        │
        ▼
   /dashboard/ventures
   • Selects active venture
   • Views venture summary, milestones, team
        │
        ▼
   /dashboard/osh
   • Launches Osh Platform (embedded or redirect)
   • Generates / reviews:
   │   ├── Product specifications
   │   ├── Technical architecture
   │   ├── Development roadmap
   │   ├── Financial model
   │   └── Go-to-market strategy
   • Downloads artifacts as PDF / exports
        │
        ▼
   /dashboard/settings
   • Updates profile, notification preferences
        │
        ▼
   [Logout]
```

**Key metrics to track:**
- DAU / WAU on dashboard
- Osh Platform session duration
- Artifacts generated per session
- Feature adoption rates

---

### Flow 3: Content Discovery → Lead Capture (Blog Reader)

```
   [SEO / Social / Newsletter]
        │
        ▼
   /blog
   • Browses articles by category or featured
   • Clicks article card
        │
        ▼
   /blog/[slug]
   • Reads article
   • Sees inline CTAs:
   │   ├── "Apply to StarBeta" (→ /apply)
   │   ├── "Learn about Osh" (→ /platform)
   │   └── Newsletter signup (inline form)
        │
        ▼
   [Newsletter signup → email captured]
        │
        ▼
   [Drip campaign: 3 emails over 2 weeks]
        │
        ▼
   /founders/program → /apply (conversion)
```

**Key metrics to track:**
- Organic traffic per article
- Read depth / scroll percentage
- Newsletter conversion rate
- Blog → Application attribution

---

## 3. Data Models

### Entity Relationship Overview

```
User ──────────────── 1:N ──── Application
  │                                │
  │                                │ N:1
  │                                ▼
  │                             Venture ──── 1:N ──── VentureMilestone
  │                                │
  │                                │ 1:N
  │                                ▼
  │                           OshArtifact
  │
  ├── 1:N ──── Session (Auth.js)
  ├── 1:N ──── Account (Auth.js OAuth)
  │
  └── 1:1 ──── FounderProfile

BlogPost ──── N:N ──── BlogCategory
ContactSubmission (standalone)
NewsletterSubscriber (standalone)
```

### Prisma Schema

```prisma
// ─── Auth.js Required Models ───

model User {
  id            String    @id @default(cuid())
  name          String?
  email         String    @unique
  emailVerified DateTime?
  image         String?
  role          UserRole  @default(FOUNDER)

  accounts       Account[]
  sessions       Session[]
  founderProfile FounderProfile?
  applications   Application[]

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

model Account {
  id                String  @id @default(cuid())
  userId            String
  type              String
  provider          String
  providerAccountId String
  refresh_token     String? @db.Text
  access_token      String? @db.Text
  expires_at        Int?
  token_type        String?
  scope             String?
  id_token          String? @db.Text
  session_state     String?

  user User @relation(fields: [userId], references: [id], onDelete: Cascade)

  @@unique([provider, providerAccountId])
}

model Session {
  id           String   @id @default(cuid())
  sessionToken String   @unique
  userId       String
  expires      DateTime

  user User @relation(fields: [userId], references: [id], onDelete: Cascade)
}

model VerificationToken {
  identifier String
  token      String   @unique
  expires    DateTime

  @@unique([identifier, token])
}

// ─── Domain Models ───

enum UserRole {
  FOUNDER
  REVIEWER
  ADMIN
}

model FounderProfile {
  id        String  @id @default(cuid())
  userId    String  @unique
  headline  String?
  bio       String? @db.Text
  linkedin  String?
  twitter   String?
  website   String?
  location  String?
  expertise String[] // e.g. ["ML", "NLP", "Computer Vision"]

  user User @relation(fields: [userId], references: [id], onDelete: Cascade)

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

enum ApplicationStatus {
  DRAFT
  SUBMITTED
  UNDER_REVIEW
  INTERVIEW
  ACCEPTED
  REJECTED
  WITHDRAWN
}

model Application {
  id     String            @id @default(cuid())
  userId String
  status ApplicationStatus @default(DRAFT)

  // Step 1: Founder info (pulled from profile, can override)
  founderName       String?
  founderBackground String? @db.Text

  // Step 2: Venture details
  ventureName    String?
  ventureStage   String?   // Idea, MVP, Early Revenue, Growth
  ventureSector  String?   // Healthcare, Finance, Education, etc.
  problemStatement String? @db.Text
  solutionDescription String? @db.Text
  targetMarket   String?  @db.Text
  competitiveEdge String? @db.Text

  // Step 3: Pitch
  pitchDeckUrl  String?
  pitchVideoUrl String?
  additionalNotes String? @db.Text

  // Internal
  reviewerNotes String? @db.Text
  reviewedBy    String?
  reviewedAt    DateTime?

  user    User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  venture Venture?

  submittedAt DateTime?
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  @@index([userId])
  @@index([status])
}

enum VentureStatus {
  INCUBATING
  ACTIVE
  LAUNCHED
  PAUSED
  EXITED
}

model Venture {
  id            String        @id @default(cuid())
  applicationId String        @unique
  name          String
  description   String?       @db.Text
  sector        String?
  status        VentureStatus @default(INCUBATING)
  logoUrl       String?
  websiteUrl    String?

  application Application       @relation(fields: [applicationId], references: [id])
  milestones  VentureMilestone[]
  artifacts   OshArtifact[]

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}

model VentureMilestone {
  id          String    @id @default(cuid())
  ventureId   String
  title       String
  description String?   @db.Text
  dueDate     DateTime?
  completedAt DateTime?
  order       Int       @default(0)

  venture Venture @relation(fields: [ventureId], references: [id], onDelete: Cascade)

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@index([ventureId])
}

enum ArtifactType {
  PRODUCT_SPEC
  TECHNICAL_ARCHITECTURE
  DEVELOPMENT_ROADMAP
  FINANCIAL_MODEL
  MARKET_STRATEGY
  CUSTOM
}

model OshArtifact {
  id         String       @id @default(cuid())
  ventureId  String
  type       ArtifactType
  title      String
  content    Json         // structured output from Osh platform
  version    Int          @default(1)
  fileUrl    String?      // exported PDF/file URL

  venture Venture @relation(fields: [ventureId], references: [id], onDelete: Cascade)

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@index([ventureId])
  @@index([type])
}

// ─── Content Models ───

model BlogPost {
  id          String   @id @default(cuid())
  slug        String   @unique
  title       String
  excerpt     String?  @db.Text
  content     String   @db.Text // MDX content
  coverImage  String?
  authorName  String
  authorImage String?
  published   Boolean  @default(false)
  featured    Boolean  @default(false)

  categories BlogCategory[]

  publishedAt DateTime?
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt

  @@index([slug])
  @@index([published])
}

model BlogCategory {
  id    String     @id @default(cuid())
  slug  String     @unique
  name  String
  posts BlogPost[]
}

// ─── Lead Capture ───

model ContactSubmission {
  id        String  @id @default(cuid())
  name      String
  email     String
  company   String?
  subject   String?
  message   String  @db.Text
  read      Boolean @default(false)

  createdAt DateTime @default(now())
}

model NewsletterSubscriber {
  id            String    @id @default(cuid())
  email         String    @unique
  source        String?   // "blog", "homepage", "footer"
  subscribedAt  DateTime  @default(now())
  unsubscribedAt DateTime?
}
```

---

## 4. API Requirements

### Public API Routes (No Auth)

| Method | Route | Description | Request Body | Response |
|--------|-------|-------------|-------------|----------|
| `GET` | `/api/blog` | List published posts | Query: `page`, `limit`, `category` | `{ posts: BlogPost[], total: number }` |
| `GET` | `/api/blog/[slug]` | Single post | — | `BlogPost` |
| `POST` | `/api/contact` | Submit contact form | `{ name, email, company?, subject?, message }` | `{ success: boolean }` |
| `POST` | `/api/newsletter` | Subscribe to newsletter | `{ email, source? }` | `{ success: boolean }` |

### Authenticated API Routes (Founder)

| Method | Route | Description | Request Body | Response |
|--------|-------|-------------|-------------|----------|
| `GET` | `/api/applications` | List user's applications | — | `Application[]` |
| `POST` | `/api/applications` | Create new application | `ApplicationStep1Data` | `Application` |
| `PATCH` | `/api/applications/[id]` | Update application (any step) | `Partial<Application>` | `Application` |
| `POST` | `/api/applications/[id]/submit` | Submit application | — | `Application` |
| `GET` | `/api/ventures` | List user's ventures | — | `Venture[]` |
| `GET` | `/api/ventures/[id]` | Venture detail | — | `Venture` with milestones |
| `GET` | `/api/ventures/[id]/artifacts` | List Osh artifacts | Query: `type?` | `OshArtifact[]` |
| `POST` | `/api/osh/generate` | Trigger Osh generation | `{ ventureId, type: ArtifactType }` | `OshArtifact` |
| `GET` | `/api/osh/artifacts/[id]` | Get artifact detail | — | `OshArtifact` |
| `GET` | `/api/user/profile` | Get founder profile | — | `FounderProfile` |
| `PATCH` | `/api/user/profile` | Update founder profile | `Partial<FounderProfile>` | `FounderProfile` |

### Admin API Routes

| Method | Route | Description | Request Body | Response |
|--------|-------|-------------|-------------|----------|
| `GET` | `/api/admin/applications` | All applications | Query: `status`, `page`, `limit` | `{ applications[], total }` |
| `PATCH` | `/api/admin/applications/[id]` | Update status / notes | `{ status?, reviewerNotes? }` | `Application` |
| `GET` | `/api/admin/users` | All users | Query: `role`, `page`, `limit` | `{ users[], total }` |
| `PATCH` | `/api/admin/users/[id]` | Update user role | `{ role }` | `User` |
| `POST` | `/api/admin/blog` | Create blog post | `BlogPostData` | `BlogPost` |
| `PATCH` | `/api/admin/blog/[id]` | Update blog post | `Partial<BlogPost>` | `BlogPost` |
| `DELETE` | `/api/admin/blog/[id]` | Delete blog post | — | `{ success }` |
| `GET` | `/api/admin/contacts` | List contact submissions | Query: `read`, `page` | `ContactSubmission[]` |
| `GET` | `/api/admin/analytics` | Dashboard analytics | Query: `range` | `AnalyticsSummary` |

### Auth Routes (Auth.js managed)

| Route | Description |
|-------|-------------|
| `POST /api/auth/signin` | Credential / OAuth sign-in |
| `POST /api/auth/signup` | Registration (custom) |
| `GET /api/auth/session` | Current session |
| `POST /api/auth/signout` | Sign out |
| `GET /api/auth/verify` | Email verification callback |

### Webhook Routes

| Route | Source | Purpose |
|-------|--------|---------|
| `POST /api/webhooks/stripe` | Stripe | Payment events (future) |
| `POST /api/webhooks/resend` | Resend | Email delivery status |

### Validation (Zod Schemas)

All request bodies validated with Zod schemas. Shared between client (React Hook Form) and server.

```typescript
// Example: Contact form schema
const contactSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  company: z.string().max(100).optional(),
  subject: z.string().max(200).optional(),
  message: z.string().min(10).max(5000),
});

// Example: Application Step 2
const applicationStep2Schema = z.object({
  ventureName: z.string().min(2).max(100),
  ventureStage: z.enum(["IDEA", "MVP", "EARLY_REVENUE", "GROWTH"]),
  ventureSector: z.string().min(2),
  problemStatement: z.string().min(50).max(2000),
  solutionDescription: z.string().min(50).max(2000),
  targetMarket: z.string().min(20).max(1000),
  competitiveEdge: z.string().max(1000).optional(),
});
```

---

## 5. Component Inventory

### Layout Components (4)

| # | Component | Location | Description |
|---|-----------|----------|-------------|
| 1 | `RootLayout` | `src/app/layout.tsx` | HTML shell, fonts, providers, analytics |
| 2 | `SiteHeader` | `src/components/layout/site-header.tsx` | Sticky nav, logo, links, auth CTA, mobile menu |
| 3 | `SiteFooter` | `src/components/layout/site-footer.tsx` | Links, newsletter, socials, legal |
| 4 | `DashboardShell` | `src/components/layout/dashboard-shell.tsx` | Sidebar + main area for authenticated pages |

### Navigation Components (3)

| # | Component | Location | Description |
|---|-----------|----------|-------------|
| 5 | `MainNav` | `src/components/nav/main-nav.tsx` | Desktop navigation links with dropdowns |
| 6 | `MobileNav` | `src/components/nav/mobile-nav.tsx` | Sheet-based mobile navigation |
| 7 | `DashboardNav` | `src/components/nav/dashboard-nav.tsx` | Sidebar navigation for dashboard |

### Homepage Sections (7)

| # | Component | Location | Description |
|---|-----------|----------|-------------|
| 8 | `HeroSection` | `src/components/sections/hero.tsx` | Main headline, subtext, CTA, ambient animation |
| 9 | `WhyStarBetaSection` | `src/components/sections/why-starbeta.tsx` | Value prop grid with icons |
| 10 | `InfrastructureSection` | `src/components/sections/infrastructure.tsx` | Stats (200M users, 150B txns) with counters |
| 11 | `OshPlatformSection` | `src/components/sections/osh-platform.tsx` | Platform features with visual diagram |
| 12 | `WhoWeWorkWithSection` | `src/components/sections/who-we-work-with.tsx` | Founder criteria cards |
| 13 | `ClosingSection` | `src/components/sections/closing.tsx` | Final CTA with bold typography |
| 14 | `LogoTicker` | `src/components/sections/logo-ticker.tsx` | Scrolling partner/tech logos (social proof) |

### UI Primitives — shadcn/ui (10)

| # | Component | Source | Usage |
|---|-----------|--------|-------|
| 15 | `Button` | shadcn/ui | CTAs, form submits, nav actions |
| 16 | `Card` | shadcn/ui | Feature cards, venture cards, stat cards |
| 17 | `Dialog` | shadcn/ui | Confirmations, previews |
| 18 | `Sheet` | shadcn/ui | Mobile nav, side panels |
| 19 | `Input` | shadcn/ui | Text inputs in all forms |
| 20 | `Textarea` | shadcn/ui | Long-form text (application, contact) |
| 21 | `Select` | shadcn/ui | Dropdowns (stage, sector, category) |
| 22 | `Badge` | shadcn/ui | Status labels (application, venture) |
| 23 | `Tabs` | shadcn/ui | Dashboard sections, platform features |
| 24 | `Avatar` | shadcn/ui | User avatars, author photos |

### Application Flow Components (4)

| # | Component | Location | Description |
|---|-----------|----------|-------------|
| 25 | `ApplicationStepper` | `src/components/apply/stepper.tsx` | Step progress indicator (1-2-3) |
| 26 | `FounderProfileForm` | `src/components/apply/founder-form.tsx` | Step 1 form with RHF + Zod |
| 27 | `VentureDetailsForm` | `src/components/apply/venture-form.tsx` | Step 2 form with RHF + Zod |
| 28 | `PitchUploadForm` | `src/components/apply/pitch-form.tsx` | Step 3 form with file upload |

### Dashboard Components (5)

| # | Component | Location | Description |
|---|-----------|----------|-------------|
| 29 | `ApplicationStatusCard` | `src/components/dashboard/app-status.tsx` | Visual status timeline |
| 30 | `VentureCard` | `src/components/dashboard/venture-card.tsx` | Venture summary with progress |
| 31 | `MilestoneTimeline` | `src/components/dashboard/milestones.tsx` | Ordered milestone checklist |
| 32 | `OshArtifactViewer` | `src/components/dashboard/artifact-viewer.tsx` | Rendered artifact with export |
| 33 | `StatsOverview` | `src/components/dashboard/stats-overview.tsx` | Key metrics grid |

### Blog Components (3)

| # | Component | Location | Description |
|---|-----------|----------|-------------|
| 34 | `BlogCard` | `src/components/blog/blog-card.tsx` | Post preview card with image |
| 35 | `BlogContent` | `src/components/blog/blog-content.tsx` | MDX renderer with prose styles |
| 36 | `CategoryFilter` | `src/components/blog/category-filter.tsx` | Pill-based category selector |

### Shared Components (4)

| # | Component | Location | Description |
|---|-----------|----------|-------------|
| 37 | `AnimatedCounter` | `src/components/shared/animated-counter.tsx` | Number counter with scroll trigger |
| 38 | `SectionHeading` | `src/components/shared/section-heading.tsx` | Consistent section title + subtitle |
| 39 | `NewsletterForm` | `src/components/shared/newsletter-form.tsx` | Inline email capture form |
| 40 | `LoadingSpinner` | `src/components/shared/loading-spinner.tsx` | Consistent loading state |

**Total: 40 components**

---

## 6. Page Templates

### Homepage (`/`)

```
┌─────────────────────────────────────────────┐
│  ██ StarBeta          About Platform Blog   │  ← SiteHeader (sticky, transparent → solid)
│                              [Apply Now ▸]  │
├─────────────────────────────────────────────┤
│                                             │
│    Helping to Build the Next Generation     │  ← HeroSection
│          of AI Companies                    │     - Oversized headline (Inter/Cabinet)
│                                             │     - Gradient text accent
│    StarBeta is a venture accelerator...     │     - Subtle particle/grid animation bg
│                                             │
│    [Apply Now ▸]    [Learn More ↓]          │     - Dual CTAs
│                                             │
├─────────────────────────────────────────────┤
│                                             │
│    From Idea to Scalable Company. Fast.     │  ← WhyStarBetaSection
│                                             │     - 2x2 grid of icon + title + text
│    ┌──────────┐  ┌──────────┐              │
│    │ ⚙ Tech   │  │ 🎯 Strat │              │     Cards:
│    │ Arch.    │  │ Design   │              │     1. Elite technical architecture
│    └──────────┘  └──────────┘              │     2. Strategic venture design
│    ┌──────────┐  ┌──────────┐              │     3. Business development expertise
│    │ 📈 BizDev│  │ 💰 Capital│              │     4. Capital and advisory support
│    └──────────┘  └──────────┘              │
│                                             │
├─────────────────────────────────────────────┤
│                                             │
│    Built on Systems Already Operating       │  ← InfrastructureSection
│    at Global Scale                          │     - Dark background panel
│                                             │     - Animated counters on scroll
│    ┌─────────┐  ┌─────────┐  ┌──────────┐ │
│    │  200M+  │  │  150B+  │  │ Multiple │ │
│    │  Users  │  │  Txns   │  │ Products │ │
│    └─────────┘  └─────────┘  └──────────┘ │
│                                             │
│    "Founders gain access to experience..."  │
│                                             │
├─────────────────────────────────────────────┤
│                                             │
│    From Concept to Deployment — Instantly    │  ← OshPlatformSection
│                                             │     - Left: text + bullet list
│    ┌─────────────────┬─────────────────┐   │     - Right: platform diagram/mockup
│    │                 │                 │   │     - Gradient border card
│    │  Text content   │  [Platform UI]  │   │
│    │  • Prod specs   │   screenshot    │   │
│    │  • Tech arch    │   or diagram    │   │
│    │  • Roadmaps     │                 │   │
│    │  • Financial    │                 │   │
│    │  • GTM          │                 │   │
│    │                 │                 │   │
│    └─────────────────┴─────────────────┘   │
│                                             │
├─────────────────────────────────────────────┤
│                                             │
│    We partner with exceptional              │  ← WhoWeWorkWithSection
│    AI-native entrepreneurs who:             │     - 3 vertical cards with check marks
│                                             │
│    ┌──────────┐ ┌──────────┐ ┌──────────┐ │
│    │ ✓ Break- │ │ ✓ Clear  │ │ ✓ Global │ │
│    │  through │ │  Market  │ │  Scale   │ │
│    │  Ideas   │ │  Needs   │ │  Ambition│ │
│    └──────────┘ └──────────┘ └──────────┘ │
│                                             │
│    [Apply Now ▸]                            │
│                                             │
├─────────────────────────────────────────────┤
│                                             │
│    Extraordinary Companies Don't            │  ← ClosingSection
│    Happen by Accident.                      │     - Full-width dark section
│                                             │     - Large serif quote typography
│    They are designed.                       │     - Centered layout
│                                             │
│    StarBeta.ai                              │
│    Where AI ventures are architected        │
│    for scale.                               │
│                                             │
│    [Apply Now ▸]                            │
│                                             │
├─────────────────────────────────────────────┤
│  ██ StarBeta                                │  ← SiteFooter
│  About · Platform · Blog · Contact          │     - 4-column link grid
│  Privacy · Terms                            │     - Newsletter signup
│  Newsletter: [email     ] [Subscribe]       │     - Social icons
│  © 2026 StarBeta                            │     - Copyright
└─────────────────────────────────────────────┘
```

### Application Flow (`/apply/step-1` through `step-3`)

```
┌─────────────────────────────────────────────┐
│  ██ StarBeta                    [Sign Out]  │
├─────────────────────────────────────────────┤
│                                             │
│    Apply to StarBeta                        │
│                                             │
│    ●───────────○───────────○                │  ← ApplicationStepper
│    Profile     Venture     Pitch            │
│                                             │
│    ┌───────────────────────────────────┐    │
│    │                                   │    │
│    │  Your Background                  │    │  ← Form card (changes per step)
│    │                                   │    │
│    │  Full Name    [________________]  │    │
│    │  Bio          [________________]  │    │
│    │               [________________]  │    │
│    │  LinkedIn     [________________]  │    │
│    │  Expertise    [tag] [tag] [+]     │    │
│    │                                   │    │
│    │          [Back]  [Continue ▸]     │    │
│    │                                   │    │
│    └───────────────────────────────────┘    │
│                                             │
│    Your data is saved automatically.        │
│                                             │
└─────────────────────────────────────────────┘
```

### Dashboard (`/dashboard`)

```
┌─────────────────────────────────────────────┐
│  ██ StarBeta                  🔔  👤 Jane   │
├──────────┬──────────────────────────────────┤
│          │                                  │
│  📊 Home │  Welcome back, Jane              │
│  📋 Apps │                                  │
│  🚀 Vent │  ┌──────┐ ┌──────┐ ┌──────┐    │  ← StatsOverview
│  ⚡ Osh  │  │ 1    │ │ 2    │ │ 5    │    │
│  ⚙ Set  │  │ Active│ │ Artif│ │ Miles│    │
│          │  └──────┘ └──────┘ └──────┘    │
│          │                                  │
│          │  Your Applications               │
│          │  ┌──────────────────────────┐    │  ← ApplicationStatusCard
│          │  │ AI Health — Under Review │    │
│          │  │ ●──●──◐──○──○           │    │
│          │  └──────────────────────────┘    │
│          │                                  │
│          │  Your Ventures                   │
│          │  ┌────────────┐ ┌────────────┐  │  ← VentureCard grid
│          │  │ VentureAI  │ │ DataFlow   │  │
│          │  │ Incubating │ │ Active     │  │
│          │  │ 3/7 miles  │ │ 5/5 miles  │  │
│          │  └────────────┘ └────────────┘  │
│          │                                  │
└──────────┴──────────────────────────────────┘
```

### Blog (`/blog` + `/blog/[slug]`)

```
/blog
┌─────────────────────────────────────────────┐
│  ██ StarBeta          About Platform Blog   │
├─────────────────────────────────────────────┤
│                                             │
│    Insights                                 │
│    [All] [AI] [Venture] [Engineering]       │  ← CategoryFilter
│                                             │
│    ┌──────────────────────────────────┐     │  ← Featured BlogCard (large)
│    │  ████████████████████████████    │     │
│    │  The Future of AI Incubation    │     │
│    │  March 10, 2026 · 8 min read    │     │
│    └──────────────────────────────────┘     │
│                                             │
│    ┌──────────┐ ┌──────────┐ ┌──────────┐ │  ← BlogCard grid
│    │ ████████ │ │ ████████ │ │ ████████ │ │
│    │ Title    │ │ Title    │ │ Title    │ │
│    │ Date     │ │ Date     │ │ Date     │ │
│    └──────────┘ └──────────┘ └──────────┘ │
│                                             │
│    [Load More]                              │
│                                             │
└─────────────────────────────────────────────┘

/blog/[slug]
┌─────────────────────────────────────────────┐
│  ██ StarBeta          About Platform Blog   │
├─────────────────────────────────────────────┤
│                                             │
│  ← Back to Insights                         │
│                                             │
│    ████████████████████████████████████      │  ← Cover image
│                                             │
│    The Future of AI Incubation              │
│    By Sarah Chen · March 10, 2026           │
│    [AI] [Venture Building]                  │
│                                             │
│    ─────────────────────────────────        │
│    Article content rendered as MDX           │  ← BlogContent (prose)
│    with proper typography, code blocks,      │
│    images, and embedded CTAs.                │
│    ─────────────────────────────────        │
│                                             │
│    ┌──────────────────────────────────┐     │
│    │  Ready to build your AI venture? │     │  ← Inline CTA card
│    │  [Apply to StarBeta ▸]           │     │
│    └──────────────────────────────────┘     │
│                                             │
└─────────────────────────────────────────────┘
```

---

## 7. Tech Stack

### Core Framework

| Layer | Technology | Version | Rationale |
|-------|-----------|---------|-----------|
| Framework | **Next.js** (App Router) | 16.x | RSC, streaming, ISR, middleware, Vercel-native |
| Language | **TypeScript** | 5.x | Type safety across stack |
| Styling | **Tailwind CSS** | 4.x | Utility-first, design tokens, JIT |
| Components | **shadcn/ui** | latest | Accessible primitives, fully customizable |
| Animations | **Framer Motion** | 12.x | Scroll-triggered, layout animations |

### Data Layer

| Layer | Technology | Rationale |
|-------|-----------|-----------|
| ORM | **Prisma** | Type-safe queries, migrations, studio |
| Database | **PostgreSQL** (Neon / Supabase) | Relational data, JSONB for artifacts |
| Cache | **Vercel KV** (Redis) | Session cache, rate limiting |
| File Storage | **Vercel Blob** or **S3** | Pitch decks, generated PDFs |

### Authentication

| Layer | Technology | Rationale |
|-------|-----------|-----------|
| Auth | **Auth.js v5** (Next-Auth) | OAuth + credentials, session management |
| Providers | Google, GitHub, Email magic link | Founder-friendly auth methods |

### Forms & Validation

| Layer | Technology | Rationale |
|-------|-----------|-----------|
| Forms | **React Hook Form** | Performant, uncontrolled components |
| Validation | **Zod** | Shared client/server schemas |

### Observability

| Layer | Technology | Rationale |
|-------|-----------|-----------|
| Analytics | **PostHog** | Product analytics, funnels, feature flags |
| Error tracking | **Sentry** | Error capture, performance monitoring |
| Logging | **Vercel Logs** + structured logging | Centralized log aggregation |

### Email

| Layer | Technology | Rationale |
|-------|-----------|-----------|
| Transactional | **Resend** | Developer-friendly, React Email templates |
| Templates | **React Email** | JSX email templates |

### Infrastructure

| Layer | Technology | Rationale |
|-------|-----------|-----------|
| Hosting | **Vercel** | Edge network, preview deployments, DX |
| CI/CD | **Vercel Git Integration** | Auto-deploy on push |
| DNS | **Vercel Domains** | starbeta.ai |

### Development Tools

| Tool | Purpose |
|------|---------|
| ESLint + Prettier | Code quality |
| Husky + lint-staged | Pre-commit hooks |
| Vitest + Testing Library | Unit + integration tests |
| Playwright | E2E tests |
| Storybook | Component development |

---

## 8. Performance Budgets

### Core Web Vitals Targets

| Metric | Target | Threshold |
|--------|--------|-----------|
| **LCP** (Largest Contentful Paint) | < 1.5s | < 2.5s (P75) |
| **INP** (Interaction to Next Paint) | < 100ms | < 200ms (P75) |
| **CLS** (Cumulative Layout Shift) | < 0.05 | < 0.1 (P75) |
| **FCP** (First Contentful Paint) | < 1.0s | < 1.8s |
| **TTFB** (Time to First Byte) | < 200ms | < 600ms |

### Bundle Size Budgets

| Asset | Budget | Notes |
|-------|--------|-------|
| Initial JS (compressed) | < 90 KB | Framework + critical path only |
| Per-route JS | < 50 KB | Code-split per page |
| Total CSS | < 30 KB | Tailwind purged |
| Hero image (LCP) | < 100 KB | WebP/AVIF, responsive `srcset` |
| Total page weight (homepage) | < 500 KB | All assets, compressed |
| Web fonts | < 60 KB | 2 weights max, `font-display: swap` |

### Runtime Performance

| Metric | Budget |
|--------|--------|
| Lighthouse Performance score | ≥ 95 |
| Lighthouse Accessibility score | ≥ 95 |
| Lighthouse SEO score | 100 |
| Server response time (API routes) | < 100ms (P95) |
| Database query time | < 50ms (P95) |
| ISR revalidation (blog) | 60 seconds |

### Optimization Strategies

1. **Static Generation** — Homepage, About, Platform, Legal pages fully static (ISR)
2. **Streaming SSR** — Dashboard pages use React Suspense + streaming
3. **Image Optimization** — `next/image` with AVIF/WebP, blur placeholders
4. **Font Optimization** — `next/font` with Inter/Cabinet Grotesk, subset, preload
5. **Code Splitting** — Route-based splitting + dynamic imports for heavy components (e.g., Framer Motion)
6. **Edge Middleware** — Auth checks and redirects at the edge
7. **Prefetching** — `<Link prefetch>` for likely navigation paths
8. **CDN Caching** — Static assets cached at Vercel Edge, `s-maxage` headers on API

---

## 9. SEO Structure

### Metadata Strategy

```typescript
// src/app/layout.tsx — Global defaults
export const metadata: Metadata = {
  metadataBase: new URL("https://starbeta.ai"),
  title: {
    default: "StarBeta — AI Venture Accelerator",
    template: "%s | StarBeta",
  },
  description:
    "StarBeta is a venture accelerator where breakthrough AI ideas become globally scalable companies. Backed by R&D serving 200M+ users.",
  keywords: [
    "AI accelerator",
    "AI venture builder",
    "AI incubator",
    "startup accelerator",
    "AI company builder",
    "venture studio",
  ],
  authors: [{ name: "StarBeta" }],
  creator: "StarBeta",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://starbeta.ai",
    siteName: "StarBeta",
    title: "StarBeta — AI Venture Accelerator",
    description: "Where breakthrough AI ideas become globally scalable companies.",
    images: [
      {
        url: "/og-image.png",    // 1200x630
        width: 1200,
        height: 630,
        alt: "StarBeta — AI Venture Accelerator",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "StarBeta — AI Venture Accelerator",
    description: "Where breakthrough AI ideas become globally scalable companies.",
    images: ["/og-image.png"],
    creator: "@starbeta",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};
```

### Per-Page SEO

| Page | Title | Description | Priority |
|------|-------|-------------|----------|
| `/` | StarBeta — AI Venture Accelerator | Where breakthrough AI ideas become globally scalable companies. Backed by R&D serving 200M+ users. | 1.0 |
| `/about` | About | %s | Learn about StarBeta's mission, team, and the infrastructure behind AI venture building. | 0.9 |
| `/about/team` | Our Team | %s | Meet the leadership and advisors powering StarBeta's AI venture platform. | 0.7 |
| `/platform` | The Osh Platform | %s | From concept to deployment instantly. Osh is the AI venture design platform by StarBeta. | 0.9 |
| `/platform/features` | Platform Features | %s | Product specs, technical architecture, roadmaps, financial models — all generated by Osh. | 0.8 |
| `/founders/program` | Accelerator Program | %s | Join StarBeta's accelerator. Elite architecture, strategic design, and capital for AI founders. | 0.9 |
| `/founders/faq` | FAQ | %s | Common questions about applying, the program, equity, and what StarBeta provides. | 0.6 |
| `/apply` | Apply to StarBeta | %s | Submit your AI venture idea. We partner with exceptional founders building globally. | 0.8 |
| `/blog` | Insights | %s | Articles on AI venture building, technical architecture, and scaling startups. | 0.8 |
| `/blog/[slug]` | {Post Title} | %s | {Post excerpt} | 0.7 |
| `/contact` | Contact | %s | Get in touch with the StarBeta team. | 0.5 |

### Structured Data (JSON-LD)

```typescript
// Homepage — Organization
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "StarBeta",
  "url": "https://starbeta.ai",
  "logo": "https://starbeta.ai/logo.png",
  "description": "AI Venture Accelerator",
  "sameAs": [
    "https://twitter.com/starbeta",
    "https://linkedin.com/company/starbeta"
  ],
  "foundingDate": "2026"
}

// Blog posts — Article
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "{title}",
  "description": "{excerpt}",
  "image": "{coverImage}",
  "datePublished": "{publishedAt}",
  "dateModified": "{updatedAt}",
  "author": {
    "@type": "Person",
    "name": "{authorName}"
  },
  "publisher": {
    "@type": "Organization",
    "name": "StarBeta",
    "logo": { "@type": "ImageObject", "url": "https://starbeta.ai/logo.png" }
  }
}

// FAQ page — FAQPage
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "{question}",
      "acceptedAnswer": { "@type": "Answer", "text": "{answer}" }
    }
  ]
}
```

### Technical SEO

| Item | Implementation |
|------|---------------|
| `sitemap.xml` | Auto-generated via `src/app/sitemap.ts` (Next.js native) |
| `robots.txt` | `src/app/robots.ts` — allow all, disallow `/dashboard`, `/admin`, `/api` |
| Canonical URLs | Auto via `metadataBase` + relative paths |
| Open Graph images | Static `/og-image.png` + dynamic via `src/app/api/og/route.tsx` (Vercel OG) |
| Alternate hreflang | Future: `en`, `fr`, `de` when i18n added |
| Pagination | Blog uses `?page=N` with `rel="next"` / `rel="prev"` |
| 404 page | Custom `src/app/not-found.tsx` with suggested links |
| Redirects | `next.config.ts` redirects for moved/legacy URLs |
| Trailing slashes | Disabled (consistent canonical) |

### URL Structure Conventions

- All lowercase, hyphenated slugs
- No trailing slashes
- Blog: `/blog/{slug}` (not `/blog/posts/{slug}`)
- Categories: `/blog/category/{slug}`
- No date-based URLs (evergreen content)

---

## Appendix A: Design Tokens (Tailwind)

```typescript
// tailwind.config.ts — key tokens
{
  colors: {
    brand: {
      50:  "#f0f4ff",
      100: "#dbe4ff",
      200: "#bac8ff",
      300: "#91a7ff",
      400: "#748ffc",
      500: "#5c7cfa",  // primary
      600: "#4c6ef5",
      700: "#4263eb",
      800: "#3b5bdb",
      900: "#364fc7",
      950: "#1e3a8a",
    },
    surface: {
      DEFAULT: "#ffffff",
      muted:   "#f8fafc",
      subtle:  "#f1f5f9",
      dark:    "#0f172a",
    },
    text: {
      DEFAULT:   "#0f172a",
      secondary: "#475569",
      muted:     "#94a3b8",
      inverse:   "#f8fafc",
    }
  },
  fontFamily: {
    sans: ["var(--font-inter)", "system-ui", "sans-serif"],
    display: ["var(--font-cabinet)", "var(--font-inter)", "sans-serif"],
  },
  fontSize: {
    "display-xl": ["4.5rem",  { lineHeight: "1.1", letterSpacing: "-0.02em" }],
    "display-lg": ["3.75rem", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
    "display-md": ["3rem",    { lineHeight: "1.15", letterSpacing: "-0.01em" }],
    "display-sm": ["2.25rem", { lineHeight: "1.2" }],
  }
}
```

## Appendix B: Environment Variables

```bash
# Database
DATABASE_URL="postgresql://..."
DIRECT_URL="postgresql://..."          # For Prisma migrations (non-pooled)

# Auth
AUTH_SECRET="..."                       # openssl rand -base64 32
AUTH_GOOGLE_ID="..."
AUTH_GOOGLE_SECRET="..."
AUTH_GITHUB_ID="..."
AUTH_GITHUB_SECRET="..."

# Email
RESEND_API_KEY="..."

# Storage
BLOB_READ_WRITE_TOKEN="..."            # Vercel Blob

# Analytics
NEXT_PUBLIC_POSTHOG_KEY="..."
NEXT_PUBLIC_POSTHOG_HOST="https://us.i.posthog.com"

# Error Tracking
NEXT_PUBLIC_SENTRY_DSN="..."
SENTRY_AUTH_TOKEN="..."
SENTRY_ORG="starbeta"
SENTRY_PROJECT="starbeta-web"

# Cache
KV_URL="..."                           # Vercel KV
KV_REST_API_URL="..."
KV_REST_API_TOKEN="..."
KV_REST_API_READ_ONLY_TOKEN="..."

# App
NEXT_PUBLIC_APP_URL="https://starbeta.ai"
```

---

*End of specification. Ready for implementation.*
