"use client";

import Image from "next/image";
import { Plus, Trash2, Upload, Check, Pencil, RotateCcw } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { KolashLogo } from "@/components/brand/KolashLogo";
import type {
  AdminUserProfile,
  ClientInquiry,
  CompanySettings,
  EmployeeItem,
  InquiryStatus,
  MediaAsset,
  NewsArticle,
  PartnerItem,
  ProjectItem,
  ProjectStatus,
  ServiceItem,
  TranslationEntry,
  UserRole,
} from "@/types/database";

interface EditorSharedProps {
  onMutate: (
    resource: string,
    action: "upsert" | "delete" | "update_status",
    payload: Record<string, unknown>,
    successMsg?: string
  ) => Promise<void>;
  onUploadImage: (
    file: File,
    category: MediaAsset["category"]
  ) => Promise<string | null>;
}

const inputCls =
  "w-full rounded-lg border border-[#E6E4DC] bg-[#F3F2ED]/40 px-3.5 py-2 text-sm text-[#343A40] focus:border-[#C69A55] focus:bg-white focus:outline-none";
const labelCls =
  "block text-[11px] font-bold uppercase tracking-wider text-[#172D3D] mb-1";

export function ProjectsManager({
  projects,
  onMutate,
  onUploadImage,
}: EditorSharedProps & { projects: ProjectItem[] }) {
  const [editing, setEditing] = useState<ProjectItem | null>(null);
  const [creating, setCreating] = useState(false);

  const emptyDraft: Omit<ProjectItem, "created_at" | "updated_at"> = {
    id: "",
    slug: "",
    title_en: "",
    title_am: "",
    category_en: "Engineering Consultancy",
    category_am: "የምህንድስና ማማከር",
    location_en: "Debre Birhan, Ethiopia",
    location_am: "ደብረ ብርሃን፣ ኢትዮጵያ",
    status: "ongoing",
    summary_en: "",
    summary_am: "",
    description_en: "",
    description_am: "",
    scope_en: ["Engineering consultancy & design"],
    scope_am: ["የምህንድስና ማማከር እና ዲዛይን"],
    related_service_slugs: ["engineering-consultancy"],
    cover_image_url: "/images/project-educational.jpg",
    images: [],
    is_featured: true,
    is_demo: false,
  };

  const [draft, setDraft] = useState(emptyDraft);

  function startNew() {
    setEditing(null);
    setDraft(emptyDraft);
    setCreating(true);
  }

  function startEdit(p: ProjectItem) {
    setCreating(false);
    setEditing(p);
    setDraft({ ...p });
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    const slug =
      draft.slug.trim() ||
      draft.title_en
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
    await onMutate(
      "projects",
      "upsert",
      { ...draft, id: editing?.id || undefined, slug },
      "Project saved."
    );
    setEditing(null);
    setCreating(false);
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="font-heading text-xl font-extrabold text-[#172D3D]">
            Projects Management ({projects.length})
          </h2>
          <p className="text-xs text-[#4A5560]">
            Create, edit, upload photos, toggle Completed/Ongoing/Archived status.
          </p>
        </div>
        <button
          type="button"
          onClick={startNew}
          className="inline-flex items-center gap-1.5 rounded-md bg-[#C69A55] hover:bg-[#B08540] text-[#172D3D] font-heading font-bold text-xs px-4 py-2.5 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Project</span>
        </button>
      </div>

      {(creating || editing) && (
        <form
          onSubmit={save}
          className="bg-white rounded-2xl border border-[#C69A55] p-6 space-y-4 shadow-sm"
        >
          <h3 className="font-heading text-base font-bold text-[#172D3D]">
            {editing ? `Edit: ${editing.title_en}` : "New Project"}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Title (English) *</label>
              <input
                required
                className={inputCls}
                value={draft.title_en}
                onChange={(e) => setDraft({ ...draft, title_en: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls}>Title (Amharic)</label>
              <input
                className={inputCls}
                value={draft.title_am}
                onChange={(e) => setDraft({ ...draft, title_am: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls}>Category (English)</label>
              <input
                className={inputCls}
                value={draft.category_en}
                onChange={(e) => setDraft({ ...draft, category_en: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls}>Category (Amharic)</label>
              <input
                className={inputCls}
                value={draft.category_am}
                onChange={(e) => setDraft({ ...draft, category_am: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls}>Location (English)</label>
              <input
                className={inputCls}
                value={draft.location_en}
                onChange={(e) => setDraft({ ...draft, location_en: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls}>Status</label>
              <select
                className={inputCls}
                value={draft.status}
                onChange={(e) =>
                  setDraft({ ...draft, status: e.target.value as ProjectStatus })
                }
              >
                <option value="ongoing">Ongoing</option>
                <option value="completed">Completed</option>
                <option value="archived">Archived (Hidden)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Summary (English)</label>
              <textarea
                rows={2}
                className={inputCls}
                value={draft.summary_en}
                onChange={(e) => setDraft({ ...draft, summary_en: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls}>Summary (Amharic)</label>
              <textarea
                rows={2}
                className={inputCls}
                value={draft.summary_am}
                onChange={(e) => setDraft({ ...draft, summary_am: e.target.value })}
              />
            </div>
          </div>

          <div>
            <label className={labelCls}>Full Description (English)</label>
            <textarea
              rows={3}
              className={inputCls}
              value={draft.description_en}
              onChange={(e) =>
                setDraft({ ...draft, description_en: e.target.value })
              }
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
            <div>
              <label className={labelCls}>Cover Image URL</label>
              <input
                className={inputCls}
                value={draft.cover_image_url}
                onChange={(e) =>
                  setDraft({ ...draft, cover_image_url: e.target.value })
                }
              />
            </div>
            <div>
              <label className={labelCls}>Or Upload Photo</label>
              <input
                type="file"
                accept="image/*"
                onChange={async (e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  const url = await onUploadImage(file, "projects");
                  if (url) setDraft({ ...draft, cover_image_url: url });
                }}
                className="text-xs text-[#343A40]"
              />
            </div>
          </div>

          <div className="flex items-center gap-6">
            <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#172D3D]">
              <input
                type="checkbox"
                checked={draft.is_featured}
                onChange={(e) =>
                  setDraft({ ...draft, is_featured: e.target.checked })
                }
              />
              Featured on Homepage
            </label>
            <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#172D3D]">
              <input
                type="checkbox"
                checked={draft.is_demo}
                onChange={(e) => setDraft({ ...draft, is_demo: e.target.checked })}
              />
              Label as Demo Showcase
            </label>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button
              type="submit"
              className="rounded-md bg-[#172D3D] text-white font-heading font-bold text-xs px-5 py-2.5 cursor-pointer"
            >
              Save Project
            </button>
            <button
              type="button"
              onClick={() => {
                setEditing(null);
                setCreating(false);
              }}
              className="rounded-md border border-[#E6E4DC] text-[#343A40] font-semibold text-xs px-4 py-2.5 cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {projects.map((p) => (
          <div
            key={p.id}
            className="bg-white rounded-xl border border-[#E6E4DC] p-4 flex items-center gap-4 shadow-xs"
          >
            <div className="relative w-24 h-16 rounded-lg overflow-hidden bg-[#172D3D] shrink-0">
              <Image
                src={p.cover_image_url}
                alt={p.title_en}
                fill
                sizes="96px"
                className="object-cover"
              />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-heading font-bold text-sm text-[#172D3D] truncate">
                {p.title_en}
              </p>
              <p className="text-xs text-[#4A5560] truncate">
                {p.location_en} •{" "}
                <span className="uppercase font-semibold text-[#B08540]">
                  {p.status}
                </span>
              </p>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => startEdit(p)}
                aria-label={`Edit ${p.title_en}`}
                className="p-2 rounded-lg border border-[#E6E4DC] hover:border-[#C69A55] text-[#172D3D] cursor-pointer"
              >
                <Pencil className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  onMutate("projects", "delete", { id: p.id }, "Project deleted.")
                }
                aria-label={`Delete ${p.title_en}`}
                className="p-2 rounded-lg border border-red-200 hover:bg-red-50 text-red-600 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ServicesManager({
  services,
  onMutate,
}: EditorSharedProps & { services: ServiceItem[] }) {
  const [editing, setEditing] = useState<ServiceItem | null>(null);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    if (!editing) return;
    await onMutate("services", "upsert", editing as unknown as Record<string, unknown>, "Service updated.");
    setEditing(null);
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-heading text-xl font-extrabold text-[#172D3D]">
          Services Management ({services.length})
        </h2>
        <p className="text-xs text-[#4A5560]">
          Edit English & Amharic service titles, descriptions, and visibility.
        </p>
      </div>

      {editing && (
        <form
          onSubmit={save}
          className="bg-white rounded-2xl border border-[#C69A55] p-6 space-y-4 shadow-sm"
        >
          <h3 className="font-heading text-base font-bold text-[#172D3D]">
            Editing: {editing.title_en}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Title (EN)</label>
              <input
                className={inputCls}
                value={editing.title_en}
                onChange={(e) =>
                  setEditing({ ...editing, title_en: e.target.value })
                }
              />
            </div>
            <div>
              <label className={labelCls}>Title (AM)</label>
              <input
                className={inputCls}
                value={editing.title_am}
                onChange={(e) =>
                  setEditing({ ...editing, title_am: e.target.value })
                }
              />
            </div>
            <div>
              <label className={labelCls}>Short Description (EN)</label>
              <textarea
                rows={2}
                className={inputCls}
                value={editing.short_description_en}
                onChange={(e) =>
                  setEditing({ ...editing, short_description_en: e.target.value })
                }
              />
            </div>
            <div>
              <label className={labelCls}>Short Description (AM)</label>
              <textarea
                rows={2}
                className={inputCls}
                value={editing.short_description_am}
                onChange={(e) =>
                  setEditing({ ...editing, short_description_am: e.target.value })
                }
              />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="submit"
              className="rounded-md bg-[#172D3D] text-white font-heading font-bold text-xs px-5 py-2.5 cursor-pointer"
            >
              Save Service
            </button>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="rounded-md border border-[#E6E4DC] text-xs px-4 py-2.5 cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {services.map((srv) => (
          <div
            key={srv.id}
            className="bg-white rounded-xl border border-[#E6E4DC] p-5 flex items-start justify-between gap-4"
          >
            <div>
              <h3 className="font-heading font-bold text-sm text-[#172D3D]">
                {srv.title_en}
              </h3>
              <p className="text-xs text-[#C69A55] font-semibold mt-0.5">
                {srv.title_am}
              </p>
              <p className="text-xs text-[#4A5560] mt-2 line-clamp-2">
                {srv.short_description_en}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setEditing(srv)}
              className="p-2 rounded-lg border border-[#E6E4DC] hover:border-[#C69A55] text-[#172D3D] shrink-0 cursor-pointer"
            >
              <Pencil className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export function EmployeesManager({
  employees,
  onMutate,
  onUploadImage,
}: EditorSharedProps & { employees: EmployeeItem[] }) {
  const [editing, setEditing] = useState<EmployeeItem | null>(null);
  const [creating, setCreating] = useState(false);

  const emptyEmp: Omit<EmployeeItem, "updated_at"> = {
    id: "",
    full_name_en: "",
    full_name_am: "",
    role_title_en: "",
    role_title_am: "",
    department: "engineering",
    bio_en: "",
    bio_am: "",
    photo_url: null,
    sort_order: employees.length + 1,
    is_published: true,
    is_placeholder: false,
  };
  const [draft, setDraft] = useState(emptyEmp);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    await onMutate(
      "employees",
      "upsert",
      { ...draft, id: editing?.id || undefined },
      "Employee profile saved."
    );
    setEditing(null);
    setCreating(false);
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="font-heading text-xl font-extrabold text-[#172D3D]">
            Employees Management ({employees.length})
          </h2>
          <p className="text-xs text-[#4A5560]">
            Add verified team members, upload portraits, and edit positions.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setEditing(null);
            setDraft(emptyEmp);
            setCreating(true);
          }}
          className="inline-flex items-center gap-1.5 rounded-md bg-[#C69A55] text-[#172D3D] font-heading font-bold text-xs px-4 py-2.5 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Employee</span>
        </button>
      </div>

      {(creating || editing) && (
        <form
          onSubmit={save}
          className="bg-white rounded-2xl border border-[#C69A55] p-6 space-y-4 shadow-sm"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Full Name (EN) *</label>
              <input
                required
                className={inputCls}
                value={draft.full_name_en}
                onChange={(e) => setDraft({ ...draft, full_name_en: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls}>Full Name (AM)</label>
              <input
                className={inputCls}
                value={draft.full_name_am}
                onChange={(e) => setDraft({ ...draft, full_name_am: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls}>Position (EN) *</label>
              <input
                required
                className={inputCls}
                value={draft.role_title_en}
                onChange={(e) => setDraft({ ...draft, role_title_en: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls}>Department</label>
              <select
                className={inputCls}
                value={draft.department}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    department: e.target.value as EmployeeItem["department"],
                  })
                }
              >
                <option value="leadership">Leadership</option>
                <option value="engineering">Engineering</option>
                <option value="architecture">Architecture</option>
                <option value="technical">Technical Supervision</option>
              </select>
            </div>
          </div>
          <div>
            <label className={labelCls}>Bio (EN)</label>
            <textarea
              rows={2}
              className={inputCls}
              value={draft.bio_en}
              onChange={(e) => setDraft({ ...draft, bio_en: e.target.value })}
            />
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <div>
              <label className={labelCls}>Upload Portrait</label>
              <input
                type="file"
                accept="image/*"
                onChange={async (e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  const url = await onUploadImage(file, "team");
                  if (url) setDraft({ ...draft, photo_url: url, is_placeholder: false });
                }}
                className="text-xs"
              />
            </div>
            <label className="inline-flex items-center gap-2 text-xs font-semibold">
              <input
                type="checkbox"
                checked={draft.is_placeholder}
                onChange={(e) =>
                  setDraft({ ...draft, is_placeholder: e.target.checked })
                }
              />
              Mark as placeholder role
            </label>
          </div>
          <div className="flex gap-3">
            <button
              type="submit"
              className="rounded-md bg-[#172D3D] text-white font-bold text-xs px-5 py-2.5 cursor-pointer"
            >
              Save Employee
            </button>
            <button
              type="button"
              onClick={() => {
                setEditing(null);
                setCreating(false);
              }}
              className="rounded-md border border-[#E6E4DC] text-xs px-4 py-2.5 cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {employees.map((emp) => (
          <div
            key={emp.id}
            className="bg-white rounded-xl border border-[#E6E4DC] p-4 flex items-center justify-between gap-4"
          >
            <div>
              <p className="font-heading font-bold text-sm text-[#172D3D]">
                {emp.full_name_en}
              </p>
              <p className="text-xs text-[#4A5560]">
                {emp.role_title_en} • {emp.department}
              </p>
            </div>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setCreating(false);
                  setEditing(emp);
                  setDraft({ ...emp });
                }}
                className="p-2 rounded-lg border border-[#E6E4DC] hover:border-[#C69A55] cursor-pointer"
              >
                <Pencil className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  onMutate("employees", "delete", { id: emp.id }, "Employee removed.")
                }
                className="p-2 rounded-lg border border-red-200 text-red-600 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function PartnersManager({
  partners,
  onMutate,
}: EditorSharedProps & { partners: PartnerItem[] }) {
  const [creating, setCreating] = useState(false);
  const [editing, setEditing] = useState<PartnerItem | null>(null);
  const emptyPartner: Omit<PartnerItem, "updated_at"> = {
    id: "",
    name_en: "",
    name_am: "",
    category_en: "Strategic Partner",
    category_am: "ስትራቴጂካዊ አጋር",
    description_en: "",
    description_am: "",
    logo_url: null,
    website_url: "",
    is_verified: true,
    sort_order: partners.length + 1,
    is_published: true,
  };
  const [draft, setDraft] = useState(emptyPartner);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    await onMutate(
      "partners",
      "upsert",
      { ...draft, id: editing?.id || undefined },
      "Partner saved."
    );
    setCreating(false);
    setEditing(null);
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <h2 className="font-heading text-xl font-extrabold text-[#172D3D]">
          Partners Management ({partners.length})
        </h2>
        <button
          type="button"
          onClick={() => {
            setEditing(null);
            setDraft(emptyPartner);
            setCreating(true);
          }}
          className="inline-flex items-center gap-1.5 rounded-md bg-[#C69A55] text-[#172D3D] font-bold text-xs px-4 py-2.5 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Partner</span>
        </button>
      </div>

      {(creating || editing) && (
        <form
          onSubmit={save}
          className="bg-white rounded-2xl border border-[#C69A55] p-6 space-y-4"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Partner Name (EN) *</label>
              <input
                required
                className={inputCls}
                value={draft.name_en}
                onChange={(e) => setDraft({ ...draft, name_en: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls}>Partner Name (AM)</label>
              <input
                className={inputCls}
                value={draft.name_am}
                onChange={(e) => setDraft({ ...draft, name_am: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls}>Website URL</label>
              <input
                className={inputCls}
                value={draft.website_url}
                onChange={(e) => setDraft({ ...draft, website_url: e.target.value })}
              />
            </div>
            <div className="flex items-center pt-5">
              <label className="inline-flex items-center gap-2 text-xs font-semibold">
                <input
                  type="checkbox"
                  checked={draft.is_verified}
                  onChange={(e) =>
                    setDraft({ ...draft, is_verified: e.target.checked })
                  }
                />
                Verified Official Partner
              </label>
            </div>
          </div>
          <div>
            <label className={labelCls}>Description (EN)</label>
            <textarea
              rows={2}
              className={inputCls}
              value={draft.description_en}
              onChange={(e) =>
                setDraft({ ...draft, description_en: e.target.value })
              }
            />
          </div>
          <div className="flex gap-3">
            <button
              type="submit"
              className="rounded-md bg-[#172D3D] text-white font-bold text-xs px-5 py-2.5 cursor-pointer"
            >
              Save Partner
            </button>
            <button
              type="button"
              onClick={() => {
                setCreating(false);
                setEditing(null);
              }}
              className="rounded-md border border-[#E6E4DC] text-xs px-4 py-2.5 cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {partners.map((p) => (
          <div
            key={p.id}
            className="bg-white rounded-xl border border-[#E6E4DC] p-4 flex items-center justify-between gap-4"
          >
            <div>
              <p className="font-heading font-bold text-sm text-[#172D3D]">
                {p.name_en}
              </p>
              <p className="text-xs text-[#4A5560]">
                {p.is_verified ? "Verified Partner" : "Placeholder Slot"}
              </p>
            </div>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setCreating(false);
                  setEditing(p);
                  setDraft({ ...p });
                }}
                className="p-2 rounded-lg border border-[#E6E4DC] cursor-pointer"
              >
                <Pencil className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  onMutate("partners", "delete", { id: p.id }, "Partner deleted.")
                }
                className="p-2 rounded-lg border border-red-200 text-red-600 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function NewsManager({
  news,
  onMutate,
}: EditorSharedProps & { news: NewsArticle[] }) {
  const [creating, setCreating] = useState(false);
  const [editing, setEditing] = useState<NewsArticle | null>(null);
  const emptyNews: Omit<NewsArticle, "updated_at"> = {
    id: "",
    slug: "",
    title_en: "",
    title_am: "",
    category_en: "Company Update",
    category_am: "የድርጅት መረጃ",
    excerpt_en: "",
    excerpt_am: "",
    content_en: "",
    content_am: "",
    cover_image_url: "/images/news-infrastructure.jpg",
    published_at: new Date().toISOString().slice(0, 10),
    is_published: true,
    is_demo: false,
  };
  const [draft, setDraft] = useState(emptyNews);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    const slug =
      draft.slug.trim() ||
      draft.title_en
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
    await onMutate(
      "news",
      "upsert",
      { ...draft, id: editing?.id || undefined, slug },
      "Article saved."
    );
    setCreating(false);
    setEditing(null);
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <h2 className="font-heading text-xl font-extrabold text-[#172D3D]">
          News & Updates ({news.length})
        </h2>
        <button
          type="button"
          onClick={() => {
            setEditing(null);
            setDraft(emptyNews);
            setCreating(true);
          }}
          className="inline-flex items-center gap-1.5 rounded-md bg-[#C69A55] text-[#172D3D] font-bold text-xs px-4 py-2.5 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Publish Article</span>
        </button>
      </div>

      {(creating || editing) && (
        <form
          onSubmit={save}
          className="bg-white rounded-2xl border border-[#C69A55] p-6 space-y-4"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Title (EN) *</label>
              <input
                required
                className={inputCls}
                value={draft.title_en}
                onChange={(e) => setDraft({ ...draft, title_en: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls}>Title (AM)</label>
              <input
                className={inputCls}
                value={draft.title_am}
                onChange={(e) => setDraft({ ...draft, title_am: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls}>Category (EN)</label>
              <input
                className={inputCls}
                value={draft.category_en}
                onChange={(e) => setDraft({ ...draft, category_en: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls}>Publish Date</label>
              <input
                type="date"
                className={inputCls}
                value={draft.published_at}
                onChange={(e) =>
                  setDraft({ ...draft, published_at: e.target.value })
                }
              />
            </div>
          </div>
          <div>
            <label className={labelCls}>Excerpt (EN)</label>
            <textarea
              rows={2}
              className={inputCls}
              value={draft.excerpt_en}
              onChange={(e) => setDraft({ ...draft, excerpt_en: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>Content (EN)</label>
            <textarea
              rows={4}
              className={inputCls}
              value={draft.content_en}
              onChange={(e) => setDraft({ ...draft, content_en: e.target.value })}
            />
          </div>
          <div className="flex gap-3">
            <button
              type="submit"
              className="rounded-md bg-[#172D3D] text-white font-bold text-xs px-5 py-2.5 cursor-pointer"
            >
              Save Article
            </button>
            <button
              type="button"
              onClick={() => {
                setCreating(false);
                setEditing(null);
              }}
              className="rounded-md border border-[#E6E4DC] text-xs px-4 py-2.5 cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="space-y-3">
        {news.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl border border-[#E6E4DC] p-4 flex items-center justify-between gap-4"
          >
            <div>
              <p className="font-heading font-bold text-sm text-[#172D3D]">
                {item.title_en}
              </p>
              <p className="text-xs text-[#4A5560]">
                {item.category_en} • {item.published_at}
              </p>
            </div>
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setCreating(false);
                  setEditing(item);
                  setDraft({ ...item });
                }}
                className="p-2 rounded-lg border border-[#E6E4DC] cursor-pointer"
              >
                <Pencil className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  onMutate("news", "delete", { id: item.id }, "Article deleted.")
                }
                className="p-2 rounded-lg border border-red-200 text-red-600 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function InquiriesManager({
  inquiries,
  onMutate,
}: EditorSharedProps & { inquiries: ClientInquiry[] }) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-heading text-xl font-extrabold text-[#172D3D]">
          Client Inquiries ({inquiries.length})
        </h2>
        <p className="text-xs text-[#4A5560]">
          Review contact and quote requests submitted from /contact.
        </p>
      </div>

      <div className="space-y-4">
        {inquiries.map((inq) => (
          <div
            key={inq.id}
            className="bg-white rounded-xl border border-[#E6E4DC] p-5 space-y-3 shadow-xs"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="font-heading font-bold text-base text-[#172D3D]">
                  {inq.subject}
                </h3>
                <p className="text-xs text-[#4A5560] mt-0.5">
                  {inq.full_name} • {inq.email} • {inq.phone}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <select
                  aria-label={`Status for ${inq.subject}`}
                  value={inq.status}
                  onChange={(e) =>
                    onMutate(
                      "inquiries",
                      "update_status",
                      {
                        id: inq.id,
                        status: e.target.value as InquiryStatus,
                        notes: inq.notes,
                      },
                      "Inquiry status updated."
                    )
                  }
                  className="rounded-md border border-[#E6E4DC] bg-[#F3F2ED] px-2.5 py-1.5 text-xs font-bold text-[#172D3D]"
                >
                  <option value="new">New</option>
                  <option value="in_progress">In Progress</option>
                  <option value="replied">Replied</option>
                  <option value="archived">Archived</option>
                </select>
                <button
                  type="button"
                  onClick={() =>
                    onMutate("inquiries", "delete", { id: inq.id }, "Inquiry deleted.")
                  }
                  className="p-2 rounded-lg border border-red-200 text-red-600 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
            <p className="text-sm text-[#343A40] bg-[#F3F2ED]/60 rounded-lg p-3">
              {inq.message}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function MediaLibraryManager({
  media,
  onMutate,
  onUploadImage,
}: EditorSharedProps & { media: MediaAsset[] }) {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-heading text-xl font-extrabold text-[#172D3D]">
            Media Library ({media.length})
          </h2>
          <p className="text-xs text-[#4A5560]">
            Upload images (JPG, PNG, WebP, SVG up to 5MB) for projects and articles.
          </p>
        </div>
        <label className="inline-flex items-center gap-2 rounded-md bg-[#C69A55] hover:bg-[#B08540] text-[#172D3D] font-bold text-xs px-4 py-2.5 cursor-pointer">
          <Upload className="w-4 h-4" />
          <span>Upload Image</span>
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={async (e) => {
              const file = e.target.files?.[0];
              if (!file) return;
              await onUploadImage(file, "general");
            }}
          />
        </label>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {media.map((asset) => (
          <div
            key={asset.id}
            className="bg-white rounded-xl border border-[#E6E4DC] overflow-hidden flex flex-col"
          >
            <div className="relative aspect-[16/10] bg-[#172D3D]">
              <Image
                src={asset.url}
                alt={asset.alt_en}
                fill
                sizes="240px"
                className="object-cover"
              />
            </div>
            <div className="p-3 flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-[#343A40] truncate">
                {asset.file_name}
              </span>
              <button
                type="button"
                onClick={() =>
                  onMutate("media", "delete", { id: asset.id }, "Asset removed.")
                }
                className="text-red-600 hover:text-red-700 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function TranslationsManager({
  translations,
  onMutate,
}: EditorSharedProps & { translations: TranslationEntry[] }) {
  const [draft, setDraft] = useState<TranslationEntry>({
    key: "",
    section: "Custom",
    en: "",
    am: "",
  });

  async function addEntry(e: React.FormEvent) {
    e.preventDefault();
    if (!draft.key.trim()) return;
    await onMutate("translations", "upsert", draft as unknown as Record<string, unknown>, "Translation saved.");
    setDraft({ key: "", section: "Custom", en: "", am: "" });
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-heading text-xl font-extrabold text-[#172D3D]">
          English & Amharic Content ({translations.length})
        </h2>
        <p className="text-xs text-[#4A5560]">
          Manage shared bilingual text keys alongside per-item English and Amharic fields.
        </p>
      </div>

      <form
        onSubmit={addEntry}
        className="bg-white rounded-xl border border-[#E6E4DC] p-5 grid grid-cols-1 md:grid-cols-4 gap-3 items-end"
      >
        <div>
          <label className={labelCls}>Key</label>
          <input
            required
            className={inputCls}
            placeholder="hero.custom_note"
            value={draft.key}
            onChange={(e) => setDraft({ ...draft, key: e.target.value })}
          />
        </div>
        <div>
          <label className={labelCls}>English</label>
          <input
            required
            className={inputCls}
            value={draft.en}
            onChange={(e) => setDraft({ ...draft, en: e.target.value })}
          />
        </div>
        <div>
          <label className={labelCls}>Amharic (አማርኛ)</label>
          <input
            required
            className={inputCls}
            value={draft.am}
            onChange={(e) => setDraft({ ...draft, am: e.target.value })}
          />
        </div>
        <button
          type="submit"
          className="rounded-md bg-[#172D3D] text-white font-bold text-xs px-4 py-2.5 cursor-pointer"
        >
          Save Key
        </button>
      </form>

      <div className="bg-white rounded-xl border border-[#E6E4DC] overflow-hidden">
        <table className="w-full text-left text-xs">
          <thead className="bg-[#F3F2ED] text-[#172D3D] uppercase font-bold">
            <tr>
              <th className="p-3">Key</th>
              <th className="p-3">English</th>
              <th className="p-3">Amharic</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E6E4DC]">
            {translations.map((t) => (
              <tr key={t.key}>
                <td className="p-3 font-mono text-[#172D3D]">{t.key}</td>
                <td className="p-3 text-[#343A40]">{t.en}</td>
                <td className="p-3 text-[#343A40]">{t.am}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function SettingsManager({
  settings,
  onMutate,
  onUploadImage,
}: EditorSharedProps & { settings: CompanySettings }) {
  const [form, setForm] = useState<CompanySettings>(settings);
  const lastSyncedRef = useRef(settings.updated_at);

  useEffect(() => {
    if (settings.updated_at !== lastSyncedRef.current) {
      lastSyncedRef.current = settings.updated_at;
      setForm(settings);
    }
  }, [settings]);

  async function handleSettingImageUpload(
    e: React.ChangeEvent<HTMLInputElement>,
    field: "logo_url" | "favicon_url" | "hero_image_url" | "about_image_url",
    successMsg: string
  ) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    const url = await onUploadImage(file, "general");
    if (!url) return;
    const nextForm: CompanySettings = { ...form, [field]: url };
    setForm(nextForm);
    await onMutate(
      "settings",
      "upsert",
      nextForm as unknown as Record<string, unknown>,
      successMsg
    );
  }

  async function handleResetNullableImage(
    field: "logo_url" | "favicon_url",
    successMsg: string
  ) {
    const nextForm: CompanySettings = { ...form, [field]: null };
    setForm(nextForm);
    await onMutate(
      "settings",
      "upsert",
      nextForm as unknown as Record<string, unknown>,
      successMsg
    );
  }

  async function save(e: React.FormEvent) {
    e.preventDefault();
    await onMutate(
      "settings",
      "upsert",
      form as unknown as Record<string, unknown>,
      "Website settings updated."
    );
  }

  return (
    <form onSubmit={save} className="space-y-6">
      <div className="bg-white rounded-2xl border border-[#E6E4DC] p-6 flex flex-wrap items-center justify-between gap-4 shadow-xs">
        <div>
          <h2 className="font-heading text-xl font-extrabold text-[#172D3D]">
            Website Settings & Dynamic Branding
          </h2>
          <p className="text-xs text-[#4A5560]">
            Change company name, logo, slogan, hero content, vision/mission, CTA, contact info, and images dynamically across the entire website.
          </p>
        </div>
        <button
          type="submit"
          className="inline-flex items-center gap-1.5 rounded-md bg-[#C69A55] hover:bg-[#B08540] text-[#172D3D] font-bold text-xs px-5 py-2.5 cursor-pointer"
        >
          <Check className="w-4 h-4" />
          <span>Save All Settings</span>
        </button>
      </div>

      {/* 1. Brand Identity & Logo */}
      <div className="bg-white rounded-2xl border border-[#E6E4DC] p-6 space-y-5 shadow-xs">
        <div className="border-b border-[#E6E4DC] pb-3">
          <h3 className="font-heading text-base font-extrabold text-[#172D3D]">
            1. Brand Name, Logo & Identity
          </h3>
          <p className="text-xs text-[#4A5560]">
            Controls header/footer wordmark, uploaded logo, browser tab title & icon, and brand mentions across all pages.
          </p>
        </div>

        {/* Live Logo Preview */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl bg-[#172D3D] p-4 flex flex-col gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-300">
              Header / Footer Preview (Dark Background)
            </span>
            <KolashLogo variant="dark-bg" showSlogan settings={form} />
          </div>
          <div className="rounded-xl bg-[#F3F2ED] border border-[#E6E4DC] p-4 flex flex-col gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#4A5560]">
              Light Background Preview
            </span>
            <KolashLogo variant="light-bg" showSlogan settings={form} />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className={labelCls}>Full Company Name (EN)</label>
            <input
              className={inputCls}
              value={form.company_name_en}
              onChange={(e) =>
                setForm({ ...form, company_name_en: e.target.value })
              }
            />
          </div>
          <div>
            <label className={labelCls}>Full Company Name (AM)</label>
            <input
              className={inputCls}
              value={form.company_name_am}
              onChange={(e) =>
                setForm({ ...form, company_name_am: e.target.value })
              }
            />
          </div>
          <div>
            <label className={labelCls}>Logo Primary Brand Title (EN)</label>
            <input
              className={inputCls}
              value={form.brand_title_en}
              onChange={(e) =>
                setForm({ ...form, brand_title_en: e.target.value })
              }
            />
          </div>
          <div>
            <label className={labelCls}>Logo Primary Brand Title (AM)</label>
            <input
              className={inputCls}
              value={form.brand_title_am}
              onChange={(e) =>
                setForm({ ...form, brand_title_am: e.target.value })
              }
            />
          </div>
          <div>
            <label className={labelCls}>Logo Subtitle Line (EN)</label>
            <input
              className={inputCls}
              value={form.brand_subtitle_en}
              onChange={(e) =>
                setForm({ ...form, brand_subtitle_en: e.target.value })
              }
            />
          </div>
          <div>
            <label className={labelCls}>Logo Subtitle Line (AM)</label>
            <input
              className={inputCls}
              value={form.brand_subtitle_am}
              onChange={(e) =>
                setForm({ ...form, brand_subtitle_am: e.target.value })
              }
            />
          </div>
          <div>
            <label className={labelCls}>Company Slogan (EN)</label>
            <input
              className={inputCls}
              value={form.slogan_en}
              onChange={(e) => setForm({ ...form, slogan_en: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>Company Slogan (AM)</label>
            <input
              className={inputCls}
              value={form.slogan_am}
              onChange={(e) => setForm({ ...form, slogan_am: e.target.value })}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end pt-2">
          <div>
            <label className={labelCls}>Custom Logo Image URL (Optional)</label>
            <input
              className={inputCls}
              placeholder="Leave empty for default monogram"
              value={form.logo_url || ""}
              onChange={(e) =>
                setForm({ ...form, logo_url: e.target.value || null })
              }
            />
          </div>
          <div>
            <label className={labelCls}>Logo Display Mode</label>
            <select
              className={inputCls}
              value={form.logo_display_mode || "symbol_and_text"}
              onChange={(e) =>
                setForm({
                  ...form,
                  logo_display_mode: e.target
                    .value as CompanySettings["logo_display_mode"],
                })
              }
            >
              <option value="symbol_and_text">
                Symbol / Icon + Brand Text
              </option>
              <option value="image_only">
                Uploaded Logo Image Only
              </option>
            </select>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <label className="inline-flex items-center gap-1.5 rounded-md bg-[#172D3D] hover:bg-[#1E3A4F] text-white font-bold text-xs px-3.5 py-2.5 cursor-pointer">
              <Upload className="w-3.5 h-3.5 text-[#C69A55]" />
              <span>Upload Logo</span>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) =>
                  handleSettingImageUpload(e, "logo_url", "Logo uploaded and applied.")
                }
              />
            </label>
            {form.logo_url && (
              <button
                type="button"
                onClick={() =>
                  handleResetNullableImage("logo_url", "Logo reset to default monogram.")
                }
                className="inline-flex items-center gap-1 rounded-md border border-[#E6E4DC] hover:border-red-300 text-xs font-semibold text-[#343A40] px-3 py-2.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
          <div>
            <label className={labelCls}>Browser Tab Icon / Favicon URL (Optional)</label>
            <input
              className={inputCls}
              placeholder="Defaults to Custom Logo or built-in icon"
              value={form.favicon_url || ""}
              onChange={(e) =>
                setForm({ ...form, favicon_url: e.target.value || null })
              }
            />
          </div>
          <div className="flex items-center gap-2">
            <label className="inline-flex items-center gap-1.5 rounded-md border border-[#E6E4DC] hover:border-[#C69A55] bg-[#F3F2ED] text-[#172D3D] font-bold text-xs px-3.5 py-2.5 cursor-pointer">
              <Upload className="w-3.5 h-3.5 text-[#C69A55]" />
              <span>Upload Favicon</span>
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) =>
                  handleSettingImageUpload(e, "favicon_url", "Favicon uploaded and applied.")
                }
              />
            </label>
            {form.favicon_url && (
              <button
                type="button"
                onClick={() =>
                  handleResetNullableImage("favicon_url", "Favicon reset to default.")
                }
                className="inline-flex items-center gap-1 rounded-md border border-[#E6E4DC] text-xs font-semibold text-[#343A40] px-3 py-2.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 2. Hero Section & Images */}
      <div className="bg-white rounded-2xl border border-[#E6E4DC] p-6 space-y-4 shadow-xs">
        <div className="border-b border-[#E6E4DC] pb-3">
          <h3 className="font-heading text-base font-extrabold text-[#172D3D]">
            2. Homepage Hero & Visuals
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className={labelCls}>Hero Eyebrow (EN)</label>
            <input
              className={inputCls}
              value={form.hero_eyebrow_en}
              onChange={(e) =>
                setForm({ ...form, hero_eyebrow_en: e.target.value })
              }
            />
          </div>
          <div>
            <label className={labelCls}>Hero Eyebrow (AM)</label>
            <input
              className={inputCls}
              value={form.hero_eyebrow_am}
              onChange={(e) =>
                setForm({ ...form, hero_eyebrow_am: e.target.value })
              }
            />
          </div>
          <div>
            <label className={labelCls}>Hero Headline Line 1 (EN)</label>
            <input
              className={inputCls}
              value={form.hero_title_line1_en}
              onChange={(e) =>
                setForm({ ...form, hero_title_line1_en: e.target.value })
              }
            />
          </div>
          <div>
            <label className={labelCls}>Hero Headline Line 2 Gold (EN)</label>
            <input
              className={inputCls}
              value={form.hero_title_line2_en}
              onChange={(e) =>
                setForm({ ...form, hero_title_line2_en: e.target.value })
              }
            />
          </div>
          <div>
            <label className={labelCls}>Hero Headline Line 1 (AM)</label>
            <input
              className={inputCls}
              value={form.hero_title_line1_am}
              onChange={(e) =>
                setForm({ ...form, hero_title_line1_am: e.target.value })
              }
            />
          </div>
          <div>
            <label className={labelCls}>Hero Headline Line 2 Gold (AM)</label>
            <input
              className={inputCls}
              value={form.hero_title_line2_am}
              onChange={(e) =>
                setForm({ ...form, hero_title_line2_am: e.target.value })
              }
            />
          </div>
          <div>
            <label className={labelCls}>Hero Description (EN)</label>
            <textarea
              rows={2}
              className={inputCls}
              value={form.hero_description_en}
              onChange={(e) =>
                setForm({ ...form, hero_description_en: e.target.value })
              }
            />
          </div>
          <div>
            <label className={labelCls}>Hero Description (AM)</label>
            <textarea
              rows={2}
              className={inputCls}
              value={form.hero_description_am}
              onChange={(e) =>
                setForm({ ...form, hero_description_am: e.target.value })
              }
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end pt-2">
          <div>
            <label className={labelCls}>Hero Background Image URL</label>
            <div className="flex gap-2">
              <input
                className={inputCls}
                value={form.hero_image_url}
                onChange={(e) =>
                  setForm({ ...form, hero_image_url: e.target.value })
                }
              />
              <label className="shrink-0 inline-flex items-center gap-1.5 rounded-md bg-[#172D3D] text-white font-bold text-xs px-3 py-2 cursor-pointer">
                <Upload className="w-3.5 h-3.5 text-[#C69A55]" />
                <span>Upload</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) =>
                    handleSettingImageUpload(
                      e,
                      "hero_image_url",
                      "Hero background image updated."
                    )
                  }
                />
              </label>
            </div>
          </div>

          <div>
            <label className={labelCls}>About / Cityscape Image URL</label>
            <div className="flex gap-2">
              <input
                className={inputCls}
                value={form.about_image_url}
                onChange={(e) =>
                  setForm({ ...form, about_image_url: e.target.value })
                }
              />
              <label className="shrink-0 inline-flex items-center gap-1.5 rounded-md bg-[#172D3D] text-white font-bold text-xs px-3 py-2 cursor-pointer">
                <Upload className="w-3.5 h-3.5 text-[#C69A55]" />
                <span>Upload</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) =>
                    handleSettingImageUpload(
                      e,
                      "about_image_url",
                      "About image updated."
                    )
                  }
                />
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* 3. About, Vision, Mission & Global CTA */}
      <div className="bg-white rounded-2xl border border-[#E6E4DC] p-6 space-y-4 shadow-xs">
        <div className="border-b border-[#E6E4DC] pb-3">
          <h3 className="font-heading text-base font-extrabold text-[#172D3D]">
            3. About, Vision, Mission & CTA Banner
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className={labelCls}>About Heading (EN)</label>
            <input
              className={inputCls}
              value={form.about_title_en}
              onChange={(e) =>
                setForm({ ...form, about_title_en: e.target.value })
              }
            />
          </div>
          <div>
            <label className={labelCls}>About Heading (AM)</label>
            <input
              className={inputCls}
              value={form.about_title_am}
              onChange={(e) =>
                setForm({ ...form, about_title_am: e.target.value })
              }
            />
          </div>
          <div>
            <label className={labelCls}>About Description (EN)</label>
            <textarea
              rows={3}
              className={inputCls}
              value={form.about_description_en}
              onChange={(e) =>
                setForm({ ...form, about_description_en: e.target.value })
              }
            />
          </div>
          <div>
            <label className={labelCls}>About Description (AM)</label>
            <textarea
              rows={3}
              className={inputCls}
              value={form.about_description_am}
              onChange={(e) =>
                setForm({ ...form, about_description_am: e.target.value })
              }
            />
          </div>
          <div>
            <label className={labelCls}>Vision Statement (EN)</label>
            <textarea
              rows={2}
              className={inputCls}
              value={form.vision_en}
              onChange={(e) => setForm({ ...form, vision_en: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>Vision Statement (AM)</label>
            <textarea
              rows={2}
              className={inputCls}
              value={form.vision_am}
              onChange={(e) => setForm({ ...form, vision_am: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>Mission Statement (EN)</label>
            <textarea
              rows={2}
              className={inputCls}
              value={form.mission_en}
              onChange={(e) => setForm({ ...form, mission_en: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>Mission Statement (AM)</label>
            <textarea
              rows={2}
              className={inputCls}
              value={form.mission_am}
              onChange={(e) => setForm({ ...form, mission_am: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>CTA Banner Heading (EN)</label>
            <input
              className={inputCls}
              value={form.cta_heading_en}
              onChange={(e) =>
                setForm({ ...form, cta_heading_en: e.target.value })
              }
            />
          </div>
          <div>
            <label className={labelCls}>CTA Banner Heading (AM)</label>
            <input
              className={inputCls}
              value={form.cta_heading_am}
              onChange={(e) =>
                setForm({ ...form, cta_heading_am: e.target.value })
              }
            />
          </div>
          <div>
            <label className={labelCls}>CTA Banner Subtitle (EN)</label>
            <input
              className={inputCls}
              value={form.cta_subtitle_en}
              onChange={(e) =>
                setForm({ ...form, cta_subtitle_en: e.target.value })
              }
            />
          </div>
          <div>
            <label className={labelCls}>CTA Banner Subtitle (AM)</label>
            <input
              className={inputCls}
              value={form.cta_subtitle_am}
              onChange={(e) =>
                setForm({ ...form, cta_subtitle_am: e.target.value })
              }
            />
          </div>
          <div>
            <label className={labelCls}>CTA Button Label (EN)</label>
            <input
              className={inputCls}
              value={form.cta_button_en}
              onChange={(e) =>
                setForm({ ...form, cta_button_en: e.target.value })
              }
            />
          </div>
          <div>
            <label className={labelCls}>CTA Button Label (AM)</label>
            <input
              className={inputCls}
              value={form.cta_button_am}
              onChange={(e) =>
                setForm({ ...form, cta_button_am: e.target.value })
              }
            />
          </div>
        </div>
      </div>

      {/* 4. Contact, Location, Social & Footer */}
      <div className="bg-white rounded-2xl border border-[#E6E4DC] p-6 space-y-4 shadow-xs">
        <div className="border-b border-[#E6E4DC] pb-3">
          <h3 className="font-heading text-base font-extrabold text-[#172D3D]">
            4. Contact Details, Location, Social Links & Footer
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className={labelCls}>Location Badge (EN)</label>
            <input
              className={inputCls}
              value={form.location_en}
              onChange={(e) =>
                setForm({ ...form, location_en: e.target.value })
              }
            />
          </div>
          <div>
            <label className={labelCls}>Location Badge (AM)</label>
            <input
              className={inputCls}
              value={form.location_am}
              onChange={(e) =>
                setForm({ ...form, location_am: e.target.value })
              }
            />
          </div>
          <div>
            <label className={labelCls}>Official Phone</label>
            <input
              className={inputCls}
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>Official Email</label>
            <input
              className={inputCls}
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>Office Address (EN)</label>
            <input
              className={inputCls}
              value={form.office_address_en}
              onChange={(e) =>
                setForm({ ...form, office_address_en: e.target.value })
              }
            />
          </div>
          <div>
            <label className={labelCls}>Office Address (AM)</label>
            <input
              className={inputCls}
              value={form.office_address_am}
              onChange={(e) =>
                setForm({ ...form, office_address_am: e.target.value })
              }
            />
          </div>
          <div>
            <label className={labelCls}>Working Hours (EN)</label>
            <input
              className={inputCls}
              value={form.working_hours_en}
              onChange={(e) =>
                setForm({ ...form, working_hours_en: e.target.value })
              }
            />
          </div>
          <div>
            <label className={labelCls}>Working Hours (AM)</label>
            <input
              className={inputCls}
              value={form.working_hours_am}
              onChange={(e) =>
                setForm({ ...form, working_hours_am: e.target.value })
              }
            />
          </div>
          <div>
            <label className={labelCls}>Map Latitude</label>
            <input
              type="number"
              step="any"
              className={inputCls}
              value={form.map_lat}
              onChange={(e) =>
                setForm({ ...form, map_lat: parseFloat(e.target.value) || 0 })
              }
            />
          </div>
          <div>
            <label className={labelCls}>Map Longitude</label>
            <input
              type="number"
              step="any"
              className={inputCls}
              value={form.map_lng}
              onChange={(e) =>
                setForm({ ...form, map_lng: parseFloat(e.target.value) || 0 })
              }
            />
          </div>
          <div>
            <label className={labelCls}>LinkedIn URL</label>
            <input
              className={inputCls}
              value={form.linkedin_url}
              onChange={(e) => setForm({ ...form, linkedin_url: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>Facebook URL</label>
            <input
              className={inputCls}
              value={form.facebook_url}
              onChange={(e) => setForm({ ...form, facebook_url: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>Telegram URL</label>
            <input
              className={inputCls}
              value={form.telegram_url}
              onChange={(e) => setForm({ ...form, telegram_url: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>YouTube URL</label>
            <input
              className={inputCls}
              value={form.youtube_url}
              onChange={(e) => setForm({ ...form, youtube_url: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>Footer Rights Text (EN)</label>
            <input
              className={inputCls}
              value={form.footer_rights_en}
              onChange={(e) =>
                setForm({ ...form, footer_rights_en: e.target.value })
              }
            />
          </div>
          <div>
            <label className={labelCls}>Footer Rights Text (AM)</label>
            <input
              className={inputCls}
              value={form.footer_rights_am}
              onChange={(e) =>
                setForm({ ...form, footer_rights_am: e.target.value })
              }
            />
          </div>
        </div>

        <div className="pt-3 border-t border-[#E6E4DC] flex justify-end">
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-md bg-[#C69A55] hover:bg-[#B08540] text-[#172D3D] font-bold text-xs px-5 py-2.5 cursor-pointer"
          >
            <Check className="w-4 h-4" />
            <span>Save All Settings</span>
          </button>
        </div>
      </div>
    </form>
  );
}

export function UsersManager({
  users,
  onMutate,
}: EditorSharedProps & { users: AdminUserProfile[] }) {
  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [role, setRole] = useState<UserRole>("editor");

  async function addUser(e: React.FormEvent) {
    e.preventDefault();
    await onMutate(
      "users",
      "upsert",
      {
        email,
        full_name: fullName,
        role,
        is_active: true,
        last_sign_in: null,
      },
      "User role saved."
    );
    setEmail("");
    setFullName("");
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-heading text-xl font-extrabold text-[#172D3D]">
          Users & Role Management ({users.length})
        </h2>
        <p className="text-xs text-[#4A5560]">
          Control administrative permissions (Super Admin, Admin, Editor).
        </p>
      </div>

      <form
        onSubmit={addUser}
        className="bg-white rounded-xl border border-[#E6E4DC] p-5 grid grid-cols-1 md:grid-cols-4 gap-3 items-end"
      >
        <div>
          <label className={labelCls}>Full Name</label>
          <input
            required
            className={inputCls}
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />
        </div>
        <div>
          <label className={labelCls}>Email</label>
          <input
            required
            type="email"
            className={inputCls}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div>
          <label className={labelCls}>Role</label>
          <select
            className={inputCls}
            value={role}
            onChange={(e) => setRole(e.target.value as UserRole)}
          >
            <option value="super_admin">Super Admin</option>
            <option value="admin">Admin</option>
            <option value="editor">Editor</option>
          </select>
        </div>
        <button
          type="submit"
          className="rounded-md bg-[#172D3D] text-white font-bold text-xs px-4 py-2.5 cursor-pointer"
        >
          Add / Update User
        </button>
      </form>

      <div className="bg-white rounded-xl border border-[#E6E4DC] overflow-hidden">
        <table className="w-full text-left text-xs">
          <thead className="bg-[#F3F2ED] text-[#172D3D] uppercase font-bold">
            <tr>
              <th className="p-3">Name</th>
              <th className="p-3">Email</th>
              <th className="p-3">Role</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E6E4DC]">
            {users.map((u) => (
              <tr key={u.id}>
                <td className="p-3 font-semibold text-[#172D3D]">{u.full_name}</td>
                <td className="p-3">{u.email}</td>
                <td className="p-3 uppercase font-bold text-[#C69A55]">{u.role}</td>
                <td className="p-3">{u.is_active ? "Active" : "Disabled"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
