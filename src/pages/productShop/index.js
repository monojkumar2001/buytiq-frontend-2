import React, { useState, useEffect } from 'react'
import toast from 'react-hot-toast'
import DashboardLayout from '@/components/Layouts/DashboardLayout'
import { IoSearch } from 'react-icons/io5'
import { IoMdAdd } from 'react-icons/io'
import Link from 'next/link'
import { FaEye, FaRegEdit } from 'react-icons/fa'
import axios from 'axios'
import SkeletonLoader from '@/components/SkeletonLoader/ProductLoader' // Import Skeleton Loader
import { useAuth } from '@/hooks/auth'
import useSWR, { mutate } from 'swr'
import { useShop } from '@/hooks/ShopContext'
import DeleteButton from '@/components/DeleteModel/DeleteButton'
import { BiError } from 'react-icons/bi'
import Head from 'next/head'
import { TbMoodSad2 } from 'react-icons/tb'
const fetcher = url => fetch(url).then(res => res.json())

const ProductShopPage = () => {
    const [selectedCategory, setSelectedCategory] = useState('')
    const [search, setSearch] = useState('')
    const [currentPage, setCurrentPage] = useState(1)
    const [totalPages, setTotalPages] = useState(1)
    const { user } = useAuth({ middleware: 'auth' })
    const userId = user ? user.id : null
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
 
    const { shop } = useShop()
    // Fetch categories
    const { data: categories, error: categoryError } = useSWR(
        userId ? `${baseUri}/api/categories/user/${userId}` : null,
        fetcher,
    )    
    const baseFontUri =
        typeof window !== 'undefined' ? window.location.origin : ''

 const shopLink = shop?.shop_domain
        ? `https://${shop.shop_domain}`
        : `${baseFontUri}/store/${shop?.shop_url}`
    // Fetch products with search and pagination
    const { data, error } = useSWR(
        shop?.id ? `${baseUri}/api/products/search/filter?shop_id=${shop.id}&search=${search}&page=${currentPage}&category=${selectedCategory}` : null,
        fetcher,
        { revalidateOnFocus: false } // Don't re-fetch on focus to improve performance
    )

    const handlePageChange = page => {
        setPageNumber(page)
    }
    // Handle loading states
    const loading = !categories || !data

    // Handle errors
    if (categoryError) {
        toast.error('Failed to load categories.')
        return <div>Error loading categories.</div>
    }

    if (error) {
        // Use 'error' here instead of 'productError'
        toast.error('Failed to load products.')
        return <div>Error loading products.</div>
    }

    const handleCategoryChange = (category, index) => {
        setSelectedCategory(category) // Update the selected category
        setCurrentPage(1) // Reset to first page when category is changed
    }

    const handleSearchChange = event => {
        setSearch(event.target.value)
        setCurrentPage(1) // Reset to first page when search term changes
    }

    const handlePaginationChange = page => {
        setCurrentPage(page)
    }

    const handleDelete = async productId => {
        try {
            // Call API to delete the product
            await axios.delete(`${baseUri}/api/product/${productId}`)

            // After deleting, trigger SWR mutation to refresh the list
            mutate(
                `${baseUri}/api/products/search/filter?shop_id=${shop?.id}&search=${search}&page=${currentPage}&category=${selectedCategory}`,
            )

            toast.success('Product deleted successfully!', {
                duration: 4000,
                position: 'top-right',
            })
        } catch (error) {
            toast.error('Failed to delete Product. Please try again.', {
                duration: 4000,
                position: 'top-right',
            })
        }
    }

    // if (loading) {
    //     return (
    //         <div className="product-shop-item-wrapper mt-4">
    //             {[...Array(12)].map((_, index) => (
    //                 <div className="mb-3" key={index}>
    //                     <SkeletonLoader count={1} height={150} />
    //                 </div>
    //             ))}
    //         </div>
    //     )
    // }

    return (
        <>
            <Head>
                <title>
                    Shop Products - Explore and Purchase Items on BuyTiq Store
                </title>
                <meta property="og:site_name" content="BuyTiq" />
                <meta
                    name="google-site-verification"
                    content="WjLWyjryf6y_7lzImaVsvu4CF7xc-qDidzIKD47dmVo"
                />
                <meta property="og:type" content="website" />
                <meta
                    property="og:url"
                    content="https://www.buytiq.com/productShop"
                />
                <link
                    rel="canonical"
                    href="https://www.buytiq.com/productShop"
                />
                <meta
                    name="description"
                    content="Browse through a wide variety of products available at your BuyTiq store. Shop the latest arrivals, top-rated items, and exclusive deals all in one place."
                />
                <meta
                    property="og:description"
                    content="Browse through a wide variety of products available at your BuyTiq store. Shop the latest arrivals, top-rated items, and exclusive deals all in one place."
                />
                <meta
                    property="og:title"
                    content=" Shop Products - Explore and Purchase Items on BuyTiq Store"
                />
                <meta property="og:image" content="/assets/img/meta/1.jpg" />
                <meta property="image" content="/assets/img/meta/1.jpg" />
                <meta
                    name="keywords"
                    content="shop products, BuyTiq store, online shopping, eCommerce store, BuyTiq products, top-rated products, product categories, online shop, latest arrivals, shop now"
                />
                <meta name="robots" content="index, follow" />
                <link rel="icon" type="image/png" href="/favicon.png" />
            </Head>
            <div className="dashboard-content-wrapper">
                <div className="product-shop-header">
                    <div className="product-shop-search">
                        <input
                            type="text"
                            value={search}
                            onChange={handleSearchChange}
                            placeholder="Search Items..."
                        />
                        <span>
                            <IoSearch />
                        </span>
                    </div>
                    <Link
                        href={
                            user?.status === 2
                                ? '/subscription'
                                : '/productShop/create'
                        }>
                        <div className="add-product-shop custom-btn-alt">
                            <p>
                                <span>
                                    <IoMdAdd />
                                </span>{' '}
                                Add Product
                            </p>
                            {user?.status === 2 && (
                                <span className="absolute top-0 right-0 bg-red-500 text-warning rounded-full px-2 py-1 text-xs">
                                    {' '}
                                    <BiError />
                                </span>
                            )}
                        </div>
                    </Link>
                </div>

                {/* Category List */}
                <ul className="category-list">
                    <li
                        className={`${selectedCategory === ''
                            ? 'product-shop-item active'
                            : 'product-shop-item'
                            }`}
                        onClick={() => handleCategoryChange('', 1)}>
                        All
                    </li>
                    {categories?.map((category, index) => (
                        <li
                            key={category.id}
                            className={`${selectedCategory === category.id
                                ? 'product-shop-item active'
                                : 'product-shop-item'
                                }`}
                            onClick={() =>
                                handleCategoryChange(category.id, index + 2)
                            }>
                            {category.name}
                        </li>
                    ))}
                </ul>

                {/* Product List */}
                <div className="product-shop-wrapper mt-4">
                    <div className="product-shop-item-content">
                        <div className="product-shop-item-wrapper mt-4">
                            {loading ? (
                                [...Array(12)].map((_, index) => (
                                    <div className="mb-3" key={index}>
                                        <SkeletonLoader
                                            count={1}
                                            height={150}
                                        />
                                    </div>
                                ))
                            ) : data?.data?.length > 0 ? (
                                data.data.map(product => (
                                    <div
                                        className="product-shop-item-card"
                                        key={product.id}>
                                        <div className="product-img">
                                            <Link
                                                href={`/store/${shop.shop_url}/product/${product.slug}`}>
                                                <a
                                                    target="_blank"
                                                    rel="noopener noreferrer">
                                                    <img
                                                        src={
                                                            product.images
                                                                .length > 0
                                                                ? `${baseUri}/${product.images[0].image_path}`
                                                                : '/images/product-img-placeholder.jpg'
                                                        }
                                                        alt={product.name}
                                                    />
                                                </a>
                                            </Link>
                                        </div>
                                        <div className="product-shop-content">
                                            <Link
                                                href={`${shopLink}/product/${product.slug}`}
                                                target="_blank">
                                                <a
                                                    target="_blank"
                                                    rel="noopener noreferrer">
                                                    <h2 className="product-title">
                                                        {product.name.length >
                                                            30
                                                            ? `${product.name.slice(
                                                                0,
                                                                30,
                                                            )}...`
                                                            : product.name}
                                                    </h2>
                                                </a>
                                            </Link>
                                            <div className="product-shop-price-item">
                                                <p>Stock: {product.quantity}</p>
                                                <p>
                                                    Price: ৳{' '}
                                                    {product.current_price}
                                                </p>
                                            </div>
                                            <div className="product-shops-btn d-flex align-items-center gap-2">
                                                <Link
                                                    href={`${shopLink}/product/${product.slug}`}>
                                                    <a
                                                        target="_blank"
                                                        className="category-view-btn">
                                                        <FaEye />
                                                    </a>
                                                </Link>
                                                {user?.status === 2 ? (
                                                    ''
                                                ) : (
                                                    <Link
                                                        href={`/productShop/${product.id}`}>
                                                        <button className="category-edit-btn">
                                                            <FaRegEdit />
                                                        </button>
                                                    </Link>
                                                )}
                                                <DeleteButton
                                                    onDelete={() =>
                                                        handleDelete(product.id)
                                                    }
                                                />
                                            </div>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className=" search-shop-item-list search-product-item-list mt-5">
                                    <h2>
                                        <TbMoodSad2 />
                                    </h2>
                                    <h3>No Products found.</h3>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Pagination */}
                {data?.data.length > 0 && (
                    <div className="pagination-wrapper">
                        <div className="pagination">
                            <button
                                className="page-link"
                                disabled={currentPage === 1}
                                onClick={() =>
                                    handlePaginationChange(currentPage - 1)
                                }>
                                Previous
                            </button>

                            {[...Array(data?.last_page || 1)].map(
                                (_, index) => (
                                    <div
                                        key={index + 1}
                                        className={`page-item ${currentPage === index + 1
                                            ? 'active'
                                            : ''
                                            }`}
                                        onClick={() =>
                                            handlePaginationChange(index + 1)
                                        }>
                                        <button className="page-link">
                                            {index + 1}
                                        </button>
                                    </div>
                                ),
                            )}

                            <button
                                className="page-link"
                                disabled={currentPage === data?.last_page}
                                onClick={() =>
                                    handlePaginationChange(currentPage + 1)
                                }>
                                Next
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </>
    )
}

ProductShopPage.layout = DashboardLayout

export default ProductShopPage
