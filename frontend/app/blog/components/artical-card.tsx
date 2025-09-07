import Image from "next/image"
import Link from "next/link"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { type Post } from "@/lib/data"

type Variant = "featured" | "side" | "list"

export function ArticleCard({
  post,
  variant = "list",
  className = "",
}: {
  post: Post
  variant?: Variant
  className?: string
}) {
  const hasCover = !!post.cover

  if (variant === "featured") {
    // ===== featured：背景大图 + 左上角文字 =====
    return (
      <Link href={`/posts/${post.id}`} className="block group">
        <Card
          className={[
            "relative overflow-hidden rounded-xl",
            "min-h-[360px] md:min-h-[420px] lg:min-h-[480px]",
            "hover:shadow-lg hover:shadow-gray-500/20",
            "transition-all duration-300 ease-in-out",
            className,
          ].join(" ")}
        >
          {hasCover && (
            <>
              <Image
                src={post.cover!}
                alt={post.title}
                fill
                sizes="100vw"
                className="absolute inset-0 object-cover"
                priority
              />
              {/* 左深右浅的柔和渐变，给文字对比度 */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/35 to-black/10" />
            </>
          )}

          <span
            aria-hidden
            className={[
              "pointer-events-none absolute inset-y-0",
              // 起点稍微在卡片左外侧
              "-left-1/3 w-1/3",
              // 一条斜着的白色高光
              "bg-gradient-to-r from-transparent via-white/60 to-transparent",
              "-skew-x-12 opacity-60",
              // 初始在视口外，hover 时穿过到右边
              "-translate-x-full group-hover:translate-x-[220%]",
              // 动画
              "transition-transform duration-700 ease-out",
              // 提示浏览器做优化
              "[will-change:transform]",
              // 遵循系统的“减少动态效果”设置
              "motion-reduce:transition-none motion-reduce:translate-x-0",
            ].join(" ")}
          />

          {/* 左上角内容块 */}
          <div className="relative z-10 px-6 py-6 md:px-10 md:py-10 max-w-[780px]">
            <Badge variant="secondary" className="mb-3 text-white text-lg uppercase tracking-wide">
              {post.tag}
            </Badge>
            <h2 className="text-2xl md:text-4xl font-semibold text-white drop-shadow-sm">
              {post.title}
            </h2>
            <p className="mt-3 md:mt-4 text-white/90 md:text-lg leading-relaxed line-clamp-3 drop-shadow">
              {post.excerpt}
            </p>
            <div className="mt-6 text-white/80 text-sm flex items-center gap-2">
              <span>by {post.author.name}</span>
              <span className="opacity-60">•</span>
              <span>{formatDate(post.date)}</span>
            </div>
          </div>
        </Card>
      </Link>
    )
  }

  if (variant === "side") {
    return (
      <Link
        href={`/posts/${post.id}`}
        className={`flex items-stretch gap-6 p-6 rounded-lg bg-sky-50 hover:shadow-lg hover:shadow-gray-500/20 transition-all duration-500 ease-in-out ${className}`}
      >
        {/* 左侧文字 */}
        <div className="flex-1 min-w-0 flex flex-col justify-center">
          <Badge variant="secondary" className="mb-2 uppercase tracking-wide">
            {post.tag}
          </Badge>
          <h3 className="text-lg font-semibold mb-2 line-clamp-2">
            {post.title}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
            {post.excerpt}
          </p>
          <div className="text-xs text-muted-foreground flex items-center gap-2">
            <span>by {post.author.name}</span>
            <span>•</span>
            <span>{formatDate(post.date)}</span>
          </div>
        </div>
      </Link>
    )
  }

  return (
    <Link
      href={`/posts/${post.id}`}
      className={`flex items-stretch gap-6 p-6 rounded-lg hover:shadow-lg hover:shadow-gray-500/20 hover:bg-white transition-all duration-500 ease-in-out ${className}`}
    >
      {/* 左侧文字 */}
      <div className="flex-1 min-w-0 flex flex-col justify-center">
        <Badge variant="secondary" className="mb-2 uppercase tracking-wide">
          {post.tag}
        </Badge>
        <h3 className="text-lg font-semibold mb-2 line-clamp-2">
          {post.title}
        </h3>
        <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
          {post.excerpt}
        </p>
        <div className="text-xs text-muted-foreground flex items-center gap-2">
          <span>by {post.author.name}</span>
          <span>•</span>
          <span>{formatDate(post.date)}</span>
        </div>
      </div>

      {/* 右侧图片 */}
      {post.cover && (
        <div className="relative w-40 h-28 shrink-0 rounded-md overflow-hidden bg-muted">
          <Image
            src={post.cover}
            alt={post.title}
            fill
            className="object-cover"
          />
        </div>
      )}
    </Link>
  )
}

function formatDate(d: string) {
  return new Date(d).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  })
}
