import fs from "fs/promises";
import path from "path";
import crypto from "crypto";
import { initialSeedStore } from "@/data/seed";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import {
  createSupabaseServerClient,
  createSupabaseServiceClient,
} from "@/lib/supabase/server";
import type {
  ActivityLog,
  AdminUserProfile,
  ClientInquiry,
  CmsStore,
  CompanySettings,
  EmployeeItem,
  InquiryStatus,
  MediaAsset,
  NewsArticle,
  PartnerItem,
  ProjectItem,
  ServiceItem,
  TranslationEntry,
} from "@/types/database";

const LOCAL_STORE_PATH = path.join(process.cwd(), "data", "local-store.json");

async function ensureLocalStore(): Promise<CmsStore> {
  try {
    const raw = await fs.readFile(LOCAL_STORE_PATH, "utf8");
    const parsed = JSON.parse(raw) as CmsStore;
    return {
      ...parsed,
      settings: {
        ...initialSeedStore.settings,
        ...(parsed.settings || {}),
      },
    };
  } catch {
    await fs.mkdir(path.dirname(LOCAL_STORE_PATH), { recursive: true });
    await fs.writeFile(
      LOCAL_STORE_PATH,
      JSON.stringify(initialSeedStore, null, 2),
      "utf8"
    );
    return structuredClone(initialSeedStore);
  }
}

async function writeLocalStore(store: CmsStore): Promise<void> {
  await fs.mkdir(path.dirname(LOCAL_STORE_PATH), { recursive: true });
  await fs.writeFile(LOCAL_STORE_PATH, JSON.stringify(store, null, 2), "utf8");
}

function appendLocalActivity(
  store: CmsStore,
  actorEmail: string,
  action: string,
  entityType: string,
  entityLabel: string
) {
  const entry: ActivityLog = {
    id: `act-${crypto.randomUUID().slice(0, 8)}`,
    actor_email: actorEmail,
    action,
    entity_type: entityType,
    entity_label: entityLabel,
    created_at: new Date().toISOString(),
  };
  store.activities = [entry, ...store.activities].slice(0, 50);
}

async function getSupabaseReadClient() {
  return (await createSupabaseServerClient()) || createSupabaseServiceClient();
}

async function getSupabaseWriteClient() {
  return createSupabaseServiceClient() || (await createSupabaseServerClient());
}

export interface PublicSiteContent {
  settings: CompanySettings;
  services: ServiceItem[];
  projects: ProjectItem[];
  employees: EmployeeItem[];
  partners: PartnerItem[];
  news: NewsArticle[];
  translations: TranslationEntry[];
  backendMode: "supabase" | "development";
}

