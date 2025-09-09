import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"

export default function AccountPage() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">账户设置</h2>

      <Card>
        <CardHeader>
          <CardTitle>基本信息</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">用户名</label>
            <Input placeholder="输入用户名" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">邮箱</label>
            <Input type="email" placeholder="输入邮箱" />
          </div>
          <Button>保存</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>偏好设置</CardTitle>
        </CardHeader>
        <CardContent className="flex items-center justify-between">
          <span>接收邮件通知</span>
          <Switch />
        </CardContent>
      </Card>
    </div>
  )
}
