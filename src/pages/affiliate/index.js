import useSWR from 'swr'
import { useState } from 'react'

import {
    FaFacebook,
    FaInstagram,
    FaLinkedin,
    FaMoneyBillWave,
    FaWhatsapp,
} from 'react-icons/fa'
import { FaUsers } from 'react-icons/fa6'
import { FaRegCopy } from 'react-icons/fa'
import DashboardLayout from '@/components/Layouts/DashboardLayout'
import { useAuth } from '@/hooks/auth'
import { useShop } from '@/hooks/ShopContext'
import toast from 'react-hot-toast'
import Head from 'next/head'
import { TbMoodSad2 } from 'react-icons/tb'
import SalesChart from '@/components/Affiliate/SalesChart'
import Link from 'next/link'
const fetcher = url => fetch(url).then(res => res.json())

const AffiliatePage = () => {
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const { user } = useAuth({ middleware: 'auth' })
    const { shop } = useShop()
    const { data, error } = useSWR(
        `${baseUri}/api/referral/stats/${user.id}`,
        fetcher,
    )

    const [currentPage, setCurrentPage] = useState(1)
    const itemsPerPage = 15

    const [salesPage, setSalesPage] = useState(1)
    const salesPerPage = 15

    // Pagination for users
    const startIndexUsers = (currentPage - 1) * itemsPerPage
    const endIndexUsers = startIndexUsers + itemsPerPage
    const paginatedUsers =
        data?.invited_users?.slice(startIndexUsers, endIndexUsers) || []
    const totalPagesUsers = Math.ceil(
        (data?.invited_users?.length || 0) / itemsPerPage,
    )

    // Pagination for sales
    const startIndexSales = (salesPage - 1) * salesPerPage
    const endIndexSales = startIndexSales + salesPerPage
    const paginatedSales =
        data?.sales?.slice(startIndexSales, endIndexSales) || []
    const totalPagesSales = Math.ceil((data?.sales?.length || 0) / salesPerPage)

    // Pagination Controls for Users
    const handleUserPageChange = page => {
        setCurrentPage(page)
    }

    const handleSalesPageChange = page => {
        setSalesPage(page)
    }

    const formatCurrency = amount => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: shop?.country == 1 ? 'BDT' : 'USD',
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        })
            .format(amount)
            .replace('₹', '৳')
    }

    const referral_link = `https://buytiq.com/register?ref=${user?.affiliate_code}`
    const handleCopyClick = () => {
        const textArea = document.createElement('textarea')
        textArea.value = referral_link
        document.body.appendChild(textArea)
        textArea.select()
        try {
            document.execCommand('copy')
            toast.success('Link copied to clipboard!', {
                duration: 3000,
                position: 'top-right',
            })
        } catch (err) {
            console.error('Unable to copy text to clipboard.', err)
            toast.error('Failed to copy the link.', {
                duration: 4000,
                position: 'top-right',
            })
        } finally {
            document.body.removeChild(textArea)
        }
    }
    if (error) return <div>Failed to load dashboard data</div>

    return (
        <>
            <Head>
                <title>
                    Join the BuyTiq Affiliate Program – Earn with Every Sale
                </title>
                <meta
                    name="description"
                    content="Become a BuyTiq affiliate and earn commissions by promoting our platform. Start monetizing your network today with ease."
                />
                <meta
                    name="keywords"
                    content="BuyTiq affiliate, affiliate program, earn commission, referral program, passive income, promote BuyTiq, make money online"
                />

                <meta
                    property="og:title"
                    content="Join the BuyTiq Affiliate Program – Earn with Every Sale"
                />
                <meta
                    property="og:description"
                    content="Partner with BuyTiq through our affiliate program and earn revenue by referring others. Simple, rewarding, and scalable."
                />
                <meta
                    property="og:url"
                    content="https://www.buytiq.com/affiliate"
                />
                <meta property="og:type" content="website" />
                <meta property="og:site_name" content="BuyTiq" />
                <meta property="og:image" content="/assets/img/meta/1.jpg" />
                <meta property="image" content="/assets/img/meta/1.jpg" />

                <link rel="canonical" href="https://www.buytiq.com/affiliate" />
                <meta name="robots" content="index, follow" />
                <link rel="icon" type="image/png" href="/favicon.png" />
            </Head>

            <div className="dashboard-content-wrapper">
                <div className="busines-affiliate-con d-flex align-items-center justify-content-between gap-3">
                    <div className="busines-name-welcome busines-affiliate-welcome">
                        <div className="shop-details-title">
                            <h4>Affiliate Dashboard</h4>
                        </div>
                        <p>
                            Welcome, <strong>{user?.name}</strong>! Manage your
                            affiliate program and maximize your earnings.
                        </p>
                    </div>
                    <Link href={'/withdraw-payment'}>
                        <div className="custom-btn-alt">
                            <p>Withdraw</p>
                        </div>
                    </Link>
                </div>

                <div className="row mt-4">
                    {data ? (
                        <>
                            <div className="col-md-4 col-lg-3">
                                <div className="order-sale-item-con">
                                    <div className="order-sale-item">
                                        <p>Available Balance</p>
                                        <h3>{user.commission} BDT</h3>
                                    </div>
                                    <div className="order-sale-item">
                                        <span>
                                            <FaMoneyBillWave />
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="col-md-4 col-lg-3">
                                <div className="order-sale-item-con">
                                    <div className="order-sale-item">
                                        <p>Monthly Invites</p>
                                        <h3>{data.monthly_invited}</h3>
                                    </div>
                                    <div className="order-sale-item">
                                        <span>
                                            <FaUsers />
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="col-md-4 col-lg-3">
                                <div className="order-sale-item-con">
                                    <div className="order-sale-item">
                                        <p>Total Invites</p>
                                        <h3>{data.total_invited}</h3>
                                    </div>
                                    <div className="order-sale-item">
                                        <span>
                                            <FaUsers />
                                        </span>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-4 col-lg-3">
                                <div className="order-sale-item-con">
                                    <div className="order-sale-item">
                                        <p>Total Sales</p>
                                        <h3>{data?.total_sales}</h3>
                                    </div>
                                    <div className="order-sale-item">
                                        <span>
                                            <FaUsers />
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </>
                    ) : (
                        <>
                            {[...Array(4)].map((_, index) => (
                                <div
                                    key={index}
                                    className="col-md-4 col-lg-3 d-flex align-items-center justify-content-center">
                                    <div className="skeleton-loader">
                                        <p className="skeleton-title"></p>
                                    </div>
                                </div>
                            ))}
                        </>
                    )}
                </div>
                <div className="row referral-con-item">
                    <div className="col-lg-6">
                        <SalesChart data={data?.total_sales} />
                    </div>
                    <div className="col-lg-6">
                        <div className="shop-product-stack-item">
                            <div className="shop-details-title">
                                <h4>Your Referral Link</h4>
                            </div>
                            <p>
                                Share this link and earn <strong>75%</strong> of
                                your referrals' earnings! Start inviting now.
                            </p>
                            <div className="referral-link-item">
                                <p className="copy-link-items">
                                    {referral_link}
                                </p>
                                <p
                                    onClick={handleCopyClick}
                                    className="copy-icon"
                                    title="Copy to Clipboard">
                                    <FaRegCopy />
                                </p>
                            </div>
                            <div className="referral-social-media">
                                <ul>
                                    <li>
                                        <a
                                            href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                                                referral_link,
                                            )}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            title="Share on Facebook">
                                            <span>
                                                <FaFacebook />
                                            </span>
                                        </a>
                                    </li>

                                    <li>
                                        <a
                                            href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                                                referral_link,
                                            )}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            title="Share on LinkedIn">
                                            <span>
                                                <FaLinkedin />
                                            </span>
                                        </a>
                                    </li>

                                    <li>
                                        <a
                                            href={`https://www.instagram.com/?url=${referral_link}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            title="Share on Instagram">
                                            <span>
                                                <FaInstagram />
                                            </span>
                                        </a>
                                    </li>

                                    <li>
                                        <a
                                            href={`https://wa.me/?text=${encodeURIComponent(
                                                referral_link,
                                            )}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            title="Share on WhatsApp">
                                            <span>
                                                <FaWhatsapp />
                                            </span>
                                        </a>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="row mt-4">
                    <div className="col-md-6">
                        <div className="shop-product-stack-item">
                            <div className="shop-details-title">
                                <h4>Registered Invites</h4>
                            </div>
                            <div className="table-container shop-product-table table-responsive">
                                <table className="table table-hover">
                                    <thead>
                                        <tr>
                                            <th>#</th>
                                            <th>Name</th>
                                            <th>Email</th>
                                            <th>Date</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {paginatedUsers.length > 0 ? (
                                            paginatedUsers.map(
                                                (user, index) => (
                                                    <tr key={user.id}>
                                                        <th>{index + 1}</th>
                                                        <td>{user.name}</td>
                                                        <td>{user.email}</td>
                                                        <td>
                                                            {new Date(
                                                                user.created_at,
                                                            ).toLocaleDateString(
                                                                'en-GB',
                                                            )}
                                                        </td>
                                                    </tr>
                                                ),
                                            )
                                        ) : (
                                            <tr>
                                                <td colSpan="5">
                                                    <div className="search-product-item-list pt-0">
                                                        <h2>
                                                            <TbMoodSad2 />
                                                        </h2>
                                                        <div className="shop-details-title">
                                                            <h4 className=" px-3">
                                                                No data found
                                                            </h4>
                                                        </div>
                                                    </div>
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>

                            <div className="pagination-wrapper">
                                <ul className="pagination">
                                    <li className={'page-item'}>
                                        <button
                                            disabled={currentPage === 1}
                                            onClick={() =>
                                                setCurrentPage(prev => prev - 1)
                                            }
                                            className="page-link">
                                            Prev
                                        </button>
                                    </li>

                                    {[...Array(totalPagesUsers)].map(
                                        (_, index) => (
                                            <li
                                                key={index + 1}
                                                className={`page-item ${
                                                    currentPage === index + 1
                                                        ? 'active'
                                                        : ''
                                                }`}
                                                onClick={() =>
                                                    handleUserPageChange(
                                                        index + 1,
                                                    )
                                                }>
                                                <button className="page-link">
                                                    {index + 1}
                                                </button>
                                            </li>
                                        ),
                                    )}

                                    <li
                                        className={`page-item ${
                                            currentPage === totalPagesUsers
                                                ? 'disabled'
                                                : ''
                                        }`}>
                                        <button
                                            className="page-link"
                                            onClick={() =>
                                                handleUserPageChange(
                                                    currentPage + 1,
                                                )
                                            }
                                            disabled={
                                                currentPage === totalPagesUsers
                                            }>
                                            Next
                                        </button>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-6">
                        <div className="shop-product-stack-item">
                            <div className="shop-details-title">
                                <h4>Sales from Invites</h4>
                            </div>
                            <div className="table-container shop-product-table table-responsive">
                                <table className="table table-hover">
                                    <thead>
                                        <tr>
                                            <th>#</th>
                                            <th>Name</th>
                                            <th>Email</th>
                                            <th>Amount</th>
                                            <th>Date</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {paginatedSales.length > 0 ? (
                                            paginatedSales.map(
                                                (sale, index) => (
                                                    <tr key={sale.id}>
                                                        <th>{index + 1}</th>
                                                        <td>
                                                            {
                                                                sale.referred_user_name
                                                            }
                                                        </td>
                                                        <td>
                                                            {
                                                                sale.referred_user_email
                                                            }
                                                        </td>
                                                        <td>{sale.amount}</td>
                                                        <td>
                                                            {new Date(
                                                                sale.created_at,
                                                            ).toLocaleDateString(
                                                                'en-GB',
                                                            )}
                                                        </td>
                                                    </tr>
                                                ),
                                            )
                                        ) : (
                                            <tr>
                                                <td colSpan="5">
                                                    <div className="search-product-item-list pt-0">
                                                        <h2>
                                                            <TbMoodSad2 />
                                                        </h2>
                                                        <div className="shop-details-title">
                                                            <h4 className=" px-3">
                                                                No sales data
                                                                found
                                                            </h4>
                                                        </div>
                                                    </div>
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                            <div className="pagination-wrapper">
                                <ul className="pagination">
                                    <li className={'page-item'}>
                                        <button
                                            disabled={salesPage === 1}
                                            onClick={() =>
                                                setSalesPage(prev => prev - 1)
                                            }
                                            className="page-link">
                                            Prev
                                        </button>
                                    </li>

                                    {[...Array(totalPagesSales)].map(
                                        (_, index) => (
                                            <li
                                                key={index + 1}
                                                className={`page-item ${
                                                    salesPage === index + 1
                                                        ? 'active'
                                                        : ''
                                                }`}
                                                onClick={() =>
                                                    handleSalesPageChange(
                                                        index + 1,
                                                    )
                                                }>
                                                <button className="page-link">
                                                    {index + 1}
                                                </button>
                                            </li>
                                        ),
                                    )}

                                    <li
                                        className={`page-item ${
                                            salesPage === totalPagesSales
                                                ? 'disabled'
                                                : ''
                                        }`}>
                                        <button
                                            className="page-link"
                                            onClick={() =>
                                                handleSalesPageChange(
                                                    salesPage + 1,
                                                )
                                            }
                                            disabled={
                                                salesPage === totalPagesSales
                                            }>
                                            Next
                                        </button>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

AffiliatePage.layout = DashboardLayout

export default AffiliatePage
