import { ArticleCard } from "@/app/blog/components/artical-card"
import { Separator } from "@/components/ui/separator"
import { type Post } from "@/lib/data"

export function PostList({ posts }: { posts: Post[] }) {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {posts.map((p, i) => (
        <div key={p.id}>
          <ArticleCard post={p} variant="list" />
          {i !== posts.length - 1 && <Separator className="my-6 md:hidden" />}
        </div>
      ))}
    </div>
  )
}
