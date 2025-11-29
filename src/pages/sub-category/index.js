// pages/dashboard/sub-categories.jsx
import React, { useState, useEffect } from 'react'
import toast from 'react-hot-toast'
import axios from 'axios'
import DashboardLayout from '@/components/Layouts/DashboardLayout'
import EditSubCategoryModal from '@/components/AllModel/EditSubCategoryModal'
import CreateSubCategoryModal from '@/components/AllModel/CreateSubCategoryModal'
import useSWR, { mutate } from 'swr'
import { useAuth } from '@/hooks/auth'
import { authenticatedFetcher } from '@/lib/fetcher'
import SubCategoryLoader from '@/components/SkeletonLoader/SubCategoryLoader'
import SubCategoryDeleteButton from '@/components/DeleteModel/SubCategoryDeleteButton'
import Head from 'next/head'
import { TbMoodSad2 } from 'react-icons/tb'

const SubCategoryPage = () => {
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const { user, isLoading: userLoading } = useAuth({ middleware: 'auth' })

    const [searchTerm, setSearchTerm] = useState('')
    const [selectedCategory, setSelectedCategory] = useState('')
    const [statusFilter, setStatusFilter] = useState('')
    const [page, setPage] = useState(1)

    // 🟢 Auto reset page when filters change
    useEffect(() => {
        setPage(1)
    }, [searchTerm, selectedCategory, statusFilter])

    // 🟢 Convert statusFilter into numeric value
    const statusValue =
        statusFilter === 'active' ? 1 : statusFilter === 'inactive' ? 0 : ''

    // 🟢 Dynamic SWR URL
    const subCategoriesUrl = user
        ? `${baseUri}/api/sub-categories?page=${page}&per_page=8${
              searchTerm ? `&search=${encodeURIComponent(searchTerm)}` : ''
          }${selectedCategory ? `&category_id=${selectedCategory}` : ''}${
              statusValue !== '' ? `&status=${statusValue}` : ''
          }`
        : null

    const { data, error, isLoading } = useSWR(
        subCategoriesUrl,
        authenticatedFetcher,
        { revalidateOnFocus: false, keepPreviousData: true },
    )

    const { data: categoriesData } = useSWR(
        user ? `${baseUri}/api/categories?user_id=${user?.id}` : null,
        authenticatedFetcher,
    )

    const refreshSubCategories = () => mutate(subCategoriesUrl)

    const handlePageChange = newPage => {
        if (
            newPage >= 1 &&
            newPage <= (data?.data?.last_page || 1) &&
            newPage !== page
        ) {
            setPage(newPage)
            window.scrollTo({ top: 0, behavior: 'smooth' })
        }
    }

    const handleDelete = async subCategoryId => {
        try {
            const token = localStorage.getItem('token')
            await axios.delete(
                `${baseUri}/api/sub-categories/${subCategoryId}`,
                { headers: { Authorization: `Bearer ${token}` } },
            )
            refreshSubCategories()
            toast.success('Sub-category deleted successfully!')
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                    'Failed to delete sub-category.',
            )
        }
    }

    // 🟢 Loader
    if (userLoading || (!data && !error)) {
        return (
            <div className="dashboard-content-wrapper">
                <h3>Sub-Categories</h3>
                <div className="category-content">
                    <div className="row">
                        {[...Array(8)].map((_, i) => (
                            <div className="col-lg-3 col-md-6 mb-4" key={i}>
                                <SubCategoryLoader />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        )
    }
    if (error) {
        return (
            <div className="text-center text-danger">
                Error loading sub-categories: {error.message}
            </div>
        )
    }

    const subCategories = data?.data?.data || []
    const pagination = data?.data || {}

    return (
        <>
            <Head>
                <title>
                    Sub-Categories - Manage Your Product Sub-Categories
                </title>
                <meta property="og:site_name" content="BuyTiq" />
                <meta
                    name="google-site-verification"
                    content="WjLWyjryf6y_7lzImaVsvu4CF7xc-qDidzIKD47dmVo"
                />
                <meta property="og:type" content="website" />
                <meta
                    property="og:url"
                    content="https://www.buytiq.com/sub-category"
                />
                <link
                    rel="canonical"
                    href="https://www.buytiq.com/sub-category"
                />
                <meta
                    name="description"
                    content="Manage your product sub-categories efficiently. Organize your products with detailed sub-category management on BuyTiq."
                />
                <meta
                    property="og:description"
                    content="Manage your product sub-categories efficiently. Organize your products with detailed sub-category management on BuyTiq."
                />
                <meta
                    property="og:title"
                    content="Sub-Categories - Manage Your Product Sub-Categories"
                />
                <meta property="og:image" content="/assets/img/meta/1.jpg" />
                <meta property="image" content="/assets/img/meta/1.jpg" />
                <meta
                    name="keywords"
                    content="sub-categories, product sub-categories, category management, product organization, eCommerce sub-categories"
                />
                <meta name="robots" content="index, follow" />
                <link rel="icon" type="image/png" href="/favicon.png" />
            </Head>

            <div className="dashboard-content-wrapper">
                <div className="category-header d-flex align-items-center justify-content-between gap-3 mb-4">
                    <h3 className="dashboard-header-title">Sub-Categories</h3>
                    <CreateSubCategoryModal closeModal={refreshSubCategories} />
                </div>

                {/* Filters */}
                <div className="row mb-4">
                    <div className="col-md-4">
                        <div className="form-input-item">
                            <label htmlFor="search">
                                Search Sub-Categories
                            </label>
                            <input
                                type="text"
                                id="search"
                                className="form-control"
                                placeholder="Search by name..."
                                value={searchTerm}
                                onChange={e => setSearchTerm(e.target.value)}
                            />
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="form-input-item">
                            <label htmlFor="categoryFilter">
                                Filter by Category
                            </label>
                            <select
                                id="categoryFilter"
                                className="form-control"
                                value={selectedCategory}
                                onChange={e =>
                                    setSelectedCategory(e.target.value)
                                }>
                                <option value="">All Categories</option>
                                {categoriesData?.categories?.map(category => (
                                    <option
                                        key={category.id}
                                        value={category.id}>
                                        {category.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <div className="form-input-item">
                            <label htmlFor="statusFilter">
                                Filter by Status
                            </label>
                            <select
                                id="statusFilter"
                                className="form-control"
                                value={statusFilter}
                                onChange={e => setStatusFilter(e.target.value)}>
                                <option value="">All Status</option>
                                <option value="active">Active</option>
                                <option value="inactive">Inactive</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Sub-category Cards */}
                <div className="category-content">
                    <div className="row">
                        {subCategories.length > 0 ? (
                            subCategories.map(subCategory => (
                                <div
                                    className="col-lg-3 col-md-6"
                                    key={subCategory.id}>
                                    <div className="category-item-card">
                                        <div className="category-item-left">
                                            <div className="sub-category-img">
                                                <img
                                                    src={
                                                        subCategory.image
                                                            ? `${baseUri}/sub_category_images/${subCategory.image}`
                                                            : '/assets/images/placeholder.png'
                                                    }
                                                    alt={subCategory.name}
                                                />
                                            </div>
                                            <h4 className="mb-2 sub-category-name">
                                                {subCategory.name}
                                            </h4>
                                            <p className="mb-2">
                                                Parent Category:{' '}
                                                <strong>
                                                    {subCategory.category
                                                        ?.name || 'N/A'}
                                                </strong>
                                            </p>
                                            <p className="mb-2">
                                                Status:{' '}
                                                <span
                                                    className={
                                                        subCategory.status
                                                            ? 'text-success'
                                                            : 'text-danger'
                                                    }>
                                                    {subCategory.status
                                                        ? 'Active'
                                                        : 'Inactive'}
                                                </span>
                                            </p>
                                            <p>
                                                Products:{' '}
                                                <span>
                                                    {subCategory.products_count ||
                                                        0}
                                                </span>
                                            </p>
                                        </div>
                                        <div className="category-item-right">
                                            <EditSubCategoryModal
                                                subCategoryId={subCategory.id}
                                                closeModal={
                                                    refreshSubCategories
                                                }
                                            />
                                            <SubCategoryDeleteButton
                                                onDelete={() =>
                                                    handleDelete(subCategory.id)
                                                }
                                            />
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="search-product-item-list mt-5 text-center w-100">
                                <TbMoodSad2
                                    size={60}
                                    className="text-muted mb-3"
                                />
                                <h4 className="text-muted">
                                    No sub-categories found
                                </h4>
                            </div>
                        )}
                    </div>
                </div>

                {/* Pagination */}
                {pagination.last_page > 1 && (
                    <div className="pagination-wrapper mt-5">
                        <ul className="pagination justify-content-center">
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

                            {[...Array(pagination.last_page)].map((_, i) => (
                                <li
                                    key={i + 1}
                                    className={`page-item ${
                                        page === i + 1 ? 'active' : ''
                                    }`}>
                                    <button
                                        className="page-link"
                                        onClick={() => handlePageChange(i + 1)}>
                                        {i + 1}
                                    </button>
                                </li>
                            ))}

                            <li
                                className={`page-item ${
                                    page === pagination.last_page
                                        ? 'disabled'
                                        : ''
                                }`}>
                                <button
                                    className="page-link"
                                    onClick={() => handlePageChange(page + 1)}
                                    disabled={page === pagination.last_page}>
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

SubCategoryPage.layout = DashboardLayout
export default SubCategoryPage
