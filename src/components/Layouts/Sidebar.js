import React, { useEffect, useState } from 'react'

import Link from 'next/link'
import { GrTemplate } from 'react-icons/gr'
import { RiCoupon2Line } from 'react-icons/ri'
import { RiPagesLine } from 'react-icons/ri'

import { useRouter } from 'next/router'
import { MdOutlineInventory2 } from 'react-icons/md'
import { BsShop } from 'react-icons/bs'
import { IoCaretUpCircle } from 'react-icons/io5'
import { LuLayoutDashboard } from 'react-icons/lu'
import { MdOutlineCategory } from 'react-icons/md'
import { IoIosColorPalette } from 'react-icons/io'
import { GiResize } from 'react-icons/gi'
import { IoIosArrowDown } from 'react-icons/io'
import { FiSettings } from 'react-icons/fi'
import { RiBox3Fill } from 'react-icons/ri'
import { SiSubstack } from 'react-icons/si'
import { TbAffiliate, TbBrandBeats, TbShieldCheckered } from 'react-icons/tb'
import { AiOutlineUnorderedList } from 'react-icons/ai'
import { TbReportSearch } from 'react-icons/tb'
import { MdOutlinePayments } from 'react-icons/md'
import { MdOutlineSubscriptions } from 'react-icons/md'
import { IoCloseSharp } from 'react-icons/io5'
import { MdOutlineTrackChanges } from 'react-icons/md'
import { MdReviews } from 'react-icons/md'
import { MdOutlineContactMail } from 'react-icons/md'
import { useAuth } from '@/hooks/auth'
import { TbReportMoney } from 'react-icons/tb'
import { MdPostAdd } from 'react-icons/md'
import { RiCoupon3Line } from 'react-icons/ri'

