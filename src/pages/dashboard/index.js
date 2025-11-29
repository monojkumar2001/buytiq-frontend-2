import React, { useState } from 'react'
import useSWR from 'swr'
import Link from 'next/link'
import { FaMoneyBillWave } from 'react-icons/fa'
import { IoIosAddCircleOutline } from 'react-icons/io'
import QRCode from 'qrcode.react'
import { FaRegCopy } from 'react-icons/fa'
import DashboardLayout from '@/components/Layouts/DashboardLayout'
import { useAuth } from '@/hooks/auth'
import { useShop } from '@/hooks/ShopContext'
import toast from 'react-hot-toast'
import Head from 'next/head'
import VisitorLineChart from '@/components/Dashboard/VisitorLineCart'
const fetcher = url => fetch(url).then(res => res.json())

const DashboardPage = () => {
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const { user } = useAuth({ middleware: 'auth' })
    const { shop } = useShop()

    const [isCopied, setCopied] = useState(false)

    const { data, error } = useSWR(
        shop?.id && user?.id
            ? `${baseUri}/api/dashboard-data/${shop.id}/${user.id}`
            : null,
        fetcher,
    )

    // Helper function to format the date
    const formatDate = (date, options) => {
        return new Intl.DateTimeFormat('en-GB', options).format(date)
    }

    const today = new Date()
    const firstDayOfMonth = new Date(today.getFullYear(), today.getMonth(), 1)

    const formattedFirstDay = formatDate(firstDayOfMonth, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
    }).replace(',', '')
    const formattedToday = formatDate(today, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
    }).replace(',', '')

    const formattedBusinessDate = formatDate(today, {
        weekday: 'short',
        day: 'numeric',
        month: 'short',
        year: 'numeric',
    })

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
    const baseFontUri =
        typeof window !== 'undefined' ? window.location.origin : ''

    const shopLink = shop?.shop_domain
        ? `https://${shop.shop_domain}`
        : `${baseFontUri}/store/${shop?.shop_url}`

    const handleCopyClick = () => {
        const textArea = document.createElement('textarea')
        textArea.value = shopLink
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

    console.log('Dashboard data:', data);
    
    return (
        <>
            <Head>
                <title>
                    Dashboard - Manage Your BuyTiq Online Store Efficiently
                </title>
                <meta property="og:site_name" content="BuyTiq" />
                <meta
                    name="google-site-verification"
                    content="WjLWyjryf6y_7lzImaVsvu4CF7xc-qDidzIKD47dmVo"
                />
                <meta property="og:type" content="website" />
                <meta
                    property="og:url"
                    content="https://www.buytiq.com/dashboard"
                />
                <link rel="canonical" href="https://www.buytiq.com/dashboard" />
                <meta
                    name="description"
                    content="Access your BuyTiq dashboard to manage orders, track sales, and optimize your online store. Stay updated with real-time insights and business analytics."
                />
                <meta
                    property="og:description"
                    content="Access your BuyTiq dashboard to manage orders, track sales, and optimize your online store. Stay updated with real-time insights and business analytics."
                />
                <meta
                    property="og:title"
                    content=" Dashboard - Manage Your BuyTiq Online Store Efficiently"
                />
                <meta property="og:image" content="/assets/img/meta/1.jpg" />
                <meta property="image" content="/assets/img/meta/1.jpg" />
                <meta
                    name="keywords"
                    content="BuyTiq dashboard, eCommerce management, online store analytics, track sales, manage orders, business insights, seller dashboard, store performance
"
                />
                <meta name="robots" content="index, follow" />
                <link rel="icon" type="image/png" href="/favicon.png" />
            </Head>
            <div className="dashboard-content-wrapper">
                {user?.status == 2 && (
                    <div
                        className="alert alert-warning alert-dismissible fade show"
                        role="alert">
                        <strong>Warning!</strong> Your subscription has expired.
                        Please renew your subscription to continue using BuyTiq.
                        <Link href="/subscription">
                            <a className="alert-link">Renew now</a>
                        </Link>
                        <button
                            type="button"
                            className="btn-close"
                            data-bs-dismiss="alert"
                            aria-label="Close"></button>
                    </div>
                )}
                <div className="busines-name-welcome">
                    <p>{formattedBusinessDate}</p>
                    <p>Welcome, {user?.name}!</p>
                </div>

                <div className="row mt-4">
                    {data ? (
                        <>
                            <div className="col-md-3">
                                <div className="order-sale-item-con">
                                    <div className="order-sale-item">
                                        <p>Sales Success Today</p>
                                        <h3>
                                            {formatCurrency(
                                                data.today_success_sales,
                                            )}
                                        </h3>
                                    </div>
                                    <div className="order-sale-item">
                                        <span>
                                            <FaMoneyBillWave />
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="col-md-3">
                                <div className="order-sale-item-con">
                                    <div className="order-sale-item">
                                        <p>Sales Pending Today</p>
                                        <h3>
                                            {formatCurrency(
                                                data.today_pending_sales,
                                            )}
                                        </h3>
                                    </div>
                                    <div className="order-sale-item">
                                        <span>
                                            <FaMoneyBillWave />
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="col-md-3">
                                <div className="order-sale-item-con">
                                    <div className="order-sale-item">
                                        <p>Sales Monthly</p>
                                        <h3>
                                            {formatCurrency(data.monthly_sales)}
                                        </h3>
                                        <small>{`${formattedFirstDay} - ${formattedToday}`}</small>
                                    </div>
                                    <div className="order-sale-item">
                                        <span>
                                            <FaMoneyBillWave />
                                        </span>
                                    </div>
                                </div>
                            </div>

                            <div className="col-md-3">
                                <div className="order-sale-item-con mb-0">
                                    <div className="order-sale-item">
                                        <p>All Pending Order</p>
                                        <h3>
                                            {formatCurrency(
                                                data.total_pending_order,
                                            )}
                                        </h3>
                                    </div>
                                    <div className="order-sale-item">
                                        <span>
                                            <FaMoneyBillWave />
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </>
                    ) : (
                        <>
                            <div className="col-md-3 mb-3">
                                <div className="d-flex align-items-center justify-content-center">
                                    <div className="skeleton-loader">
                                        <p className="skeleton-title"></p>
                                        <div className="skeleton-title"></div>
                                    </div>
                                </div>
                            </div>

                            <div className="col-md-3 mb-3">
                                <div className="d-flex align-items-center justify-content-center">
                                    <div className="skeleton-loader">
                                        <p className="skeleton-title"></p>
                                        <div className="skeleton-title"></div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-3 mb-3">
                                <div className="d-flex align-items-center justify-content-center">
                                    <div className="skeleton-loader">
                                        <p className="skeleton-title"></p>
                                        <div className="skeleton-title"></div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-3 mb-3">
                                <div className="d-flex align-items-center justify-content-center">
                                    <div className="skeleton-loader">
                                        <p className="skeleton-title"></p>
                                        <div className="skeleton-title"></div>
                                    </div>
                                </div>
                            </div>
                        </>
                    )}
                </div>

                {/* Add Product and Shop Details Skeleton Loader */}
                <VisitorLineChart />
                {/* <div className="row mt-4">
                    {data ? (
                        <>
                            <div className="col-md-6">
                                <Link
                                    href={
                                        user?.status === 2
                                            ? '/subscription'
                                            : '/productShop/create'
                                    }>
                                    <div className="add-product-item-card">
                                        <span>
                                            <IoIosAddCircleOutline />
                                        </span>
                                        <p>Add product in your shop</p>
                                    </div>
                                </Link>
                            </div>
                        </>
                    ) : (
                        <>
                            <div className="col-md-6 mb-3">
                                <div className="d-flex align-items-center justify-content-center">
                                    <div className="skeleton-loader add-product-item-card-load">
                                        <div className="skeleton-title"></div>
                                    </div>
                                </div>
                            </div>
                        </>
                    )}
                    <div className="col-md-6">
                        {data ? (
                            <div className="shop-details-card add-product-item-card">
                                <div className="shop-details-title d-flex align-items-center justify-content-between">
                                    <div className="shop-details-title">
                                        <p>Shop Details</p>
                                        <h4>{shop?.name}</h4>
                                    </div>
                                    <div className="shop-qr-code">
                                        <QRCode value={shopLink} size={100} />
                                    </div>
                                </div>
                                <div className="shop-copy-link">
                                    <Link href={shopLink}>
                                        <a
                                            className="copy-link-items"
                                            target="_blank">
                                            {shopLink}
                                        </a>
                                    </Link>
                                    <p
                                        onClick={handleCopyClick}
                                        className="copy-icon">
                                        <FaRegCopy />
                                    </p>
                                </div>
                            </div>
                        ) : (
                            <div className="d-flex align-items-center justify-content-center">
                                <div className="shop-details-card skeleton-loader add-product-item-card-load">
                                    <div className="shop-details-title d-flex align-items-center justify-content-between">
                                        <div className="shop-details-title">
                                            <p className="skeleton-title"></p>
                                            <h4 className="skeleton-title"></h4>
                                        </div>
                                        <div className="shop-qr-code"></div>
                                    </div>
                                    <div className="shop-copy-link">
                                        <Link href={shopLink}>
                                            <a
                                                className="copy-link-items skeleton-title"
                                                target="_blank"></a>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div> */}

                {/* Low Stock and Most Sold Items Skeleton Loader */}
                <div className="row mt-4">
                    <div className="col-md-6">
                        {data ? (
                            <div className="shop-product-stack-item">
                                <div className="shop-details-title">
                                    <h4>Low Stock Products</h4>
                                </div>
                                <div className="table-container shop-product-table table-responsive">
                                    <table className="table table-hover">
                                        <thead>
                                            <tr>
                                                <th scope="col">#</th>
                                                <th scope="col">Name</th>
                                                <th scope="col">Price</th>
                                                <th scope="col">Quantity</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {data.low_stock.length > 0 ? (
                                                data.low_stock.map(
                                                    (product, index) => (
                                                        <tr key={product.id}>
                                                            <th scope="row">
                                                                {index + 1}
                                                            </th>
                                                            <td>
                                                                {product.name}
                                                            </td>
                                                            <td>
                                                                {shop?.country ==
                                                                1
                                                                    ? 'BDT'
                                                                    : '$'}{' '}
                                                                {
                                                                    product.current_price
                                                                }
                                                            </td>
                                                            <td className="text-danger">
                                                                {
                                                                    product.quantity
                                                                }
                                                            </td>
                                                        </tr>
                                                    ),
                                                )
                                            ) : (
                                                <tr>
                                                    <td colSpan="4">
                                                        No low stock products
                                                        found.
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        ) : (
                            <div className="d-flex align-items-center justify-content-center">
                                <div className="skeleton-loader">
                                    <div className="skeleton-title"></div>
                                    <div className="skeleton-table">
                                        {[...Array(2)].map((_, index) => (
                                            <div
                                                key={index}
                                                className="skeleton-row"></div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="col-md-6">
                        {data ? (
                            <div className="shop-product-stack-item">
                                <div className="shop-details-title">
                                    <h4>Most Sold Items</h4>
                                </div>
                                <div className="table-container shop-product-table table-responsive">
                                    <table className="table table-hover">
                                        <thead>
                                            <tr>
                                                <th scope="col">#</th>
                                                <th scope="col">Name</th>
                                                <th scope="col">Quantity</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {data.most_sold_items.length > 0 ? (
                                                data.most_sold_items.map(
                                                    (item, index) => (
                                                        <tr key={index}>
                                                            <th scope="row">
                                                                {index + 1}
                                                            </th>
                                                            <td>{item.name}</td>

                                                            <td>
                                                                {
                                                                    item.product_count
                                                                }
                                                            </td>
                                                        </tr>
                                                    ),
                                                )
                                            ) : (
                                                <tr>
                                                    <td colSpan="3">
                                                        No data available
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        ) : (
                            <div className="d-flex align-items-center justify-content-center">
                                <div className="skeleton-loader">
                                    <div className="skeleton-title"></div>
                                    <div className="skeleton-table">
                                        {[...Array(2)].map((_, index) => (
                                            <div
                                                key={index}
                                                className="skeleton-row"></div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </>
    )
}

DashboardPage.layout = DashboardLayout

export default DashboardPage
