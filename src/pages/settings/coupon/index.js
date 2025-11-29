import React, { useState } from 'react'
import toast from 'react-hot-toast'
import axios from 'axios'

import DashboardLayout from '@/components/Layouts/DashboardLayout'
import useSWR, { mutate } from 'swr'
import { useAuth } from '@/hooks/auth'
import { fetcher } from '@/lib/fetcher'
import SkeletonLoader from '@/components/SkeletonLoader/CategoryLoader'
import DeleteButton from '@/components/DeleteModel/DeleteButton'
import Head from 'next/head'
import { TbMoodSad2 } from 'react-icons/tb'
import CreateCouponModel from '@/components/AllModel/CreateCouponModal'
import EditCouponModel from '@/components/AllModel/EditCouponModel'

const CouponPage = () => {
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const { user, isLoading: userLoading } = useAuth({ middleware: 'auth' })
    const { data, error } = useSWR(
        user ? `${baseUri}/api/coupons?user_id=${user.id}` : null,

        fetcher,
    )
    const [page, setPage] = useState(1)
    const isLoading = userLoading || !data
    const refreshCoupons = () => {
        mutate(`${baseUri}/api/coupons?user_id=${user.id}`)
    }
    if (error) {
        console.error('Error fetching coupons:', error)
        return <div>Error: {error.message}</div>
    }

    const SkeletonLoader = () => (
        <tr>
            <td className="skeleton"> </td>
            <td className="skeleton"> </td>
            <td className="skeleton"> </td>
            <td className="skeleton"> </td>
            <td className="skeleton"> </td>
            <td className="skeleton"> </td>
            <td className="skeleton"> </td>
            <td className="skeleton"> </td>
        </tr>
    )

    const handlePageChange = newPage => {
        if (newPage > 0 && newPage <= (data?.last_page || 1)) {
            setPage(newPage) // Fix: Using setPage instead of undefined setCurrentPage
        }
    }
    if (isLoading) {
        return (
            <div className="dashboard-content-wrapper">
                <div className="category-header d-flex align-items-center justify-content-between gap-3">
                    <h3 className="dashboard-header-title">Category</h3>
                    <CreateCouponModel closeModal={refreshCoupons} />
                </div>
                <div className="order-all-table order-all-tables">
                    <div className="table-responsive">
                        <table className="table stripe table-hover">
                            <thead>
                                <tr className="bg-gray">
                                    <th>#</th>
                                    <th>Name</th>
                                    <th>Code</th>
                                    <th>Start Date</th>
                                    <th>End Date</th>
                                    <th>Created At</th>
                                    <th>Status</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {[...Array(15)].map((_, index) => (
                                    <SkeletonLoader key={index} />
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        )
    }

    const handleDelete = async couponId => {
        try {
            // Call API to delete the product
            await axios.delete(`${baseUri}/api/coupons/delete/${couponId}`)

            // After deleting, trigger SWR mutation to refresh the list
            mutate(`${baseUri}/api/coupons?user_id=${user.id}`)
            toast.success('Coupon deleted successfully!', {
                duration: 4000,
                position: 'top-right',
            })
        } catch (error) {
            toast.error('Failed to delete Coupon. Please try again.', {
                duration: 4000,
                position: 'top-right',
            })
        }
    }
    return (
        <>
            <Head>
                <title>
                    Shop Coupon - Explore a Wide Range of Products on BuyTiq
                </title>
                <meta property="og:site_name" content="BuyTiq" />
                <meta
                    name="google-site-verification"
                    content="WjLWyjryf6y_7lzImaVsvu4CF7xc-qDidzIKD47dmVo"
                />
                <meta property="og:type" content="website" />
                <meta
                    property="og:url"
                    content="https://www.buytiq.com/category"
                />
                <link rel="canonical" href="https://www.buytiq.com/category" />
                <meta
                    name="description"
                    content="Browse through various product categories on BuyTiq. Find the perfect items for your online store and discover a range of products that suit your business needs."
                />
                <meta
                    property="og:description"
                    content="Browse through various product categories on BuyTiq. Find the perfect items for your online store and discover a range of products that suit your business needs."
                />
                <meta
                    property="og:title"
                    content=" Shop Categories - Explore a Wide Range of Products on BuyTiq"
                />
                <meta property="og:image" content="/assets/img/meta/1.jpg" />
                <meta property="image" content="/assets/img/meta/1.jpg" />
                <meta
                    name="keywords"
                    content="shop categories, BuyTiq categories, eCommerce products, product categories, online store categories, BuyTiq product selection, browse categories, online shopping categories"
                />
                <meta name="robots" content="index, follow" />
                <link rel="icon" type="image/png" href="/favicon.png" />
            </Head>
            <div className="dashboard-content-wrapper">
                <div className="category-header d-flex align-items-center justify-content-between gap-3">
                    <h3 className="dashboard-header-title">Coupon</h3>
                    <CreateCouponModel />
                </div>

                <div className="order-all-table order-all-tables">
                    <div className="table-responsive">
                        <table className="table stripe table-hover table-responsive">
                            <thead>
                                <tr className="bg-gray">
                                    <th>#</th>
                                    <th>Name</th>
                                    <th>Code</th>
                                    <th>Start Date</th>
                                    <th>End Date</th>
                                    <th>Created At</th>
                                    <th>Status</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {error ? (
                                    <div className="search-product-item-list search-shop-item-list mt-5">
                                        <h2>
                                            <TbMoodSad2 />
                                        </h2>
                                        <h3>No Coupons found</h3>
                                    </div>
                                ) : !data ? (
                                    [...Array(15)].map((_, index) => (
                                        <SkeletonLoader key={index} />
                                    ))
                                ) : data?.data?.data?.length > 0 ? (
                                    data.data.data.map((coupon, index) => (
                                        <tr key={coupon.id}>
                                            <td>{index + 1}</td>
                                            <td>{coupon.name}</td>
                                            <td>{coupon.code}</td>
                                            <td>{coupon.start_date}</td>
                                            <td>{coupon.end_date}</td>
                                            <td>
                                                {new Date(
                                                    coupon.created_at,
                                                ).toLocaleDateString()}
                                            </td>
                                            <td>
                                                <span
                                                    className={
                                                        coupon.status
                                                            ? 'custom-btn-alt bg-success'
                                                            : 'custom-btn-alt bg-warning'
                                                    }>
                                                    {coupon.status
                                                        ? 'Active'
                                                        : 'Inactive'}
                                                </span>
                                            </td>
                                            <td>
                                                <div className="d-flex gap-2">
                                                    <EditCouponModel
                                                        couponId={coupon.id}
                                                        closeModal={
                                                            refreshCoupons
                                                        }
                                                    />
                                                    <DeleteButton
                                                        onDelete={() =>
                                                            handleDelete(
                                                                coupon.id,
                                                            )
                                                        }
                                                    />
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <div className="search-product-item-list search-shop-item-list mt-5">
                                        <h2>
                                            <TbMoodSad2 />
                                        </h2>
                                        <h3>No Coupons found.</h3>
                                    </div>
                                )}
                            </tbody>
                            {/* <tbody>
                                {data?.data?.data?.length > 0 ? (
                                    data?.data?.data?.map((coupon, index) => (
                                        <tr key={coupon.id}>
                                            <td>{index + 1}</td>
                                            <td>{coupon.name}</td>
                                            <td>{coupon.code}</td>
                                            <td>{coupon.start_date}</td>
                                            <td>{coupon.end_date}</td>
                                            <td>
                                                {new Date(
                                                    coupon.created_at,
                                                ).toLocaleDateString()}
                                            </td>
                                            <td>
                                                <span
                                                    className={
                                                        coupon.status
                                                            ? 'custom-btn-alt bg-success'
                                                            : 'custom-btn-alt bg-warning'
                                                    }>
                                                    {coupon.status
                                                        ? 'Active'
                                                        : 'Inactive'}
                                                </span>
                                            </td>
                                            <td>
                                                <div className="d-flex gap-2">
                                                    <EditCouponModel
                                                        couponId={coupon.id}
                                                        closeModal={
                                                            refreshCoupons
                                                        }
                                                    />
                                                    <DeleteButton
                                                        onDelete={() =>
                                                            handleDelete(
                                                                coupon.id,
                                                            )
                                                        }
                                                    />
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="9" className="text-center">
                                            <TbMoodSad2 size={24} /> No Coupons
                                            Found
                                        </td>
                                    </tr>
                                )}
                            </tbody> */}
                        </table>
                    </div>
                </div>
                {/* Pagination Buttons */}
                {data?.data?.data.length > 0 && (
                    <div className="pagination-wrapper">
                        <ul className="pagination">
                            <li
                                className={`page-item ${
                                    page === 1 ? 'disabled' : ''
                                }`}>
                                <button
                                    className="page-link"
                                    onClick={() => handlePageChange(page - 1)}
                                    disabled={page === 1}>
                                    Previous
                                </button>
                            </li>

                            {[...Array(data?.last_page || 1)].map(
                                (_, index) => (
                                    <li
                                        key={index + 1}
                                        className={`page-item ${
                                            page === index + 1 ? 'active' : ''
                                        }`}
                                        onClick={() =>
                                            handlePageChange(index + 1)
                                        }>
                                        <button className="page-link">
                                            {index + 1}
                                        </button>
                                    </li>
                                ),
                            )}

                            <li
                                className={`page-item ${
                                    page === data?.last_page ? 'disabled' : ''
                                }`}>
                                <button
                                    className="page-link"
                                    onClick={() => handlePageChange(page + 1)}
                                    disabled={page === data?.last_page}>
                                    Next
                                </button>
                            </li>
                        </ul>
                    </div>
                )}
            </div>
        </>
    )
}

CouponPage.layout = DashboardLayout
export default CouponPage
