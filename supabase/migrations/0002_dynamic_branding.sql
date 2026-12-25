-- Migration 0002: Dynamic branding, logo, images, vision/mission, CTA, and footer settings

ALTER TABLE public.company_settings
  ADD COLUMN IF NOT EXISTS brand_title_en TEXT NOT NULL DEFAULT 'KOLASH',
  ADD COLUMN IF NOT EXISTS brand_title_am TEXT NOT NULL DEFAULT 'ኮላሽ',
  ADD COLUMN IF NOT EXISTS brand_subtitle_en TEXT NOT NULL DEFAULT 'CONSTRUCTION GROUP',
  ADD COLUMN IF NOT EXISTS brand_subtitle_am TEXT NOT NULL DEFAULT 'ኮንስትራክሽን ግሩፕ',
  ADD COLUMN IF NOT EXISTS logo_url TEXT,
  ADD COLUMN IF NOT EXISTS logo_display_mode TEXT NOT NULL DEFAULT 'symbol_and_text',
  ADD COLUMN IF NOT EXISTS favicon_url TEXT,
  ADD COLUMN IF NOT EXISTS hero_image_url TEXT NOT NULL DEFAULT '/images/hero-building.jpg',
  ADD COLUMN IF NOT EXISTS about_image_url TEXT NOT NULL DEFAULT '/images/debre-birhan-skyline.jpg',
  ADD COLUMN IF NOT EXISTS vision_en TEXT NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS vision_am TEXT NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS mission_en TEXT NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS mission_am TEXT NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS cta_heading_en TEXT NOT NULL DEFAULT 'Let''s build something meaningful together.',
  ADD COLUMN IF NOT EXISTS cta_heading_am TEXT NOT NULL DEFAULT 'ትርጉም ያለው ግንባታ በጋራ እንገንባ።',
  ADD COLUMN IF NOT EXISTS cta_subtitle_en TEXT NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS cta_subtitle_am TEXT NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS cta_button_en TEXT NOT NULL DEFAULT 'Contact Us',
  ADD COLUMN IF NOT EXISTS cta_button_am TEXT NOT NULL DEFAULT 'ያግኙን',
  ADD COLUMN IF NOT EXISTS footer_rights_en TEXT NOT NULL DEFAULT 'All rights reserved.',
  ADD COLUMN IF NOT EXISTS footer_rights_am TEXT NOT NULL DEFAULT 'መብቱ በህግ የተጠበቀ ነው።';
