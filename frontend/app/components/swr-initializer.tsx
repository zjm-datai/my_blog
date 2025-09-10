'use client'

import { useSearchParams, useRouter, usePathname } from 'next/navigation'
import { useEffect, useState, type ReactNode } from 'react'
import { SWRConfig } from 'swr'

type SwrInitializerProps = {
  children: ReactNode
}

const SwrInitializer = ({
    children
}: SwrInitializerProps) => {

    const router = useRouter()
    const searchParams = useSearchParams()
    const consoleToken = decodeURIComponent(searchParams.get('access_token') || '')
    const refreshToken = decodeURIComponent(searchParams.get('refresh_token') || '')
    const consoleTokenFromLocalStorage = localStorage?.getItem('console_token')
    const refreshTokenFromLocalStorage = localStorage?.getItem('refresh_token')

    const pathname = usePathname()

    const [init, setInit] = useState(false)

    useEffect(() => {
        (async() => {

            try {
                if (!((consoleToken && refreshToken) || (consoleTokenFromLocalStorage && refreshTokenFromLocalStorage))) {
                    console.log("无 aksk 即将跳转")
                    router.replace('/signin')
                    return
                }
                console.log("有 aksk 正常渲染")
                console.log("consoleToken:", consoleToken)
                console.log("refreshToken:", refreshToken)
                console.log("consoleTokenFromLocalStorage:", consoleTokenFromLocalStorage)
                console.log("refreshTokenFromLocalStorage:", refreshTokenFromLocalStorage)
                setInit(true);
            }
            catch {
                router.replace('/signin')
            }
        })()
    }, [router, pathname, searchParams, consoleToken, refreshToken, consoleTokenFromLocalStorage, refreshTokenFromLocalStorage])

    return init
        ? (
            <SWRConfig>
                {children}
            </SWRConfig>
        )
        : null
}

export default SwrInitializer;