"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { PostList } from "@/app/blog/components/post-list"
import { type Post } from "@/lib/data"

const ALL = ["全部", "文章", "随笔", "教程"] as const

export function CategoryTabs({ posts }: { posts: Post[] }) {
  return (
    <Tabs defaultValue="全部" className="w-full">
      <div className="flex items-center justify-between">
        <TabsList className="h-auto gap-2 flex-wrap">
          {ALL.map((c) => (
            <TabsTrigger key={c} value={c} className="px-3 py-1 hover:bg-blue-50 hover:text-blue-600">{c}</TabsTrigger>
          ))}
        </TabsList>
      </div>

      {ALL.map((c) => {
        const data = c === "全部" ? posts : posts.filter((p) => p.tag === c)
        return (
          <TabsContent key={c} value={c} className="mt-6">
            <PostList posts={data} />
          </TabsContent>
        )
      })}
    </Tabs>
  )
}
