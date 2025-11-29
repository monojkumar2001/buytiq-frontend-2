import React, { useState, useEffect } from 'react'
import DashboardLayout from '@/components/Layouts/DashboardLayout'
import { useAuth } from '@/hooks/auth'
import { useShop } from '@/hooks/ShopContext'
import useSWR from 'swr'
import { FaEye } from 'react-icons/fa'
import Head from 'next/head'
import { CgTrack } from 'react-icons/cg'
import Link from 'next/link'
import { TbMoodSad2 } from 'react-icons/tb'
// Fetch function for SWR
const fetcher = url => fetch(url).then(res => res.json())

// Skeleton Loader for Orders
const SkeletonLoader = () => (
    <tr className="mb-5">
        <td className="skeleton"></td>
        <td className="skeleton"></td>
        <td className="skeleton"></td>
        <td className="skeleton"></td>
        <td className="skeleton"></td>
        <td className="skeleton"></td>
        <td className="skeleton"></td>
        <td className="skeleton"></td>
        <td className="skeleton"></td>
        <td className="skeleton"></td>
        <td className="skeleton"></td>
    </tr>
)

const OrderPage = () => {
    const { user } = useAuth({ middleware: 'auth' })
    const { shop } = useShop()
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL

    // State to manage pagination, orders per page, and search term
    const [ordersPerPage, setOrdersPerPage] = useState(10)
    const [currentPage, setCurrentPage] = useState(1)
    const [searchTerm, setSearchTerm] = useState('')
    const [statusFilter, setStatusFilter] = useState('pending')
    const [filteredData, setFilteredData] = useState([])
    const [activeTab, setActiveTab] = useState('pending') // Active tab state

    // Fetch orders data
    const { data, error } = useSWR(
        shop?.id && user?.id
            ? `${baseUri}/api/my-orders/${shop.id}/${user.id}/${statusFilter}`
            : null,
        fetcher,
    )

    // Handling search input change
    const handleSearchChange = event => {
        setSearchTerm(event.target.value)
    }

    // Handling status filter change
    const handleStatusFilterChange = status => {
        setStatusFilter(status)
        setActiveTab(status) // Set active tab
        setCurrentPage(1) // Reset to first page when changing filter
    }

    // Filtering data based on search term and status filter
    useEffect(() => {
        if (data) {
            const filtered = data.filter(order =>
                Object.values(order).some(value =>
                    String(value)
                        .toLowerCase()
                        .includes(searchTerm.toLowerCase()),
                ),
            )
            setFilteredData(filtered)
        }
    }, [searchTerm, statusFilter, data])

    // Pagination
    const totalPages = Math.ceil(filteredData.length / ordersPerPage)
    const currentData = filteredData.slice(
        (currentPage - 1) * ordersPerPage,
        currentPage * ordersPerPage,
    )

    // Handling page change
    const handlePageChange = pageNumber => {
        if (pageNumber > 0 && pageNumber <= totalPages) {
            setCurrentPage(pageNumber)
        }
    }

    // Handling orders per page change
    const handleOrdersPerPageChange = event => {
        const value = event?.target?.value

        if (value && !isNaN(value)) {
            setOrdersPerPage(Number(value))
            setCurrentPage(1)
        }
    }

    if (error) {
        console.error(error)
        return <div>Error occurred while fetching orders.</div>
    }

    return (
        <>
            <Head>
                <title>
                    Manage Orders - Track and Process Orders on BuyTiq
                </title>
                <meta property="og:site_name" content="BuyTiq" />
                <meta
                    name="google-site-verification"
                    content="WjLWyjryf6y_7lzImaVsvu4CF7xc-qDidzIKD47dmVo"
                />
                <meta property="og:type" content="website" />
                <meta
                    property="og:url"
                    content="https://www.buytiq.com/order"
                />
                <link rel="canonical" href="https://www.buytiq.com/order" />
                <meta
                    name="description"
                    content="View and manage all your store orders on BuyTiq. Track order status, process payments, and fulfill customer requests to keep your eCommerce store running smoothly."
                />
                <meta
                    property="og:description"
                    content="View and manage all your store orders on BuyTiq. Track order status, process payments, and fulfill customer requests to keep your eCommerce store running smoothly."
                />
                <meta
                    property="og:title"
                    content=" Manage Orders - Track and Process Orders on BuyTiq"
                />
                <meta property="og:image" content="/assets/img/meta/1.jpg" />
                <meta property="image" content="/assets/img/meta/1.jpg" />
                <meta
                    name="keywords"
                    content="manage orders, BuyTiq orders, order tracking, eCommerce order management, process orders, online store orders, order status, track eCommerce orders, order fulfillment"
                />
                <meta name="robots" content="index, follow" />
                <link rel="icon" type="image/png" href="/favicon.png" />
            </Head>
            <div className="dashboard-content-wrapper">
                <div className="category-header d-flex align-items-center justify-content-between gap-3">
                    <h3 className="dashboard-header-title">Order List</h3>
                </div>

                {/* Search Bar */}
                <div className="row">
                    <div className="col-md-3">
                        <div className="form-input-item">
                            <input
                                type="text"
                                id="searchTerm"
                                value={searchTerm}
                                onChange={handleSearchChange}
                                className="form-control"
                                placeholder="Search by any field"
                            />
                        </div>
                    </div>
                    <div className="col-md-9">
                        <div className="order-header">
                            <div className="order-header-title">
                                <div className="order-filter-buttons">
                                    <button
                                        className={`order-tab-btn ${activeTab === 'pending'
                                            ? 'active'
                                            : ''
                                            }`}
                                        onClick={() =>
                                            handleStatusFilterChange('pending')
                                        }>
                                        <span>Pending Order</span>
                                    </button>
                                </div>

                                <div className="order-filter-buttons">
                                    <button
                                        className={`order-tab-btn ${activeTab === 'delivered'
                                            ? 'active'
                                            : ''
                                            }`}
                                        onClick={() =>
                                            handleStatusFilterChange(
                                                'delivered',
                                            )
                                        }>
                                        <span>Delivery Order</span>
                                    </button>
                                </div>

                                <div className="order-filter-buttons">
                                    <button
                                        className={`order-tab-btn ${activeTab === 'processing'
                                            ? 'active'
                                            : ''
                                            }`}
                                        onClick={() =>
                                            handleStatusFilterChange(
                                                'processing',
                                            )
                                        }>
                                        <span>Processing Order</span>
                                    </button>
                                </div>

                                <div className="order-filter-buttons">
                                    <button
                                        className={`order-tab-btn ${activeTab === 'shipped'
                                            ? 'active'
                                            : ''
                                            }`}
                                        onClick={() =>
                                            handleStatusFilterChange('shipped')
                                        }>
                                        <span>Shipped Order</span>
                                    </button>
                                </div>

                                <div className="order-filter-buttons">
                                    <button
                                        className={`order-tab-btn ${activeTab === 'canceled'
                                            ? 'active'
                                            : ''
                                            }`}
                                        onClick={() =>
                                            handleStatusFilterChange('canceled')
                                        }>
                                        <span>Canceled Order</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Orders Table */}
                <div className="order-all-table">
                    <div className="table-responsive">
                        <table className="table table-hover table-responsive">
                            <thead>
                                <tr className="bg-gray">
                                    <th scope="col">#</th>
                                    <th scope="col">Order Id</th>
                                    <th scope="col">Name</th>
                                    <th scope="col">Phone</th>
                                    <th scope="col">Address</th>
                                    {/* <th scope="col">District</th> */}
                                    <th scope="col">Price</th>
                                    <th scope="col">Date</th>
                                    <th scope="col">Order Type</th>

                                    <th scope="col">Pay Amount</th>
                                    <th scope="col">Status</th>
                                    <th scope="col">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {/* Show skeleton loader while fetching data */}
                                {currentData.length === 0 && !data ? (
                                    [...Array(15)].map((_, index) => (
                                        <SkeletonLoader key={index} />
                                    ))
                                ) : currentData.length > 0 ? (
                                    currentData.map((order, index) => (
                                        <tr key={order.id}>
                                            <td>{index + 1}</td>
                                            <td>{order.order_id}</td>
                                            <td>{order.name}</td>
                                            <td>{order.phone}</td>
                                            <td>{order.address}</td>
                                            {/* <td>{order.district}</td> */}
                                            <td>{order.total_price}</td>
                                            <td>
                                                {new Date(
                                                    order.created_at,
                                                ).toLocaleDateString()}
                                            </td>

                                            <td>
                                                {order.order_type == 0
                                                    ? "Cash On Delivery"
                                                    : order.order_type == 1
                                                        ? "Advance Delivery Charge"
                                                        : order.order_type == 2
                                                            ? "Advance Full Payment"
                                                            : order.order_type == 3
                                                                ? "Percentage"
                                                                : ""}
                                            </td>
                                            <td>
                                                {order.pay_amount}
                                            </td>


                                            <td>{order.order_status}</td>
                                            <td className="d-flex gap-2">
                                                <button
                                                    className="category-edit-btn"
                                                    onClick={() => {
                                                        window.location.href = `/order/${order.id}`
                                                    }}>
                                                    <FaEye />
                                                </button>

                                                {order.consignment_id &&
                                                    order.delivery_by ===
                                                    'steadfast' && (
                                                        <a
                                                            href={`https://steadfast.com.bd/t/${order.consignment_id}`}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="category-edit-btn">
                                                            <CgTrack />
                                                        </a>
                                                    )}

                                                {order.consignment_id &&
                                                    order.delivery_by ===
                                                    'pathao' && (
                                                        <a
                                                            href={`https://merchant.pathao.com/tracking?consignment_id=${order.consignment_id}`}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="category-edit-btn">
                                                            <CgTrack />
                                                        </a>
                                                    )}
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <div className="search-product-item-list search-shop-item-list mt-5">
                                        <h2>
                                            <TbMoodSad2 />
                                        </h2>
                                        <h3>No Orders found.</h3>
                                    </div>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Pagination Controls */}
                {currentData.length > 0 && (
                    <div className="pagination-wrapper">
                        <ul className="pagination">
                            <li className="page-item">
                                <button
                                    className="page-link"
                                    onClick={() =>
                                        handlePageChange(currentPage - 1)
                                    }
                                    disabled={currentPage === 1}>
                                    Previous
                                </button>
                            </li>

                            {[...Array(totalPages)].map((_, index) => (
                                <li
                                    key={index}
                                    className={`page-item ${currentPage === index + 1
                                        ? 'active'
                                        : ''
                                        }`}>
                                    <button
                                        className="page-link"
                                        onClick={() =>
                                            handlePageChange(index + 1)
                                        }>
                                        {index + 1}
                                    </button>
                                </li>
                            ))}

                            <li className="page-item">
                                <button
                                    className="page-link"
                                    onClick={() =>
                                        handlePageChange(currentPage + 1)
                                    }
                                    disabled={currentPage === totalPages}>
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

OrderPage.layout = DashboardLayout

export default OrderPage
