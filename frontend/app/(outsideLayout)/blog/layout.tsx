import type { ReactNode } from "react"

export default function BlogLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-100 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-[20vh] bg-gray-200 z-0"></div>
      <div className="container-2xl flex-1 pb-16 relative z-10">
        {children}
      </div>
    </div>
  )
}