export async function getPublicContent(): Promise<PublicSiteContent> {
  if (isSupabaseConfigured()) {
    try {
      const supabase = await getSupabaseReadClient();
      if (supabase) {
        const [
          settingsRes,
          servicesRes,
          projectsRes,
          projectImagesRes,
          employeesRes,
          partnersRes,
          newsRes,
          translationsRes,
        ] = await Promise.all([
          supabase.from("company_settings").select("*").limit(1).maybeSingle(),
          supabase
            .from("services")
            .select("*")
            .eq("is_published", true)
            .order("sort_order", { ascending: true }),
          supabase
            .from("projects")
            .select("*")
            .neq("status", "archived")
            .order("created_at", { ascending: false }),
          supabase
            .from("project_images")
            .select("*")
            .order("sort_order", { ascending: true }),
          supabase
            .from("employees")
            .select("*")
            .eq("is_published", true)
            .order("sort_order", { ascending: true }),
          supabase
            .from("partners")
            .select("*")
            .eq("is_published", true)
            .order("sort_order", { ascending: true }),
          supabase
            .from("news_articles")
            .select("*")
            .eq("is_published", true)
            .order("published_at", { ascending: false }),
          supabase.from("translations").select("*"),
        ]);

        if (!servicesRes.error && !projectsRes.error) {
          const imagesByProject = new Map<string, ProjectItem["images"]>();
          for (const img of projectImagesRes.data || []) {
            const list = imagesByProject.get(img.project_id) || [];
            list.push(img);
            imagesByProject.set(img.project_id, list);
          }

          const projects = (projectsRes.data || []).map((p) => ({
            ...p,
            images: imagesByProject.get(p.id) || [],
          })) as ProjectItem[];

          return {
            settings: {
              ...initialSeedStore.settings,
              ...((settingsRes.data as Partial<CompanySettings>) || {}),
            },
            services:
              (servicesRes.data as ServiceItem[])?.length > 0
                ? (servicesRes.data as ServiceItem[])
                : initialSeedStore.services,
            projects,
            employees: (employeesRes.data as EmployeeItem[]) || [],
            partners: (partnersRes.data as PartnerItem[]) || [],
            news: (newsRes.data as NewsArticle[]) || [],
            translations: (translationsRes.data as TranslationEntry[]) || [],
            backendMode: "supabase",
          };
        }
      }
    } catch {
      // Fall back safely if Supabase tables are not initialized yet
    }
  }

  const store = await ensureLocalStore();
  return {
    settings: store.settings,
    services: store.services
      .filter((s) => s.is_published)
      .sort((a, b) => a.sort_order - b.sort_order),
    projects: store.projects.filter((p) => p.status !== "archived"),
    employees: store.employees
      .filter((e) => e.is_published)
      .sort((a, b) => a.sort_order - b.sort_order),
    partners: store.partners
      .filter((p) => p.is_published)
      .sort((a, b) => a.sort_order - b.sort_order),
    news: store.news
      .filter((n) => n.is_published)
      .sort((a, b) => b.published_at.localeCompare(a.published_at)),
    translations: store.translations,
    backendMode: "development",
  };
}

export async function getServiceBySlug(slug: string): Promise<ServiceItem | null> {
  const { services } = await getPublicContent();
  return services.find((s) => s.slug === slug) || null;
}

export async function getProjectBySlug(slug: string): Promise<ProjectItem | null> {
  const { projects } = await getPublicContent();
  return projects.find((p) => p.slug === slug) || null;
}

export async function getNewsBySlug(slug: string): Promise<NewsArticle | null> {
  const { news } = await getPublicContent();
  return news.find((n) => n.slug === slug) || null;
}

export async function submitClientInquiry(input: {
  full_name: string;
  email: string;
  phone: string;
  subject: string;
  service_slug: string;
  message: string;
}): Promise<ClientInquiry> {
  const now = new Date().toISOString();
  const record: ClientInquiry = {
    id: `inq-${crypto.randomUUID().slice(0, 8)}`,
    full_name: input.full_name,
    email: input.email,
    phone: input.phone || "Not provided",
    subject: input.subject,
    service_slug: input.service_slug || "general",
    message: input.message,
    status: "new",
    notes: "",
    created_at: now,
    updated_at: now,
  };

  if (isSupabaseConfigured()) {
    const supabase = await getSupabaseWriteClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("client_inquiries")
        .insert({
          full_name: record.full_name,
          email: record.email,
          phone: record.phone,
          subject: record.subject,
          service_slug: record.service_slug,
          message: record.message,
          status: "new",
        })
        .select()
        .single();
      if (!error && data) {
        return data as ClientInquiry;
      }
    }
  }

  const store = await ensureLocalStore();
  store.inquiries = [record, ...store.inquiries];
  appendLocalActivity(
    store,
    input.email,
    "submitted inquiry",
    "inquiry",
    input.subject
  );
  await writeLocalStore(store);
  return record;
}

export async function getAdminStore(): Promise<
  CmsStore & { backendMode: "supabase" | "development" }
