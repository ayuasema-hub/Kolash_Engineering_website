"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Activity,
  ExternalLink,
  FolderKanban,
  Handshake,
  Image as ImageIcon,
  Inbox,
  Languages,
  Layers,
  LayoutDashboard,
  LogOut,
  Menu,
  Newspaper,
  Settings,
  Shield,
  Users,
  X,
} from "lucide-react";
import { useState } from "react";
import { KolashSymbol } from "@/components/brand/KolashLogo";
import {
  EmployeesManager,
  InquiriesManager,
  MediaLibraryManager,
  NewsManager,
  PartnersManager,
  ProjectsManager,
  ServicesManager,
  SettingsManager,
  TranslationsManager,
  UsersManager,
} from "@/components/admin/AdminModuleEditors";
import type { AdminSession } from "@/lib/auth/session";
import type { CmsStore, MediaAsset } from "@/types/database";

type AdminTab =
  | "dashboard"
  | "projects"
  | "services"
  | "employees"
  | "partners"
  | "news"
  | "inquiries"
  | "media"
  | "translations"
  | "settings"
  | "users";

interface AdminDashboardClientProps {
  initialStore: CmsStore & { backendMode: "supabase" | "development" };
  session: AdminSession;
}

export function AdminDashboardClient({
  initialStore,
  session,
}: AdminDashboardClientProps) {
  const router = useRouter();
  const [store, setStore] = useState(initialStore);
  const [activeTab, setActiveTab] = useState<AdminTab>("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const navItems: { id: AdminTab; label: string; icon: typeof LayoutDashboard }[] = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "projects", label: "Projects", icon: FolderKanban },
    { id: "services", label: "Services", icon: Layers },
    { id: "employees", label: "Employees", icon: Users },
    { id: "partners", label: "Partners", icon: Handshake },
    { id: "news", label: "News", icon: Newspaper },
    { id: "inquiries", label: "Inquiries", icon: Inbox },
    { id: "media", label: "Media Library", icon: ImageIcon },
    { id: "translations", label: "EN / አማ Content", icon: Languages },
    { id: "settings", label: "Website Settings", icon: Settings },
    { id: "users", label: "Users & Roles", icon: Shield },
  ];

  async function refreshStore() {
    const res = await fetch("/api/admin/store");
    if (res.ok) {
      const data = (await res.json()) as {
        store: CmsStore & { backendMode: "supabase" | "development" };
      };
      setStore(data.store);
    }
  }

  async function handleMutate(
    resource: string,
    action: "upsert" | "delete" | "update_status",
    payload: Record<string, unknown>,
    successMsg?: string
  ) {
    const res = await fetch("/api/admin/resources", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ resource, action, payload }),
    });
    if (res.ok) {
      await refreshStore();
      setToast(successMsg || "Saved successfully.");
      setTimeout(() => setToast(null), 3000);
    } else {
      const err = (await res.json()) as { error?: string };
      setToast(err.error || "Action failed.");
      setTimeout(() => setToast(null), 4000);
    }
  }

  async function handleUploadImage(
    file: File,
    category: MediaAsset["category"]
  ): Promise<string | null> {
    const fd = new FormData();
    fd.append("file", file);
    fd.append("category", category);
    const res = await fetch("/api/admin/upload", {
      method: "POST",
      body: fd,
    });
    if (!res.ok) {
      setToast("Upload failed (check image type/size).");
      return null;
    }
    const data = (await res.json()) as { asset: MediaAsset };
    await refreshStore();
    setToast("Image uploaded.");
    setTimeout(() => setToast(null), 3000);
    return data.asset.url;
  }

  async function handleLogout() {
    await fetch("/api/admin/auth", { method: "DELETE" });
    router.push("/admin/login");
    router.refresh();
  }

  const newInquiriesCount = store.inquiries.filter((i) => i.status === "new").length;

  return (
    <div className="min-h-screen flex bg-[#F3F2ED]">
      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-[#172D3D] text-white flex flex-col transition-transform duration-200 lg:sticky lg:top-0 lg:h-screen lg:shrink-0 lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="h-16 px-5 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2.5 min-w-0">
            <KolashSymbol
              variant="dark-bg"
              size={32}
              logoUrl={store.settings.logo_url}
              alt={store.settings.company_name_en}
            />
            <div className="leading-none min-w-0">
              <span className="font-heading font-extrabold text-sm tracking-wider block truncate">
                {(store.settings.brand_title_en || "KOLASH").toUpperCase()} CMS
              </span>
              <span className="text-[10px] font-semibold text-[#C69A55] uppercase tracking-widest">
                Admin Panel
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1 text-slate-300 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveTab(item.id);
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? "bg-[#C69A55] text-[#172D3D] font-bold"
                    : "text-slate-200 hover:bg-white/10"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </span>
                {item.id === "inquiries" && newInquiriesCount > 0 && (
                  <span
                    className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                      active
                        ? "bg-[#172D3D] text-[#C69A55]"
                        : "bg-[#C69A55] text-[#172D3D]"
                    }`}
                  >
                    {newInquiriesCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-3 border-t border-white/10 space-y-1.5">
          <Link
            href="/"
            className="w-full flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs text-slate-300 hover:bg-white/10 transition-colors"
          >
            <ExternalLink className="w-4 h-4 text-[#C69A55]" />
            <span>View Public Site</span>
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs text-red-300 hover:bg-red-500/15 transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-[#E6E4DC] px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open admin navigation"
              className="lg:hidden p-2 rounded-lg border border-[#E6E4DC] text-[#172D3D] cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <h1 className="font-heading font-extrabold text-base sm:text-lg text-[#172D3D]">
                Dashboard Overview
              </h1>
              <p className="text-[11px] text-[#4A5560] hidden sm:block">
                Welcome, {session.fullName}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span
              className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                store.backendMode === "supabase"
                  ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                  : "bg-amber-50 text-amber-800 border border-amber-200"
              }`}
            >
              {store.backendMode === "supabase"
                ? "Supabase Connected"
                : "Development Mode"}
            </span>
            <span className="hidden sm:inline-block text-xs font-semibold text-[#172D3D] bg-[#F3F2ED] px-3 py-1.5 rounded-lg">
              {session.role}
            </span>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-6">
          {toast && (
            <div
              role="status"
              className="rounded-xl bg-[#172D3D] text-white px-4 py-3 text-xs font-semibold shadow-md border-l-4 border-[#C69A55]"
            >
              {toast}
            </div>
          )}

          {activeTab === "dashboard" && (
            <div className="space-y-6">
              {/* 4 Statistics Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {[
                  {
                    label: "Projects",
                    value: store.projects.length,
                    action: "Manage Projects ->",
                    tab: "projects" as AdminTab,
                    icon: FolderKanban,
                  },
                  {
                    label: "Services",
                    value: store.services.length,
                    action: "Manage Services ->",
                    tab: "services" as AdminTab,
                    icon: Layers,
                  },
                  {
                    label: "Team Roles",
                    value: store.employees.length,
                    action: "Manage Team ->",
                    tab: "employees" as AdminTab,
                    icon: Users,
                  },
                  {
                    label: "Client Inquiries",
                    value: store.inquiries.length,
                    action: "View Inquiries ->",
                    tab: "inquiries" as AdminTab,
                    icon: Inbox,
                  },
                ].map((stat) => {
                  const Icon = stat.icon;
                  return (
                    <div
                      key={stat.label}
                      className="bg-white rounded-2xl border border-[#E6E4DC] p-5 shadow-xs flex flex-col justify-between gap-4"
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="text-xs font-bold uppercase tracking-wider text-[#4A5560]">
                            {stat.label}
                          </p>
                          <p className="font-heading text-3xl font-extrabold text-[#172D3D] mt-1">
                            {stat.value}
                          </p>
                        </div>
                        <div className="w-10 h-10 rounded-xl bg-[#172D3D] text-[#C69A55] flex items-center justify-center">
                          <Icon className="w-5 h-5" />
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveTab(stat.tab)}
                        className="text-left text-xs font-bold text-[#B08540] hover:text-[#172D3D] cursor-pointer"
                      >
                        {stat.action}
                      </button>
                    </div>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Recent Inquiries Table */}
                <div className="lg:col-span-8 bg-white rounded-2xl border border-[#E6E4DC] p-6 shadow-xs">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="font-heading text-lg font-extrabold text-[#172D3D]">
                      Recent Inquiries
                    </h2>
                    <button
                      type="button"
                      onClick={() => setActiveTab("inquiries")}
                      className="text-xs font-bold text-[#C69A55] hover:underline cursor-pointer"
                    >
                      View All
                    </button>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs">
                      <thead className="border-b border-[#E6E4DC] text-[#4A5560] uppercase">
                        <tr>
                          <th className="py-2.5 pr-3">Name</th>
                          <th className="py-2.5 pr-3">Subject</th>
                          <th className="py-2.5 pr-3">Date</th>
                          <th className="py-2.5">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E6E4DC]">
                        {store.inquiries.slice(0, 6).map((inq) => (
                          <tr key={inq.id}>
                            <td className="py-3 pr-3 font-semibold text-[#172D3D]">
                              {inq.full_name}
                            </td>
                            <td className="py-3 pr-3 text-[#343A40]">
                              {inq.subject}
                            </td>
                            <td className="py-3 pr-3 text-[#4A5560]">
                              {inq.created_at.slice(0, 10)}
                            </td>
                            <td className="py-3">
                              <span
                                className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                                  inq.status === "new"
                                    ? "bg-[#C69A55] text-[#172D3D]"
                                    : inq.status === "replied"
                                    ? "bg-emerald-100 text-emerald-800"
                                    : "bg-slate-100 text-slate-700"
                                }`}
                              >
                                {inq.status.replace("_", " ")}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Recent Activity */}
                <div className="lg:col-span-4 bg-white rounded-2xl border border-[#E6E4DC] p-6 shadow-xs">
                  <div className="flex items-center gap-2 mb-4">
                    <Activity className="w-4 h-4 text-[#C69A55]" />
                    <h2 className="font-heading text-lg font-extrabold text-[#172D3D]">
                      Recent Activity
                    </h2>
                  </div>
                  <ul className="space-y-3 text-xs">
                    {store.activities.slice(0, 6).map((act) => (
                      <li
                        key={act.id}
                        className="border-l-2 border-[#C69A55] pl-3 py-0.5"
                      >
                        <p className="font-semibold text-[#172D3D]">
                          {act.action} {act.entity_type}
                        </p>
                        <p className="text-[#4A5560] truncate">
                          {act.entity_label}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {activeTab === "projects" && (
            <ProjectsManager
              projects={store.projects}
              onMutate={handleMutate}
              onUploadImage={handleUploadImage}
            />
          )}
          {activeTab === "services" && (
            <ServicesManager
              services={store.services}
              onMutate={handleMutate}
              onUploadImage={handleUploadImage}
            />
          )}
          {activeTab === "employees" && (
            <EmployeesManager
              employees={store.employees}
              onMutate={handleMutate}
              onUploadImage={handleUploadImage}
            />
          )}
          {activeTab === "partners" && (
            <PartnersManager
              partners={store.partners}
              onMutate={handleMutate}
              onUploadImage={handleUploadImage}
            />
          )}
          {activeTab === "news" && (
            <NewsManager
              news={store.news}
              onMutate={handleMutate}
              onUploadImage={handleUploadImage}
            />
          )}
          {activeTab === "inquiries" && (
            <InquiriesManager
              inquiries={store.inquiries}
              onMutate={handleMutate}
              onUploadImage={handleUploadImage}
            />
          )}
          {activeTab === "media" && (
            <MediaLibraryManager
              media={store.media}
              onMutate={handleMutate}
              onUploadImage={handleUploadImage}
            />
          )}
          {activeTab === "translations" && (
            <TranslationsManager
              translations={store.translations}
              onMutate={handleMutate}
              onUploadImage={handleUploadImage}
            />
          )}
          {activeTab === "settings" && (
            <SettingsManager
              settings={store.settings}
              onMutate={handleMutate}
              onUploadImage={handleUploadImage}
            />
          )}
          {activeTab === "users" && (
            <UsersManager
              users={store.users}
              onMutate={handleMutate}
              onUploadImage={handleUploadImage}
            />
          )}
        </main>
      </div>
    </div>
  );
}
