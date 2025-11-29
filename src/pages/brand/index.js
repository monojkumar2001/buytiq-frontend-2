import React from 'react'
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
import CreateBrandModal from '@/components/AllModel/CreateBrandModal'
import EditBrandModal from '@/components/AllModel/EditBrandModal'

const BrandPage = () => {
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const { user, isLoading: userLoading } = useAuth({ middleware: 'auth' })

    const { data, error } = useSWR(
        user ? `${baseUri}/api/brands/${user.id}` : null,
        fetcher,
    )

    const isLoading = userLoading || !data

    // Refresh category list
    const refreshBrands = () => {
        mutate(`${baseUri}/api/brands/${user.id}`)
    }

    if (error) {
        console.error('Error fetching brands:', error)
        return <div>Error: {error.message}</div>
    }

    if (isLoading) {
        return (
            <div className="dashboard-content-wrapper">
                <div className="category-header d-flex align-items-center justify-content-between gap-3">
                    <h3 className="dashboard-header-title">Brand</h3>
                    <CreateBrandModal closeModal={refreshBrands} />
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

    const handleDelete = async brandId => {
        try {
            await axios.delete(`${baseUri}/api/brands/delete/${brandId}`)

            mutate(`${baseUri}/api/brands/${user.id}`)
            toast.success('Brand deleted successfully!', {
                duration: 4000,
                position: 'top-right',
            })
        } catch (error) {
            toast.error('Failed to delete Brand. Please try again.', {
                duration: 4000,
                position: 'top-right',
            })
        }
    }
    return (
        <>
            <Head>
                <title>Top Brands - Discover Trusted Brands at BuyTiq</title>

                <meta
                    name="description"
                    content="Browse a wide selection of trusted brands available on BuyTiq. Shop high-quality products from your favorite and most reliable brand names, all in one place."
                />

                <meta
                    name="keywords"
                    content="top brands, BuyTiq brands, shop by brand, trusted brands, popular brands, branded products, eCommerce brand listing, brand page BuyTiq, brand showcase"
                />

                <meta
                    property="og:title"
                    content="Top Brands - Discover Trusted Brands at BuyTiq"
                />
                <meta
                    property="og:description"
                    content="Explore leading brands on BuyTiq and shop quality products with confidence. From fashion to electronics, find the names you trust."
                />
                <meta
                    property="og:url"
                    content="https://www.buytiq.com/brand"
                />
                <meta property="og:type" content="website" />
                <meta property="og:site_name" content="BuyTiq" />
                <meta property="og:image" content="/assets/img/meta/1.jpg" />
                <meta property="image" content="/assets/img/meta/1.jpg" />
                <link rel="canonical" href="https://www.buytiq.com/brand" />
                <meta name="robots" content="index, follow" />
                <link rel="icon" type="image/png" href="/favicon.png" />
            </Head>

            <div className="dashboard-content-wrapper">
                <div className="category-header d-flex align-items-center justify-content-between gap-3">
                    <h3 className="dashboard-header-title">Brand</h3>
                    <CreateBrandModal closeModal={refreshBrands} />
                </div>

                <div className="category-content">
                    <div className="row">
                        {data?.data?.length > 0 ? (
                            data?.data?.map(brand => (
                                <div
                                    className="col-lg-3 col-md-6"
                                    key={brand.id}>
                                    <div className="category-item-card">
                                        <div className="category-item-left">
                                            <div className="category-img">
                                                {/* Updated to use correct image path */}
                                                <img
                                                    src={`${baseUri}/${brand.image}`} // Corrected image path
                                                    alt={brand.name}
                                                />
                                            </div>
                                            <h4>{brand.name}</h4>
                                            <p>
                                                Inventory Items:{' '}
                                                <span>
                                                    {brand.products_count || 0}
                                                </span>
                                            </p>
                                        </div>
                                        <div className="category-item-right">
                                            <EditBrandModal
                                                brandId={brand.id}
                                                closeModal={refreshBrands}
                                            />

                                            <DeleteButton
                                                onDelete={() =>
                                                    handleDelete(brand.id)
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
                                <h3>No Brand found.</h3>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </>
    )
}

BrandPage.layout = DashboardLayout
export default BrandPage
