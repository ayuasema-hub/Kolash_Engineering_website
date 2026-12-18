# KOLASH CONSTRUCTION GROUP — Corporate Website & Admin CMS

**"Engineering Excellence. Built on Trust."**  
Engineering consultancy based in **Debre Birhan, Ethiopia**.

---

## Key Features

- **Design-Fidelic Corporate Brand Identity**: Built with Deep Navy (`#172D3D`), Construction Gold (`#C69A55`), Warm White (`#F3F2ED`), Charcoal (`#343A40`), and Pure White (`#FFFFFF`), paired with `Manrope`, `Inter`, and `Noto Sans Ethiopic` typography and a custom geometric SVG `K` monogram.
- **Complete Multi-Route Website**:
  - `/` — Homepage (Hero, Discipline Strip, About Preview, 4 Core Services, Interactive Featured Projects, Team & Partners Showcase, Why Kolash, Latest News, CTA Banner)
  - `/about` — About Us (Who We Are, Foundation, Vision, Mission, Core Values, 4-Step Approach)
  - `/services` & `/services/[slug]` — Engineering Consultancy, Architectural Design, Structural Engineering, Construction Supervision
  - `/projects` & `/projects/[slug]` — Searchable & Filterable Portfolio (`All`, `Completed`, `Ongoing`) with clearly labeled demonstration placeholders until verified projects are added
  - `/team` — Department-filterable Team Directory with transparency safeguards
  - `/partners` — Collaborators & Strategic Partners with verified vs. placeholder slot badges
  - `/news` & `/news/[slug]` — Category-filterable News & Updates
  - `/contact` — Validated Inquiry Form, Debre Birhan location info, and embedded OpenStreetMap
- **Bilingual English (`EN`) & Amharic (`አማ`) Support**: Cookie-persisted locale switcher in the header & footer translating navigation, headings, service details, projects, team roles, forms, and footer seamlessly across routes.
- **Secure Admin Dashboard (`/admin` & `/admin/login`)**:
  - 11 CMS modules: Dashboard Overview, Projects, Services, Employees, Partners, News, Inquiries, Media Library, EN/አማ Content, Website Settings, Users & Roles.
  - Supports **Supabase Production Mode** (PostgreSQL + Supabase Auth + RLS + Storage) and **Local Development Showcase Mode** (`data/local-store.json` + signed HttpOnly dev session cookie) when Supabase credentials are not yet supplied.

---

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

- **Local Development Mode** (no Supabase required): Leave `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` blank.
  - Default dev admin login at `/admin/login`:
    - Email: `admin@kolash-dev.local` (or `DEV_ADMIN_EMAIL`)
    - Password: `KolashDev2026!` (or `DEV_ADMIN_PASSWORD`)
- **Production Supabase Mode**:
  1. Create a Supabase project.
  2. Run the SQL migration in `supabase/migrations/0001_initial_schema.sql` using the Supabase SQL Editor.
  3. Create a Storage bucket named `kolash-media` (public read, authenticated upload).
  4. Create an admin user in Supabase Authentication and insert a matching row into `public.user_profiles` with `role = 'super_admin'`.
  5. Set `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, and `NEXT_PUBLIC_SITE_URL` in `.env.local`.

### 3. Run Development Server

```bash
npm run dev
```

Visit `http://localhost:3000` for the public website and `http://localhost:3000/admin` for the CMS dashboard.

### 4. Typecheck, Lint & Production Build

```bash
npm run typecheck
npm run lint
npm run build
npm run start
```

---

## Truthfulness & Verified Company Information Checklist

Before deploying to production, update the following via `/admin` → **Website Settings** and CMS modules:
- Official company telephone number, email address, and street office address in Debre Birhan.
- Verified social media links (LinkedIn, Facebook, Telegram, YouTube).
- Real completed/ongoing Kolash project photography and records (replacing `Demo Showcase` entries).
- Confirmed employee portraits, names, and positions on `/team`.
- Confirmed partner logos and websites on `/partners`.
