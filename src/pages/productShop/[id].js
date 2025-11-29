import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import DashboardLayout from '@/components/Layouts/DashboardLayout'
import { IoMdSave } from 'react-icons/io'
import { useShop } from '@/hooks/ShopContext'
import 'react-quill/dist/quill.snow.css'
import ProductInfo from '../../components/ProductEdit/ProductInfo'
import ProductStatus from '../../components/ProductEdit/ProductStatus'
import ProductVariant from '../../components/ProductEdit/ProductVariant'
import ImageAndVideo from '../../components/ProductEdit/ImageAndVideo'

import { useAuth } from '@/hooks/auth'
import axios from '@/lib/axios'
import { useRouter } from 'next/router'
import Head from 'next/head'
import {
    FaCheckCircle,
    FaInfoCircle,
    FaPlus,
    FaSearch,
    FaTrash,
} from 'react-icons/fa'

const EditProductShopPage = () => {
    const { shop } = useShop()
    const { user } = useAuth({ middleware: 'auth' })
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const router = useRouter()
    const { id } = router.query
    const [errors, setErrors] = useState({})
    const [loading, setLoading] = useState(false)
    const [progress, setProgress] = useState(0)

    const [inputField, setInputField] = useState({
        name: '',
        item_name: '',
        category_id: '',
        sub_category_id: '',
        brand_id: '',
        current_price: '',
        variant_name: '',
        old_price: '',
        buy_price: '',
        product_code: '',
        quantity: '',
        warranty: '',
        description: '',
        video: '',
        status: false,
        has_variant: false,
        order_return_time: '',
        whatsapp_order: '',
        delivery_time: '',
    })
    const [fields, setFields] = useState([
        { detail_type: '', detail_description: '' },
    ])
    const [variantForms, setVariantForms] = useState([])
    const [images, setImages] = useState([])
    const [videoLink, setVideoLink] = useState('')
    const [thumbnailUrl, setThumbnailUrl] = useState('')
    const [productColor, setProductColor] = useState([])
    const [productSize, setProductSize] = useState([])
    const [isProductStatus, setIsProductStatus] = useState(false)
    const [isChecked, setIsChecked] = useState(false)
    const [isHasDetails, setIsHasDetails] = useState(false)
    const [removedImages, setRemovedImages] = useState([])

    // State for related products
    const [relatedProducts, setRelatedProducts] = useState([])
    const [availableProducts, setAvailableProducts] = useState([])
    const [searchTerm, setSearchTerm] = useState('')
    const [isLoadingProducts, setIsLoadingProducts] = useState(false)
    const [hasSearched, setHasSearched] = useState(false)

    useEffect(() => {
        if (id) {
            axios
                .get(`${baseUri}/api/product/${id}/edit`)
                .then(res => {
                    const data = res.data.product
                    setInputField(prev => ({
                        ...prev,
                        ...data,
                        status: data.status,
                        has_variant: data.has_variant,
                    }))
                    setFields(data.product_details || [])
                    setVariantForms(data.product_variant || [])
                    setImages(data.images || [])
                    setVideoLink(data.video || '')
                    setThumbnailUrl(data.thumbnail || '')
                    setProductColor(data.product_colors || [])
                    setProductSize(data.product_sizes || [])
                    setIsProductStatus(data.status)
                    setIsChecked(data.has_variant)
                    setIsHasDetails(data.product_details)
                    setRelatedProducts(data.related_products || [])
                })
                .catch(error => {
                    console.error('Failed to fetch product:', error)
                    toast.error('Failed to fetch product details.')
                })
        }
    }, [id])

    const inputsHandler = e => {
        setInputField(prev => ({
            ...prev,
            [e.target.name]: e.target.value,
        }))
    }

    const handleSelectChange = selectedOption => {
        setInputField(prev => ({
            ...prev,
            category_id: selectedOption ? selectedOption.value : '',
        }))
    }

    const handleSelectBrand = selectedBrandOption => {
        setInputField(prev => ({
            ...prev,
            brand_id: selectedBrandOption ? selectedBrandOption.value : '',
        }))
    }
    const handleEditorChange = value => {
        setInputField(prev => ({
            ...prev,
            description: value,
        }))
    }

    // Related products functions
    const fetchAvailableProducts = async (searchQuery = '') => {
        if (!shop?.id) return

        setIsLoadingProducts(true)
        try {
            const response = await axios.get(
                `${baseUri}/api/products-for-related?shop_id=${shop?.id}&search=${searchQuery}&exclude_product_id=${id}`,
            )
            if (response.data && response.data.products) {
                setAvailableProducts(response.data.products)
            }
        } catch (error) {
            console.error('Error fetching products:', error)
            setAvailableProducts([])
        } finally {
            setIsLoadingProducts(false)
        }
    }

    const addRelatedProduct = product => {
        if (!relatedProducts.find(p => p.id === product.id)) {
            setRelatedProducts(prev => [...prev, product])
        }
    }

    const removeRelatedProduct = productId => {
        setRelatedProducts(prev => prev.filter(p => p.id !== productId))
    }

    // Debounced search effect
    useEffect(() => {
        if (searchTerm.trim().length >= 1) {
            setHasSearched(true)
            const timeoutId = setTimeout(() => {
                fetchAvailableProducts(searchTerm)
            }, 300) // 300ms delay

            return () => clearTimeout(timeoutId)
        } else if (hasSearched) {
            setAvailableProducts([])
        }
    }, [searchTerm, shop?.id, id])

    const filteredProducts = availableProducts

    const handleUpdateProduct = e => {
        e.preventDefault()
        setErrors({})
        setLoading(true)
        setProgress(0)
        const requiredFields = [
            'user_id',
            'shop_id',
            'name',
            'category_id',
            'current_price',
            'quantity',
            'description',
        ]

        for (const field of requiredFields) {
            if (!inputField[field]) {
                toast.error(`Please fill the ${field} field.`, {
                    duration: 4000,
                    position: 'top-right',
                })
                setLoading(false)
                return
            }
        }
        const formData = new FormData()

        for (const key in inputField) {
            if (inputField[key] !== '' && inputField[key] !== null) {
                formData.append(key, inputField[key])
            }
        }

        if (Array.isArray(productColor) && productColor.length > 0) {
            productColor.forEach((color, index) => {
                formData.append(`product_colors[${index}][color]`, color.color)
                formData.append(
                    `product_colors[${index}][quantity]`,
                    color.quantity,
                )
                formData.append(`product_colors[${index}][price]`, color.price)
            })
        } else {
            formData.append('product_colors', '')
        }

        if (Array.isArray(productSize) && productSize.length > 0) {
            productSize.forEach((size, index) => {
                formData.append(`product_sizes[${index}][size]`, size.size)
                formData.append(
                    `product_sizes[${index}][quantity]`,
                    size.quantity,
                )
                formData.append(`product_sizes[${index}][price]`, size.price)
            })
        } else {
            formData.append('product_sizes', '')
        }

        fields.forEach((field, index) => {
            if (field.detail_type && field.detail_description) {
                formData.append(
                    `product_details[${index}][detail_type]`,
                    field.detail_type,
                )
                formData.append(
                    `product_details[${index}][detail_description]`,
                    field.detail_description,
                )
            }
        })

        variantForms.forEach((variant, index) => {
            if (variant.option && variant.cost) {
                formData.append(
                    `product_variant[${index}][option]`,
                    variant.option,
                )
                formData.append(`product_variant[${index}][cost]`, variant.cost)
            }
        })

        images.forEach((image, index) => {
            formData.append(`images[${index}]`, image)
        })

        if (videoLink) {
            formData.append('video', videoLink)
        }
        if (thumbnailUrl) {
            formData.append('thumbnail', thumbnailUrl)
        }

        // Handle removed images
        if (removedImages.length > 0) {
            removedImages.forEach((image, index) => {
                // Ensure image.id exists before appending it
                if (image.id) {
                    formData.append(`removed_images[${index}]`, image.id)
                }
            })
        }

        // Handle related products
        relatedProducts.forEach((product, index) => {
            formData.append(`related_products[${index}]`, product.id)
        })
        axios
            .post(`${baseUri}/api/products/${id}`, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },

                onUploadProgress: progressEvent => {
                    const percentCompleted = Math.round(
                        (progressEvent.loaded * 100) / progressEvent.total,
                    )
                    setProgress(percentCompleted)
                },
            })
            .then(res => {
                setLoading(false)
                setProgress(0)
                if (res.data.status === 200) {
                    toast.success('Product update successfully!', {
                        duration: 4000,
                        position: 'top-right',
                    })
                    router.push('/productShop')
                } else {
                    toast.error('Failed to update the product.', {
                        duration: 4000,
                        position: 'top-right',
                    })
                }
            })
            .catch(error => {
                setLoading(false)
                setProgress(0)
                toast.error('An error occurred while updating the product.', {
                    duration: 4000,
                    position: 'top-right',
                })
            })
    }

    if (!shop || !user) return <p>Loading...</p>

    return (
        <>
            <Head>
                <title>
                    Update Product - Edit Product Details in Your BuyTiq Store
                </title>
                <meta property="og:site_name" content="BuyTiq" />
                <meta
                    name="google-site-verification"
                    content="WjLWyjryf6y_7lzImaVsvu4CF7xc-qDidzIKD47dmVo"
                />
                <meta property="og:type" content="website" />
                <meta
                    property="og:url"
                    content={`https://www.buytiq.com/product/update/${id}`}
                />
                <link
                    rel="canonical"
                    content={`https://www.buytiq.com/product/update/${id}`}
                />
                <meta
                    name="description"
                    content="Update and manage your product details on BuyTiq. Modify product descriptions, prices, images, and more to keep your store’s inventory up to date and accurate."
                />
                <meta
                    property="og:description"
                    content="Update and manage your product details on BuyTiq. Modify product descriptions, prices, images, and more to keep your store’s inventory up to date and accurate."
                />
                <meta
                    property="og:title"
                    content=" Update Product - Edit Product Details in Your BuyTiq Store"
                />
                <meta property="og:image" content="/assets/img/meta/1.jpg" />
                <meta property="image" content="/assets/img/meta/1.jpg" />
                <meta
                    name="keywords"
                    content="update product, edit product, BuyTiq product update, modify product, product management, product details, update product information, online store product edit"
                />
                <meta name="robots" content="index, follow" />
                <link rel="icon" type="image/png" href="/favicon.png" />
            </Head>
            <div className="dashboard-content-wrapper">
                <form onSubmit={handleUpdateProduct}>
                    <h2 className="dasbhoard-header-title pb-3">
                        Edit Product
                    </h2>
                    <div className="row new-product-reverce-mobile">
                        <div className="col-md-8">
                            <div className="form-input-wrapper">
                                <div className="form-input-header d-flex align-items-center justify-content-between gap-3">
                                    <h2>Product Info</h2>
                                </div>
                                <div className="form-input-body">
                                    <ProductInfo
                                        inputField={inputField}
                                        inputsHandler={inputsHandler}
                                        handleSelectChange={handleSelectChange}
                                        handleEditorChange={handleEditorChange}
                                        productColor={productColor}
                                        setProductColor={setProductColor}
                                        productSize={productSize}
                                        setProductSize={setProductSize}
                                        handleSelectBrand={handleSelectBrand}
                                    />
                                    <ProductStatus
                                        isProductStatus={isProductStatus}
                                        setIsProductStatus={setIsProductStatus}
                                        fields={fields}
                                        setFields={setFields}
                                        isHasDetails={isHasDetails}
                                        setIsHasDetails={setIsHasDetails}
                                    />

                                    {/* Product Details Section */}
                                    <div className="form-input-wrapper mt-4">
                                        <div className="form-input-header">
                                            <h2>Product Delivery Area </h2>
                                        </div>
                                        <div className="form-input-body">
                                            <div className="row">
                                                <div className="col-lg-6 col-md-6">
                                                    <div className="form-input-item">
                                                        <label className="form-label">
                                                            Order Return Time
                                                        </label>
                                                        <input
                                                            type="text"
                                                            name="order_return_time"
                                                            value={
                                                                inputField.order_return_time
                                                            }
                                                            onChange={
                                                                inputsHandler
                                                            }
                                                            placeholder="e.g., 7 days, 30 days, No return"
                                                        />
                                                    </div>
                                                </div>
                                                <div className="col-lg-6 col-md-6">
                                                    <div className="form-input-item">
                                                        <label className="form-label">
                                                            WhatsApp Order
                                                            Number
                                                        </label>
                                                        <input
                                                            type="text"
                                                            name="whatsapp_order"
                                                            value={
                                                                inputField.whatsapp_order
                                                            }
                                                            onChange={
                                                                inputsHandler
                                                            }
                                                            placeholder="e.g., +8801234567890"
                                                        />
                                                    </div>
                                                </div>
                                                <div className="col-lg-6 col-md-6">
                                                    <div className="form-input-item">
                                                        <label className="form-label">
                                                            Delivery Time
                                                        </label>
                                                        <input
                                                            type="text"
                                                            name="delivery_time"
                                                            value={
                                                                inputField.delivery_time
                                                            }
                                                            onChange={
                                                                inputsHandler
                                                            }
                                                            placeholder="e.g., 3-5 days, Same day, 1 week"
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Related Products Section */}
                                    <div className="form-input-wrapper mt-4">
                                        <div className="form-input-header">
                                            <h2>Related Products</h2>
                                        </div>
                                        <div className="form-input-body">
                                            <div className="form-group mb-3">
                                                <label className="form-label fw-bold">
                                                    <FaSearch
                                                        style={{
                                                            marginRight: '5px',
                                                            color: '#7922e6',
                                                        }}
                                                    />
                                                    Search and Add Related
                                                    Products
                                                </label>
                                                <div className="position-relative form-input-item">
                                                    <input
                                                        type="text"
                                                        placeholder="Type at least 1 character to search products..."
                                                        value={searchTerm}
                                                        onChange={e =>
                                                            setSearchTerm(
                                                                e.target.value,
                                                            )
                                                        }
                                                        style={{
                                                            borderRadius: '4px',
                                                            border:
                                                                '1px solid #e9ecef',
                                                            fontSize: '14px',
                                                            transition:
                                                                'all 0.3s ease',
                                                            boxShadow: 'none',
                                                        }}
                                                        onFocus={e => {
                                                            e.target.style.borderColor =
                                                                '#7922e6'
                                                        }}
                                                    />
                                                    {searchTerm && (
                                                        <small
                                                            className="text-muted position-absolute"
                                                            style={{
                                                                right: '15px',
                                                                top: '50%',
                                                                transform:
                                                                    'translateY(-50%)',
                                                                fontSize:
                                                                    '11px',
                                                            }}>
                                                            {searchTerm.length}
                                                            /1+
                                                        </small>
                                                    )}
                                                    <i
                                                        className="fas fa-search position-absolute"
                                                        style={{
                                                            left: '15px',
                                                            top: '50%',
                                                            transform:
                                                                'translateY(-50%)',
                                                            color: '#6c757d',
                                                        }}></i>
                                                </div>

                                                {/* Help Text */}
                                                <small className="text-muted d-block mt-1 text-start">
                                                    <FaInfoCircle
                                                        style={{
                                                            marginRight: '5px',
                                                            color: '#7922e6',
                                                        }}
                                                    />
                                                    Type at least 1 character to
                                                    search products. Only 20
                                                    most relevant results will
                                                    be shown.
                                                </small>

                                                {/* Search Results */}
                                                {searchTerm &&
                                                    searchTerm.trim().length >=
                                                        1 && (
                                                        <div
                                                            className="search-results mt-3"
                                                            style={{
                                                                maxHeight:
                                                                    '350px',
                                                                overflowY:
                                                                    'auto',
                                                                border:
                                                                    '2px solid #e9ecef',
                                                                borderRadius:
                                                                    '15px',
                                                                padding: '15px',
                                                                backgroundColor:
                                                                    '#f8f9fa',
                                                                boxShadow:
                                                                    '0 2px 10px rgba(0,0,0,0.1)',
                                                            }}>
                                                            {isLoadingProducts ? (
                                                                <div className="text-center p-4">
                                                                    <div
                                                                        className="spinner-border text-primary"
                                                                        role="status">
                                                                        <span className="visually-hidden">
                                                                            Loading...
                                                                        </span>
                                                                    </div>
                                                                    <p className="mt-2 text-muted">
                                                                        Searching
                                                                        products...
                                                                    </p>
                                                                </div>
                                                            ) : filteredProducts.length >
                                                              0 ? (
                                                                <div className="row g-2">
                                                                    {filteredProducts.map(
                                                                        product => (
                                                                            <div
                                                                                key={
                                                                                    product.id
                                                                                }
                                                                                className="col-md-6 col-lg-4">
                                                                                <div
                                                                                    className="card h-100 border-0 shadow-sm"
                                                                                    style={{
                                                                                        borderRadius:
                                                                                            '15px',
                                                                                        transition:
                                                                                            'all 0.3s ease',
                                                                                        cursor:
                                                                                            'pointer',
                                                                                    }}
                                                                                    onMouseEnter={e => {
                                                                                        e.currentTarget.style.transform =
                                                                                            'translateY(-5px)'
                                                                                        e.currentTarget.style.boxShadow =
                                                                                            '0 8px 25px rgba(0,0,0,0.15)'
                                                                                    }}
                                                                                    onMouseLeave={e => {
                                                                                        e.currentTarget.style.transform =
                                                                                            'translateY(0)'
                                                                                        e.currentTarget.style.boxShadow =
                                                                                            '0 2px 10px rgba(0,0,0,0.1)'
                                                                                    }}>
                                                                                    <div className="card-body p-3">
                                                                                        <div className="d-flex align-items-center flex-column gap-2 mb-2">
                                                                                            <div>
                                                                                                {product.images &&
                                                                                                product
                                                                                                    .images
                                                                                                    .length >
                                                                                                    0 ? (
                                                                                                    <img
                                                                                                        src={`${baseUri}/${product.images[0].image_path}`}
                                                                                                        alt={
                                                                                                            product.name
                                                                                                        }
                                                                                                        style={{
                                                                                                            width:
                                                                                                                '100%',

                                                                                                            objectFit:
                                                                                                                'cover',
                                                                                                            border:
                                                                                                                '1px solid #f8f9fa',
                                                                                                        }}
                                                                                                    />
                                                                                                ) : (
                                                                                                    <div
                                                                                                        className="rounded-circle d-flex align-items-center justify-content-center bg-light"
                                                                                                        style={{
                                                                                                            width:
                                                                                                                '100%',
                                                                                                            height:
                                                                                                                '100%',
                                                                                                            border:
                                                                                                                '2px solid #f8f9fa',
                                                                                                        }}></div>
                                                                                                )}
                                                                                            </div>
                                                                                            <div className="flex-grow-1">
                                                                                                <h6
                                                                                                    className="mb-1 "
                                                                                                    style={{
                                                                                                        fontSize:
                                                                                                            '14px',
                                                                                                        fontWeight:
                                                                                                            '600',
                                                                                                    }}>
                                                                                                    {product
                                                                                                        .name
                                                                                                        .length >
                                                                                                    25
                                                                                                        ? product.name.substring(
                                                                                                              0,
                                                                                                              25,
                                                                                                          ) +
                                                                                                          '...'
                                                                                                        : product.name}
                                                                                                </h6>
                                                                                                <small className="text-success fw-bold">
                                                                                                    $
                                                                                                    {
                                                                                                        product.current_price
                                                                                                    }
                                                                                                </small>
                                                                                            </div>
                                                                                        </div>
                                                                                        <button
                                                                                            type="button"
                                                                                            className="btn btn-sm text-white w-100"
                                                                                            style={{
                                                                                                borderRadius:
                                                                                                    '20px',
                                                                                                fontSize:
                                                                                                    '12px',
                                                                                                background:
                                                                                                    'var(--main-color)',
                                                                                            }}
                                                                                            onClick={() =>
                                                                                                addRelatedProduct(
                                                                                                    product,
                                                                                                )
                                                                                            }>
                                                                                            <FaPlus />{' '}
                                                                                            Add
                                                                                            Product
                                                                                        </button>
                                                                                    </div>
                                                                                </div>
                                                                            </div>
                                                                        ),
                                                                    )}
                                                                </div>
                                                            ) : (
                                                                <div className="text-center p-4 text-muted">
                                                                    <FaSearch
                                                                        style={{
                                                                            fontSize:
                                                                                '24px',
                                                                            color:
                                                                                '#7922e6',
                                                                        }}
                                                                    />
                                                                    <p className="mb-1">
                                                                        No
                                                                        products
                                                                        found
                                                                        for "
                                                                        {
                                                                            searchTerm
                                                                        }
                                                                        "
                                                                    </p>
                                                                    <small>
                                                                        Try a
                                                                        different
                                                                        search
                                                                        term
                                                                    </small>
                                                                </div>
                                                            )}
                                                        </div>
                                                    )}

                                                {/* Selected Related Products */}
                                                {relatedProducts.length > 0 && (
                                                    <div className="selected-products mt-4">
                                                        <h6 className="mb-3">
                                                            <FaCheckCircle
                                                                style={{
                                                                    marginRight:
                                                                        '5px',
                                                                    color:
                                                                        '#7922e6',
                                                                }}
                                                            />
                                                            Selected Related
                                                            Products (
                                                            {
                                                                relatedProducts.length
                                                            }
                                                            )
                                                        </h6>
                                                        <div className="row g-3">
                                                            {relatedProducts.map(
                                                                product => (
                                                                    <div
                                                                        key={
                                                                            product.id
                                                                        }
                                                                        className="col-md-6 col-lg-4">
                                                                        <div
                                                                            className="card border-success h-100"
                                                                            style={{
                                                                                borderRadius:
                                                                                    '10px',
                                                                                borderWidth:
                                                                                    '1px',
                                                                                transition:
                                                                                    'all 0.3s ease',
                                                                            }}
                                                                            onMouseEnter={e => {
                                                                                e.currentTarget.style.transform =
                                                                                    'translateY(-3px)'
                                                                                e.currentTarget.style.boxShadow =
                                                                                    '0 6px 20px rgba(40, 167, 69, 0.2)'
                                                                            }}
                                                                            onMouseLeave={e => {
                                                                                e.currentTarget.style.transform =
                                                                                    'translateY(0)'
                                                                                e.currentTarget.style.boxShadow =
                                                                                    'none'
                                                                            }}>
                                                                            <div className="card-body p-3">
                                                                                <div className="d-flex align-items-center flex-column gap-2 mb-3">
                                                                                    <div className="me-3">
                                                                                        {product.images &&
                                                                                        product
                                                                                            .images
                                                                                            .length >
                                                                                            0 ? (
                                                                                            <img
                                                                                                src={`${baseUri}/${product.images[0].image_path}`}
                                                                                                alt={
                                                                                                    product.name
                                                                                                }
                                                                                                style={{
                                                                                                    width:
                                                                                                        '100%',

                                                                                                    objectFit:
                                                                                                        'cover',
                                                                                                }}
                                                                                            />
                                                                                        ) : (
                                                                                            <div
                                                                                                className="rounded-circle d-flex align-items-center justify-content-center bg-success bg-opacity-10"
                                                                                                style={{
                                                                                                    width:
                                                                                                        '60px',
                                                                                                    height:
                                                                                                        '60px',
                                                                                                    border:
                                                                                                        '3px solid #28a745',
                                                                                                }}>
                                                                                                <i className="fas fa-image text-success"></i>
                                                                                            </div>
                                                                                        )}
                                                                                    </div>
                                                                                    <div className="flex-grow-1">
                                                                                        <h6
                                                                                            className="mb-1 text-truncate"
                                                                                            style={{
                                                                                                fontSize:
                                                                                                    '14px',
                                                                                                fontWeight:
                                                                                                    '600',
                                                                                            }}>
                                                                                            {product
                                                                                                .name
                                                                                                .length >
                                                                                            25
                                                                                                ? product.name.substring(
                                                                                                      0,
                                                                                                      25,
                                                                                                  ) +
                                                                                                  '...'
                                                                                                : product.name}
                                                                                        </h6>
                                                                                        <small className="text-success fw-bold">
                                                                                            $
                                                                                            {
                                                                                                product.current_price
                                                                                            }
                                                                                        </small>
                                                                                    </div>
                                                                                </div>
                                                                                <button
                                                                                    type="button"
                                                                                    className="btn btn-sm btn-outline-danger w-100"
                                                                                    style={{
                                                                                        borderRadius:
                                                                                            '20px',
                                                                                        fontSize:
                                                                                            '12px',
                                                                                    }}
                                                                                    onClick={() =>
                                                                                        removeRelatedProduct(
                                                                                            product.id,
                                                                                        )
                                                                                    }>
                                                                                    <FaTrash />{' '}
                                                                                    Remove
                                                                                </button>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                ),
                                                            )}
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    {/* <ProductVariant
                                        inputField={inputField}
                                        isChecked={isChecked}
                                        setIsChecked={setIsChecked}
                                        variantForms={variantForms}
                                        setVariantForms={setVariantForms}
                                    /> */}

                                    <button
                                        type="submit"
                                        className="custom-btn-alt mt-4 w-100"
                                        disabled={loading}>
                                        <span>
                                            <IoMdSave />
                                        </span>
                                        {loading
                                            ? ` Creating Product... ${progress}%`
                                            : ' Update Product'}
                                    </button>
                                </div>
                            </div>
                        </div>
                        <ImageAndVideo
                            images={images}
                            setImages={setImages}
                            videoLink={videoLink}
                            setVideoLink={setVideoLink}
                            thumbnailUrl={thumbnailUrl}
                            setThumbnailUrl={setThumbnailUrl}
                            removedImages={removedImages}
                            setRemovedImages={setRemovedImages}
                        />
                    </div>
                </form>
            </div>
        </>
    )
}

EditProductShopPage.layout = DashboardLayout
export default EditProductShopPage
