-- Kolash Construction Group — PostgreSQL / Supabase Initial Schema
-- Supports bilingual English (en) & Amharic (am) content, RLS security, and Admin CMS.

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. Roles & Permissions
CREATE TABLE IF NOT EXISTS public.roles_permissions (
  role_name TEXT PRIMARY KEY CHECK (role_name IN ('super_admin', 'admin', 'editor', 'viewer')),
  permissions JSONB NOT NULL DEFAULT '[]'::jsonb,
  description TEXT NOT NULL DEFAULT ''
);

INSERT INTO public.roles_permissions (role_name, permissions, description) VALUES
  ('super_admin', '["*"]', 'Full administrative access including users, settings, and content'),
  ('admin', '["projects", "services", "employees", "partners", "news", "inquiries", "media", "translations", "settings"]', 'Full CMS and inquiry management'),
  ('editor', '["projects", "services", "employees", "partners", "news", "media", "translations"]', 'Editorial content management'),
  ('viewer', '["read_dashboard"]', 'Read-only administrative view')
ON CONFLICT (role_name) DO NOTHING;

-- 2. User Profiles (linked to Supabase auth.users)
CREATE TABLE IF NOT EXISTS public.user_profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT NOT NULL DEFAULT 'Administrator',
  role TEXT NOT NULL DEFAULT 'viewer' REFERENCES public.roles_permissions(role_name),
  is_active BOOLEAN NOT NULL DEFAULT true,
  last_sign_in TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Helper function for RLS authorization checks
CREATE OR REPLACE FUNCTION public.is_kolash_staff()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_profiles
    WHERE id = auth.uid()
      AND is_active = true
      AND role IN ('super_admin', 'admin', 'editor')
  );
$$;

CREATE OR REPLACE FUNCTION public.is_kolash_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_profiles
    WHERE id = auth.uid()
      AND is_active = true
      AND role IN ('super_admin', 'admin')
  );
$$;