> {
  if (isSupabaseConfigured()) {
    const supabase = await getSupabaseWriteClient();
    if (supabase) {
      const [
        settingsRes,
        servicesRes,
        projectsRes,
        projectImagesRes,
        employeesRes,
        partnersRes,
        newsRes,
        inquiriesRes,
        mediaRes,
        usersRes,
        activitiesRes,
        translationsRes,
      ] = await Promise.all([
        supabase.from("company_settings").select("*").limit(1).maybeSingle(),
        supabase
          .from("services")
          .select("*")
          .order("sort_order", { ascending: true }),
        supabase
          .from("projects")
          .select("*")
          .order("created_at", { ascending: false }),
        supabase
          .from("project_images")
          .select("*")
          .order("sort_order", { ascending: true }),
        supabase
          .from("employees")
          .select("*")
          .order("sort_order", { ascending: true }),
        supabase
          .from("partners")
          .select("*")
          .order("sort_order", { ascending: true }),
        supabase
          .from("news_articles")
          .select("*")
          .order("published_at", { ascending: false }),
        supabase
          .from("client_inquiries")
          .select("*")
          .order("created_at", { ascending: false }),
        supabase
          .from("media_assets")
          .select("*")
          .order("created_at", { ascending: false }),
        supabase
          .from("user_profiles")
          .select("*")
          .order("created_at", { ascending: false }),
        supabase
          .from("activity_logs")
          .select("*")
          .order("created_at", { ascending: false })
          .limit(30),
        supabase.from("translations").select("*"),
      ]);

      if (!projectsRes.error) {
        const imagesByProject = new Map<string, ProjectItem["images"]>();
        for (const img of projectImagesRes.data || []) {
          const list = imagesByProject.get(img.project_id) || [];
          list.push(img);
          imagesByProject.set(img.project_id, list);
        }
        return {
          settings: {
            ...initialSeedStore.settings,
            ...((settingsRes.data as Partial<CompanySettings>) || {}),
          },
          services: (servicesRes.data as ServiceItem[]) || [],
          projects: (projectsRes.data || []).map((p) => ({
            ...p,
            images: imagesByProject.get(p.id) || [],
          })) as ProjectItem[],
          employees: (employeesRes.data as EmployeeItem[]) || [],
          partners: (partnersRes.data as PartnerItem[]) || [],
          news: (newsRes.data as NewsArticle[]) || [],
          inquiries: (inquiriesRes.data as ClientInquiry[]) || [],
          media: (mediaRes.data as MediaAsset[]) || [],
          users: (usersRes.data as AdminUserProfile[]) || [],
          activities: (activitiesRes.data as ActivityLog[]) || [],
          translations: (translationsRes.data as TranslationEntry[]) || [],
          backendMode: "supabase",
        };
      }
    }
  }

  const store = await ensureLocalStore();
  return { ...store, backendMode: "development" };
}

export async function updateCompanySettings(
  patch: Partial<CompanySettings>,
  actorEmail: string
): Promise<CompanySettings> {
  const now = new Date().toISOString();
  if (isSupabaseConfigured()) {
    const supabase = await getSupabaseWriteClient();
    if (supabase) {
      const { data: existing } = await supabase
        .from("company_settings")
        .select("id")
        .limit(1)
        .maybeSingle();
      if (existing?.id) {
        const { data, error } = await supabase
          .from("company_settings")
          .update({ ...patch, updated_at: now })
          .eq("id", existing.id)
          .select()
          .single();
        if (!error && data) {
          return {
            ...initialSeedStore.settings,
            ...(data as Partial<CompanySettings>),
          };
        }
      }
    }
  }

  const store = await ensureLocalStore();
  store.settings = {
    ...initialSeedStore.settings,
    ...store.settings,
    ...patch,
    updated_at: now,
  };
  appendLocalActivity(store, actorEmail, "updated", "settings", "Website Settings");
  await writeLocalStore(store);
  return store.settings;
}

