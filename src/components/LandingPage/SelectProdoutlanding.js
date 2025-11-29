import React, { useState } from 'react'
import LayoutModal from '../AllModel/LayoutModal'
import useSWR from 'swr'
import toast from 'react-hot-toast'
import { fetcher } from '@/lib/fetcher'
import { useRouter } from 'next/router'
import Link from 'next/link'
import { status } from 'nprogress'
import { RiCheckboxCircleLine } from 'react-icons/ri'

const SelectProdoutlanding = ({ user, shop, baseUri }) => {
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [selectedProduct, setSelectedProduct] = useState(null)
    const [searchQuery, setSearchQuery] = useState('')
    const [isLandingStatus, setIsLandingStatus] = useState(false)
    const [step, setStep] = useState(1)
    const [formData, setFormData] = useState({
        title: '',
        slug: '',
        facebook_pixel: '',
        facebook_pixel_access_token: '',
        facebook_event_id: '',
        meta_description: '',
        meta_title: '',
        meta_keywords: '',
        gmt_id: '',
        color: '',
    })

    const [isSubmitting, setIsSubmitting] = useState(false)

    const router = useRouter()

    const openModal = () => {
        setIsModalOpen(true)
        setStep(1)
        setSelectedProduct(null)
        setIsLandingStatus(false)
        setFormData({
            title: '',
            color: '',
            slug: '',
            facebook_pixel: '',
            facebook_pixel_access_token: '',
            facebook_event_id: '',
            meta_description: '',
            meta_title: '',
            meta_keywords: '',
            gmt_id: '',
        })
    }

    const closeModal = () => {
        setIsModalOpen(false)
        setStep(1)
        setSelectedProduct(null)
    }

    const handleLandingStatus = () => {
        setIsLandingStatus(prev => !prev)
    }

    const { data: products = [], error } = useSWR(
        user && shop
            ? `${baseUri}/api/products?user_id=${user.id}&shop_id=${shop.id}`
            : null,
        fetcher,
    )

    if (error) toast.error('Failed to load products!')

    const toggleProduct = product => {
        setSelectedProduct(prev => (prev?.id === product.id ? null : product))
    }

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()),
    )

    const handleNextStep = e => {
        e.preventDefault()
        if (!selectedProduct) {
            toast.error('Please select a product.')
            return
        }
        setStep(2)
    }

    const onBack = () => setStep(1)

    const onChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }))
    }

    const onSubmit = async e => {
        e.preventDefault()

        setIsSubmitting(true)

        try {
            const response = await fetch(`${baseUri}/api/landing-pages`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    user_id: user?.id,
                    shop_id: shop?.id,
                    product_id: selectedProduct?.id,
                    status: isLandingStatus ? 1 : 0,
                    ...formData,
                }),
            })

            const result = await response.json()

            console.log('Landing Page Response:', result)
            if (response.ok) {
                toast.success('Landing Page created successfully!')
                closeModal()
                if (result.data && result.data.id) {
                    window.open(
                        `/landing-page/update?page=${result.data.id}`,
                        '_blank',
                    )
                } else {
                    toast.error('Landing page created but no ID returned.')
                }
            } else {
                toast.error(result?.message || 'Failed to create landing page.')
            }
        } catch (err) {
            toast.error(err.message || 'Something went wrong.')
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <div className="customd-element-item">
            <button className="custom-btn-alt" onClick={openModal}>
                Add Landing Page
            </button>

            <LayoutModal isOpen={isModalOpen} onClose={closeModal}>
                {step === 1 && (
                    <div className="custom-content-wrapper">
                        <form onSubmit={handleNextStep}>
                            <h4 className="custom-theme-title">
                                Select One Product
                            </h4>

                            <div className="form-input-item mt-3">
                                <input
                                    type="text"
                                    placeholder="Search Products"
                                    value={searchQuery}
                                    onChange={e =>
                                        setSearchQuery(e.target.value)
                                    }
                                />
                            </div>

                            <p>
                                Showing results: {filteredProducts.length}/
                                {products.length}
                            </p>

                            <div className="categories-select-items">
                                {filteredProducts.map(product => (
                                    <div
                                        key={product.id}
                                        className={`category-select-item ${
                                            selectedProduct?.id === product.id
                                                ? 'selected'
                                                : ''
                                        }`}
                                        onClick={() => toggleProduct(product)}>
                                        <div className="checkbox-select-icon">
                                            {selectedProduct?.id ===
                                                product.id && (
                                                <RiCheckboxCircleLine />
                                            )}
                                        </div>
                                        <img
                                            src={
                                                product.images?.length > 0
                                                    ? `${baseUri}/${product.images[0].image_path}`
                                                    : '/images/product-img-placeholder.jpg'
                                            }
                                            alt={product.name}
                                        />
                                        <h4>{product.name}</h4>
                                    </div>
                                ))}
                            </div>

                            <div className="model-btn-items">
                                <button
                                    className="custom-btn-alt"
                                    type="submit">
                                    Save & Continue
                                </button>
                                <button
                                    type="button"
                                    className="close-button"
                                    onClick={closeModal}>
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                )}

                {step === 2 && (
                    <div className="custom-content-wrapper">
                        <h3>Step 2: Fill Landing Page Details</h3>

                        <form onSubmit={onSubmit}>
                            <div className="row">
                                <div className="col-md-6">
                                    <div className="form-input-item mt-3">
                                        <label>
                                            Page Title{' '}
                                            <span className="text-danger">
                                                *
                                            </span>{' '}
                                        </label>
                                        <input
                                            type="text"
                                            value={formData.title}
                                            onChange={e =>
                                                onChange(
                                                    'title',
                                                    e.target.value,
                                                )
                                            }
                                            placeholder="Enter landing page title"
                                            required
                                        />
                                    </div>
                                </div>

                                {/* <div className="col-md-6">
                                    <div className="form-input-item mt-3">
                                        <label>URL Slug</label>
                                        <input
                                            type="text"
                                            value={formData.slug}
                                            onChange={e =>
                                                onChange('slug', e.target.value)
                                            }
                                            placeholder="Enter URL slug"
                                            required
                                        />
                                    </div>
                                </div> */}

                                <div className="col-md-6">
                                    <div className="form-input-item mt-3">
                                        <label>Facebook Pixel ID</label>
                                        <input
                                            type="text"
                                            value={formData.facebook_pixel}
                                            onChange={e =>
                                                onChange(
                                                    'facebook_pixel',
                                                    e.target.value,
                                                )
                                            }
                                            placeholder="Enter Facebook Pixel ID"
                                        />
                                    </div>
                                </div>

                                <div className="col-md-6">
                                    <div className="form-input-item mt-3">
                                        <label>
                                            Facebook Pixel Access Token
                                        </label>
                                        <input
                                            type="text"
                                            value={
                                                formData.facebook_pixel_access_token
                                            }
                                            onChange={e =>
                                                onChange(
                                                    'facebook_pixel_access_token',
                                                    e.target.value,
                                                )
                                            }
                                            placeholder="Enter Facebook Pixel Access Token"
                                        />
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="form-input-item mt-3">
                                        <label>Facebook Event Id</label>
                                        <input
                                            type="text"
                                            value={formData.facebook_event_id}
                                            onChange={e =>
                                                onChange(
                                                    'facebook_event_id',
                                                    e.target.value,
                                                )
                                            }
                                            placeholder="Enter Facebook Event Id"
                                        />
                                    </div>
                                </div>

                                <div className="col-md-12">
                                    <div className="form-input-item mt-3">
                                        <label>Meta Title</label>
                                        <input
                                            value={formData.meta_title}
                                            onChange={e =>
                                                onChange(
                                                    'meta_title',
                                                    e.target.value,
                                                )
                                            }
                                            placeholder="Enter Meta Title"
                                            rows="3"
                                        />
                                    </div>
                                </div>
                                <div className="col-md-12">
                                    <div className="form-input-item mt-3">
                                        <label>Meta Description</label>
                                        <textarea
                                            value={formData.meta_description}
                                            onChange={e =>
                                                onChange(
                                                    'meta_description',
                                                    e.target.value,
                                                )
                                            }
                                            placeholder="Enter meta description"
                                            rows="3"
                                        />
                                    </div>
                                </div>

                                <div className="col-md-12">
                                    <div className="form-input-item mt-3">
                                        <label>Meta Keywords</label>
                                        <input
                                            type="text"
                                            value={formData.meta_keywords}
                                            onChange={e =>
                                                onChange(
                                                    'meta_keywords',
                                                    e.target.value,
                                                )
                                            }
                                            placeholder="Enter meta keywords"
                                        />
                                    </div>
                                </div>
                                <div className="col-md-12">
                                    <div className="form-input-item mt-3">
                                        <label>Google GMT</label>
                                        <input
                                            type="text"
                                            value={formData.gmt_id}
                                            onChange={e =>
                                                onChange(
                                                    'gmt_id',
                                                    e.target.value,
                                                )
                                            }
                                            placeholder="Enter Google GMT ID"
                                        />
                                    </div>
                                </div>
                                {/* <div className="col-md-6">
                                    <div className="form-input-item mt-3">
                                        <label>Landing Page Color</label>

                                        <div className="shop-color-item">
                                            <input
                                                type="color"
                                                value={formData.color}
                                                onChange={e =>
                                                    onChange(
                                                        'color',
                                                        e.target.value,
                                                    )
                                                }
                                            />
                                        </div>
                                    </div>
                                </div> */}

                                <div className="col-md-6">
                                    <div className="mt-3">
                                        <p className="pb-2">Status:</p>
                                        <div className="d-flex align-items-center gap-2">
                                            <label>
                                                <input
                                                    type="checkbox"
                                                    className="toggle-checkbox"
                                                    checked={isLandingStatus}
                                                    onChange={
                                                        handleLandingStatus
                                                    }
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

                            <div className="model-btn-items mt-4">
                                <button
                                    type="button"
                                    className="close-button"
                                    onClick={onBack}>
                                    Back
                                </button>
                                <button
                                    type="submit"
                                    className="custom-btn-alt"
                                    disabled={isSubmitting}>
                                    {isSubmitting
                                        ? 'Submitting...'
                                        : 'Save & Continue'}
                                </button>
                                {/* <button
                                    type="submit"
                                    className="custom-btn-alt"
                                    disabled={isSubmitting}>
                                    {isSubmitting ? 'Submitting...' : 'Submit'}
                                </button> */}
                            </div>
                        </form>
                    </div>
                )}
            </LayoutModal>
        </div>
    )
}

export default SelectProdoutlanding
