import React, { useState, useEffect } from 'react'
import DashboardLayout from '@/components/Layouts/DashboardLayout'
import { fetcher } from '@/lib/fetcher'
import useSWR, { mutate } from 'swr'
import { useAuth } from '@/hooks/auth'
import { useShop } from '@/hooks/ShopContext'
import debounce from 'lodash.debounce'
import Link from 'next/link'
import { FaEye } from 'react-icons/fa'
import DeleteButton from '@/components/DeleteModel/DeleteButton'
import axios from 'axios'
import toast from 'react-hot-toast'
import Head from 'next/head'
import { TbMoodSad2 } from 'react-icons/tb'

function Contacts() {
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const { user, isLoading: userLoading } = useAuth({ middleware: 'auth' })
    const { shop } = useShop()

    // Search & Pagination State
    const [search, setSearch] = useState('')
    const [debouncedSearch, setDebouncedSearch] = useState('')
    const [page, setPage] = useState(1)

    // Debounce Search (Minimum 1s Delay)
    useEffect(() => {
        const handler = debounce(() => {
            setDebouncedSearch(search)
        }, 1000)

        handler()
        return () => {
            handler.cancel()
        }
    }, [search])

    // API Call with Pagination & Debounced Search
    const { data, error, isLoading } = useSWR(
        shop?.id
            ? `${baseUri}/api/contactus/${shop.id}?search=${debouncedSearch}&page=${page}`
            : null,
        fetcher,
    )

    // Delete Contact
    const handleDelete = async contactId => {
        try {
            await axios.delete(`${baseUri}/api/contactus/${contactId}`)
            toast.success('Contact deleted successfully!', {
                duration: 4000,
                position: 'top-right',
            })
            // Refresh Contact List after Delete
            mutate(
                `${baseUri}/api/contactus/${shop.id}?search=${debouncedSearch}&page=${page}`,
            )
        } catch (error) {
            toast.error('Failed to delete Contact. Please try again.', {
                duration: 4000,
                position: 'top-right',
            })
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
        </tr>
    )
    const handlePageChange = newPage => {
        if (newPage > 0 && newPage <= (data?.last_page || 1)) {
            setPage(newPage) // Fix: Using setPage instead of undefined setCurrentPage
        }
    }
    return (
        <>
            <Head>
                <title>
                    Manage Contact Messages - View and Respond to Customer
                    Inquiries on BuyTiq
                </title>
                <meta property="og:site_name" content="BuyTiq" />
                <meta
                    name="google-site-verification"
                    content="qLqpdaJEdfR47ipB9hZYNBRaViXucx7nOp3B5VCNLb0"
                />
                <meta property="og:type" content="website" />
                <meta
                    property="og:url"
                    content="https://www.buytiq.com/contacts"
                />
                <link rel="canonical" href="https://www.buytiq.com/contacts" />
                <meta
                    name="description"
                    content="View and manage customer messages on BuyTiq’s contact page. Respond to inquiries, delete messages, and stay on top of customer communication to improve your eCommerce experience."
                />
                <meta
                    property="og:description"
                    content="View and manage customer messages on BuyTiq’s contact page. Respond to inquiries, delete messages, and stay on top of customer communication to improve your eCommerce experience."
                />
                <meta
                    property="og:title"
                    content=" Manage Contact Messages - View and Respond to Customer Inquiries on BuyTiq"
                />
                <meta property="og:image" content="/assets/img/meta/1.jpg" />
                <meta property="image" content="/assets/img/meta/1.jpg" />
                <meta
                    name="keywords"
                    content="manage contact messages, customer inquiries, BuyTiq contacts, eCommerce communication, manage customer messages, contact page, respond to messages, delete contact messages"
                />
                <meta name="robots" content="index, follow" />
                <link rel="icon" type="image/png" href="/favicon.png" />
            </Head>
            <div className="dashboard-content-wrapper">
                <div className="category-header d-flex align-items-center justify-content-between gap-3">
                    <h3 className="dashboard-header-title">Contact Messages</h3>
                </div>
                {/* Search Box */}
                <div className="d-flex">
                    <div className="form-input-item w-100 flex-row gap-3">
                        <input
                            type="text"
                            placeholder="Search..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            className="w-100"
                        />
                        <button
                            type="button"
                            onClick={() => setCurrentPage(1)}
                            className="custom-btn-alt">
                            Search
                        </button>
                    </div>
                </div>
                {/* Search Box */}
                <div className="order-all-table">
                    <div className="table-responsive">
                        <table className="table stripe table-hover table-responsive">
                            <thead>
                                <tr className="bg-gray">
                                    <th>#</th>
                                    <th>Subject</th>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Phone</th>
                                    <th>Status</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {error ? (
                                    <tr>
                                        <td
                                            colSpan="5"
                                            className="text-center text-danger">
                                            Error loading visitor data.
                                        </td>
                                    </tr>
                                ) : !data ? (
                                    [...Array(10)].map((_, index) => (
                                        <SkeletonLoader key={index} />
                                    ))
                                ) : data?.data?.data.length > 0 ? (
                                    data.data.data.map((msg, index) => (
                                        <tr key={msg.id}>
                                            <th>
                                                {(page - 1) * 10 + index + 1}
                                            </th>
                                            <td>{msg.subject}</td>
                                            <td>{msg.name}</td>
                                            <td>{msg.email}</td>
                                            <td>{msg.phone}</td>
                                            <td>
                                                <span
                                                    className={
                                                        msg.status == 0
                                                            ? 'custom-btn-alt bg-warning'
                                                            : 'custom-btn-alt bg-success'
                                                    }>
                                                    {msg.status == 0
                                                        ? 'Unread'
                                                        : 'Read'}
                                                </span>
                                            </td>
                                            <td>
                                                <div className="d-flex gap-2">
                                                    <Link
                                                        href={`/contacts/${msg.id}`}>
                                                        <button className="category-edit-btn">
                                                            <FaEye />
                                                        </button>
                                                    </Link>
                                                    <DeleteButton
                                                        onDelete={() =>
                                                            handleDelete(msg.id)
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
                                        <h3>No Contacts found.</h3>
                                    </div>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
                {/* {data.data.length > 0 && (
                    <div className="pagination-wrapper">
                        <ul className="pagination">
                            <li
                                className={`page-item ${page == 1 ? 'disabled' : ''
                                    }`}>
                                <button
                                    className="page-link"
                                    onClick={() => handlePageChange(page - 1)}
                                    disabled={page == 1}>
                                    Previous
                                </button>
                            </li>

                            {[...Array(data?.last_page || 1)].map(
                                (_, index) => (
                                    <li
                                        key={index + 1}
                                        className={`page-item ${page === index + 1 ? 'active' : ''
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
                                className={`page-item ${page === data?.last_page ? 'disabled' : ''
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
                )} */}
            </div>
        </>
    )
}

Contacts.layout = DashboardLayout
export default Contacts