export async function upsertProject(
  input: Omit<ProjectItem, "created_at" | "updated_at"> & { id?: string },
  actorEmail: string
): Promise<ProjectItem> {
  const now = new Date().toISOString();
  const id = input.id || `prj-${crypto.randomUUID().slice(0, 8)}`;

  if (isSupabaseConfigured()) {
    const supabase = await getSupabaseWriteClient();
    if (supabase) {
      const { images: _imgs, ...projectFields } = input;
      const { data, error } = await supabase
        .from("projects")
        .upsert({ ...projectFields, id, updated_at: now })
        .select()
        .single();
      if (!error && data) {
        return { ...(data as ProjectItem), images: input.images || [] };
      }
    }
  }

  const store = await ensureLocalStore();
  const existingIdx = store.projects.findIndex((p) => p.id === id);
  const nextProject: ProjectItem = {
    ...input,
    id,
    images: input.images || [],
    created_at:
      existingIdx >= 0 ? store.projects[existingIdx].created_at : now,
    updated_at: now,
  };

  if (existingIdx >= 0) {
    store.projects[existingIdx] = nextProject;
    appendLocalActivity(store, actorEmail, "updated", "project", nextProject.title_en);
  } else {
    store.projects = [nextProject, ...store.projects];
    appendLocalActivity(store, actorEmail, "created", "project", nextProject.title_en);
  }
  await writeLocalStore(store);
  return nextProject;
}

export async function deleteProject(id: string, actorEmail: string): Promise<void> {
  if (isSupabaseConfigured()) {
    const supabase = await getSupabaseWriteClient();
    if (supabase) {
      await supabase.from("projects").delete().eq("id", id);
      return;
    }
  }

  const store = await ensureLocalStore();
  const target = store.projects.find((p) => p.id === id);
  store.projects = store.projects.filter((p) => p.id !== id);
  appendLocalActivity(
    store,
    actorEmail,
    "deleted",
    "project",
    target?.title_en || id
  );
  await writeLocalStore(store);
}

export async function upsertService(
  input: Omit<ServiceItem, "updated_at">,
  actorEmail: string
): Promise<ServiceItem> {
  const now = new Date().toISOString();
  if (isSupabaseConfigured()) {
    const supabase = await getSupabaseWriteClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("services")
        .upsert({ ...input, updated_at: now })
        .select()
        .single();
      if (!error && data) return data as ServiceItem;
    }
  }

  const store = await ensureLocalStore();
  const idx = store.services.findIndex((s) => s.id === input.id);
  const next: ServiceItem = { ...input, updated_at: now };
  if (idx >= 0) {
    store.services[idx] = next;
  } else {
    store.services.push(next);
  }
  appendLocalActivity(store, actorEmail, "updated", "service", next.title_en);
  await writeLocalStore(store);
  return next;
}

export async function upsertEmployee(
  input: Omit<EmployeeItem, "updated_at"> & { id?: string },
  actorEmail: string
): Promise<EmployeeItem> {
  const now = new Date().toISOString();
  const id = input.id || `emp-${crypto.randomUUID().slice(0, 8)}`;

  if (isSupabaseConfigured()) {
    const supabase = await getSupabaseWriteClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("employees")
        .upsert({ ...input, id, updated_at: now })
        .select()
        .single();
      if (!error && data) return data as EmployeeItem;
    }
  }

  const store = await ensureLocalStore();
  const idx = store.employees.findIndex((e) => e.id === id);
  const next: EmployeeItem = { ...input, id, updated_at: now };
  if (idx >= 0) {
    store.employees[idx] = next;
    appendLocalActivity(store, actorEmail, "updated", "employee", next.full_name_en);
  } else {
    store.employees.push(next);
    appendLocalActivity(store, actorEmail, "created", "employee", next.full_name_en);
  }
  await writeLocalStore(store);
  return next;
}

export async function deleteEmployee(id: string, actorEmail: string): Promise<void> {
  if (isSupabaseConfigured()) {
    const supabase = await getSupabaseWriteClient();
    if (supabase) {
      await supabase.from("employees").delete().eq("id", id);
      return;
    }
  }

  const store = await ensureLocalStore();
  const target = store.employees.find((e) => e.id === id);
  store.employees = store.employees.filter((e) => e.id !== id);
  appendLocalActivity(
    store,
    actorEmail,
    "deleted",
    "employee",
    target?.full_name_en || id
  );
  await writeLocalStore(store);
}

