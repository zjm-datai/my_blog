import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold tracking-tight">概览</h1>
      <p className="text-muted-foreground">快速浏览你的博客数据与最近更新。</p>

      {/* Stats cards */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>已发布文章</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">12</p>
            <p className="text-sm text-muted-foreground">累计发布</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>草稿数</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">5</p>
            <p className="text-sm text-muted-foreground">待完成</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>最近更新</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="text-sm space-y-2">
              <li>📄 Next.js 教程 <span className="text-muted-foreground">2025/09/01</span></li>
              <li>📄 Tailwind 技巧 <span className="text-muted-foreground">2025/08/28</span></li>
              <li>📄 我的考研笔记 <span className="text-muted-foreground">2025/08/20</span></li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