-- 3. Company Settings
CREATE TABLE IF NOT EXISTS public.company_settings (
  id TEXT PRIMARY KEY DEFAULT 'default',
  company_name_en TEXT NOT NULL DEFAULT 'KOLASH CONSTRUCTION GROUP',
  company_name_am TEXT NOT NULL DEFAULT 'ኮላሽ ኮንስትራክሽን ግሩፕ',
  brand_title_en TEXT NOT NULL DEFAULT 'KOLASH',
  brand_title_am TEXT NOT NULL DEFAULT 'ኮላሽ',
  brand_subtitle_en TEXT NOT NULL DEFAULT 'CONSTRUCTION GROUP',
  brand_subtitle_am TEXT NOT NULL DEFAULT 'ኮንስትራክሽን ግሩፕ',
  logo_url TEXT,
  logo_display_mode TEXT NOT NULL DEFAULT 'symbol_and_text' CHECK (logo_display_mode IN ('symbol_and_text', 'image_only')),
  favicon_url TEXT,
  slogan_en TEXT NOT NULL DEFAULT 'Engineering Excellence. Built on Trust.',
  slogan_am TEXT NOT NULL DEFAULT 'የምህንድስና ብቃት። በእምነት የተገነባ።',
  hero_eyebrow_en TEXT NOT NULL DEFAULT 'ENGINEERING • DESIGN • CONSULTANCY',
  hero_eyebrow_am TEXT NOT NULL DEFAULT 'ምህንድስና • ዲዛይን • ማማከር',
  hero_title_line1_en TEXT NOT NULL DEFAULT 'Engineering Excellence.',
  hero_title_line2_en TEXT NOT NULL DEFAULT 'Built on Trust.',
  hero_title_line1_am TEXT NOT NULL DEFAULT 'የምህንድስና ብቃት።',
  hero_title_line2_am TEXT NOT NULL DEFAULT 'በእምነት የተገነባ።',
  hero_description_en TEXT NOT NULL DEFAULT '',
  hero_description_am TEXT NOT NULL DEFAULT '',
  hero_image_url TEXT NOT NULL DEFAULT '/images/hero-building.jpg',
  about_title_en TEXT NOT NULL DEFAULT '',
  about_title_am TEXT NOT NULL DEFAULT '',
  about_description_en TEXT NOT NULL DEFAULT '',
  about_description_am TEXT NOT NULL DEFAULT '',
  about_image_url TEXT NOT NULL DEFAULT '/images/debre-birhan-skyline.jpg',
  vision_en TEXT NOT NULL DEFAULT '',
  vision_am TEXT NOT NULL DEFAULT '',
  mission_en TEXT NOT NULL DEFAULT '',
  mission_am TEXT NOT NULL DEFAULT '',
  cta_heading_en TEXT NOT NULL DEFAULT 'Let''s build something meaningful together.',
  cta_heading_am TEXT NOT NULL DEFAULT 'ትርጉም ያለው ግንባታ በጋራ እንገንባ።',
  cta_subtitle_en TEXT NOT NULL DEFAULT '',
  cta_subtitle_am TEXT NOT NULL DEFAULT '',
  cta_button_en TEXT NOT NULL DEFAULT 'Contact Us',
  cta_button_am TEXT NOT NULL DEFAULT 'ያግኙን',
  footer_rights_en TEXT NOT NULL DEFAULT 'All rights reserved.',
  footer_rights_am TEXT NOT NULL DEFAULT 'መብቱ በህግ የተጠበቀ ነው።',
  location_en TEXT NOT NULL DEFAULT 'Debre Birhan, Ethiopia',
  location_am TEXT NOT NULL DEFAULT 'ደብረ ብርሃን፣ ኢትዮጵያ',
  office_address_en TEXT NOT NULL DEFAULT '',
  office_address_am TEXT NOT NULL DEFAULT '',
  phone TEXT NOT NULL DEFAULT '',
  email TEXT NOT NULL DEFAULT '',
  working_hours_en TEXT NOT NULL DEFAULT '',
  working_hours_am TEXT NOT NULL DEFAULT '',
  facebook_url TEXT NOT NULL DEFAULT '',
  linkedin_url TEXT NOT NULL DEFAULT '',
  telegram_url TEXT NOT NULL DEFAULT '',
  youtube_url TEXT NOT NULL DEFAULT '',
  map_lat DOUBLE PRECISION NOT NULL DEFAULT 9.6795,
  map_lng DOUBLE PRECISION NOT NULL DEFAULT 39.5326,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 4. Services
CREATE TABLE IF NOT EXISTS public.services (
  id TEXT PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  icon_name TEXT NOT NULL DEFAULT 'Layers',
  title_en TEXT NOT NULL,
  title_am TEXT NOT NULL DEFAULT '',
  short_description_en TEXT NOT NULL,
  short_description_am TEXT NOT NULL DEFAULT '',
  full_description_en TEXT NOT NULL DEFAULT '',
  full_description_am TEXT NOT NULL DEFAULT '',
  scope_en JSONB NOT NULL DEFAULT '[]'::jsonb,
  scope_am JSONB NOT NULL DEFAULT '[]'::jsonb,
  benefits_en JSONB NOT NULL DEFAULT '[]'::jsonb,
  benefits_am JSONB NOT NULL DEFAULT '[]'::jsonb,
  image_url TEXT NOT NULL DEFAULT '/images/service-consultancy.jpg',
  sort_order INTEGER NOT NULL DEFAULT 1,
  is_published BOOLEAN NOT NULL DEFAULT true,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 5. Projects & Project Images
CREATE TABLE IF NOT EXISTS public.projects (
  id TEXT PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  title_en TEXT NOT NULL,
  title_am TEXT NOT NULL DEFAULT '',
  category_en TEXT NOT NULL DEFAULT 'Engineering Consultancy',
  category_am TEXT NOT NULL DEFAULT '',
  location_en TEXT NOT NULL DEFAULT 'Debre Birhan, Ethiopia',
  location_am TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'ongoing' CHECK (status IN ('completed', 'ongoing', 'archived')),
  summary_en TEXT NOT NULL DEFAULT '',
  summary_am TEXT NOT NULL DEFAULT '',
  description_en TEXT NOT NULL DEFAULT '',
  description_am TEXT NOT NULL DEFAULT '',
  scope_en JSONB NOT NULL DEFAULT '[]'::jsonb,
  scope_am JSONB NOT NULL DEFAULT '[]'::jsonb,
  related_service_slugs JSONB NOT NULL DEFAULT '[]'::jsonb,
  cover_image_url TEXT NOT NULL DEFAULT '/images/project-educational.jpg',
  is_featured BOOLEAN NOT NULL DEFAULT false,
  is_demo BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.project_images (
  id TEXT PRIMARY KEY,
  project_id TEXT NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
  image_url TEXT NOT NULL,
  caption_en TEXT NOT NULL DEFAULT '',
  caption_am TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 1
);

-- 6. Employees
CREATE TABLE IF NOT EXISTS public.employees (
  id TEXT PRIMARY KEY,
  full_name_en TEXT NOT NULL,
  full_name_am TEXT NOT NULL DEFAULT '',
  role_title_en TEXT NOT NULL,
  role_title_am TEXT NOT NULL DEFAULT '',
  department TEXT NOT NULL DEFAULT 'engineering' CHECK (department IN ('leadership', 'engineering', 'architecture', 'technical')),
  bio_en TEXT NOT NULL DEFAULT '',
  bio_am TEXT NOT NULL DEFAULT '',
  photo_url TEXT,
  sort_order INTEGER NOT NULL DEFAULT 1,
  is_published BOOLEAN NOT NULL DEFAULT true,
  is_placeholder BOOLEAN NOT NULL DEFAULT false,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 7. Partners
CREATE TABLE IF NOT EXISTS public.partners (
  id TEXT PRIMARY KEY,
  name_en TEXT NOT NULL,
  name_am TEXT NOT NULL DEFAULT '',
  category_en TEXT NOT NULL DEFAULT '',
  category_am TEXT NOT NULL DEFAULT '',
  description_en TEXT NOT NULL DEFAULT '',
  description_am TEXT NOT NULL DEFAULT '',
  logo_url TEXT,
  website_url TEXT NOT NULL DEFAULT '',
  is_verified BOOLEAN NOT NULL DEFAULT false,
  sort_order INTEGER NOT NULL DEFAULT 1,
  is_published BOOLEAN NOT NULL DEFAULT true,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 8. News & Articles
CREATE TABLE IF NOT EXISTS public.news_articles (
  id TEXT PRIMARY KEY,
  slug TEXT UNIQUE NOT NULL,
  title_en TEXT NOT NULL,
  title_am TEXT NOT NULL DEFAULT '',
  category_en TEXT NOT NULL DEFAULT 'Company Update',
  category_am TEXT NOT NULL DEFAULT '',
  excerpt_en TEXT NOT NULL DEFAULT '',
  excerpt_am TEXT NOT NULL DEFAULT '',
  content_en TEXT NOT NULL DEFAULT '',
  content_am TEXT NOT NULL DEFAULT '',
  cover_image_url TEXT NOT NULL DEFAULT '/images/news-infrastructure.jpg',
  published_at DATE NOT NULL DEFAULT CURRENT_DATE,
  is_published BOOLEAN NOT NULL DEFAULT true,
  is_demo BOOLEAN NOT NULL DEFAULT false,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 9. Client Inquiries
CREATE TABLE IF NOT EXISTS public.client_inquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL CHECK (char_length(full_name) >= 2),
  email TEXT NOT NULL CHECK (position('@' IN email) > 1),
  phone TEXT NOT NULL DEFAULT '',
  subject TEXT NOT NULL,
  service_slug TEXT NOT NULL DEFAULT 'general',
  message TEXT NOT NULL CHECK (char_length(message) >= 10),
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'in_progress', 'replied', 'archived')),
  notes TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 10. Media Assets, Translations & Activity Logs
CREATE TABLE IF NOT EXISTS public.media_assets (
  id TEXT PRIMARY KEY,
  file_name TEXT NOT NULL,
  url TEXT NOT NULL,
  mime_type TEXT NOT NULL,
  size_bytes INTEGER NOT NULL DEFAULT 0,
  alt_en TEXT NOT NULL DEFAULT '',
  alt_am TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL DEFAULT 'general',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.translations (
  key TEXT PRIMARY KEY,
  section TEXT NOT NULL DEFAULT 'General',
  en TEXT NOT NULL,
  am TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS public.activity_logs (
  id TEXT PRIMARY KEY,
  actor_email TEXT NOT NULL,
  action TEXT NOT NULL,
  entity_type TEXT NOT NULL,
  entity_label TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_projects_status ON public.projects(status);
CREATE INDEX IF NOT EXISTS idx_projects_featured ON public.projects(is_featured);
CREATE INDEX IF NOT EXISTS idx_project_images_project_id ON public.project_images(project_id);
CREATE INDEX IF NOT EXISTS idx_news_published ON public.news_articles(is_published, published_at DESC);
CREATE INDEX IF NOT EXISTS idx_inquiries_status ON public.client_inquiries(status, created_at DESC);

-- Enable Row Level Security on all tables
ALTER TABLE public.roles_permissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.company_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.project_images ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.employees ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.partners ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.news_articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.client_inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.media_assets ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.translations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.activity_logs ENABLE ROW LEVEL SECURITY;

-- Public Read Policies (only published non-sensitive corporate content)
CREATE POLICY "Public read company settings" ON public.company_settings FOR SELECT USING (true);
CREATE POLICY "Public read published services" ON public.services FOR SELECT USING (is_published = true);
CREATE POLICY "Public read active projects" ON public.projects FOR SELECT USING (status <> 'archived');
CREATE POLICY "Public read project images" ON public.project_images FOR SELECT USING (true);
CREATE POLICY "Public read published employees" ON public.employees FOR SELECT USING (is_published = true);
CREATE POLICY "Public read published partners" ON public.partners FOR SELECT USING (is_published = true);
CREATE POLICY "Public read published news" ON public.news_articles FOR SELECT USING (is_published = true);
CREATE POLICY "Public read translations" ON public.translations FOR SELECT USING (true);

-- Public Inquiry Submission (write-only for anonymous visitors; NO public SELECT)
CREATE POLICY "Public submit inquiry" ON public.client_inquiries FOR INSERT WITH CHECK (true);

-- Staff/Admin Write & Private Read Policies
CREATE POLICY "Staff manage services" ON public.services FOR ALL USING (public.is_kolash_staff());
CREATE POLICY "Staff manage projects" ON public.projects FOR ALL USING (public.is_kolash_staff());
CREATE POLICY "Staff manage project images" ON public.project_images FOR ALL USING (public.is_kolash_staff());
CREATE POLICY "Staff manage employees" ON public.employees FOR ALL USING (public.is_kolash_staff());
CREATE POLICY "Staff manage partners" ON public.partners FOR ALL USING (public.is_kolash_staff());
CREATE POLICY "Staff manage news" ON public.news_articles FOR ALL USING (public.is_kolash_staff());
CREATE POLICY "Staff manage media" ON public.media_assets FOR ALL USING (public.is_kolash_staff());
CREATE POLICY "Staff manage translations" ON public.translations FOR ALL USING (public.is_kolash_staff());
CREATE POLICY "Staff read activity" ON public.activity_logs FOR SELECT USING (public.is_kolash_staff());
CREATE POLICY "Staff insert activity" ON public.activity_logs FOR INSERT WITH CHECK (public.is_kolash_staff());
CREATE POLICY "Staff manage inquiries" ON public.client_inquiries FOR ALL USING (public.is_kolash_staff());

-- Admin-only Policies
CREATE POLICY "Admin manage settings" ON public.company_settings FOR ALL USING (public.is_kolash_admin());
CREATE POLICY "Admin manage users" ON public.user_profiles FOR ALL USING (public.is_kolash_admin());
CREATE POLICY "Staff read own profile" ON public.user_profiles FOR SELECT USING (id = auth.uid());
