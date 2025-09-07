import { ArticleCard } from "@/app/blog/components/artical-card"
import { type Post } from "@/lib/data"

export function FeaturedGrid({ posts }: { posts: Post[] }) {
  const featured = posts.find((p) => p.featured) ?? posts[0]
  const side = posts.filter((p) => p.id !== featured.id).slice(0, 2)
  return (
    <section className="py-8">
      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-2 animate-fade-in-up">
          <ArticleCard post={featured} variant="featured" />
        </div>
        <div className="flex flex-col gap-6">
          {side.map((p) => (
            <ArticleCard key={p.id} post={p} variant="side" />
          ))}
        </div>
      </div>
    </section>
  )
}
