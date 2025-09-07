"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Github } from "lucide-react"

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 w-full border-b backdrop-blur">
      <div className="max-w-7xl w-full mx-auto h-16 flex items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2 font-semibold">
            <span className="rounded-md bg-sky-600 text-white text-lg px-2 py-1">
              可秀
            </span>
          </Link>
          <nav className="hidden md:flex items-center gap-5 text-sm text-muted-foreground">
            <Link href="/blog">博客</Link>
            <Link href="#">项目</Link>
            <Link href="#">关于我</Link>
            <Link href="#">联系我</Link>
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" asChild>
            <a href="https://github.com" target="_blank" rel="noreferrer" className="flex items-center gap-2">
              <Github className="h-4 w-4" />
              <span className="hidden sm:inline">0k</span>
            </a>
          </Button>
        </div>
      </div>
    </header>
  )
}