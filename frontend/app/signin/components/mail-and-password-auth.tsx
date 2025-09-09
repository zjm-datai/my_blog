

import { useState } from 'react'
import { toast } from 'sonner';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useRouter, useSearchParams } from 'next/navigation'



export default function MailAndPasswordAuth() {
    const router = useRouter()
    const searchParams = useSearchParams()
    const [showPassword, setShowPassword] = useState(false)
    const emailFromLink = decodeURIComponent(searchParams.get('email') || '')
    const [email, setEmail] = useState(emailFromLink)
    const [password, setPassword] = useState('')

    const handleEmailPasswordLogin = async() => {
        if (!email) {
            toast.error("请填写邮箱" , {
                duration: 2000,
            })
            return
        }
    }

    return (
    <>
        <form>
            <div className="mb-3">
                <label htmlFor="email" className="my-2 text-sm">
                    请输入邮箱
                </label>
                <div className="mt-2">
                    <Input 
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                    />
                </div>
            </div>

            <div className="mb-3">
                <label htmlFor="password" className="my-2 text-sm flex items-center justify-between">
                    请输入密码
                </label>
                <div className="relative mt-1">
                    <Input />
                    <div className="absolute inset-y-0 right-0 flex items-center">
                        <Button
                            type="button"
                            variant='ghost'
                            onClick={() => setShowPassword(!showPassword)}
                        >
                        {showPassword ? '👀' : '😝'}
                        </Button>
                    </div>
                </div>
            </div>

            <div className='mb-2'>
                <Button
                    tabIndex={2}
                    variant='default'
                    type="button"
                    onClick={handleEmailPasswordLogin}
                    className="w-full bg-gray-200 hover:bg-gray-300"
                >登录</Button>
            </div>

        </form>
    </>
    )
}