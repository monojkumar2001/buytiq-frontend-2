import React, { useState } from 'react'
import useSWR from 'swr'
import Link from 'next/link'
import { FaCrown, FaMoneyBillWave } from 'react-icons/fa'
import { IoIosAddCircleOutline } from 'react-icons/io'
import QRCode from 'qrcode.react'
import { FaRegCopy } from 'react-icons/fa'
import DashboardLayout from '@/components/Layouts/DashboardLayout'
import { useAuth } from '@/hooks/auth'
import { useShop } from '@/hooks/ShopContext'
import toast from 'react-hot-toast'
import Head from 'next/head'
import { MdCheckCircle } from 'react-icons/md'
import { SiBasicattentiontoken } from 'react-icons/si'
const fetcher = url => fetch(url).then(res => res.json())

const SubscriptionPage = () => {
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const { user } = useAuth({ middleware: 'auth' })
    const { shop } = useShop()

    const { data, error } = useSWR(`${baseUri}/api/pricing-plan`, fetcher)
    return (
        <>
            <Head>
                <title>
                    View Subscription Plans - Compare Features & Pricing |
                    BuyTiq
                </title>

                <meta
                    name="description"
                    content="Compare all BuyTiq subscription plans in detail. View pricing, features, limits, and benefits to choose the perfect plan for your online store."
                />

                <meta
                    name="keywords"
                    content="subscription plans, compare BuyTiq plans, pricing comparison, plan features, eCommerce packages, online store subscription, BuyTiq membership, store plan details"
                />

                <meta
                    property="og:title"
                    content="View Subscription Plans - Compare Features & Pricing | BuyTiq"
                />
                <meta
                    property="og:description"
                    content="Explore and compare all BuyTiq plans to find the best option for your store. Unlock features and grow your business with the right subscription."
                />
                <meta
                    property="og:url"
                    content="https://www.buytiq.com/subscriptions/1"
                />
                <meta property="og:type" content="website" />
                <meta property="og:site_name" content="BuyTiq" />
                <meta property="og:image" content="/assets/img/meta/1.jpg" />
                <meta property="image" content="/assets/img/meta/1.jpg" />

                <link
                    rel="canonical"
                    href="https://www.buytiq.com/subscriptions/1"
                />
                <meta name="robots" content="index, follow" />
                <link rel="icon" type="image/png" href="/favicon.png" />
            </Head>

            <div className="dashboard-content-wrapper">
                <div className="subscription-plan-wrapper">
                    <div className="subscription-status-header">
                        <h5>Subscribe to unlock everything!</h5>
                    </div>
                </div>
                <div className="subscription-content-wrapper">
                    {data?.map((item, index) => (
                        <div
                            className={`pricing-plan-item subscription-plan-item ${
                                item.package_time == 1 ? 'active' : ''
                            }`}
                            key={index}>
                            <button className="subscription-btn-item">
                                {/* {item.package_time == 'free'
                                    ? 'Free'
                                    : 'Monthly'} */}
                                {item.package_time == 'free'
                                    ? 'Free'
                                    : item.package_time == '1 Year'
                                    ? '1 Year'
                                    : item.package_time == '1'
                                    ? '1 Month'
                                    : item.package_time}
                            </button>
                            <div className="pricing-header">
                                <div className="d-flex align-align-items-center justify-content-between gap-2">
                                    {item.package_time === 'free' ? (
                                        <div className="pricing-logo">
                                            <SiBasicattentiontoken />
                                        </div>
                                    ) : (
                                        <div className="pricing-logo">
                                            <FaCrown />
                                        </div>
                                    )}

                                    {item.package_time == 1 && (
                                        <span
                                            type="button"
                                            className="most-popular">
                                            Most Popular
                                        </span>
                                    )}
                                </div>
                                <h5> {item.name} </h5>
                                <h4 className="pricing-name">
                                    {item.offer_price} ৳{' '}
                                    <span className="pricing-name-dash">
                                        {' '}
                                        {item.price}৳{' '}
                                    </span>{' '}
                                    <span>
                                        /{' '}
                                        {/* {item.package_time == 'free'
                                            ? 'Free'
                                            : 'Monthly'} */}
                                        {item.package_time == 'free'
                                            ? 'Free'
                                            : item.package_time == '1 Year'
                                            ? '1 Year'
                                            : item.package_time == '1'
                                            ? '1 Month'
                                            : item.package_time}
                                    </span>
                                </h4>
                                <p>Best for growing businesses!</p>
                            </div>
                            <div className="pricing-plan-btn">
                                {item.package_time === 'free' ? (
                                    <button className="custom-btn-alt">
                                        Get Started
                                    </button>
                                ) : (
                                    <Link href={`/subscription/${item.id}`}>
                                        <button className="custom-btn-alt">
                                            Subscribe Now
                                        </button>
                                    </Link>
                                )}
                            </div>
                            <ul className="pricing-plan-list">
                                {item.features.map((feature, index) => (
                                    <li>
                                        <span>
                                            <MdCheckCircle />
                                        </span>
                                        <p>{feature}</p>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}

                    {/* <div className="pricing-plan-item">
                            <button
                                type="button"
                                className="subscription-btn-item">
                                Yearly
                            </button>
                            <div className="pricing-header">
                                <div className="pricing-logo">
                                    <FaCrown />
                                </div>
                                <h5> Pro Plan </h5>
                                <h4 className="pricing-name">
                                    5000 BDT
                                    <span className="pricing-name-dash">
                                        {' '}
                                        7000৳
                                    </span>{' '}
                                    <span>/ year</span>
                                </h4>
                                <p>Best for growing businesses!</p>
                            </div>
                            <ul className="pricing-plan-list">
                                <li>
                                    <span>
                                        <MdCheckCircle />
                                    </span>
                                    <p>Unlimited product addition and orders</p>
                                </li>
                                <li>
                                    <span>
                                        <MdCheckCircle />
                                    </span>
                                    <p>Website link (buytiq.com.yourshop)</p>
                                </li>
                                <li>
                                    <span>
                                        <MdCheckCircle />
                                    </span>
                                    <p>Add your custom domain</p>
                                </li>
                                <li>
                                    <span>
                                        <MdCheckCircle />
                                    </span>
                                    <p>
                                        Unlimited order and receipt processing
                                    </p>
                                </li>
                                <li>
                                    <span>
                                        <MdCheckCircle />
                                    </span>
                                    <p> Theme customization</p>
                                </li>
                                <li>
                                    <span>
                                        <MdCheckCircle />
                                    </span>
                                    <p>
                                        Track customer loyalty & customer list{' '}
                                    </p>
                                </li>
                                <li>
                                    <span>
                                        <MdCheckCircle />
                                    </span>
                                    <p> Dashboard</p>
                                </li>
                            </ul>
                            <div className="pricing-plan-btn">
                                <button className="custom-btn-alt">
                                    Subscribe Now
                                </button>
                            </div>
                        </div> */}
                </div>
            </div>
        </>
    )
}

SubscriptionPage.layout = DashboardLayout

export default SubscriptionPage
