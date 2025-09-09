"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { ReactNode, useState } from "react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import {
  Home,
  User,
  FileText,
  ChevronLeft,
  ChevronRight,
  Bell,
  PlusCircle,
  Search,
} from "lucide-react"

const navItems = [
  { name: "Dashboard", href: "/dashboard", icon: Home },
  { name: "Account", href: "/dashboard/account", icon: User },
  { name: "Editor", href: "/dashboard/editor", icon: FileText },
]

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const [collapsed, setCollapsed] = useState(false)

  return (
    <div className="flex min-h-screen w-full bg-background">
      {/* Sidebar */}
      <aside
        className={cn(
          "h-screen border-r bg-card flex flex-col transition-[width] duration-300 ease-in-out",
          collapsed ? "w-16" : "w-64"
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <div
            className={cn(
              "text-lg font-bold whitespace-nowrap overflow-hidden transition-all duration-300",
              collapsed ? "opacity-0 w-0" : "opacity-100 w-auto"
            )}
          >
            📒 积木博客
          </div>
          <Button
            size="icon"
            onClick={() => setCollapsed(!collapsed)}
            className="ml-auto bg-white shadow-none hover:shadow-sm"
          >
            {collapsed ? <ChevronRight /> : <ChevronLeft />}
          </Button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 flex flex-col gap-1 p-2">
          {navItems.map((item) => {
            const Icon = item.icon
            const active = pathname === item.href
            return (
              <Link key={item.href} href={item.href}>
                <Button
                  variant={active ? "default" : "secondary"}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "w-full justify-start gap-2 transition-colors",
                    collapsed && "justify-center"
                  )}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span
                    className={cn(
                      "whitespace-nowrap overflow-hidden transition-all duration-300",
                      collapsed ? "opacity-0 w-0" : "opacity-100 w-auto ml-2"
                    )}
                  >
                    {item.name}
                  </span>
                </Button>
              </Link>
            )
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t text-xs text-muted-foreground">
          <div
            className={cn(
              "whitespace-nowrap overflow-hidden transition-all duration-300",
              collapsed ? "opacity-0 w-0" : "opacity-100 w-auto"
            )}
          >
            © 2025 积木博客
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col">
        {/* Top bar */}
        <header className="h-14 border-b bg-background flex items-center justify-between px-4">
          <div className="flex items-center gap-2 flex-1">
            <Search className="h-4 w-4 text-muted-foreground" />
            <input
              placeholder="搜索文章..."
              className="flex-1 bg-transparent outline-none text-sm placeholder:text-muted-foreground"
            />
          </div>
          <div className="flex items-center gap-2">
            <Button size="sm" variant="secondary">
              <Bell className="h-4 w-4" />
            </Button>
            <Button
              size="sm"
              variant="default"
              className="flex items-center gap-1 shadow-sm hover:shadow-md"
            >
              <PlusCircle className="h-4 w-4" /> 新建
            </Button>
            <div className="w-8 h-8 rounded-full bg-muted" />
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-6">{children}</main>
      </div>
    </div>
  )
}