export async function upsertPartner(
  input: Omit<PartnerItem, "updated_at"> & { id?: string },
  actorEmail: string
): Promise<PartnerItem> {
  const now = new Date().toISOString();
  const id = input.id || `prt-${crypto.randomUUID().slice(0, 8)}`;

  if (isSupabaseConfigured()) {
    const supabase = await getSupabaseWriteClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("partners")
        .upsert({ ...input, id, updated_at: now })
        .select()
        .single();
      if (!error && data) return data as PartnerItem;
    }
  }

  const store = await ensureLocalStore();
  const idx = store.partners.findIndex((p) => p.id === id);
  const next: PartnerItem = { ...input, id, updated_at: now };
  if (idx >= 0) {
    store.partners[idx] = next;
    appendLocalActivity(store, actorEmail, "updated", "partner", next.name_en);
  } else {
    store.partners.push(next);
    appendLocalActivity(store, actorEmail, "created", "partner", next.name_en);
  }
  await writeLocalStore(store);
  return next;
}

export async function deletePartner(id: string, actorEmail: string): Promise<void> {
  if (isSupabaseConfigured()) {
    const supabase = await getSupabaseWriteClient();
    if (supabase) {
      await supabase.from("partners").delete().eq("id", id);
      return;
    }
  }

  const store = await ensureLocalStore();
  const target = store.partners.find((p) => p.id === id);
  store.partners = store.partners.filter((p) => p.id !== id);
  appendLocalActivity(
    store,
    actorEmail,
    "deleted",
    "partner",
    target?.name_en || id
  );
  await writeLocalStore(store);
}

export async function upsertNewsArticle(
  input: Omit<NewsArticle, "updated_at"> & { id?: string },
  actorEmail: string
): Promise<NewsArticle> {
  const now = new Date().toISOString();
  const id = input.id || `nws-${crypto.randomUUID().slice(0, 8)}`;

  if (isSupabaseConfigured()) {
    const supabase = await getSupabaseWriteClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("news_articles")
        .upsert({ ...input, id, updated_at: now })
        .select()
        .single();
      if (!error && data) return data as NewsArticle;
    }
  }

  const store = await ensureLocalStore();
  const idx = store.news.findIndex((n) => n.id === id);
  const next: NewsArticle = { ...input, id, updated_at: now };
  if (idx >= 0) {
    store.news[idx] = next;
    appendLocalActivity(store, actorEmail, "updated", "news", next.title_en);
  } else {
    store.news = [next, ...store.news];
    appendLocalActivity(store, actorEmail, "published", "news", next.title_en);
  }
  await writeLocalStore(store);
  return next;
}

export async function deleteNewsArticle(id: string, actorEmail: string): Promise<void> {
  if (isSupabaseConfigured()) {
    const supabase = await getSupabaseWriteClient();
    if (supabase) {
      await supabase.from("news_articles").delete().eq("id", id);
      return;
    }
  }

  const store = await ensureLocalStore();
  const target = store.news.find((n) => n.id === id);
  store.news = store.news.filter((n) => n.id !== id);
  appendLocalActivity(store, actorEmail, "deleted", "news", target?.title_en || id);
  await writeLocalStore(store);
}

export async function updateInquiry(
  id: string,
  status: InquiryStatus,
  notes: string,
  actorEmail: string
): Promise<ClientInquiry | null> {
  const now = new Date().toISOString();
  if (isSupabaseConfigured()) {
    const supabase = await getSupabaseWriteClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("client_inquiries")
        .update({ status, notes, updated_at: now })
        .eq("id", id)
        .select()
        .single();
      if (!error && data) return data as ClientInquiry;
    }
  }

  const store = await ensureLocalStore();
  const idx = store.inquiries.findIndex((i) => i.id === id);
  if (idx < 0) return null;
  store.inquiries[idx] = {
    ...store.inquiries[idx],
    status,
    notes,
    updated_at: now,
  };
  appendLocalActivity(
    store,
    actorEmail,
    `marked inquiry ${status}`,
    "inquiry",
    store.inquiries[idx].subject
  );
  await writeLocalStore(store);
  return store.inquiries[idx];
}