import { useShop } from '@/hooks/ShopContext'
import { FaSpaghettiMonsterFlying } from 'react-icons/fa6'
import { BiError } from 'react-icons/bi'
import useSWR from 'swr'
import { fetcher } from '@/lib/fetcher'
const Sidebar = ({ toggleSidebar }) => {
    const router = useRouter()
    const { user } = useAuth({ middleware: 'auth' }) // User data fetch kora
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const { shop, isLoading, error, mutate } = useShop()
    const handleClick = () => {
        router.push('/manage-shop')
    }
    const isActive = path => router.pathname.startsWith(path)
    const [isProductDropdownOpen, setIsProductDropdownOpen] = useState(false)
    const [isSetupDropdownOpen, setIsSetupDropdownOpen] = useState(false)

    const toggleProductDropdown = () => {
        setIsProductDropdownOpen(!isProductDropdownOpen)
    }

    const toggleSetupDropdown = () => {
        setIsSetupDropdownOpen(!isSetupDropdownOpen)
    }

    const userId = user?.id

    // const { data: userShops, error: userShopsError } = useSWR(
    //     userId ? `${baseUri}/api/user/${userId}/shops` : null,
    //     fetcher,
    // )
    // const isLoadingUserShops = !userShopsError && !userShops

    // const hasShop = userShops && userShops.length > 0
    useEffect(() => {
        // Product Setting routes
        const productPaths = [
            '/category',
            '/sub-category',
            '/brand',
            '/color',
            '/size',
            '/productShop',
        ]

        // Setup Shop Pages routes
        const setupPaths = ['/setup-shop-pages']

        // Check current route
        const isProductPath = productPaths.some(path =>
            router.pathname.startsWith(path),
        )
        const isSetupPath = setupPaths.some(path =>
            router.pathname.startsWith(path),
        )

        // Logic: যদি Setup Shop Pages এ থাকি → Product dropdown বন্ধ
        if (isSetupPath) {
            setIsProductDropdownOpen(false)
            // Don't force open Setup dropdown, let user control it
        }
        // যদি Product Setting এ থাকি → Setup dropdown বন্ধ
        else if (isProductPath) {
            // Don't force open Product dropdown, let user control it
            setIsSetupDropdownOpen(false)
        }
        // অন্য রাউটে গেলে দুইটাকেই বন্ধ করো
        else {
            setIsProductDropdownOpen(false)
            setIsSetupDropdownOpen(false)
        }
    }, [router.pathname])

    // if (userShopsError) return <div>Error: {userShopsError.message}</div>
    // if (!userShops && isLoadingUserShops) return <div>Loading...</div>
    return (
        <>
            <div className="sidebar-wrapper">
                <div className="dashboad-logo">
                    <Link href={'/'}>
                        <img src="/assets/images/dashboard/logo.svg" alt="" />
                    </Link>
                </div>
                <div
                    className="dashboad-close-menu"
                    onClick={() => toggleSidebar()}>
                    <span>
                        <IoCloseSharp />{' '}
                    </span>
                </div>

                <div className="sidebar-menu">
                    <ul className="sidebar-list">
                        <li>
                            <Link href="/dashboard">
                                <a
                                    onClick={() => toggleSidebar()}
                                    className={
                                        isActive('/dashboard') ? 'active' : ''
                                    }>
                                    <span>
                                        <LuLayoutDashboard />
                                    </span>
                                    <p> Dashboard</p>
                                </a>
                            </Link>
                        </li>
                        <li>
                            <Link href="/order">
                                <a
                                    onClick={() => toggleSidebar()}
                                    className={
                                        isActive('/order') ? 'active' : ''
                                    }>
                                    <span>
                                        <AiOutlineUnorderedList />
                                    </span>
                                    <p>Orders</p>
                                </a>
                            </Link>
                        </li>
                        <li className="relative">
                            <Link href={`/manage-shop/${shop?.id}`}>
                                <a
                                    onClick={() => toggleSidebar()}
                                    className={
                                        isActive('/manage-shop') ? 'active' : ''
                                    }>
                                    <span>
                                        <BsShop />
                                    </span>
                                    <p> Manage Shop</p>
                                </a>
                            </Link>
                        </li>
                        <li>
                            <Link href="/settings">
                                <a
                                    onClick={() => toggleSidebar()}
                                    className={
                                        isActive('/settings') ? 'active' : ''
                                    }>
                                    <span>
                                        <FiSettings />
                                    </span>
                                    <p>Settings</p>
                                </a>
                            </Link>
                        </li>
                        <li>
                            <Link
                                href={
                                    user?.status === 2
                                        ? '/subscription'
                                        : '/customize-theme'
                                }>
                                <a
                                    onClick={() => toggleSidebar()}
                                    className={
                                        isActive('/customize-theme')
                                            ? 'active'
                                            : ''
                                    }>
                                    <span>
                                        <GrTemplate />
                                    </span>
                                    <p>Customize Theme</p>

                                    {user?.status === 2 && (
                                        <span className="uppaid-user-warning">
                                            {' '}
                                            <BiError />
                                        </span>
                                    )}
                                </a>
                            </Link>
                        </li>
                        <li className="drop-menu-wrapper">
                            <div
                                className="drop-menu-item"
                                onClick={toggleProductDropdown}>
                                <div className="d-flex align-items-center gap-2">
                                    <span>
                                        <FiSettings />
                                    </span>
                                    <p>Product Setting</p>
                                </div>
                                <div
                                    className={`drop-arrow-icon ${
                                        isProductDropdownOpen ? 'rotate' : ''
                                    }`}>
                                    <IoIosArrowDown />
                                </div>
                            </div>
                            <ul
                                className={`sidebar-dropdown ${
                                    isProductDropdownOpen ? 'active' : ''
                                }`}>
                                <li>
                                    <Link href="/category">
                                        <a
                                            onClick={() => toggleSidebar()}
                                            className={
                                                isActive('/category')
                                                    ? 'active'
                                                    : ''
                                            }>
                                            <span>
                                                <MdOutlineCategory />
                                            </span>
                                            <p>Category</p>
                                        </a>
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/sub-category">
                                        <a
                                            onClick={() => toggleSidebar()}
                                            className={
                                                isActive('/sub-category')
                                                    ? 'active'
                                                    : ''
                                            }>
                                            <span>
                                                <SiSubstack />
                                            </span>
                                            <p>Sub-Category</p>
                                        </a>
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/brand">
                                        <a
                                            onClick={() => toggleSidebar()}
                                            className={
                                                isActive('/brand')
                                                    ? 'active'
                                                    : ''
                                            }>
                                            <span>
                                                <TbBrandBeats />
                                            </span>
                                            <p>Brand</p>
                                        </a>
                                    </Link>
                                </li>

                                <li>
                                    <Link href="/color">
                                        <a
                                            onClick={() => toggleSidebar()}
                                            className={
                                                isActive('/color')
                                                    ? 'active'
                                                    : ''
                                            }>
                                            <span>
                                                <IoIosColorPalette />
                                            </span>
                                            <p>Color</p>
                                        </a>
                                    </Link>
                                </li>

                                <li>
                                    <Link href="/size">
                                        <a
                                            onClick={() => toggleSidebar()}
                                            className={
                                                isActive('/size')
                                                    ? 'active'
                                                    : ''
                                            }>
                                            <span>
                                                <GiResize />
                                            </span>
                                            <p>Size</p>
                                        </a>
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/productShop">
                                        <a
                                            onClick={() => toggleSidebar()}
                                            className={
                                                isActive('/productShop')
                                                    ? 'active'
                                                    : ''
                                            }>
                                            <span>
                                                <MdOutlineInventory2 />
                                            </span>
                                            <p>Product</p>

                                            {user?.status === 2 && (
                                                <span className="absolute top-0 right-0 bg-red-500 text-warning rounded-full px-2 py-1 text-xs">
                                                    {' '}
                                                    <BiError />
                                                </span>
                                            )}
                                        </a>
                                    </Link>
                                </li>
                            </ul>
                        </li>

                        <li>
                            <Link href="/landing-page">
                                <a
                                    onClick={() => toggleSidebar()}
                                    className={
                                        isActive('/landing-page')
                                            ? 'active'
                                            : ''
                                    }>
                                    <span>
                                        <RiPagesLine />
                                    </span>
                                    <p>Landing Page</p>
                                </a>
                            </Link>
                        </li>

                        <li>
                            <Link href="/fraud-checker">
                                <a
                                    onClick={() => toggleSidebar()}
                                    className={
                                        isActive('/fraud-checker')
                                            ? 'active'
                                            : ''
                                    }>
                                    <span>
                                        <TbShieldCheckered />
                                    </span>
                                    <p>Fraud Checker</p>
                                </a>
                            </Link>
                        </li>
                        <li>
                            <Link href="/reviews">
                                <a
                                    onClick={() => toggleSidebar()}
                                    className={
                                        isActive('/reviews') ? 'active' : ''
                                    }>
                                    <span>
                                        <MdReviews />
                                    </span>
                                    <p>Reviews</p>
                                </a>
                            </Link>
                        </li>

                        <li>
                            <Link href="/contacts">
                                <a
                                    onClick={() => toggleSidebar()}
                                    className={
                                        isActive('/contacts') ? 'active' : ''
                                    }>
                                    <span>
                                        <MdOutlineContactMail />
                                    </span>
                                    <p>Contacts</p>
                                </a>
                            </Link>
                        </li>

                        <li>
                            <Link
                                href={
                                    user?.status === 2
                                        ? '/subscription'
                                        : '/visitor-tracker'
                                }>
                                <a
                                    onClick={() => toggleSidebar()}
                                    className={
                                        isActive('/visitor-tracker')
                                            ? 'active'
                                            : ''
                                    }>
                                    <span>
                                        <MdOutlineTrackChanges />
                                    </span>
                                    <p>Visitor Tracker</p>
                                    {user?.status === 2 && (
                                        <span className="absolute top-0 right-0 bg-red-500 text-warning rounded-full px-2 py-1 text-xs">
                                            {' '}
                                            <BiError />
                                        </span>
                                    )}
                                </a>
                            </Link>
                        </li>
                        <li>
                            <Link href="/reports">
                                <a
                                    onClick={() => toggleSidebar()}
                                    className={
                                        isActive('/reports') ? 'active' : ''
                                    }>
                                    <span>
                                        <TbReportMoney />
                                    </span>
                                    <p>Reports</p>
                                </a>
                            </Link>
                        </li>
                        <li>
                            <Link href="/subscription">
                                <a
                                    onClick={() => toggleSidebar()}
                                    className={
                                        isActive('/subscription')
                                            ? 'active'
                                            : ''
                                    }>
                                    <span>
                                        <SiSubstack />
                                    </span>
                                    <p>Subscription</p>
                                </a>
                            </Link>
                        </li>

                        <li className="drop-menu-wrapper">
                            <div
                                className="drop-menu-item"
                                onClick={toggleSetupDropdown}>
                                <div className="d-flex align-items-center gap-2">
                                    <span>
                                        <FiSettings />
                                    </span>
                                    <p>Setup Shop Pages</p>
                                </div>
                                <div
                                    className={`drop-arrow-icon ${
                                        isSetupDropdownOpen ? 'rotate' : ''
                                    }`}>
                                    <IoIosArrowDown />
                                </div>
                            </div>
                            <ul
                                className={`sidebar-dropdown ${
                                    isSetupDropdownOpen ? 'active' : ''
                                }`}>
                                <li>
                                    <Link href="/setup-shop-pages/about">
                                        <a
                                            onClick={() => toggleSidebar()}
                                            className={
                                                isActive(
                                                    '/setup-shop-pages/about',
                                                )
                                                    ? 'active'
                                                    : ''
                                            }>
                                            <p> About us</p>
                                        </a>
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/setup-shop-pages/privacy">
                                        <a
                                            onClick={() => toggleSidebar()}
                                            className={
                                                isActive(
                                                    '/setup-shop-pages/privacy',
                                                )
                                                    ? 'active'
                                                    : ''
                                            }>
                                            <p> Privacy Policy</p>
                                        </a>
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/setup-shop-pages/term">
                                        <a
                                            onClick={() => toggleSidebar()}
                                            className={
                                                isActive(
                                                    '/setup-shop-pages/term',
                                                )
                                                    ? 'active'
                                                    : ''
                                            }>
                                            <p> Terms and Conditions</p>
                                        </a>
                                    </Link>
                                </li>
                                <li>
                                    <Link href="/setup-shop-pages/cancellation">
                                        <a
                                            onClick={() => toggleSidebar()}
                                            className={
                                                isActive(
                                                    '/setup-shop-pages/cancellation',
                                                )
                                                    ? 'active'
                                                    : ''
                                            }>
                                            <p> Return and Cancellation</p>
                                        </a>
                                    </Link>
                                </li>
                            </ul>
                        </li>
                        {/* <li>
                            <Link href="/coupon">
                                <a
                                    onClick={() => toggleSidebar()}
                                    className={
                                        isActive('/coupon') ? 'active' : ''
                                    }>
                                    <span>
                                        <RiCoupon2Line />
                                    </span>
                                    <p>Coupon</p>
                                </a>
                            </Link>
                        </li> */}
                        <li>
                            <Link href="/blog">
                                <a
                                    onClick={() => toggleSidebar()}
                                    className={
                                        isActive('/blog') ? 'active' : ''
                                    }>
                                    <span>
                                        <MdPostAdd />
                                    </span>
                                    <p>Blog</p>
                                </a>
                            </Link>
                        </li>
                        <li>
                            <Link href="/affiliate">
                                <a
                                    onClick={() => toggleSidebar()}
                                    className={
                                        isActive('/affiliate') ? 'active' : ''
                                    }>
                                    <span>
                                        <TbAffiliate />
                                    </span>
                                    <p>Affiliate</p>
                                </a>
                            </Link>
                        </li>
                        <li>
                            <Link href="/tutorial">
                                <a
                                    onClick={() => toggleSidebar()}
                                    className={
                                        isActive('/tutorial') ? 'active' : ''
                                    }>
                                    <span>
                                        <IoCaretUpCircle />
                                    </span>
                                    <p>Tutorial</p>
                                </a>
                            </Link>
                        </li>
                    </ul>
                </div>
            </div>
        </>
    )
}

export default Sidebar
