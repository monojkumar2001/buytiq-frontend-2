import React, { useState, useEffect } from 'react'
import DashboardLayout from '@/components/Layouts/DashboardLayout'
import { fetcher } from '@/lib/fetcher'
import useSWR, { mutate } from 'swr'
import { useAuth } from '@/hooks/auth'
import { useShop } from '@/hooks/ShopContext'
import debounce from 'lodash.debounce'
import { FaEdit, FaEye, FaFile, FaTrash } from 'react-icons/fa'
import Select from 'react-select'
import SelectProdoutlanding from '@/components/LandingPage/SelectProdoutlanding'
import { useRouter } from 'next/router'
import { Row, Col, Button, Modal, Form, Alert, Badge } from 'react-bootstrap'
import { mockApiService } from '../../../services/mockApiService'
import { FaF, FaG, FaGear } from 'react-icons/fa6'
import { TbMoodSad2 } from 'react-icons/tb'
import Link from 'next/link'
import { BsBoxArrowUpRight } from 'react-icons/bs'
import { IoIosCheckmarkCircleOutline } from 'react-icons/io'
import toast from 'react-hot-toast'
import DeleteButton from '@/components/DeleteModel/DeleteButton'
import axios from 'axios'
import Head from 'next/head'

function LandingPage() {
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const { user, isLoading: userLoading } = useAuth({ middleware: 'auth' })
    const { shop } = useShop()

    const [search, setSearch] = useState('')
    const [debouncedSearch, setDebouncedSearch] = useState('')
    const [page, setPage] = useState(1)
    const [isLandingStatus, setIsLandingStatus] = useState(0)
    const router = useRouter()
    const [pages, setPages] = useState({ data: [], last_page: 1 })
    const [loading, setLoading] = useState(false)
    const [showModal, setShowModal] = useState(false)
    const [editingPage, setEditingPage] = useState(null)
    const [message, setMessage] = useState({ type: '', text: '' })

    const handleLandingStatus = () => {
        setIsLandingStatus(prev => {
            const newStatus = prev ? 0 : 1
            setFormData(formData => ({
                ...formData,
                status: newStatus,
            }))
            return newStatus
        })
    }

    const [formData, setFormData] = useState({
        title: '',
        status: isLandingStatus,
        facebook_pixel: '',
        facebook_pixel_access_token: '',
        facebook_event_id: '',
        meta_description: '',
        meta_keywords: '',
        meta_title: '',
        gmt_id: '',
    })
    const SkeletonLoader = () => (
        <tr className="mb-5">
            <td className="skeleton"></td>
            <td className="skeleton"></td>
            <td className="skeleton"></td>
            <td className="skeleton"></td>
            <td className="skeleton"></td>
            <td className="skeleton"></td>
        </tr>
    )
    useEffect(() => {
        loadPages()
    }, [])

    useEffect(() => {
        const handler = debounce(() => {
            setDebouncedSearch(search)
        }, 1000)

        handler()
        return () => {
            handler.cancel()
        }
    }, [search])

    const loadPages = async () => {
        try {
            setLoading(true)

            if (!user?.id) return

            const data = await mockApiService.getPages({ user_id: user.id })
            setPages(data.data || data)
        } catch (error) {
            console.error('Error loading pages:', error)
            setMessage({ type: 'danger', text: 'Failed to load pages' })
        } finally {
            setLoading(false)
        }
    }

    const handleEdit = page => {
        setEditingPage(page)
        setFormData({
            title: page.title,
            slug: page.slug,
            status: page.status,
            facebook_pixel: page.facebook_pixel || '',
            meta_description: page.meta_description || '',
            meta_keywords: page.meta_keywords || '',
            meta_title: page.meta_title || '',
            gmt_id: page.gmt_id || '',
            facebook_pixel_access_token: page.facebook_pixel_access_token || '',
            facebook_event_id: page.facebook_event_id || '',
        })
        setShowModal(true)
    }
    const handleSubmit = async e => {
        e.preventDefault()
        setLoading(true)

        try {
            if (editingPage) {
                const response = await fetch(
                    `${baseUri}/api/landing-pages/update/${editingPage.id}`,
                    {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            Accept: 'application/json',
                        },
                        body: JSON.stringify(formData),
                    },
                )

                if (!response.ok) {
                    const errorData = await response.json()
                    toast.error('Failed to update data. Please try again.', {
                        duration: 4000,
                        position: 'top-right',
                    })
                    throw new Error(
                        errorData?.message || 'Failed to update landing page',
                    )
                }

                toast.success('Information Update successfully!', {
                    duration: 4000,
                    position: 'top-right',
                })
            }

            // Reset form and close modal
            setShowModal(false)
            setEditingPage(null)
            setFormData({
                title: '',
                slug: '',
                status: isLandingStatus ? 1 : 0,
                facebook_pixel: '',
                meta_description: '',
                meta_title: '',
                gmt_id: '',
                facebook_pixel_access_token: '',
                facebook_event_id: '',
                meta_keywords: '',
            })

            loadPages()
        } catch (error) {
            console.error('Error saving page:', error)
            setMessage({
                type: 'danger',
                text: error.message || 'Failed to save page',
            })
        } finally {
            setLoading(false)
        }
    }

    // const handleDelete = async pageId => {
    //     if (confirm('Are you sure you want to delete this page?')) {
    //         try {
    //             await mockApiService.deletePage(pageId)
    //             setMessage({
    //                 type: 'success',
    //                 text: 'Page deleted successfully!',
    //             })
    //             loadPages()
    //         } catch (error) {
    //             console.error('Error deleting page:', error)
    //             setMessage({ type: 'danger', text: 'Failed to delete page' })
    //         }
    //     }
    // }

    const handleDelete = async pageId => {
        try {
            // Call API to delete the product
            await axios.delete(`${baseUri}/api/landing-pages/${pageId}`)

            // After deleting, refresh the list
            await loadPages()
            toast.success('Landing Page deleted successfully!', {
                duration: 4000,
                position: 'top-right',
            })
        } catch (error) {
            toast.error('Failed to delete Landing Page. Please try again.', {
                duration: 4000,
                position: 'top-right',
            })
        }
    }

    const handleDuplicate = async pageId => {
        try {
            await mockApiService.duplicatePage(pageId)
            setMessage({
                type: 'success',
                text: 'Page duplicated successfully!',
            })
            loadPages()
        } catch (error) {
            console.error('Error duplicating page:', error)
            setMessage({ type: 'danger', text: 'Failed to duplicate page' })
        }
    }

    const getStatusBadge = status => {
        const variants = {
            draft: 'secondary',
            published: 'success',
            archived: 'warning',
        }
        return <Badge bg={variants[status] || 'secondary'}>{status}</Badge>
    }

    const handlePageChange = newPage => {
        if (newPage > 0 && newPage <= (pages?.last_page || 1)) {
            setPage(newPage) // Fix: Using setPage instead of undefined setCurrentPage
        }
    }
    const landingStatusOptions = [
        { value: 'draft', label: 'Draft' },
        { value: 'published', label: 'Published' },
        { value: 'archived', label: 'Archived' },
    ]

    return (
        <>
            <Head>
                <title>BuyTiq – Build Your eCommerce Brand with Ease</title>
                <meta
                    name="description"
                    content="Launch your online store in minutes with BuyTiq. Manage your shop, handle orders, track analytics, and grow your business with powerful tools."
                />
                <meta
                    name="keywords"
                    content="BuyTiq, eCommerce platform, online store builder, shop management, sell online, brand website, eCommerce tools, digital store"
                />

                <meta
                    property="og:title"
                    content="BuyTiq – Build Your eCommerce Brand with Ease"
                />
                <meta
                    property="og:description"
                    content="Start your own eCommerce journey with BuyTiq. A powerful platform for managing your store, payments, and marketing all in one place."
                />
                <meta property="og:url" content="https://www.buytiq.com/" />
                <meta property="og:type" content="website" />
                <meta property="og:site_name" content="BuyTiq" />
                <meta property="og:image" content="/assets/img/meta/1.jpg" />
                <meta property="image" content="/assets/img/meta/1.jpg" />

                <link rel="canonical" href="https://www.buytiq.com/" />
                <meta name="robots" content="index, follow" />
                <link rel="icon" type="image/png" href="/favicon.png" />
            </Head>

            <div className="dashboard-content-wrapper">
                <div className="category-header mb-4 d-flex align-items-center justify-content-between gap-3">
                    <h3 className="dashboard-header-title p-0">
                        ALL Landing Page
                    </h3>
                    <SelectProdoutlanding
                        user={user}
                        shop={shop}
                        baseUri={baseUri}
                    />
                </div>
                <div className="d-flex">
                    <div className="form-input-item w-100 flex-row gap-3">
                        <input
                            type="text"
                            placeholder="Search..."
                            value={search}
                            className="w-100"
                            onChange={e => setSearch(e.target.value)}
                        />
                        <button
                            type="button"
                            onClick={() => setCurrentPage(1)}
                            className="custom-btn-alt">
                            Search
                        </button>
                    </div>
                </div>

                <div className="order-all-table">
                    <div className="table-responsive">
                        <table className="table stripe table-hover table-responsive">
                            <thead>
                                <tr>
                                    <th>No</th>
                                    <th>Page</th>
                                    <th>URL</th>
                                    <th>Status</th>
                                    <th>Last Modified</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {loading ? (
                                    [...Array(10)].map((_, index) => (
                                        <SkeletonLoader key={index} />
                                    ))
                                ) : pages?.length > 0 ? (
                                    pages.map(page => (
                                        <tr key={page.id}>
                                            <td>{pages.indexOf(page) + 1}</td>
                                            <td>
                                                <div>
                                                    <strong>
                                                        {page.title}
                                                    </strong>
                                                    <br />
                                                    <small className="text-muted">
                                                        {page.sections
                                                            ?.length || 0}{' '}
                                                        sections
                                                    </small>
                                                </div>
                                            </td>
                                            <td>
                                                <div>
                                                    <p className=" text-primary-color">
                                                        /view/{page.slug}
                                                    </p>
                                                    <small>
                                                        <a
                                                            href={`/view/${page.slug}`}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="text-decoration-none d-flex flex-row align-items-center gap-1">
                                                            Preview{' '}
                                                            <span>
                                                                <BsBoxArrowUpRight />
                                                            </span>
                                                        </a>
                                                    </small>
                                                </div>
                                            </td>
                                            <td>
                                                {/* {getStatusBadge(page.status)} */}
                                                <span
                                                    className={
                                                        page.status == 0
                                                            ? 'custom-btn-alt bg-warning'
                                                            : 'custom-btn-alt bg-success'
                                                    }>
                                                    {page.status == 0
                                                        ? 'Draft'
                                                        : 'Published'}
                                                </span>
                                            </td>
                                            <td>
                                                <small className="text-muted">
                                                    {new Date(
                                                        page.updated_at,
                                                    ).toLocaleDateString()}
                                                </small>
                                            </td>
                                            <td>
                                                <div className="d-flex gap-2">
                                                    <Link
                                                        href={`landing-page/update/?page=${page.id}`}>
                                                        <button className="category-edit-btn">
                                                            <FaEdit />
                                                        </button>
                                                    </Link>
                                                    <Button
                                                        variant="outline-info"
                                                        size="sm"
                                                        onClick={() =>
                                                            handleEdit(page)
                                                        }
                                                        title="Settings">
                                                        <FaGear />
                                                    </Button>
                                                    {/* <Button
                                                        variant="outline-secondary"
                                                        size="sm"
                                                        onClick={() =>
                                                            handleDuplicate(
                                                                page.id,
                                                            )
                                                        }
                                                        title="Duplicate">
                                                        <FaFile />
                                                    </Button> */}

                                                    <DeleteButton
                                                        onDelete={() =>
                                                            handleDelete(
                                                                page.id,
                                                            )
                                                        }
                                                    />
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <div className=" search-shop-item-list search-product-item-list mt-5">
                                        <h2>
                                            <TbMoodSad2 />
                                        </h2>
                                        <h3>No Products found.</h3>
                                    </div>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {pages?.last_page > 1 && (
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
                            {[...Array(pages?.last_page)].map((_, index) => (
                                <li
                                    key={index}
                                    className={`page-item ${
                                        page === index + 1 ? 'active' : ''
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
                            <li
                                className={`page-item ${
                                    page === pages?.last_page ? 'disabled' : ''
                                }`}>
                                <button
                                    className="page-link"
                                    onClick={() => handlePageChange(page + 1)}
                                    disabled={page === pages?.last_page}>
                                    Next
                                </button>
                            </li>
                        </ul>
                    </div>
                )}
            </div>
            {/* Edit Page Modal */}
            <Modal
                show={showModal}
                onHide={() => setShowModal(false)}
                size="lg">
                <Modal.Header closeButton>
                    <Modal.Title>
                        <FaGear className="me-2" />
                        Landing Page Settings
                    </Modal.Title>
                </Modal.Header>
                <Form onSubmit={handleSubmit}>
                    <Modal.Body>
                        <div className="row">
                            <div className="col-md-6">
                                <div className="form-input-item">
                                    <label htmlFor="title">
                                        Landing Page Title{' '}
                                        <span className="text-danger">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.title}
                                        onChange={e =>
                                            setFormData({
                                                ...formData,
                                                title: e.target.value,
                                            })
                                        }
                                        required
                                        name="title"
                                        placeholder="Enter landing page title..."
                                        id="title"
                                    />
                                </div>
                            </div>

                            <div className="col-md-6">
                                <div className="form-input-item">
                                    <label htmlFor="facebook_pixel">
                                        Facebook Pixel ID
                                        <span className="text-danger">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.facebook_pixel}
                                        onChange={e =>
                                            setFormData({
                                                ...formData,
                                                facebook_pixel: e.target.value,
                                            })
                                        }
                                        placeholder=" Enter Facebook Pixel ID"
                                        name="facebook_pixel"
                                        id="facebook_pixel"
                                    />
                                </div>
                            </div>
                            <div className="col-md-6">
                                <div className="form-input-item">
                                    <label htmlFor="facebook_pixel_access_token">
                                        Facebook Pixel Access Token
                                        <span className="text-danger">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        value={
                                            formData.facebook_pixel_access_token
                                        }
                                        onChange={e =>
                                            setFormData({
                                                ...formData,
                                                facebook_pixel_access_token:
                                                    e.target.value,
                                            })
                                        }
                                        placeholder=" Enter Facebook Pixel Access Token"
                                        name="facebook_pixel_access_token"
                                        id="facebook_pixel_access_token"
                                    />
                                </div>
                            </div>

                            <div className="col-md-6">
                                <div className="form-input-item">
                                    <label htmlFor="facebook_event_id">
                                        Facebook Event ID
                                        <span className="text-danger">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.facebook_event_id}
                                        onChange={e =>
                                            setFormData({
                                                ...formData,
                                                facebook_event_id:
                                                    e.target.value,
                                            })
                                        }
                                        placeholder=" Enter Facebook Event ID"
                                        name="facebook_event_id"
                                        id="facebook_event_id"
                                    />
                                </div>
                            </div>
                            <div className="col-md-12">
                                <div className="form-input-item">
                                    <label htmlFor="meta_title">
                                        Meta Title
                                        <span className="text-danger">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.meta_title}
                                        onChange={e =>
                                            setFormData({
                                                ...formData,
                                                meta_title: e.target.value,
                                            })
                                        }
                                        placeholder="Enter meta title for search engines..."
                                        name="meta_title"
                                        id="meta_title"
                                        max={80}
                                    />
                                </div>
                            </div>
                            <div className="col-md-12">
                                <div className="form-input-item">
                                    <label htmlFor="meta_description">
                                        Meta Description
                                    </label>

                                    <textarea
                                        value={formData.meta_description}
                                        onChange={e =>
                                            setFormData({
                                                ...formData,
                                                meta_description:
                                                    e.target.value,
                                            })
                                        }
                                        cols="30"
                                        rows="3"
                                        placeholder="Brief description for search engines..."
                                        name="meta_description"
                                        id="meta_description"
                                        max={180}
                                    />
                                </div>
                            </div>
                            <div className="col-md-12">
                                <div className="form-input-item">
                                    <label htmlFor="meta_keywords">
                                        Meta Keywords
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.meta_keywords}
                                        onChange={e =>
                                            setFormData({
                                                ...formData,
                                                meta_keywords: e.target.value,
                                            })
                                        }
                                        placeholder="keyword1, keyword2, keyword3"
                                        name="meta_keywords"
                                        id="meta_keywords"
                                    />
                                </div>
                            </div>

                            <div className="col-md-6">
                                <div className="mt-3">
                                    <p className="pb-2">Status:</p>
                                    <div className="d-flex align-items-center gap-2">
                                        <label>
                                            <input
                                                type="checkbox"
                                                className="toggle-checkbox"
                                                checked={isLandingStatus}
                                                onChange={handleLandingStatus}
                                            />
                                            <span className="toggle"></span>
                                        </label>
                                        <span className="status-label">
                                            {isLandingStatus
                                                ? '[Active]'
                                                : '[Inactive]'}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </Modal.Body>
                    <Modal.Footer>
                        <button
                            type="button"
                            className="close-button"
                            onClick={() => setShowModal(false)}>
                            Cancel
                        </button>
                        <button className="custom-btn-alt" type="submit">
                            {loading ? (
                                <>
                                    <span
                                        className="spinner-border spinner-border-sm me-2"
                                        role="status"></span>
                                    Saving...
                                </>
                            ) : (
                                <>
                                    <IoIosCheckmarkCircleOutline className="me-2" />
                                    Save Changes
                                </>
                            )}
                        </button>
                    </Modal.Footer>
                </Form>
            </Modal>
        </>
    )
}

LandingPage.layout = DashboardLayout
export default LandingPage
