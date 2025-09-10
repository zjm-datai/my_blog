import { ReactNode } from "react";

import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"

export default function DashboardLayout({children}: {children: ReactNode}) {
    return (
        <div>
            <SiteHeader />
                <div>{children}</div>
            <SiteFooter />
        </div>
    )
}