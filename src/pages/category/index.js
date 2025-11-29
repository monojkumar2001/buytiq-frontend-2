import React from 'react'
import toast from 'react-hot-toast'
import axios from 'axios'

import DashboardLayout from '@/components/Layouts/DashboardLayout'
import EditCategoryModal from '@/components/AllModel/EditCategoryModal'
import CreateCategoryModal from '@/components/AllModel/CreateCategoryModal'
import useSWR, { mutate } from 'swr'
import { useAuth } from '@/hooks/auth'
import { fetcher } from '@/lib/fetcher'
import SkeletonLoader from '@/components/SkeletonLoader/CategoryLoader'
import DeleteButton from '@/components/DeleteModel/DeleteButton'
import Head from 'next/head'
import { TbMoodSad2 } from 'react-icons/tb'

const CategoryPage = () => {
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const { user, isLoading: userLoading } = useAuth({ middleware: 'auth' })

    const { data, error } = useSWR(
        user ? `${baseUri}/api/categories?user_id=${user.id}` : null,
        fetcher,
    )

    const isLoading = userLoading || !data

    // Refresh category list
    const refreshCategories = () => {
        mutate(`${baseUri}/api/categories?user_id=${user.id}`)
    }

    if (error) {
        console.error('Error fetching categories:', error)
        return <div>Error: {error.message}</div>
    }

    if (isLoading) {
        return (
            <div className="dashboard-content-wrapper">
                <div className="category-header d-flex align-items-center justify-content-between gap-3">
                    <h3 className="dashboard-header-title">Category</h3>
                    <CreateCategoryModal closeModal={refreshCategories} />
                </div>

                {/* Skeleton Loading for Categories */}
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

    const handleDelete = async categoryId => {
        try {
            // Call API to delete the product
            await axios.delete(`${baseUri}/api/category/delete/${categoryId}`)

            // After deleting, trigger SWR mutation to refresh the list
            mutate(`${baseUri}/api/categories?user_id=${user.id}`)
            toast.success('Category deleted successfully!', {
                duration: 4000,
                position: 'top-right',
            })
        } catch (error) {
            toast.error('Failed to delete category. Please try again.', {
                duration: 4000,
                position: 'top-right',
            })
        }
    }
    return (
        <>
            <Head>
                <title>
                    Shop Categories - Explore a Wide Range of Products on BuyTiq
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
                    <h3 className="dashboard-header-title">Category</h3>
                    <CreateCategoryModal closeModal={refreshCategories} />
                </div>

                <div className="category-content">
                    <div className="row">
                        {data.categories.length > 0 ? (
                            data.categories.map(category => (
                                <div
                                    className="col-lg-3 col-md-6"
                                    key={category.id}>
                                    <div className="category-item-card">
                                        {/* Left Section */}
                                        <div className="category-item-left">
                                            <div className="category-img">
                                                <img
                                                    src={`${category.image}`}
                                                    alt={category.name}
                                                />
                                            </div>
                                            <h4>{category.name}</h4>
                                            <p>
                                                Inventory Items:{' '}
                                                <span>
                                                    {category.product_count}
                                                </span>
                                            </p>
                                        </div>
                                        {/* Right Section */}
                                        <div className="category-item-right">
                                            <EditCategoryModal
                                                categoryId={category.id}
                                                closeModal={refreshCategories}
                                            />

                                            <DeleteButton
                                                onDelete={() =>
                                                    handleDelete(category.id)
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
                                <h3>No categories found.</h3>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </>
    )
}

CategoryPage.layout = DashboardLayout
export default CategoryPage
