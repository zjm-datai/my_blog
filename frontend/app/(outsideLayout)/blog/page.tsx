import { FeaturedGrid } from "./components/featured-grid"
import { CategoryTabs } from "./components/category-tabs"
import { posts } from "@/lib/data"

export default function Page() {
  return (
    <>
      <section className="mt-10">
        <FeaturedGrid posts={posts} />
      </section>
      <section className="mt-4">
        <CategoryTabs posts={posts} />
      </section>
    </>
  )
}
