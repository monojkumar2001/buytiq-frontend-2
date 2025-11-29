import Link from 'next/link'
import QRCode from 'qrcode.react'
import { FaEye } from 'react-icons/fa'
import React, { useRef } from 'react'
import DashboardLayout from '@/components/Layouts/DashboardLayout'
import { MdOutlineSettings } from 'react-icons/md'
import { fetcher } from '@/lib/fetcher'
import useSWR from 'swr'
import { useAuth } from '@/hooks/auth'
import { IoDownloadOutline } from 'react-icons/io5'
import download from 'downloadjs'
import { toPng } from 'html-to-image'
import Head from 'next/head'
const ManageShopPage = () => {
    const { user } = useAuth({ middleware: 'auth' })
    const qrRef = useRef(null)
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL

    const userId = user?.id

    const { data: userShops, error: userShopsError } = useSWR(
        userId ? `${baseUri}/api/user/${userId}/shops` : null,
        fetcher,
    )
    const isLoadingUserShops = !userShopsError && !userShops

    const hasShop = userShops && userShops.length > 0

    if (userShopsError) return <div>Error: {userShopsError.message}</div>
    if (!userShops && isLoadingUserShops) return <div>Loading...</div>

    const baseFontUri =
        typeof window !== 'undefined' ? window.location.origin : ''

    const handleDownload = () => {
        const element = qrRef.current
        if (!element) {
            console.error('QR Code element not found')
            return
        }

        toPng(element)
            .then(dataUrl => {
                download(dataUrl, 'shop-qr-code.png')
            })
            .catch(err => {
                console.error('Failed to download QR Code:', err)
            })
    }

    // const handleDelete = async shopId => {
    //     try {
    //         const response = await fetch(`${baseUri}/api/shops/${shopId}`, {
    //             method: 'DELETE',
    //             headers: {
    //                 'Content-Type': 'application/json',
    //                 Authorization: `Bearer ${user?.token}`,
    //             },
    //         })

    //         if (!response.ok) {
    //             throw new Error('Failed to delete shop.')
    //         }

    //         // Optimistically update the UI
    //         mutate(
    //             `${baseUri}/api/user/${userId}/shops`,
    //             userShops.filter(shop => shop.id !== shopId),
    //             false,
    //         )

    //         toast.success('Shop deleted successfully.', {
    //             duration: 4000,
    //             position: 'top-right',
    //         })
    //     } catch (error) {
    //         toast.error('Failed to delete shop. Please try again.', {
    //             duration: 4000,
    //             position: 'top-right',
    //         })
    //     }
    // }
    return (
        <>
            <Head>
                <title>
                    Manage Your Shop - BuyTiq Dashboard for Shop Management
                </title>
                <meta property="og:site_name" content="BuyTiq" />
                <meta
                    name="google-site-verification"
                    content="WjLWyjryf6y_7lzImaVsvu4CF7xc-qDidzIKD47dmVo"
                />
                <meta property="og:type" content="website" />
                <meta
                    property="og:url"
                    content="https://www.buytiq.com/manage-shop"
                />
                <link
                    rel="canonical"
                    href="https://www.buytiq.com/manage-shop"
                />
                <meta
                    name="description"
                    content="Manage your BuyTiq shop easily through the dashboard. View your shop's performance, edit settings, and download QR codes for quick access. Optimize your eCommerce store with BuyTiq."
                />
                <meta
                    property="og:description"
                    content="Manage your BuyTiq shop easily through the dashboard. View your shop's performance, edit settings, and download QR codes for quick access. Optimize your eCommerce store with BuyTiq."
                />
                <meta
                    property="og:title"
                    content="Manage Your Shop - BuyTiq Dashboard for Shop Management"
                />
                <meta property="og:image" content="/assets/img/meta/1.jpg" />
                <meta property="image" content="/assets/img/meta/1.jpg" />
                <meta
                    name="keywords"
                    content="manage shop, BuyTiq dashboard, eCommerce store management, shop settings, QR code download, shop performance, BuyTiq, online store, shop analytics"
                />
                <meta name="robots" content="index, follow" />
                <link rel="icon" type="image/png" href="/favicon.png" />
            </Head>

            <div className="dashboard-content-wrapper">
                {/* <div className="product-shop-header d-flex justify-content-end">

                    <Link href={'/landing-page/create'}>
                        <div className="custom-btn-alt">
                            <p>
                                <span>
                                    <IoMdAdd />
                                </span>{' '}
                                Create Landing Page
                            </p>
                        </div>
                    </Link>

                </div> */}
                <div className="row">
                    <div className="col-md-12">
                        <div className="manage-shop-item-wrapper">
                            {userShops.map(shop => (
                                <div className="manage-shop-item" key={shop.id}>
                                    <div className="manage-shop-item-left">
                                        <div className="manage-shop-item-dis">
                                            <div className="manage-logo">
                                                {shop.logo ? (
                                                    <img
                                                        src={`${baseUri}/${shop.logo}`}
                                                        alt="User Logo"
                                                    />
                                                ) : (
                                                    <img
                                                        src="/assets/images/dashboard/profile.jpg"
                                                        alt="Default Profile"
                                                    />
                                                )}
                                            </div>
                                            <div className="manage-shop-title">
                                                <h2>{shop.name}</h2>
                                                <p>
                                                    Data :
                                                    <span>
                                                        {new Intl.DateTimeFormat(
                                                            'en-GB',
                                                            {
                                                                dateStyle:
                                                                    'short',
                                                            },
                                                        ).format(
                                                            new Date(
                                                                shop.created_at,
                                                            ),
                                                        )}
                                                    </span>
                                                </p>
                                            </div>
                                        </div>
                                        <div className="manage-shop-item-ds text-center">
                                            <h2>{shop.visitor_data_count}</h2>
                                            <span>Unique Visitors</span>
                                        </div>
                                    </div>
                                    <div className="manage-shop-item-right">
                                        <div className="qr-image-wrappers">
                                            <QRCode
                                                value={`${baseFontUri}/shop/${shop.shop_url}`}
                                                size={120}
                                            />
                                        </div>
                                        <div
                                            style={{
                                                position: 'absolute',
                                                left: '-9999px',
                                            }}>
                                            <div ref={qrRef}>
                                                <QRCode
                                                    value={`${baseFontUri}/shop/${shop.shop_url}`}
                                                    size={500}
                                                />
                                            </div>
                                        </div>
                                        <div className="download-action">
                                            <button
                                                type="button"
                                                onClick={handleDownload}
                                                className="custom-btn-alt w-100">
                                                <span>
                                                    <IoDownloadOutline />
                                                </span>{' '}
                                                Download QR
                                            </button>
                                            <div className="qr-action">
                                                <a
                                                    href={`store/${shop.shop_url}`}
                                                    target="_blank"
                                                    rel="noopener noreferrer">
                                                    <button className="qr-btn-icons">
                                                        <FaEye />
                                                        <span>View</span>
                                                    </button>
                                                </a>
                                                {user?.status == 2 ? (
                                                    ''
                                                ) : (
                                                    <Link
                                                        href={`manage-shop/${shop.id}`}>
                                                        <div
                                                            className="qr-btn-icons"
                                                            data-tip="Edit"
                                                            data-tooltip-id="my-tooltip-1">
                                                            <MdOutlineSettings />
                                                            <span>Setting</span>
                                                        </div>
                                                    </Link>
                                                )}

                                                {/* <button className="qr-btn-icons">
                                                    <FaRegCheckSquare />
                                                    <span>Status</span>
                                                </button> */}

                                                {/* <DeleteButton
                                                    onDelete={() =>
                                                        handleDelete(shop.id)
                                                    }
                                                /> */}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
ManageShopPage.layout = DashboardLayout

export default ManageShopPage
