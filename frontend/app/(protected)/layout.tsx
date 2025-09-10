
import { ReactNode } from 'react'

import SwrInitializer from '@/app/components/swr-initializer'

const ProtectedLayout = ({ children }: { children: ReactNode }) => {
    return (
        <>
            <SwrInitializer>
                {children}
            </SwrInitializer>
        </>
    )
}

export default ProtectedLayout