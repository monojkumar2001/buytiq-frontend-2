import React, { useState, useEffect } from 'react'
import DashboardLayout from '@/components/Layouts/DashboardLayout'
import { fetcher } from '@/lib/fetcher'
import useSWR, { mutate } from 'swr'
import { useAuth } from '@/hooks/auth'
import { useShop } from '@/hooks/ShopContext'
import debounce from 'lodash.debounce'
import Link from 'next/link'
import { FaEdit, FaEye } from 'react-icons/fa'
import DeleteButton from '@/components/DeleteModel/DeleteButton'
import axios from 'axios'
import toast from 'react-hot-toast'
import Head from 'next/head'
import { TbMoodSad2 } from 'react-icons/tb'
import SelectProdoutlanding from '@/components/LandingPage/SelectProdoutlanding'
import { IoMdAdd } from 'react-icons/io'

function BlogPage() {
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
    // const { data, error, isLoading } = useSWR(
    //     shop?.id
    //         ? `${baseUri}/api/blogs?search=${debouncedSearch}&page=${page}&shop_id=${shop.id}`
    //         : null,
    //     fetcher,
    // )
    const { data, error } = useSWR(
        shop ? `${baseUri}/api/blogs?shop_id=${shop.id}` : null,

        fetcher,
    )

    // Delete Review
    const handleDelete = async blogId => {
        try {
            await axios.delete(`${baseUri}/api/blog/${blogId}`)
            toast.success('Blog deleted successfully!', {
                duration: 4000,
                position: 'top-right',
            })

            // Refresh Review List after Delete
            mutate(
                `${baseUri}/api/blogs?search=${debouncedSearch}&page=${page}&shop_id=${shop.id}`,
            )
        } catch (error) {
            toast.error('Failed to deleted review. Please try again.', {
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
                    BuyTiq Blog - eCommerce Tips, Product Guides & Business
                    Insights
                </title>

                <meta
                    name="description"
                    content="Stay updated with the latest eCommerce tips, product recommendations, marketing guides, and business insights from BuyTiq. Learn how to grow your online store."
                />

                <meta
                    name="keywords"
                    content="BuyTiq blog, eCommerce tips, online business blog, product guides, marketing strategies, online store growth, digital business insights, shop owner resources"
                />

                <meta
                    property="og:title"
                    content="BuyTiq Blog - eCommerce Tips, Product Guides & Business Insights"
                />
                <meta
                    property="og:description"
                    content="Explore expert articles and insights on how to succeed with your BuyTiq store. Learn about trends, strategies, and tools to grow online."
                />
                <meta property="og:url" content="https://www.buytiq.com/blog" />
                <meta property="og:type" content="website" />
                <meta property="og:site_name" content="BuyTiq" />
                <meta property="og:image" content="/assets/img/meta/1.jpg" />
                <meta property="image" content="/assets/img/meta/1.jpg" />

                <link rel="canonical" href="https://www.buytiq.com/blog" />
                <meta name="robots" content="index, follow" />
                <link rel="icon" type="image/png" href="/favicon.png" />
            </Head>

            <div className="dashboard-content-wrapper">
                <div className="category-header mb-4 d-flex align-items-center justify-content-between gap-3">
                    <h3 className="dashboard-header-title p-0">All Blog</h3>

                    <Link href={'/blog/create'}>
                        <button className="custom-btn-alt">Create Blog</button>
                    </Link>
                </div>

                <div className="order-all-table blog-all-table">
                    <div className="table-responsive">
                        <table className="table stripe table-hover table-responsive">
                            <thead>
                                <tr className="bg-gray">
                                    <th>#</th>
                                    <th>Image</th>
                                    <th>Title</th>
                                    <th>Category</th>
                                    <th>Create At</th>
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
                                        <h3>No Blog found</h3>
                                    </div>
                                ) : !data ? (
                                    [...Array(10)].map((_, index) => (
                                        <SkeletonLoader key={index} />
                                    ))
                                ) : data?.data?.data.length > 0 ? (
                                    data.data.data.map((blog, index) => (
                                        <tr key={blog.id}>
                                            <th>
                                                {(page - 1) * 10 + index + 1}
                                            </th>
                                            <td>
                                                <img
                                                    src={`${baseUri}/${blog.image}`}
                                                    alt={blog.name}
                                                />
                                            </td>
                                            <td>{blog.title}</td>
                                            <td>{blog.category.name}</td>
                                            <td>
                                                {new Date(
                                                    blog.created_at,
                                                ).toLocaleDateString('en-US', {
                                                    month: 'short',
                                                    day: '2-digit',
                                                })}
                                            </td>
                                            <td>
                                                <span
                                                    className={
                                                        blog.status == 0
                                                            ? 'custom-btn-alt bg-warning'
                                                            : 'custom-btn-alt bg-success'
                                                    }>
                                                    {blog.status == 0
                                                        ? 'Pending'
                                                        : 'Publish'}
                                                </span>
                                            </td>
                                            <td>
                                                <div className="d-flex gap-2">
                                                    <Link
                                                        href={`/blog/${blog.id}`}>
                                                        <button className="category-edit-btn">
                                                            <FaEdit />
                                                        </button>
                                                    </Link>

                                                    <DeleteButton
                                                        onDelete={() =>
                                                            handleDelete(
                                                                blog.id,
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
                                        <h3>No Blog found.</h3>
                                    </div>
                                )}
                            </tbody>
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

BlogPage.layout = DashboardLayout
export default BlogPage
