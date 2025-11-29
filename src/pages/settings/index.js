import React from 'react'
import DashboardLayout from '@/components/Layouts/DashboardLayout'
import { useAuth } from '@/hooks/auth'
import Head from 'next/head'
import Link from 'next/link'
import { MdOutlinePayment } from 'react-icons/md'
import { RiBox3Fill, RiCoupon3Line, RiListOrdered } from 'react-icons/ri'
import { HiArrowLongRight } from 'react-icons/hi2'
import { TbTruckDelivery } from 'react-icons/tb'
import { IoChatboxEllipsesOutline } from 'react-icons/io5'
import { IoShareSocial } from 'react-icons/io5'
import { CiDeliveryTruck } from 'react-icons/ci'
import { TbWorldWww } from 'react-icons/tb'
import { MdOutlinePayments } from 'react-icons/md'
import { BiWorld } from 'react-icons/bi'

const SettingsPage = () => {
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const { user, isLoading: userLoading } = useAuth({ middleware: 'auth' })

    return (
        <>
            <Head>
                <title>
                    Shop Settings - Manage Payment, Courier, Pixel & More |
                    BuyTiq
                </title>
                <meta
                    name="google-site-verification"
                    content="WjLWyjryf6y_7lzImaVsvu4CF7xc-qDidzIKD47dmVo"
                />
                <meta property="og:type" content="website" />
                <meta property="og:site_name" content="BuyTiq" />
                <meta
                    property="og:url"
                    content="https://www.buytiq.com/category"
                />
                <link rel="canonical" href="https://www.buytiq.com/category" />
                <meta
                    name="description"
                    content="Customize your BuyTiq shop settings including payment methods, delivery charges, GTM & Facebook Pixel, chat support, and more from one central dashboard."
                />
                <meta
                    property="og:title"
                    content="Shop Settings - Manage Payment, Courier, Pixel & More | BuyTiq"
                />
                <meta
                    property="og:description"
                    content="Access all your BuyTiq store settings in one place. Configure payment, delivery, integrations, and communication tools easily."
                />
                <meta
                    property="og:url"
                    content="https://www.buytiq.com/settings"
                />
                <meta property="og:image" content="/assets/img/meta/1.jpg" />
                <meta property="image" content="/assets/img/meta/1.jpg" />

                <meta
                    name="keywords"
                    content="BuyTiq settings, eCommerce configuration, payment setup, courier setup, GTM, Facebook Pixel, chat support, shop domain, social media settings, online store admin"
                />
                <link rel="canonical" href="https://www.buytiq.com/settings" />
                <meta name="robots" content="index, follow" />
                <link rel="icon" type="image/png" href="/favicon.png" />
            </Head>
            <div className="dashboard-content-wrapper">
                <div className="category-header d-flex align-items-center justify-content-between gap-3">
                    <h3 className="dashboard-header-title">Settings</h3>
                </div>
                <div className="setting-content-wrapper">
                    <Link href={'/settings/delivery-charges'}>
                        <div className="setting-content-card">
                            <div className="setting-card-icon">
                                <span>
                                    <TbTruckDelivery />
                                </span>
                            </div>
                            <div className="setting-content-item">
                                <h3>Delivery Charge</h3>
                                <div className="setting-content-text">
                                    <p>Manage</p>
                                    <span>
                                        <HiArrowLongRight />
                                    </span>
                                </div>
                            </div>
                        </div>
                    </Link>
                    <Link href={'/settings/advance-payment'}>
                        <div className="setting-content-card">
                            <div className="setting-card-icon">
                                <span>
                                    <MdOutlinePayments />
                                </span>
                            </div>
                            <div className="setting-content-item">
                                <h3>Advance Payment</h3>
                                <div className="setting-content-text">
                                    <p>Manage</p>
                                    <span>
                                        <HiArrowLongRight />
                                    </span>
                                </div>
                            </div>
                        </div>
                    </Link>
                    <Link href={'/settings/payment-methods'}>
                        <div className="setting-content-card">
                            <div className="setting-card-icon">
                                <span>
                                    <MdOutlinePayment />
                                </span>
                            </div>
                            <div className="setting-content-item">
                                <h3>Payment Methods</h3>
                                <div className="setting-content-text">
                                    <p>Manage</p>
                                    <span>
                                        <HiArrowLongRight />
                                    </span>
                                </div>
                            </div>
                        </div>
                    </Link>
                    <Link href={'/settings/courier'}>
                        <div className="setting-content-card">
                            <div className="setting-card-icon">
                                <span>
                                    <RiBox3Fill />
                                </span>
                            </div>
                            <div className="setting-content-item">
                                <h3>Courier</h3>
                                <div className="setting-content-text">
                                    <p>Manage</p>
                                    <span>
                                        <HiArrowLongRight />
                                    </span>
                                </div>
                            </div>
                        </div>
                    </Link>
                    <Link href={'/settings/coupon'}>
                        <div className="setting-content-card">
                            <div className="setting-card-icon">
                                <span>
                                    <RiCoupon3Line />
                                </span>
                            </div>
                            <div className="setting-content-item">
                                <h3>Product Coupons</h3>
                                <div className="setting-content-text">
                                    <p>Manage</p>
                                    <span>
                                        <HiArrowLongRight />
                                    </span>
                                </div>
                            </div>
                        </div>
                    </Link>
                    <Link href={'/settings/shop-domain'}>
                        <div className="setting-content-card">
                            <div className="setting-card-icon">
                                <span>
                                    <TbWorldWww />
                                </span>
                            </div>
                            <div className="setting-content-item">
                                <h3>Shop Domain Manage</h3>
                                <div className="setting-content-text">
                                    <p>Manage</p>
                                    <span>
                                        <HiArrowLongRight />
                                    </span>
                                </div>
                            </div>
                        </div>
                    </Link>
                    <Link href={'/settings/facebooki-pixel'}>
                        <div className="setting-content-card">
                            <div className="setting-card-icon">
                                <span>
                                    <BiWorld />
                                </span>
                            </div>
                            <div className="setting-content-item">
                                <h3>GTM & Facebook Pixel</h3>
                                <div className="setting-content-text">
                                    <p>Manage</p>
                                    <span>
                                        <HiArrowLongRight />
                                    </span>
                                </div>
                            </div>
                        </div>
                    </Link>
                    {/* <Link href={'/settings/order-setting'}>
                        <div className="setting-content-card">
                            <div className="setting-card-icon">
                                <span>
                                    <RiListOrdered />
                                </span>
                            </div>
                            <div className="setting-content-item">
                                <h3>Order Setting</h3>
                                <div className="setting-content-text">
                                    <p>Manage</p>
                                    <span>
                                        <HiArrowLongRight />
                                    </span>
                                </div>
                            </div>
                        </div>
                    </Link> */}

                    <Link href={'/settings/chat-support'}>
                        <div className="setting-content-card">
                            <div className="setting-card-icon">
                                <span>
                                    <IoChatboxEllipsesOutline />
                                </span>
                            </div>
                            <div className="setting-content-item">
                                <h3>Chat Support</h3>
                                <div className="setting-content-text">
                                    <p>Manage</p>
                                    <span>
                                        <HiArrowLongRight />
                                    </span>
                                </div>
                            </div>
                        </div>
                    </Link>
                    <Link href={'/settings/social-media-link'}>
                        <div className="setting-content-card">
                            <div className="setting-card-icon">
                                <span>
                                    <IoShareSocial />
                                </span>
                            </div>
                            <div className="setting-content-item">
                                <h3>Social Media Setting</h3>
                                <div className="setting-content-text">
                                    <p>Manage</p>
                                    <span>
                                        <HiArrowLongRight />
                                    </span>
                                </div>
                            </div>
                        </div>
                    </Link>
                </div>
            </div>
        </>
    )
}

SettingsPage.layout = DashboardLayout
export default SettingsPage
