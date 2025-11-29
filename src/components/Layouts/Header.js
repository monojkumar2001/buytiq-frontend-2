import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Link from 'next/link'
import { AiOutlineMenu } from 'react-icons/ai'
import Image from 'next/image'
import Navlink from './Navlink'
import { useAuth } from '@/hooks/auth'
import { IoMdLogOut } from 'react-icons/io'
import Head from 'next/head'
function Header() {
    // const { user } = useAuth({ middleware: 'auth' })
    const { user, logout } = useAuth({
        middleware: 'guest',
    })
    const [sidebarActive, setSidebarActive] = useState(false)
    const router = useRouter()
    const _toggleSidebar = () => {
        setSidebarActive(!sidebarActive)
    }
    const closeSidebar = e => {
        if (e.target.classList.contains('header-overlay')) {
            setSidebarActive(false)
        }
    }

    const [sticky, setSticky] = useState(false)
    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setSticky(true)
            } else {
                setSticky(false)
            }
        }
        window.addEventListener('scroll', handleScroll)
        return () => {
            window.removeEventListener('scroll', handleScroll)
        }
    }, [])
    return (
        <>
            <Head>
                <script
                    dangerouslySetInnerHTML={{
                        __html: `
                !function(f,b,e,v,n,t,s){
                    if(f.fbq)return;n=f.fbq=function(){
                        n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};
                    if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
                    n.queue=[];t=b.createElement(e);t.async=!0;
                    t.src=v;s=b.getElementsByTagName(e)[0];
                    s.parentNode.insertBefore(t,s)
                }(window, document,'script','https://connect.facebook.net/en_US/fbevents.js');
                
                fbq('init', '1650417745672087');  // Dynamic Pixel ID from shop data
                fbq('track', 'PageView');  // Track PageView event
                `,
                    }}
                />
            </Head>
            <div
                className={`header-overlay ${sidebarActive ? 'active' : ''}`}
                onClick={closeSidebar}></div>
            <nav className="navigation">
                {/* ================menu nav============= */}
                <div className={`${sticky ? 'is-sticky' : ''} menu-nav `}>
                    <div className="container">
                        <div className="menu-nav-inner">
                            <div className="menu-nav-inner-left">
                                {router.pathname == '/blog/[slug]' ? (
                                    <div className="logo">
                                        <Link href={'/'}>
                                            <span>
                                                <Image
                                                    src="/assets/img/logo/logo.png"
                                                    width={192}
                                                    height={40}
                                                    alt="logo"
                                                />
                                            </span>
                                        </Link>
                                    </div>
                                ) : (
                                    <div className="logo">
                                        <Link href={'/'}>
                                            <span>
                                                <Image
                                                    src="/assets/img/logo/logo.png"
                                                    width={192}
                                                    height={40}
                                                    alt="logo"
                                                />
                                            </span>
                                        </Link>
                                    </div>
                                )}
                            </div>
                            <div
                                className={`${
                                    sidebarActive ? 'active' : ''
                                } menu-nav-inner-right`}>
                                <div className="menu-nav-inner-right-inner">
                                    <div
                                        className="close-nav"
                                        onClick={_toggleSidebar}>
                                        <Image
                                            src="/assets/img/close.png"
                                            alt="Image Not Found"
                                            height={15}
                                            width={15}
                                            className="close-icon"
                                        />
                                    </div>
                                    <ul className="nav-menu">
                                        <Navlink
                                            href="/"
                                            text="Home"
                                            _toggleSidebar={_toggleSidebar}
                                        />
                                        <Navlink
                                            href="/about"
                                            text="About Us"
                                            _toggleSidebar={_toggleSidebar}
                                        />
                                        <Navlink
                                            href="/feature"
                                            text="Feature"
                                            _toggleSidebar={_toggleSidebar}
                                        />

                                        <Navlink
                                            href="/faq"
                                            text="FAQ"
                                            _toggleSidebar={_toggleSidebar}
                                        />
                                        <Navlink
                                            href="/contact"
                                            text="Contact Us"
                                            _toggleSidebar={_toggleSidebar}
                                        />
                                        {user ? (
                                            user.email_verified_at ? (
                                                <li
                                                    className="nav-list let-talk-btn"
                                                    onClick={_toggleSidebar}>
                                                    <Link href={'/dashboard'}>
                                                        <button className="nav-link login-btn pop-hover">
                                                            Dashboard
                                                        </button>
                                                    </Link>
                                                </li>
                                            ) : (
                                                <>
                                                    <li
                                                        className="nav-list let-talk-btn"
                                                        onClick={
                                                            _toggleSidebar
                                                        }>
                                                        <div
                                                            className="user-profile-list"
                                                            onClick={logout}>
                                                            <button className="nav-link login-btn pop-hover">
                                                                <span>
                                                                    <IoMdLogOut />
                                                                </span>
                                                                Log Out
                                                            </button>
                                                        </div>
                                                    </li>

                                                    <li
                                                        className="nav-list let-talk-btn"
                                                        onClick={
                                                            _toggleSidebar
                                                        }>
                                                        <Link
                                                            href={
                                                                '/verify-email'
                                                            }>
                                                            <button className="nav-link login-btn pop-hover">
                                                                Verify Email
                                                            </button>
                                                        </Link>
                                                    </li>
                                                </>
                                            )
                                        ) : (
                                            <li
                                                className="nav-list let-talk-btn"
                                                onClick={_toggleSidebar}>
                                                <Link href={'/register'}>
                                                    <button className="nav-link login-btn pop-hover">
                                                        Sign up
                                                    </button>
                                                </Link>
                                            </li>
                                        )}
                                    </ul>
                                </div>
                            </div>

                            <div
                                className="open-mobile-menu"
                                onClick={_toggleSidebar}>
                                <span>
                                    <AiOutlineMenu />
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
                {/* ================menu nav end============= */}
            </nav>
        </>
    )
}
export default Header
