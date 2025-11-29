import React, { useState, useEffect } from 'react'
import useSWR from 'swr'
import DashboardLayout from '@/components/Layouts/DashboardLayout'
import { useAuth } from '@/hooks/auth'
import { useShop } from '@/hooks/ShopContext'
import Table from 'react-bootstrap/Table'
import axios from 'axios'
import { Pagination, Form, Button } from 'react-bootstrap'
import debounce from 'lodash.debounce'
import Skeleton from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css' // Import styles for skeleton
import Head from 'next/head'
import { TbMoodSad2 } from 'react-icons/tb'

function VisitorTracker() {
    const { user } = useAuth({ middleware: 'auth' })
    const { shop } = useShop()
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL

    const [currentPage, setCurrentPage] = useState(1)
    const [searchTerm, setSearchTerm] = useState('')
    const [debouncedSearch, setDebouncedSearch] = useState('')

    // Debounce search input to prevent frequent API calls
    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedSearch(searchTerm)
        }, 500)
        return () => clearTimeout(handler)
    }, [searchTerm])

    // API fetch function for GET request with pagination & search
    const fetcher = async url => {
        const response = await axios.get(url)
        return response.data.data
    }

    // Construct API URL dynamically
    const apiUrl =
        user && shop
            ? `${baseUri}/api/all-visitor-data?user_id=${user.id}&shop_id=${shop.id}&page=${currentPage}&search=${debouncedSearch}`
            : null

    const { data, error } = useSWR(apiUrl, fetcher, {
        revalidateOnFocus: false,
    })

    // Handle page change
    const handlePageChange = newPage => {
        if (newPage > 0 && newPage <= (data?.last_page || 1)) {
            setCurrentPage(newPage)
        }
    }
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
    return (
        <>
            <Head>
                <title>
                    Visitor Tracker - Monitor and Analyze Traffic on Your BuyTiq
                    Store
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
                    content="Track and analyze the visitors to your BuyTiq store. Gain insights into user behavior, traffic sources, and more to optimize your eCommerce strategies and improve customer engagement."
                />
                <meta
                    property="og:description"
                    content="Track and analyze the visitors to your BuyTiq store. Gain insights into user behavior, traffic sources, and more to optimize your eCommerce strategies and improve customer engagement."
                />
                <meta
                    property="og:title"
                    content="Visitor Tracker - Monitor and Analyze Traffic on Your BuyTiq Store"
                />
                <meta property="og:image" content="/assets/img/meta/1.jpg" />
                <meta property="image" content="/assets/img/meta/1.jpg" />
                <meta
                    name="keywords"
                    content="visitor tracker, website traffic, BuyTiq visitor analytics, monitor visitors, eCommerce traffic, website tracking, visitor insights, user behavior analysis, store analytics"
                />
                <meta name="robots" content="index, follow" />
                <link rel="icon" type="image/png" href="/favicon.png" />
            </Head>
            <div className="dashboard-content-wrapper">
                <div className="category-header d-flex align-items-center justify-content-between gap-3">
                    <h3 className="dashboard-header-title">Visitor Tracker</h3>
                </div>
                <div>
                    <form action="" className="d-flex">
                        <div className="form-input-item w-100 flex-row gap-3">
                            <input
                                type="text"
                                placeholder="Search by Visitor ID, User ID, or Shop ID"
                                value={searchTerm}
                                className="w-100"
                                onChange={e => setSearchTerm(e.target.value)}
                            />
                            <button
                                type="button"
                                onClick={() => setCurrentPage(1)}
                                className="custom-btn-alt">
                                Search
                            </button>
                        </div>
                    </form>
                </div>

                <div className="order-all-table">
                    <div className="table-responsive">
                        <table className="table stripe table-hover table-responsive">
                            <thead>
                                <tr className="bg-gray">
                                    <th>#</th>
                                    <th>IP</th>
                                    <th>Device Type</th>
                                    <th>Country</th>
                                    <th>City</th>
                                    <th>Referrer</th>
                                    <th>Visited URL</th>
                                    <th>Region</th>
                                    <th>Timezone</th>
                                    <th>VPN</th>
                                    <th>Visit Time</th>
                                </tr>
                            </thead>
                            <tbody>
                                {error ? (
                                    <tr>
                                        <td
                                            colSpan="11"
                                            className="text-center text-danger">
                                            Error loading visitor data.
                                        </td>
                                    </tr>
                                ) : !data ? (
                                    [...Array(15)].map((_, index) => (
                                        <SkeletonLoader key={index} />
                                    ))
                                ) : data.data.length > 0 ? (
                                    data.data.map((visitor, index) => (
                                        <tr key={visitor.id}>
                                            <td>
                                                {index +
                                                    1 +
                                                    (currentPage - 1) * 25}
                                            </td>
                                            <td>{visitor.ip_address}</td>
                                            <td>{visitor.device_type}</td>
                                            <td>{visitor.country}</td>
                                            <td>{visitor.city}</td>
                                            <td>{visitor.referrer}</td>
                                            <td>
                                                <a href={visitor.current_url}>
                                                    {visitor.current_url}
                                                </a>
                                            </td>
                                            <td>{visitor.region}</td>
                                            <td>{visitor.timezone}</td>
                                            <td>
                                                {visitor.vpn == 0
                                                    ? 'No VPN Use'
                                                    : 'Use VPN'}
                                            </td>
                                            <td>
                                                {new Date(
                                                    visitor.created_at,
                                                ).toLocaleString()}
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <div className="search-product-item-list search-shop-item-list mt-5">
                                        <h2>
                                            <TbMoodSad2 />
                                        </h2>
                                        <h3>No Visitor Tracker found.</h3>
                                    </div>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
                {data && data.data && data.data.length > 0 && (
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
                            {[...Array(data?.last_page).keys()].map(page => (
                                <li
                                    key={page + 1}
                                    active={page + 1 === currentPage}
                                    onClick={() => handlePageChange(page + 1)}>
                                    <button
                                        className="page-link"
                                        onClick={() =>
                                            handlePageChange(page + 1)
                                        }>
                                        {page + 1}
                                    </button>
                                </li>
                            ))}
                            <li className="page-item">
                                <button
                                    className="page-link"
                                    onClick={() =>
                                        handlePageChange(currentPage + 1)
                                    }
                                    disabled={currentPage === data?.last_page}>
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

VisitorTracker.layout = DashboardLayout
export default VisitorTracker
