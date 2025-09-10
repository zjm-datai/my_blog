import "./globals.css"
import { Inter } from "next/font/google"
import { cn } from "@/lib/utils"
import BrowserInitializer from '@/app/components/browser-initializer'

const inter = Inter({ subsets: ["latin"] })

export const metadata = {
  title: "zjm-blog",
  description: "blog",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body className={cn("min-h-screen font-sans flex flex-col", inter.className)}>
        <BrowserInitializer>
          <main>{children}</main>
        </BrowserInitializer>
      </body>
    </html>
  )
}
