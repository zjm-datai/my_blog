import Link from "next/link"

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-background text-foreground">
      {/* 背景网格 */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 
          [background-image:linear-gradient(to_right,theme(colors.gray.200/30)_1px,transparent_1px),
          linear-gradient(to_bottom,theme(colors.gray.200/30)_1px,transparent_1px)]
          bg-[size:120px_120px] 
          dark:[background-image:linear-gradient(to_right,theme(colors.gray.700/40)_1px,transparent_1px),
          linear-gradient(to_bottom,theme(colors.gray.700/40)_1px,transparent_1px)]
          mask-image:[linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)]"
      />

      <div className="container-2xl mx-auto px-6">
        {/* 顶部提示条 */}
        <div className="pt-12">
          <div className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs md:text-sm bg-background/70 backdrop-blur">
            <span className="size-2 rounded-full bg-blue-600" />
            <span className="font-medium">Hey 👋 我是一个 AI 时代的开发者</span>
          </div>
        </div>

        {/* 主体 */}
        <div className="grid grid-cols-1 md:grid-cols-12 mt-10 gap-x-8">
          {/* 左列文字 */}
          <div className="md:col-span-8">
            <h1 className="text-5xl md:text-7xl font-semibold leading-[1.1] tracking-tight">
              帮您落地 AI 项目
            </h1>

            <p className="mt-6 max-w-2xl text-base md:text-lg text-muted-foreground leading-relaxed">
              我热爱代码，擅长把 AI 融入到各种场景：自动化、智能应用、RAG
              系统、智能助手……  
              如果你想把想法变成真正有用的产品，我可以帮你搞定。
            </p>

            <div className="mt-8 flex items-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-md
                  px-5 py-3 text-sm md:text-base font-medium
                  bg-blue-600 text-white shadow-[0_0_0_1px_theme(colors.blue.600)]
                  hover:bg-blue-600/90 focus-visible:outline-none 
                  focus-visible:ring-2 focus-visible:ring-blue-600/50
                  transition"
              >
                一起合作吧
                <svg
                  className="ml-2 size-4"
                  viewBox="0 0 20 20"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M7 5l6 5-6 5"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>

              <Link
                href="/projects"
                className="text-sm md:text-base text-blue-600 hover:underline underline-offset-4"
              >
                查看作品
              </Link>
            </div>
          </div>

          {/* 右列说明块 */}
          <div className="mt-10 md:mt-2 md:col-span-4 md:pl-6 md:border-l">
            <div className="flex items-start gap-3">
              <p className="text-sm text-muted-foreground">
                专注 AI 应用开发，追求优雅的代码与简洁的体验。  
                时代在变，技术在进化，而我正站在浪潮之上。
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
