import React from 'react'
import DashboardLayout from '@/components/Layouts/DashboardLayout'
import { fetcher } from '@/lib/fetcher'
import useSWR, { mutate } from 'swr'
import { useAuth } from '@/hooks/auth'
import CreateSizeModel from '@/components/AllModel/size/CreateSizeModel'
import EditSizeModel from '@/components/AllModel/size/EditSizeModel'
import SkeletonLoader from '@/components/SkeletonLoader/CategoryLoader'
import axios from 'axios'
import DeleteButton from '@/components/DeleteModel/DeleteButton'
import toast from 'react-hot-toast'
import Head from 'next/head'
import { TbMoodSad2 } from 'react-icons/tb'

function Size() {
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const { user, isLoading: userLoading } = useAuth({ middleware: 'auth' })

    const { data, error } = useSWR(
        () => (user ? `${baseUri}/api/sizes?user_id=${user.id}` : null),
        fetcher,
    )

    const isLoading = userLoading || !data
    if (isLoading) {
        return (
            <div className="dashboard-content-wrapper">
                <div className="category-header d-flex align-items-center justify-content-between gap-3">
                    <h3 className="dashboard-header-title">Sizes</h3>
                    <CreateSizeModel
                        mutateSizes={() =>
                            mutate(`${baseUri}/api/sizes?user_id=${user.id}`)
                        }
                    />
                </div>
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

    if (error) return <div>Error: {error.message}</div>

    const handleDelete = async sizeId => {
        try {
            // Call API to delete the product
            await axios.delete(`${baseUri}/api/size/delete/${sizeId}`)

            mutate(`${baseUri}/api/sizes?user_id=${user.id}`)
            toast.success('Size deleted successfully!', {
                duration: 4000,
                position: 'top-right',
            })
        } catch (error) {
            toast.error('Failed to delete size. Please try again.', {
                duration: 4000,
                position: 'top-right',
            })
        }
    }

    return (
        <>
            <Head>
                <title>
                    Size Guide - Find the Perfect Fit for Your BuyTiq Products
                </title>
                <meta property="og:site_name" content="BuyTiq" />
                <meta
                    name="google-site-verification"
                    content="WjLWyjryf6y_7lzImaVsvu4CF7xc-qDidzIKD47dmVo"
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://www.buytiq.com/size" />
                <link rel="canonical" href="https://www.buytiq.com/size" />
                <meta
                    name="description"
                    content="Explore the size guide for your BuyTiq store products. Help customers find the perfect fit by providing detailed size charts, product measurements, and fitting tips."
                />
                <meta
                    property="og:description"
                    content="Explore the size guide for your BuyTiq store products. Help customers find the perfect fit by providing detailed size charts, product measurements, and fitting tips."
                />
                <meta
                    property="og:title"
                    content="Size Guide - Find the Perfect Fit for Your BuyTiq Products"
                />
                <meta property="og:image" content="/assets/img/meta/1.jpg" />
                <meta property="image" content="/assets/img/meta/1.jpg" />
                <meta
                    name="keywords"
                    content="size guide, product sizing, BuyTiq size chart, fit guide, product measurements, eCommerce size, size information, shopping size guide, customer fitting tips"
                />
                <meta name="robots" content="index, follow" />
                <link rel="icon" type="image/png" href="/favicon.png" />
            </Head>
            <div className="dashboard-content-wrapper">
                <div className="category-header d-flex align-items-center justify-content-between gap-3">
                    <h3 className="dasbhoard-header-title">Sizes</h3>
                    <CreateSizeModel
                        mutateSizes={() =>
                            mutate(`${baseUri}/api/sizes?user_id=${user.id}`)
                        }
                    />
                </div>
                <div className="category-content">
                    <div className="row ">
                        {data.sizes.length > 0 ? (
                            data.sizes.map(size => (
                                <div
                                    className="col-lg-3 col-md-6"
                                    key={size.id}>
                                    <div className="category-item-card">
                                        <div className="category-item-left">
                                            <h4>{size.size}</h4>
                                            <p>
                                                Inventory Items:{' '}
                                                <span>
                                                    {size.product_count}
                                                </span>
                                            </p>
                                        </div>
                                        <div className="category-item-right">
                                            <EditSizeModel
                                                sizeId={size.id}
                                                mutateSizes={() =>
                                                    mutate(
                                                        `${baseUri}/api/sizes?user_id=${user.id}`,
                                                    )
                                                }
                                            />

                                            <DeleteButton
                                                onDelete={() =>
                                                    handleDelete(size.id)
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
                                <h3>No Sizes found.</h3>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </>
    )
}

Size.layout = DashboardLayout
export default Size
