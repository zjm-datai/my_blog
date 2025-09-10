"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

import { cn } from "@/lib/utils";
import {
  Home,
  User,
  FileText,
  ChevronLeft,
  ChevronRight,
  Cog,
  Trash,
  Paperclip,
} from "lucide-react";

type MatchMode = "exact" | "segment";

const topNavItems = [
  { name: "Dashboard", href: "/dashboard", icon: Home, match: "exact" as MatchMode },
  { name: "Account", href: "/dashboard/account", icon: User, match: "exact" as MatchMode },
  { name: "Editor", href: "/dashboard/editor", icon: FileText, match: "exact" as MatchMode },
];

const privateItems = [
  { name: "常用", href: "/math", icon: FileText, match: "segment" as MatchMode },
  { name: "常用", href: "/algebra", icon: FileText, match: "segment" as MatchMode },
  { name: "常用", href: "/english", icon: FileText, match: "segment" as MatchMode },
  { name: "常用", href: "/common", icon: FileText, match: "segment" as MatchMode },
  { name: "test", href: "/test", icon: FileText, match: "segment" as MatchMode },
  { name: "Tasks", href: "/tasks", icon: FileText, match: "segment" as MatchMode },
  { name: "New page", href: "/new", icon: FileText, match: "segment" as MatchMode },
];

const settingsItems = [
  { name: "Settings", href: "/settings", icon: Cog, match: "segment" as MatchMode },
  { name: "Marketplace", href: "/marketplace", icon: Paperclip, match: "segment" as MatchMode },
  { name: "Trash", href: "/trash", icon: Trash, match: "segment" as MatchMode },
];

function isActive(pathname: string, href: string, mode: MatchMode) {
  if (mode === "exact") return pathname === href;
  // segment：/a 或 /a/... 都算
  return pathname === href || pathname.startsWith(href + "/");
}

function NavItem({
  href,
  name,
  Icon,
  active,
  collapsed,
}: {
  href: string;
  name: string;
  Icon: any;
  active: boolean;
  collapsed: boolean;
}) {
  return (
    <Link href={href} title={collapsed ? name : undefined}>
      <Button
        variant={active ? "default" : "secondary"}
        aria-current={active ? "page" : undefined}
        className={cn(
          "w-full justify-start gap-2 py-2 px-2 rounded-md",
          collapsed ? "justify-center" : "justify-start"
        )}
      >
        <Icon className="h-4 w-4 shrink-0" />
        <span
          className={cn(
            "transition-opacity duration-200",
            collapsed ? "opacity-0 w-0 overflow-hidden" : "opacity-100 w-auto"
          )}
        >
          {name}
        </span>
      </Button>
    </Link>
  );
}

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  const activeMap = useMemo(() => {
    const m = new Map<string, boolean>();
    [...topNavItems, ...privateItems, ...settingsItems].forEach((i) => {
      m.set(i.href, isActive(pathname, i.href, i.match));
    });
    return m;
  }, [pathname]);

  return (
    <div className="flex w-full h-screen bg-background text-foreground">
      {/* Sidebar */}
      <aside
        className={cn(
          "h-full border-r bg-card/70 backdrop-blur",
          "transition-[width] duration-300 ease-in-out overflow-hidden",
          collapsed ? "w-16" : "w-64"
        )}
      >
        {/* Header（确保可点击：不使用绝对定位/遮罩层） */}
        <div className="flex items-center justify-between px-3 py-3 border-b">
          {!collapsed && (
            <div className="flex items-center gap-2">
              <Link href="/hello" className="text-base font-semibold tracking-tight whitespace-nowrap">
                📒 积木
              </Link>
              <div className="h-4 w-[1.25px] bg-gray-400 shrink-0" />
              <Badge variant="outline" className="text-xs text-gray-500">
                测试版
              </Badge>
            </div>
          )}

          <Button
            size="icon"
            variant="ghost"
            onClick={() => setCollapsed((v) => !v)}
            className="shrink-0"
            aria-label={collapsed ? "展开侧栏" : "收起侧栏"}
          >
            {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </Button>
        </div>

        {/* Overview */}
        <div className="mt-4 px-2 pt-2">
          <div className={cn("px-2 text-[11px] text-muted-foreground uppercase tracking-wide", collapsed && "opacity-0")}>
            Overview
          </div>
          <nav className="mt-3 flex flex-col gap-1">
            {topNavItems.map((item) => (
              <NavItem
                key={item.href}
                href={item.href}
                name={item.name}
                Icon={item.icon}
                collapsed={collapsed}
                active={!!activeMap.get(item.href)}
              />
            ))}
          </nav>
        </div>

        {/* Private */}
        <div className="mt-4 px-2 pt-4">
          <div className={cn("px-2 text-[11px] text-muted-foreground uppercase tracking-wide", collapsed && "opacity-0")}>
            Private
          </div>
          <nav className="mt-3 flex flex-col gap-1">
            {privateItems.map((item) => (
              <NavItem
                key={item.href}
                href={item.href}
                name={item.name}
                Icon={item.icon}
                collapsed={collapsed}
                active={!!activeMap.get(item.href)}
              />
            ))}
          </nav>
        </div>

        {/* Settings */}
        <div className="mt-4 px-2 pt-4 pb-3">
          <div className={cn("px-2 text-[11px] text-muted-foreground uppercase tracking-wide", collapsed && "opacity-0")}>
            Others
          </div>
          <nav className="mt-3 flex flex-col gap-1">
            {settingsItems.map((item) => (
              <NavItem
                key={item.href}
                href={item.href}
                name={item.name}
                Icon={item.icon}
                collapsed={collapsed}
                active={!!activeMap.get(item.href)}
              />
            ))}
          </nav>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 min-w-0 flex flex-col h-full">
        <header className="h-14 border-b bg-background/60 backdrop-blur flex items-center justify-between px-4">
          <div className="text-sm text-muted-foreground">Welcome back 👋</div>
        </header>
        <main className="flex-1 overflow-y-auto p-6">{children}</main>
      </div>
    </div>
  );
}
