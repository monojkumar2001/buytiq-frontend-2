import Link from 'next/link'
import React, { useState, useEffect, useRef } from 'react'
import toast from 'react-hot-toast'
import { IoIosArrowDown, IoMdMenu } from 'react-icons/io'
import { FaCrown, FaRegUser } from 'react-icons/fa'
import { useAuth } from '@/hooks/auth'
import { useRouter } from 'next/router'
import { IoMdLogOut } from 'react-icons/io'
import { RiVipDiamondFill } from 'react-icons/ri'
import { TbWorld } from 'react-icons/tb'
import { FaChessQueen } from 'react-icons/fa6'

import { useShop } from '@/hooks/ShopContext'
const DashboardHeader = ({ toggleSidebar }) => {
    const apiUrl = process.env.NEXT_PUBLIC_BACKEND_URL
    const { user, logout } = useAuth({ middleware: 'auth' })
    const { shop } = useShop()
    const baseFontUri =
        typeof window !== 'undefined' ? window.location.origin : ''

    const shopLink = shop?.shop_domain
        ? `https://${shop.shop_domain}`
        : `${baseFontUri}/store/${shop?.shop_url}`

    const [profile, setProfile] = useState(false)
    const profileRef = useRef(null)
    const [timeLeft, setTimeLeft] = useState({
        days: '00',
        hours: '00',
        minutes: '00',
        seconds: '00',
    }) // Default "00" for countdown
    const router = useRouter()

    const handleProfile = () => {
        setProfile(!profile)
    }

    // Countdown timer calculation
    useEffect(() => {
        if (!user) return

        const now = new Date()
        let subscriptionEndDate

        // Check if user has subscription and status is active
        if (user.subscription && user.subscriptionStatus === 'active') {
            // Convert subscription end date (string) to Date object
            subscriptionEndDate = new Date(user.subscription)
            console.log('Subscription end date:', subscriptionEndDate)
        } else if (user.status === 1 && !user.subscription) {
            // If user has status 1 and no subscription, set countdown from created_at for 15 days
            const createdDate = new Date(user.created_at)
            subscriptionEndDate = new Date(createdDate)
            subscriptionEndDate.setDate(createdDate.getDate() + 15)
            console.log('Created date countdown:', subscriptionEndDate)
        }

        // Check if subscriptionEndDate is valid
        if (!subscriptionEndDate || isNaN(subscriptionEndDate.getTime())) {
            console.error('Invalid subscription end date', subscriptionEndDate)
            setTimeLeft({
                days: '00',
                hours: '00',
                minutes: '00',
                seconds: '00',
            })
            return
        }

        // Start countdown interval
        const countdownInterval = setInterval(() => {
            const now = new Date()
            const timeRemaining = subscriptionEndDate - now

            // If time remaining is less than or equal to 0, stop the interval and show "00"
            if (timeRemaining <= 0) {
                clearInterval(countdownInterval)
                setTimeLeft({
                    days: '00',
                    hours: '00',
                    minutes: '00',
                    seconds: '00',
                })
            } else {
                const days = Math.floor(timeRemaining / (1000 * 60 * 60 * 24))
                const hours = Math.floor(
                    (timeRemaining % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
                )
                const minutes = Math.floor(
                    (timeRemaining % (1000 * 60 * 60)) / (1000 * 60),
                )
                const seconds = Math.floor((timeRemaining % (1000 * 60)) / 1000)

                // Update timeLeft with the remaining time
                setTimeLeft({
                    days: String(days).padStart(2, '0'),
                    hours: String(hours).padStart(2, '0'),
                    minutes: String(minutes).padStart(2, '0'),
                    seconds: String(seconds).padStart(2, '0'),
                })
            }
        }, 1000) // Update every second

        return () => clearInterval(countdownInterval)
    }, [user])

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = event => {
            if (
                profileRef.current &&
                !profileRef.current.contains(event.target)
            ) {
                setProfile(false)
            }
        }
        document.addEventListener('click', handleClickOutside)
        return () => {
            document.removeEventListener('click', handleClickOutside)
        }
    }, [])

    return (
        <div className="dasboard_header_menu">
            <div className="dashboard-menu-wrap">
                <div className="dasboard-menu" onClick={toggleSidebar}>
                    <span>
                        <IoMdMenu />
                    </span>
                </div>

                <Link href={shopLink}>
                    <a
                        target="_blank"
                        className="grow-us-item dashboard-menu-website">
                        <span className="grow-us-span"> </span>
                        <span className="grow-us-span"> </span>
                        <span className="grow-us-span"> </span>
                        <span className="grow-us-span"> </span>
                        <span>
                            <TbWorld />
                        </span>
                        <p>Go Website</p>
                    </a>
                </Link>
            </div>

            {/* <div className="expire-countdown">
                <div className="expire-countdown-inner">
                    <div className="expire-countdown-title">
                        {user?.subscription === null ? (
                            <p>Your Free Trail End</p>
                        ) : (
                            <p>Subscription Expires in</p>
                        )}
                    </div>
                    <div className="expire-countdown-timer">
                        <div className="expire-countdown-timer-inner">
                            <div className="expire-countdown-timer-box custom-theme-coming-item">
                                <p>{timeLeft.days}</p>
                                <span>Days</span>
                            </div>
                            <span className="expire-countdown-dot">:</span>
                            <div className="expire-countdown-timer-box">
                                <p>{timeLeft.hours}</p>
                                <span>Hours</span>
                            </div>
                            <span className="expire-countdown-dot">:</span>
                            <div className="expire-countdown-timer-box">
                                <p>{timeLeft.minutes}</p>
                                <span>Minutes</span>
                            </div>
                            <span className="expire-countdown-dot">:</span>
                            <div className="expire-countdown-timer-box">
                                <p>{timeLeft.seconds}</p>
                                <span>Seconds</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div> */}

            <div className="dashboard-profile" ref={profileRef}>
                <div
                    className={`dashboard-profile-username ${
                        profile ? 'active' : ''
                    }`}
                    onClick={handleProfile}>
                    <div className="dashboard-profile-logo">
                        <img
                            src={
                                user?.image
                                    ? `${apiUrl}/${user.image}`
                                    : '/assets/images/dashboard/user.svg'
                            }
                            alt=""
                        />
                        {user.subscription &&
                        user.subscriptionStatus === 'active' ? (
                            <div className="dashboard-profile-logo-icon">
                                <FaCrown />
                            </div>
                        ) : (
                            ''
                        )}
                    </div>
                    <p>{user?.name}</p>
                    <div className="dashboard-arrow">
                        <span>
                            <IoIosArrowDown />
                        </span>
                    </div>
                </div>
                {profile && (
                    <div className="user-profile-content">
                        <ul>
                            <li onClick={handleProfile}>
                                <Link href={'/profile'}>
                                    <div className="user-profile-list">
                                        <span>
                                            <FaRegUser />
                                        </span>
                                        <p>Profile</p>
                                    </div>
                                </Link>
                            </li>
                            <li>
                                <div
                                    className="user-profile-list"
                                    onClick={logout}>
                                    <span>
                                        <IoMdLogOut />
                                    </span>
                                    <p>Logout</p>
                                </div>
                            </li>
                        </ul>
                    </div>
                )}
            </div>
        </div>
    )
}

export default DashboardHeader
