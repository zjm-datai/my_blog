'use client'

import { useRouter } from 'next/navigation';

import { cn } from "@/lib/utils"
import { Toaster } from 'sonner';
import Header from "./_header"


export default function SignInLayout({ children }: any) {

    const router = useRouter();
    return <>
        <Toaster richColors closeButton position="top-center" />
        <div className={cn('flex min-h-screen w-full justify-center p-6')}>
            <div className={cn('flex w-full shrink-0 flex-col items-center rounded-2xl border border-gray-400 bg-gray-50')}>
                <Header pageTitle="积木博客"/>
                <div className={cn('flex w-full grow flex-col items-center justify-center px-6 md:px-[108px]')}>
                    <div className='flex flex-col'>
                        {children}
                    </div>
                </div>
                <div className='system-xs-regular px-8 py-6 text-sm'>
                © {new Date().getFullYear()} Jmtech, Inc. All rights reserved.
                </div>
            </div>
        </div>
    </>

}