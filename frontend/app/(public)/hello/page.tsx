// app/page.tsx
import { Hero } from "@/components/hero"
import { ProjectsMarquee } from "@/components/projects-marquee"

export default function HelloPage() {
  return (
    <>
        <Hero />
        <section className="mt-12 md:mt-16">
            <ProjectsMarquee
                items={[
                    { src: "/cover-1.jpg", alt: "Agent Dashboard", href: "/projects/agent-dashboard" },
                    { src: "/cover-1.jpg", alt: "RAG Search", href: "/projects/rag-search" },
                    { src: "/cover-3.jpg", alt: "Automation Pipeline", href: "/projects/automation" },
                    { src: "/cover-3.jpg", alt: "AI Copilot", href: "/projects/copilot" },
                    { src: "/cover-1.jpg", alt: "Data Visualization", href: "/projects/data-viz" },
                ]}
                speedSec={20}
                height={150}
                className="bg-background"
            />

            {/* 第二行（可选，反向滚动，速度略不同，层次更丰富） */}
            <ProjectsMarquee
                items={[
                    { src: "/cover-1.jpg", alt: "Fintech Bot", href: "/projects/fintech-bot" },
                    { src: "/cover-3.jpg", alt: "Ops Console", href: "/projects/ops-console" },
                    { src: "/cover-3.jpg", alt: "Marketing Generator", href: "/projects/marketing-gen" },
                    { src: "/cover-1.jpg", alt: "QA Assistant", href: "/projects/qa-assistant" },
                    { src: "/cover-1.jpg", alt: "Analytics", href: "/projects/analytics" },
                ]}
                reverse
                speedSec={28}
                height={150}
                className="mt-8 bg-background"
            />
        </section>
        
        <section className="container-2xl mx-auto px-6">
            <div className="mt-12 md:mt-16 border-t">
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-8 md:gap-12 items-center py-10">
                <span className="text-gray-500 font-semibold text-lg">Next.js</span>
                <span className="text-gray-500 font-semibold text-lg">Tailwind</span>
                <span className="text-gray-500 font-semibold text-lg">LangChain</span>
                <span className="text-gray-500 font-semibold text-lg">OpenAI</span>
                <span className="text-gray-500 font-semibold text-lg">Vercel</span>
                <span className="text-gray-500 font-semibold text-lg">GitHub</span>
                </div>
            </div>
        </section>
    </>
  )
}