export async function deleteInquiry(id: string, actorEmail: string): Promise<void> {
  if (isSupabaseConfigured()) {
    const supabase = await getSupabaseWriteClient();
    if (supabase) {
      await supabase.from("client_inquiries").delete().eq("id", id);
      return;
    }
  }

  const store = await ensureLocalStore();
  const target = store.inquiries.find((i) => i.id === id);
  store.inquiries = store.inquiries.filter((i) => i.id !== id);
  appendLocalActivity(
    store,
    actorEmail,
    "deleted",
    "inquiry",
    target?.subject || id
  );
  await writeLocalStore(store);
}

export async function addMediaAsset(
  input: Omit<MediaAsset, "id" | "created_at">,
  actorEmail: string
): Promise<MediaAsset> {
  const asset: MediaAsset = {
    ...input,
    id: `med-${crypto.randomUUID().slice(0, 8)}`,
    created_at: new Date().toISOString(),
  };

  if (isSupabaseConfigured()) {
    const supabase = await getSupabaseWriteClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("media_assets")
        .insert(asset)
        .select()
        .single();
      if (!error && data) return data as MediaAsset;
    }
  }

  const store = await ensureLocalStore();
  store.media = [asset, ...store.media];
  appendLocalActivity(store, actorEmail, "uploaded", "media", asset.file_name);
  await writeLocalStore(store);
  return asset;
}

export async function deleteMediaAsset(id: string, actorEmail: string): Promise<void> {
  if (isSupabaseConfigured()) {
    const supabase = await getSupabaseWriteClient();
    if (supabase) {
      await supabase.from("media_assets").delete().eq("id", id);
      return;
    }
  }

  const store = await ensureLocalStore();
  const target = store.media.find((m) => m.id === id);
  store.media = store.media.filter((m) => m.id !== id);
  appendLocalActivity(
    store,
    actorEmail,
    "deleted",
    "media",
    target?.file_name || id
  );
  await writeLocalStore(store);
}

export async function upsertTranslation(
  entry: TranslationEntry,
  actorEmail: string
): Promise<TranslationEntry> {
  if (isSupabaseConfigured()) {
    const supabase = await getSupabaseWriteClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("translations")
        .upsert(entry)
        .select()
        .single();
      if (!error && data) return data as TranslationEntry;
    }
  }

  const store = await ensureLocalStore();
  const idx = store.translations.findIndex((t) => t.key === entry.key);
  if (idx >= 0) {
    store.translations[idx] = entry;
  } else {
    store.translations.push(entry);
  }
  appendLocalActivity(store, actorEmail, "updated", "translation", entry.key);
  await writeLocalStore(store);
  return entry;
}

export async function upsertUserProfile(
  input: Omit<AdminUserProfile, "created_at"> & { id?: string },
  actorEmail: string
): Promise<AdminUserProfile> {
  const id = input.id || `usr-${crypto.randomUUID().slice(0, 8)}`;
  const now = new Date().toISOString();
  if (isSupabaseConfigured()) {
    const supabase = await getSupabaseWriteClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("user_profiles")
        .upsert({ ...input, id })
        .select()
        .single();
      if (!error && data) return data as AdminUserProfile;
    }
  }

  const store = await ensureLocalStore();
  const idx = store.users.findIndex((u) => u.id === id);
  const next: AdminUserProfile = {
    ...input,
    id,
    created_at: idx >= 0 ? store.users[idx].created_at : now,
  };
  if (idx >= 0) {
    store.users[idx] = next;
  } else {
    store.users.push(next);
  }
  appendLocalActivity(store, actorEmail, "updated", "user", next.email);
  await writeLocalStore(store);
  return next;
}
