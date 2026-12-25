export type Locale = "en" | "am";

export type ProjectStatus = "completed" | "ongoing" | "archived";
export type InquiryStatus = "new" | "in_progress" | "replied" | "archived";
export type UserRole = "super_admin" | "admin" | "editor" | "viewer";

export type LogoDisplayMode = "symbol_and_text" | "image_only";

export interface CompanySettings {
  id: string;
  company_name_en: string;
  company_name_am: string;
  brand_title_en: string;
  brand_title_am: string;
  brand_subtitle_en: string;
  brand_subtitle_am: string;
  logo_url: string | null;
  logo_display_mode: LogoDisplayMode;
  favicon_url: string | null;
  slogan_en: string;
  slogan_am: string;
  hero_eyebrow_en: string;
  hero_eyebrow_am: string;
  hero_title_line1_en: string;
  hero_title_line2_en: string;
  hero_title_line1_am: string;
  hero_title_line2_am: string;
  hero_description_en: string;
  hero_description_am: string;
  hero_image_url: string;
  about_title_en: string;
  about_title_am: string;
  about_description_en: string;
  about_description_am: string;
  about_image_url: string;
  vision_en: string;
  vision_am: string;
  mission_en: string;
  mission_am: string;
  cta_heading_en: string;
  cta_heading_am: string;
  cta_subtitle_en: string;
  cta_subtitle_am: string;
  cta_button_en: string;
  cta_button_am: string;
  footer_rights_en: string;
  footer_rights_am: string;
  location_en: string;
  location_am: string;
  office_address_en: string;
  office_address_am: string;
  phone: string;
  email: string;
  working_hours_en: string;
  working_hours_am: string;
  facebook_url: string;
  linkedin_url: string;
  telegram_url: string;
  youtube_url: string;
  map_lat: number;
  map_lng: number;
  updated_at: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  icon_name: string;
  title_en: string;
  title_am: string;
  short_description_en: string;
  short_description_am: string;
  full_description_en: string;
  full_description_am: string;
  scope_en: string[];
  scope_am: string[];
  benefits_en: string[];
  benefits_am: string[];
  image_url: string;
  sort_order: number;
  is_published: boolean;
  updated_at: string;
}

export interface ProjectImage {
  id: string;
  project_id: string;
  image_url: string;
  caption_en: string;
  caption_am: string;
  sort_order: number;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title_en: string;
  title_am: string;
  category_en: string;
  category_am: string;
  location_en: string;
  location_am: string;
  status: ProjectStatus;
  summary_en: string;
  summary_am: string;
  description_en: string;
  description_am: string;
  scope_en: string[];
  scope_am: string[];
  related_service_slugs: string[];
  cover_image_url: string;
  images: ProjectImage[];
  is_featured: boolean;
  is_demo: boolean;
  created_at: string;
  updated_at: string;
}

export interface EmployeeItem {
  id: string;
  full_name_en: string;
  full_name_am: string;
  role_title_en: string;
  role_title_am: string;
  department: "leadership" | "engineering" | "architecture" | "technical";
  bio_en: string;
  bio_am: string;
  photo_url: string | null;
  sort_order: number;
  is_published: boolean;
  is_placeholder: boolean;
  updated_at: string;
}

export interface PartnerItem {
  id: string;
  name_en: string;
  name_am: string;
  category_en: string;
  category_am: string;
  description_en: string;
  description_am: string;
  logo_url: string | null;
  website_url: string;
  is_verified: boolean;
  sort_order: number;
  is_published: boolean;
  updated_at: string;
}

export interface NewsArticle {
  id: string;
  slug: string;
  title_en: string;
  title_am: string;
  category_en: string;
  category_am: string;
  excerpt_en: string;
  excerpt_am: string;
  content_en: string;
  content_am: string;
  cover_image_url: string;
  published_at: string;
  is_published: boolean;
  is_demo: boolean;
  updated_at: string;
}

export interface ClientInquiry {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  subject: string;
  service_slug: string;
  message: string;
  status: InquiryStatus;
  notes: string;
  created_at: string;
  updated_at: string;
}

export interface MediaAsset {
  id: string;
  file_name: string;
  url: string;
  mime_type: string;
  size_bytes: number;
  alt_en: string;
  alt_am: string;
  category: "projects" | "services" | "team" | "news" | "partners" | "general";
  created_at: string;
}

export interface AdminUserProfile {
  id: string;
  email: string;
  full_name: string;
  role: UserRole;
  is_active: boolean;
  last_sign_in: string | null;
  created_at: string;
}

export interface ActivityLog {
  id: string;
  actor_email: string;
  action: string;
  entity_type: string;
  entity_label: string;
  created_at: string;
}

export interface TranslationEntry {
  key: string;
  section: string;
  en: string;
  am: string;
}

export interface CmsStore {
  settings: CompanySettings;
  services: ServiceItem[];
  projects: ProjectItem[];
  employees: EmployeeItem[];
  partners: PartnerItem[];
  news: NewsArticle[];
  inquiries: ClientInquiry[];
  media: MediaAsset[];
  users: AdminUserProfile[];
  activities: ActivityLog[];
  translations: TranslationEntry[];
}
