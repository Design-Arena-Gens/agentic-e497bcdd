"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  HandCoins,
  Truck,
  Settings,
  Megaphone,
  PlugZap,
  ShieldCheck,
  ListChecks,
  Wrench,
  FolderKanban,
  Users,
  BarChart3,
  FileStack
} from "lucide-react";
import clsx from "clsx";

const nav = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/my-forms", label: "My Forms", icon: FolderKanban },
  { href: "/collected-leads", label: "Collected Leads", icon: Users },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/templates", label: "Templates", icon: FileStack },
  { href: "/lead-form-builder", label: "Form Builder", icon: Wrench },
  { href: "/pricing", label: "Pricing", icon: HandCoins },
  { href: "/delivery-setup", label: "Delivery Setup", icon: Truck },
  { href: "/marketing", label: "Marketing", icon: Megaphone },
  { href: "/integrations", label: "Integrations", icon: PlugZap },
  { href: "/settings", label: "Settings", icon: Settings },
  { href: "/superadmin", label: "Superadmin", icon: ShieldCheck },
  { href: "/task-manager-guide", label: "Task Guide", icon: ListChecks }
];

export default function Sidebar() {
  const pathname = usePathname();
  return (
    <aside
      className="fixed left-0 top-0 h-screen w-[var(--sidebar-width)] border-r border-border bg-white z-40"
      aria-label="Shopify-like Sidebar"
    >
      <div className="h-14 flex items-center px-4 border-b border-border">
        <Link href="/" className="font-semibold tracking-tight">
          Embedded App
        </Link>
      </div>
      <nav className="p-3 space-y-1 overflow-y-auto h-[calc(100%-56px)] scrollbar-thin">
        {nav.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={clsx(
                "flex items-center gap-3 rounded-md px-3 py-2 text-sm",
                active
                  ? "bg-muted text-foreground"
                  : "text-slate-600 hover:bg-muted"
              )}
            >
              <Icon className="h-4 w-4" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
