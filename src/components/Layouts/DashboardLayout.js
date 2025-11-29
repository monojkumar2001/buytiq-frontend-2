import React, { useEffect, useState } from 'react'
import Loading from '../Popup/Loading'
import Sidebar from './Sidebar'
import DashboardHeader from './DashboardHeader'
import Link from 'next/link'
import { useRouter } from 'next/router'
import { useAuth } from '@/hooks/auth'
import WhatsApp from './WhatsApp'
const DashboardLayout = ({ children }) => {
    const [sidebarActive, setSidebarActive] = useState(false)
    const [isLoading, setIsLoading] = useState(true)
    const toggleSidebar = () => {
        setSidebarActive(!sidebarActive)
    }
    const { user } = useAuth({ middleware: 'auth' }) // User data fetch kora
    const router = useRouter()

    useEffect(() => {
        if (user) {
            if (!user.hasShop && router.pathname !== '/createshop') {
                router.push('/createshop')
            }
        }
    }, [user, router])
    if (!user) {
        return null
    }

    if (!user.hasShop) {
        return null
    }
    const closeSidebar = e => {
        if (e.target.classList.contains('header-overlay')) {
            setSidebarActive(false)
        }
    }
    return (
        <>
            <div
                className={`header-overlay ${sidebarActive ? 'active' : ''}`}
                onClick={closeSidebar}></div>
            <div className="dashboard-wrapper">
                <aside
                    className={`${
                        sidebarActive ? 'active left-sidebar' : 'left-sidebar'
                    }`}>
                    <Sidebar toggleSidebar={toggleSidebar} />
                </aside>
                <div className="page-content">
                    <div className="dashboard-header">
                        <DashboardHeader toggleSidebar={toggleSidebar} />
                    </div>
                    <div className="dashboard-content">{children}</div>{' '}
                    <div className="dashboard-footer d-flex align-items-center justify-content-center">
                        <p>
                            © {new Date().getFullYear()}{' '}
                            <span>
                                <Link href={'https://buytiq.com'}>BuyTiq</Link>
                            </span>
                            . All Rights Reserved
                        </p>
                    </div>
                </div>
            </div>
            <WhatsApp />
        </>
    )
}

export default DashboardLayout
