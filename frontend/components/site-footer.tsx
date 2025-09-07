// components/site-footer.tsx
import Link from "next/link"

export function SiteFooter() {
  return (
    <footer className="border-t bg-muted/40">
      <div className="container-2xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-muted-foreground">
        {/* 左侧版权信息 */}
        <p className="text-center md:text-left">
          © {new Date().getFullYear()} Insights. All rights reserved.
        </p>

        {/* 右侧导航 / 社交 */}
        <div className="flex items-center gap-6">
          <Link href="/about" className="hover:text-foreground transition-colors">
            About
          </Link>
          <Link href="/contact" className="hover:text-foreground transition-colors">
            Contact
          </Link>
          <a
            href="https://twitter.com/yourhandle"
            target="_blank"
            rel="noreferrer"
            className="hover:text-foreground transition-colors"
          >
            Twitter
          </a>
          <a
            href="https://github.com/yourrepo"
            target="_blank"
            rel="noreferrer"
            className="hover:text-foreground transition-colors"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  )
}
