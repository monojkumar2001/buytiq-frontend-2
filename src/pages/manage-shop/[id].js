import React, { useState, useEffect } from 'react'
import DashboardLayout from '@/components/Layouts/DashboardLayout'
import { useAuth } from '@/hooks/auth'
import axios from '@/lib/axios'
import { AiOutlineUpload } from 'react-icons/ai'
import toast from 'react-hot-toast'

//Import component
import BasicInfo from '../../components/Shop/BasicInfo'
import ShopSetting from '../../components/Shop/ShopSetting'
import DeliveryChargesFrom from '../../components/Shop/DeliveryChargesFrom'
// import ShopDomain from '../../components/Shop/ShopDomain'
// import GtmFacebookPixel from '../../components/Shop/GtmFacebookPixel'
import ShopQR from '@/components/Shop/ShopQR'
import Head from 'next/head'

const ManageShopUpdatePage = ({ shop }) => {
    const { user } = useAuth({ middleware: 'auth' })
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const [loading, setLoading] = useState(false) // Loading state

    if (!shop) return <DashboardLayout>Loading...</DashboardLayout>

    //logo area
    const [picture, setPicture] = useState({
        image: '',
        imageUrl: shop.logo ? `${baseUri}/${shop.logo}` : null,
    })
    const handleImage = e => {
        const selectedImage = e.target.files[0]
        if (selectedImage) {
            if (selectedImage.type.startsWith('image/')) {
                setPicture(prevState => ({
                    ...prevState,
                    image: selectedImage,
                    imageUrl: URL.createObjectURL(selectedImage),
                }))
            } else {
                toast.error('Please select a valid image file.', {
                    duration: 3000,
                    position: 'top-right',
                })
            }
        }
    }

    const handleUpload = () => {
        if (selectedFile) {
            console.log('Uploading file:', selectedFile)
        }
    }
    //logo area end

    //shop color
    const [selectedColor, setSelectedColor] = useState(shop.color || '#7922e6')

    console.log('shop.color', shop.color)

    const handleColorChange = e => {
        setSelectedColor(e.target.value)
    }
    // shop color end

    // SEO fields state
    const [seoData, setSeoData] = useState({
        meta_title: shop.meta_title || '',
        meta_description: shop.meta_description || '',
        meta_keyword: shop.meta_keyword || '',
        meta_image: shop.meta_image || '',
        fav_icon: shop.fav_icon || ''
    })

    const [seoImages, setSeoImages] = useState({
        meta_image: {
            image: '',
            imageUrl: shop.meta_image ? `${baseUri}/${shop.meta_image}` : null,
        },
        fav_icon: {
            image: '',
            imageUrl: shop.fav_icon ? `${baseUri}/${shop.fav_icon}` : null,
        }
    })

    const handleSeoChange = e => {
        const { name, value } = e.target
        setSeoData(prevState => ({
            ...prevState,
            [name]: value
        }))
    }

    const handleSeoImageChange = (type, e) => {
        const selectedImage = e.target.files[0]
        if (selectedImage) {
            if (selectedImage.type.startsWith('image/')) {
                setSeoImages(prevState => ({
                    ...prevState,
                    [type]: {
                        image: selectedImage,
                        imageUrl: URL.createObjectURL(selectedImage),
                    }
                }))
            } else {
                toast.error('Please select a valid image file.', {
                    duration: 3000,
                    position: 'top-right',
                })
            }
        }
    }
    // SEO fields end

    const allInfoSubmit = async e => {
        e.preventDefault()
        setLoading(true) // Start loading

        try {
            const formData = new FormData()

            formData.append('image', picture.image)
            formData.append('color', selectedColor)

            // Add SEO data
            formData.append('meta_title', seoData.meta_title)
            formData.append('meta_description', seoData.meta_description)
            formData.append('meta_keyword', seoData.meta_keyword)

            // Add SEO images
            if (seoImages.meta_image.image) {
                formData.append('meta_image', seoImages.meta_image.image)
            }
            if (seoImages.fav_icon.image) {
                formData.append('fav_icon', seoImages.fav_icon.image)
            }

            const response = await axios.post(
                `${baseUri}/api/update-shop/${shop.id}`,
                formData,
            )

            if (response.data.status === 200) {
                toast.success('Shop Updated Successfully!', {
                    duration: 3000,
                    position: 'top-right',
                })
            } else if (response.data.status === 422 && response.data.errors) {
                setErrors(response.data.errors) // Store validation errors
            } else {
                toast.error('Failed to submit the form.', {
                    duration: 4000,
                    position: 'top-right',
                })
            }
        } catch (error) {
            console.error('An error occurred:', error)
            toast.error('Failed to submit the form.', {
                duration: 4000,
                position: 'top-right',
            })
        } finally {
            setLoading(false) // Stop loading
        }
    }

    return (
        <>
            <Head>
                <title>
                    Update Shop Details - Edit Your BuyTiq Shop Information
                </title>
                <meta property="og:site_name" content="BuyTiq" />
                <meta
                    name="google-site-verification"
                    content="WjLWyjryf6y_7lzImaVsvu4CF7xc-qDidzIKD47dmVo"
                />
                <meta property="og:type" content="website" />
                <meta
                    property="og:url"
                    content={`https://www.buytiq.com/manage-shop`}
                />
                <link
                    rel="canonical"
                    href={`https://www.buytiq.com/manage-shop`}
                />
                <meta
                    name="description"
                    content="Update your BuyTiq shop details easily from the dashboard. Edit your shop's name, logo, and settings. Ensure your eCommerce store is always up-to-date with the latest changes."
                />
                <meta
                    property="og:description"
                    content="Update your BuyTiq shop details easily from the dashboard. Edit your shop's name, logo, and settings. Ensure your eCommerce store is always up-to-date with the latest changes."
                />
                <meta
                    property="og:title"
                    content=" Update Shop Details - Edit Your BuyTiq Shop Information"
                />
                <meta property="og:image" content="/assets/img/meta/1.jpg" />
                <meta property="image" content="/assets/img/meta/1.jpg" />
                <meta
                    name="keywords"
                    content="update shop, BuyTiq update, edit shop details, eCommerce store settings, shop information, update shop logo, shop customization, BuyTiq settings, online store management"
                />
                <meta name="robots" content="index, follow" />
                <link rel="icon" type="image/png" href="/favicon.png" />
            </Head>
            <div className="dashboard-content-wrapper">
                <div className="row">
                    <div className="col-lg-8">
                        <BasicInfo basicInfoData={shop} />
                        <ShopSetting shopSetting={shop} />
                        {/* <DeliveryChargesFrom deliveryChargeForm={shop} /> */}
                        {/* <ShopDomain shopDomain={shop} /> */}
                        {/* <GtmFacebookPixel gtmFacebookPixel={shop} /> */}
                        {/* SEO Settings Section */}
                        <div className="row mt-4">
                            <div className="col-md-12">
                                <form onSubmit={allInfoSubmit}>
                                    <div className="form-input-wrapper">
                                        <div className="form-input-header">
                                            <h2 style={{ color: '#7922e6' }}>
                                                SEO Settings
                                            </h2>
                                        </div>
                                        <div className="form-input-body">
                                            {/* Meta Title */}
                                            <div className="form-group mb-3">
                                                <label htmlFor="meta_title" className="form-label">
                                                    Meta Title
                                                </label>
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    id="meta_title"
                                                    name="meta_title"
                                                    value={seoData.meta_title}
                                                    onChange={handleSeoChange}
                                                    placeholder="Enter meta title for SEO"
                                                    maxLength="60"
                                                />
                                                <small className="form-text text-muted">
                                                    {seoData.meta_title.length}/60 characters
                                                </small>
                                            </div>

                                            {/* Meta Description */}
                                            <div className="form-group mb-3">
                                                <label htmlFor="meta_description" className="form-label">
                                                    Meta Description
                                                </label>
                                                <textarea
                                                    className="form-control"
                                                    id="meta_description"
                                                    name="meta_description"
                                                    value={seoData.meta_description}
                                                    onChange={handleSeoChange}
                                                    placeholder="Enter meta description for SEO"
                                                    rows="3"
                                                    maxLength="160"
                                                />
                                                <small className="form-text text-muted">
                                                    {seoData.meta_description.length}/160 characters
                                                </small>
                                            </div>

                                            {/* Meta Keywords */}
                                            <div className="form-group mb-3">
                                                <label htmlFor="meta_keyword" className="form-label">
                                                    Meta Keywords
                                                </label>
                                                <input
                                                    type="text"
                                                    className="form-control"
                                                    id="meta_keyword"
                                                    name="meta_keyword"
                                                    value={seoData.meta_keyword}
                                                    onChange={handleSeoChange}
                                                    placeholder="Enter keywords separated by commas"
                                                />
                                                <small className="form-text text-muted">
                                                    Separate keywords with commas
                                                </small>
                                            </div>

                                            {/* Meta Image */}
                                            <div className="form-group mb-3">
                                                <label className="form-label">Meta Image</label>
                                                <div className="upload-shop-logo-item mb-3 upload-btn-wrapper">
                                                    <div className="user-img-items user-img-logo-items mb-3">
                                                        {seoImages.meta_image.imageUrl ? (
                                                            <img
                                                                src={seoImages.meta_image.imageUrl}
                                                                alt="Meta Image Preview"
                                                                style={{ maxWidth: '100%', maxHeight: '200px' }}
                                                            />
                                                        ) : (
                                                            <div className="d-flex align-items-center justify-content-center"
                                                                style={{
                                                                    width: '100%',
                                                                    height: '200px',
                                                                    border: '2px dashed #ccc',
                                                                    borderRadius: '8px'
                                                                }}>
                                                                <span className="text-muted">No meta image selected</span>
                                                            </div>
                                                        )}
                                                    </div>
                                                    <button
                                                        type="button"
                                                        className="upload-btn"
                                                        onClick={() => document.getElementById('meta_image_input').click()}>
                                                        Upload Meta Image
                                                    </button>
                                                    <input
                                                        id="meta_image_input"
                                                        type="file"
                                                        name="meta_image"
                                                        accept="image/png, image/jpg, image/jpeg, image/svg+xml, image/webp"
                                                        onChange={(e) => handleSeoImageChange('meta_image', e)}
                                                        style={{ display: 'none' }}
                                                    />
                                                </div>
                                            </div>

                                            {/* Favicon */}
                                            <div className="form-group mb-3">
                                                <label className="form-label">Favicon</label>
                                                <div className="upload-shop-logo-item mb-3 upload-btn-wrapper">
                                                    <div className="user-img-items user-img-logo-items mb-3">
                                                        {seoImages.fav_icon.imageUrl ? (
                                                            <img
                                                                src={seoImages.fav_icon.imageUrl}
                                                                alt="Favicon Preview"
                                                                style={{ maxWidth: '64px', maxHeight: '64px' }}
                                                            />
                                                        ) : (
                                                            <div className="d-flex align-items-center justify-content-center"
                                                                style={{
                                                                    width: '64px',
                                                                    height: '64px',
                                                                    border: '2px dashed #ccc',
                                                                    borderRadius: '8px'
                                                                }}>
                                                                <span className="text-muted" style={{ fontSize: '12px' }}>No favicon</span>
                                                            </div>
                                                        )}
                                                    </div>
                                                    <button
                                                        type="button"
                                                        className="upload-btn"
                                                        onClick={() => document.getElementById('fav_icon_input').click()}>
                                                        Upload Favicon
                                                    </button>
                                                    <input
                                                        id="fav_icon_input"
                                                        type="file"
                                                        name="fav_icon"
                                                        accept="image/png, image/jpg, image/jpeg, image/svg+xml, image/ico"
                                                        onChange={(e) => handleSeoImageChange('fav_icon', e)}
                                                        style={{ display: 'none' }}
                                                    />
                                                </div>
                                                <small className="form-text text-muted">
                                                    Recommended size: 32x32px or 16x16px
                                                </small>
                                            </div>

                                            <button
                                                type="submit"
                                                className="custom-btn-alt w-100"
                                                style={{
                                                    background: '#7922e6',
                                                }}
                                                disabled={loading}>
                                                <span>
                                                    <AiOutlineUpload />
                                                </span>{' '}
                                                {loading
                                                    ? 'SEO Updating...'
                                                    : 'Save SEO Settings'}
                                            </button>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-4 manage-shop-qr-mobile">
                        <ShopQR shop_url={shop} baseUri={baseUri} />
                        <div className="row ">
                            <div className="col-md-12">
                                <form onSubmit={allInfoSubmit}>
                                    <div className="form-input-wrapper">
                                        <div className="form-input-header">
                                            <h2>Shop Logo</h2>
                                        </div>
                                        <div className="form-input-body">
                                            <div className="upload-shop-logo-item mb-3 upload-btn-wrapper">
                                                <div className="user-img-items user-img-logo-items mb-3">
                                                    {picture.imageUrl ? (
                                                        <img
                                                            src={
                                                                picture.imageUrl
                                                            }
                                                            alt="Preview"
                                                            style={{
                                                                maxWidth:
                                                                    '100%',
                                                            }}
                                                        />
                                                    ) : (
                                                        <img
                                                            src="/assets/images/dashboard/profile.jpg"
                                                            alt="Default Preview"
                                                            style={{
                                                                maxWidth:
                                                                    '100%',
                                                            }}
                                                        />
                                                    )}
                                                </div>

                                                <button
                                                    type="button"
                                                    className="upload-btn"
                                                    onClick={handleUpload}>
                                                    Upload Image
                                                </button>
                                                <input
                                                    type="file"
                                                    name="image"
                                                    accept="image/png, image/jpg, image/jpeg, image/svg+xml, image/webp"
                                                    onChange={handleImage}
                                                />
                                            </div>

                                            <button
                                                type="submit"
                                                className="custom-btn-alt w-100"
                                                disabled={loading}>
                                                <span>
                                                    <AiOutlineUpload />
                                                </span>
                                                {loading
                                                    ? 'Logo Updating...'
                                                    : ' Upload Shop Logo'}
                                            </button>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>

                        <div className="row mt-4">
                            <div className="col-md-12">
                                <form onSubmit={allInfoSubmit}>
                                    <div className="form-input-wrapper">
                                        <div className="form-input-header">
                                            <h2
                                                style={{
                                                    color: selectedColor,
                                                }}>
                                                Shop Color
                                            </h2>
                                        </div>
                                        <div className="form-input-body">
                                            <div className="shop-color-item">
                                                <input
                                                    type="color"
                                                    value={selectedColor}
                                                    onChange={handleColorChange}
                                                />
                                            </div>

                                            <button
                                                type="submit"
                                                className="custom-btn-alt w-100"
                                                style={{
                                                    background: selectedColor,
                                                }}
                                                disabled={loading}>
                                                <span>
                                                    <AiOutlineUpload />
                                                </span>{' '}
                                                {loading
                                                    ? 'Theme Updating'
                                                    : 'Save Color'}
                                            </button>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>


                    </div>
                </div>
            </div>
        </>
    )
}

export async function getServerSideProps({ params }) {
    const { id } = params

    try {
        const res = await fetch(
            `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/shop/${id}`,
        )

        if (!res.ok) {
            throw new Error('Failed to fetch shop data')
        }

        const shop = await res.json()

        return {
            props: {
                shop: shop.shop || null,
            },
        }
    } catch (error) {
        console.error('Error fetching shop data:', error)
        return { props: { shop: null } }
    }
}

ManageShopUpdatePage.layout = DashboardLayout
export default ManageShopUpdatePage
