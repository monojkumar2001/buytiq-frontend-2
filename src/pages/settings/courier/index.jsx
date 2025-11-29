import React, { useState } from 'react'
import DashboardLayout from '@/components/Layouts/DashboardLayout'
import Link from 'next/link'
import useSWR, { mutate } from 'swr'
import { useAuth } from '@/hooks/auth'
import { fetcher } from '@/lib/fetcher'
import toast from 'react-hot-toast'
import axios from 'axios'
import Head from 'next/head'
import SkeletonLoader from '@/components/SkeletonLoader/CategoryLoader'
import { FaRegEdit } from 'react-icons/fa'
import { useRouter } from 'next/router'
import EditCourierModel from '@/components/AllModel/EditCourierModel'
import DeleteButton from '@/components/DeleteModel/DeleteButton'
import { TbMoodSad2 } from 'react-icons/tb'

function CourierList() {
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const { user, isLoading: userLoading } = useAuth({ middleware: 'auth' })
    const router = useRouter()
    const { id } = router.query

    // Fetching the list of couriers
    const { data, error } = useSWR(
        user ? `${baseUri}/api/get-couriers/${user.id}` : null,
        fetcher,
    )

    const isLoading = userLoading || !data

    // Refresh courier list after delete
    const refreshCourier = () => {
        mutate(`${baseUri}/api/couriers?user_id=${user.id}`)
    }

    // Handle deletion of a courier
    const handleDelete = async courier_id => {
        try {
            await axios.delete(
                `${baseUri}/api/courier-settings/delete/${courier_id}`,
            )
            mutate(`${baseUri}/api/couriers?user_id=${user.id}`)
            toast.success('Courier deleted successfully!', {
                duration: 4000,
                position: 'top-right',
            })
        } catch (error) {
            toast.error('Failed to delete courier. Please try again.', {
                duration: 4000,
                position: 'top-right',
            })
        }
    }

    if (error) {
        console.error('Error fetching couriers:', error)
        return <div>Error: {error.message}</div>
    }

    console.log('datasd', data)

    return (
        <>
            <Head>
                <title>
                    Courier Management - Set Up Delivery Partners for Your Store
                    | BuyTiq
                </title>

                <meta
                    name="description"
                    content="Manage courier partners and delivery services for your BuyTiq store. Set up region-based logistics to ensure fast and reliable shipping for your customers."
                />

                <meta
                    name="keywords"
                    content="courier settings, delivery partners, BuyTiq courier setup, shipping management, logistics setup, eCommerce courier integration, manage delivery services, courier providers"
                />

                <meta
                    property="og:title"
                    content="Courier Management - Set Up Delivery Partners for Your Store | BuyTiq"
                />
                <meta
                    property="og:description"
                    content="Configure courier services and logistics providers to streamline shipping operations and improve order fulfillment on your BuyTiq store."
                />
                <meta
                    property="og:url"
                    content="https://www.buytiq.com/settings/courier"
                />
                <meta property="og:type" content="website" />
                <meta property="og:site_name" content="BuyTiq" />
                <meta property="og:image" content="/assets/img/meta/1.jpg" />
                <meta property="image" content="/assets/img/meta/1.jpg" />

                <link
                    rel="canonical"
                    href="https://www.buytiq.com/settings/courier"
                />
                <meta name="robots" content="index, follow" />
                <link rel="icon" type="image/png" href="/favicon.png" />
            </Head>

            <div className="dashboard-content-wrapper">
                <div className="d-flex align-items-center justify-content-between gap-3">
                    <h3 className="dashboard-header-title">Courier</h3>
                    <Link href={'/settings/courier/create'}>
                        <div className="custom-btn-alt">
                            <p>Create Courier</p>
                        </div>
                    </Link>
                </div>

                <div className="category-content">
                    <div className="row">
                        {isLoading ? (
                            [...Array(2)].map((_, index) => (
                                <div className="col-lg-3 col-md-6" key={index}>
                                    <SkeletonLoader />
                                </div>
                            ))
                        ) : data?.length > 0 ? (
                            data.map(courier => (
                                <div
                                    className="col-lg-3 col-md-6"
                                    key={courier.id}>
                                    <div className="category-item-card">
                                        <div className="category-item-left">
                                            <h4>{courier.courier_name}</h4>
                                        </div>
                                        <div className="category-item-right">
                                            {/* Update edit link to pass courier ID */}
                                            <EditCourierModel
                                                Id={courier.id}
                                                courierId={courier.courier_id}
                                                closeModal={refreshCourier}
                                            />
                                            {/* <button
                                                className="custom-btn-alt"
                                                onClick={() =>
                                                    handleDelete(courier.id)
                                                }>
                                                Delete
                                            </button> */}
                                            <DeleteButton
                                                onDelete={() =>
                                                    handleDelete(courier.id)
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
                                <h3>No Courier found.</h3>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </>
    )
}

CourierList.layout = DashboardLayout

export default CourierList
