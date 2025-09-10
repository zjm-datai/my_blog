// MailAndPasswordAuth.tsx
import { useState } from 'react'
import { toast } from 'sonner';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useRouter, useSearchParams } from 'next/navigation'
import { AxiosError } from 'axios';

import { login, LoginParams } from '@/service/common'

export default function MailAndPasswordAuth() {
    const router = useRouter()
    const searchParams = useSearchParams()
    const [showPassword, setShowPassword] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const emailFromLink = decodeURIComponent(searchParams.get('email') || '')
    const [email, setEmail] = useState(emailFromLink)
    const [password, setPassword] = useState('')

    const handleEmailPasswordLogin = async() => {
        // 基础验证
        if (!email) {
            toast.error("请填写邮箱", { duration: 2000 })
            return
        }
        
        if (!password?.trim()) {
            toast.error("请填写密码", { duration: 2000 })
            return
        }

        // 邮箱格式验证
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            toast.error("请输入有效的邮箱地址", { duration: 2000 })
            return
        }

        try {
            setIsLoading(true)
            
            const loginData: LoginParams = {
                email,
                password,
            }
            
            // 登录成功后，Token 会在 login 方法中自动存储
            await login({
                url: '/auth/login', // 建议修改为更规范的 auth 路径
                body: loginData,
            })
            
            toast.success("登录成功", { duration: 2000 })
            
            // 重定向到目标页面（默认首页）
            const redirectPath = searchParams.get('redirect') || '/'
            router.push(redirectPath)
            router.refresh()
            
        } catch (error) {
            // 错误分类处理
            if (error instanceof AxiosError) {
                const status = error.response?.status;
                let errorMessage = "登录失败，请检查邮箱和密码";
                
                if (status === 403) {
                    errorMessage = "账号已被禁用，请联系管理员";
                } else if (status === 429) {
                    errorMessage = "登录次数过多，请稍后重试";
                } else if (error.response?.data?.message) {
                    errorMessage = error.response.data.message;
                }
                
                toast.error(errorMessage, { duration: 3000 })
            } else {
                toast.error("发生未知错误，请稍后重试", { duration: 3000 })
            }
        } finally {
            setIsLoading(false)
        }
    }

    return (
    <>
        <form onSubmit={(e) => {
            e.preventDefault();
            handleEmailPasswordLogin();
        }}>
            <div className="mb-3">
                <label htmlFor="email" className="block my-2 text-sm font-medium">
                    请输入邮箱
                </label>
                <div className="mt-2">
                    <Input 
                        id="email"
                        type="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        placeholder="your.email@example.com"
                        disabled={isLoading}
                        className="w-full"
                    />
                </div>
            </div>

            <div className="mb-3">
                <label htmlFor="password" className="block my-2 text-sm font-medium">
                    请输入密码
                </label>
                <div className="relative mt-1">
                    <Input 
                        id="password"
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        placeholder="请输入密码（6-20位字符）"
                        disabled={isLoading}
                        className="w-full pr-10" // 为右侧按钮预留空间
                    />
                    <div className="absolute inset-y-0 right-0 flex items-center pr-2">
                        <Button
                            type="button"
                            variant='ghost'
                            onClick={() => setShowPassword(!showPassword)}
                            disabled={isLoading}
                            size="sm"
                            className="h-8 w-8 p-0"
                        >
                            {showPassword ? '👀' : '😝'}
                        </Button>
                    </div>
                </div>
            </div>

            <div className='mb-6'>
                <Button
                    tabIndex={2}
                    variant='default'
                    type="submit"
                    disabled={isLoading}
                    className="w-full"
                >
                    {isLoading ? '登录中...' : '登录'}
                </Button>
            </div>

            <div className="flex flex-col gap-2 text-center text-sm">
                <a 
                    href="/forgot-password" 
                    className="text-blue-600 hover:underline transition-colors"
                >
                    忘记密码?
                </a>
                <a 
                    href="/register" 
                    className="text-blue-600 hover:underline transition-colors"
                >
                    还没有账号？立即注册
                </a>
            </div>
        </form>
    </>
    )
}