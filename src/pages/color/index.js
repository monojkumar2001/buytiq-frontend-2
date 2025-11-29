import React from 'react'
import DashboardLayout from '@/components/Layouts/DashboardLayout'
import { fetcher } from '@/lib/fetcher'
import useSWR, { mutate } from 'swr'
import { useAuth } from '@/hooks/auth'
import CreateColorModel from '@/components/AllModel/CreateColorModel'
import EditColorModel from '@/components/AllModel/EditColorModel'
import SkeletonLoader from '@/components/SkeletonLoader/CategoryLoader'
import DeleteButton from '@/components/DeleteModel/DeleteButton'
import toast from 'react-hot-toast'

import axios from 'axios'
import Head from 'next/head'
import { TbMoodSad2 } from 'react-icons/tb'

function Color() {
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const { user, isLoading: userLoading } = useAuth({ middleware: 'auth' })

    const { data, error } = useSWR(
        () => (user ? `${baseUri}/api/colors?user_id=${user.id}` : null),
        fetcher,
    )

    const isLoading = userLoading || !data

    if (error) return <div>Error: {error.message}</div>

    if (isLoading) {
        return (
            <div className="dashboard-content-wrapper">
                <div className="category-header d-flex align-items-center justify-content-between gap-3">
                    <h3 className="dashboard-header-title">Colors</h3>
                    <CreateColorModel
                        mutateColors={() =>
                            mutate(`${baseUri}/api/colors?user_id=${user.id}`)
                        }
                    />
                </div>

                {/* Skeleton Loading for Categories */}
                <div className="category-content">
                    <div className="row">
                        {[...Array(8)].map((_, index) => (
                            <div className="col-lg-3 col-md-6" key={index}>
                                <SkeletonLoader />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        )
    }
    const handleDelete = async colorId => {
        try {
            // Call API to delete the product
            await axios.delete(`${baseUri}/api/color/delete/${colorId}`)

            // After deleting, trigger SWR mutation to refresh the list
            mutate(`${baseUri}/api/colors?user_id=${user.id}`)
            toast.success('Color deleted successfully!', {
                duration: 4000,
                position: 'top-right',
            })
        } catch (error) {
            toast.error('Failed to delete Color. Please try again.', {
                duration: 4000,
                position: 'top-right',
            })
        }
    }

    return (
        <>
            <Head>
                <title>
                    Manage Colors - Customize Your Product Colors on BuyTiq
                </title>
                <meta property="og:site_name" content="BuyTiq" />
                <meta
                    name="google-site-verification"
                    content="WjLWyjryf6y_7lzImaVsvu4CF7xc-qDidzIKD47dmVo"
                />
                <meta property="og:type" content="website" />
                <meta
                    property="og:url"
                    content="https://www.buytiq.com/color"
                />
                <link rel="canonical" href="https://www.buytiq.com/color" />
                <meta
                    name="description"
                    content="Easily manage and customize product colors for your online store on BuyTiq. Add, edit, or delete color options and enhance your store’s product categories for better sales."
                />
                <meta
                    property="og:description"
                    content="Easily manage and customize product colors for your online store on BuyTiq. Add, edit, or delete color options and enhance your store’s product categories for better sales."
                />
                <meta
                    property="og:title"
                    content=" Manage Colors - Customize Your Product Colors on BuyTiq"
                />
                <meta property="og:image" content="/assets/img/meta/1.jpg" />
                <meta property="image" content="/assets/img/meta/1.jpg" />
                <meta
                    name="keywords"
                    content="manage colors, BuyTiq colors, product color customization, color management, eCommerce colors, add product colors, edit product colors, delete product colors"
                />
                <meta name="robots" content="index, follow" />
                <link rel="icon" type="image/png" href="/favicon.png" />
            </Head>
            <div className="dashboard-content-wrapper">
                <div className="category-header d-flex align-items-center justify-content-between gap-3">
                    <h3 className="dasbhoard-header-title">Colors</h3>
                    <CreateColorModel
                        mutateColors={() =>
                            mutate(`${baseUri}/api/colors?user_id=${user.id}`)
                        }
                    />
                </div>

                <div className="category-content">
                    <div className="row mt-5">
                        {data.colors.length > 0 ? (
                            data.colors.map(color => (
                                <div
                                    className="col-lg-3 col-md-6"
                                    key={color.id}>
                                    <div className="category-item-card">
                                        <div className="category-item-left">
                                            <h4>{color.color}</h4>
                                            <p>
                                                Inventory Items:{' '}
                                                <span>
                                                    {color.product_count}
                                                </span>
                                            </p>
                                        </div>
                                        <div className="category-item-right">
                                            <EditColorModel
                                                colorId={color.id}
                                                mutateColors={() =>
                                                    mutate(
                                                        `${baseUri}/api/colors?user_id=${user.id}`,
                                                    )
                                                }
                                            />

                                            <DeleteButton
                                                onDelete={() =>
                                                    handleDelete(color.id)
                                                }
                                            />
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="search-product-item-list mt-5">
                                <h2>
                                    <TbMoodSad2 />
                                </h2>
                                <h3>No Colors found.</h3>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </>
    )
}

Color.layout = DashboardLayout

export default Color
