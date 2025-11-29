import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import DashboardLayout from '@/components/Layouts/DashboardLayout'
import { IoMdAdd } from 'react-icons/io'
import { useShop } from '@/hooks/ShopContext'
import 'react-quill/dist/quill.snow.css'
import ProductInfo from '../../../components/Product/ProductInfo'
import ProductStatus from '../../../components/Product/ProductStatus'
import ProductVariant from '../../../components/Product/ProductVariant'
import ImageAndVideo from '../../../components/Product/ImageAndVideo'
import { useAuth } from '@/hooks/auth'
import axios from '@/lib/axios'
import { useRouter } from 'next/router'
import Head from 'next/head'
import { BiError } from 'react-icons/bi'
import {
    FaCheckCircle,
    FaInfoCircle,
    FaPlus,
    FaSearch,
    FaTrash,
} from 'react-icons/fa'

const AddProductShopPage = () => {
    const { shop } = useShop()
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const { user } = useAuth({ middleware: 'auth' })
    const router = useRouter()
    // State for product status
    const [isProductStatus, setIsProductStatus] = useState(true)
    const [isHasDetails, setIsHasDetails] = useState(false)
    const [errors, setErrors] = useState({}) // ✅ Ensure errors is an empty object
    const [loading, setLoading] = useState(false) // ✅ Add loading state
    const [progress, setProgress] = useState(0) // ✅ Track upload progress

    const [fields, setFields] = useState([
        { detail_type: '', detail_description: '' },
    ])

    // State for variants
    const [isChecked, setIsChecked] = useState(false)
    const [variantForms, setVariantForms] = useState([])

    // State for images and video
    const [images, setImages] = useState([])
    const [videoLink, setVideoLink] = useState('')
    const [thumbnailUrl, setThumbnailUrl] = useState('')

    // State for colors and sizes from ProductInfo
    const [productColor, setProductColor] = useState([])
    const [productSize, setProductSize] = useState([])

    // State for related products
    const [relatedProducts, setRelatedProducts] = useState([])
    const [availableProducts, setAvailableProducts] = useState([])
    const [searchTerm, setSearchTerm] = useState('')
    const [isLoadingProducts, setIsLoadingProducts] = useState(false)
    const [hasSearched, setHasSearched] = useState(false)

    // Handlers for form inputs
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

    const handleSelectBrandChange = selectedOption => {
        setInputField(prev => ({
            ...prev,
            brand_id: selectedOption ? selectedOption.value : '',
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
                `${baseUri}/api/products-for-related?shop_id=${shop?.id}&search=${searchQuery}`,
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
    }, [searchTerm, shop?.id])

    const filteredProducts = availableProducts

    // State for all form fields
    const [inputField, setInputField] = useState({
        user_id: user?.id || '',
        shop_id: shop?.id || '',
        name: '',
        item_name: '',
        variant_name: '',
        category_id: '',
        sub_category_id: '',
        current_price: '',
        old_price: '',
        buy_price: '',
        quantity: '',
        warranty: '',
        description: '',
        video: '',
        status: isProductStatus,
        has_variant: isChecked,
        has_details: isHasDetails,
        sold_count: '0',
        product_code: '',
        // New fields
        order_return_time: '',
        whatsapp_order: '',
        delivery_time: '',
    })

    useEffect(() => {
        setInputField(prev => ({
            ...prev,
            user_id: user?.id || '',
            shop_id: shop?.id || '',
            status: isProductStatus,
            has_variant: isChecked,
            has_details: isHasDetails,
        }))
    }, [user, shop, isProductStatus, isChecked, isHasDetails])

    // Fetch available products for related products
    // No need to fetch all products on page load - using lazy loading instead

    const allInfoSubmit = async e => {
        e.preventDefault()
        setErrors({})
        setLoading(true)
        setProgress(0) // ✅ Progress reset to 0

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
            formData.append(key, inputField[key] || '')
        }

        productColor.forEach((color, index) => {
            if (color.color && color.price && color.quantity) {
                formData.append(`product_colors[${index}][color]`, color.color)
                formData.append(`product_colors[${index}][price]`, color.price)
                formData.append(
                    `product_colors[${index}][quantity]`,
                    color.quantity,
                )
            }
        })

        productSize.forEach((size, index) => {
            if (size.size && size.price && size.quantity) {
                formData.append(`product_sizes[${index}][size]`, size.size)
                formData.append(
                    `product_sizes[${index}][quantity]`,
                    size.quantity,
                )
                formData.append(`product_sizes[${index}][price]`, size.price)
            }
        })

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

        if (images.length > 0) {
            for (let i = 0; i < images.length; i++) {
                const file = await fetch(images[i])
                    .then(res => res.blob())
                    .then(
                        blob =>
                            new File([blob], `image_${i}.jpg`, {
                                type: 'image/jpeg',
                            }),
                    )

                formData.append(`images[${i}]`, file)
            }
        } else {
            toast.error('Please upload at least one image.')
            setLoading(false)
            return
        }

        if (videoLink) formData.append('video', videoLink)
        if (thumbnailUrl) formData.append('thumbnail', thumbnailUrl)

        // Add related products
        relatedProducts.forEach((product, index) => {
            formData.append(`related_products[${index}]`, product.id)
        })

        axios
            .post(`${baseUri}/api/product-create`, formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
                onUploadProgress: progressEvent => {
                    const percentCompleted = Math.round(
                        (progressEvent.loaded * 100) / progressEvent.total,
                    )
                    setProgress(percentCompleted) // ✅ Update progress bar
                },
            })
            .then(res => {
                setLoading(false)
                setProgress(0)
                if (res.data && res.data.status === 200) {
                    toast.success('Product added successfully!', {
                        duration: 4000,
                        position: 'top-right',
                    })
                    router.push('/productShop')
                } else if (
                    res.data &&
                    res.data.status === 422 &&
                    res.data.errors
                ) {
                    toast.error('Please fix the validation errors.', {
                        duration: 4000,
                        position: 'top-right',
                    })
                } else {
                    toast.error('Failed to add the product.', {
                        duration: 4000,
                        position: 'top-right',
                    })
                }
            })
            .catch(error => {
                setLoading(false)
                setProgress(0) // ✅ Reset progress on failure
                const status = error?.response?.status
                const backendMsg = error?.response?.data?.message
                const msg =
                    status === 403 && backendMsg
                        ? backendMsg
                        : backendMsg || 'Failed to add the product.'
                toast.error(msg, {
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
                    Create Product - Add New Products to Your BuyTiq Store
                </title>
                <meta property="og:site_name" content="BuyTiq" />
                <meta
                    name="google-site-verification"
                    content="WjLWyjryf6y_7lzImaVsvu4CF7xc-qDidzIKD47dmVo"
                />
                <meta property="og:type" content="website" />
                <meta
                    property="og:url"
                    content="https://www.buytiq.com/productShop/create"
                />
                <link
                    rel="canonical"
                    href="https://www.buytiq.com/productShop/create"
                />
                <meta
                    name="description"
                    content="Create and add new products to your BuyTiq store. Easily upload product details, images, pricing, and descriptions to grow your online store and attract more customers."
                />
                <meta
                    property="og:description"
                    content="Create and add new products to your BuyTiq store. Easily upload product details, images, pricing, and descriptions to grow your online store and attract more customers."
                />
                <meta
                    property="og:title"
                    content=" Create Product - Add New Products to Your BuyTiq Store"
                />
                <meta property="og:image" content="/assets/img/meta/1.jpg" />
                <meta property="image" content="/assets/img/meta/1.jpg" />
                <meta
                    name="keywords"
                    content="create product, add product, BuyTiq product, eCommerce product creation, add new product, product management, online store products, product listing, product upload"
                />
                <meta name="robots" content="index, follow" />
                <link rel="icon" type="image/png" href="/favicon.png" />
            </Head>
            <div className="dashboard-content-wrapper">
                <form onSubmit={allInfoSubmit}>
                    <h2 className="dasbhoard-header-title pb-3">
                        Add New Product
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
                                        handleSelectBrandChange={
                                            handleSelectBrandChange
                                        }
                                        handleEditorChange={handleEditorChange}
                                        productColor={productColor} // Pass the colors
                                        setProductColor={setProductColor} // Pass the setter
                                        productSize={productSize} // Pass the sizes
                                        setProductSize={setProductSize} // Pass the setter
                                        errors={errors}
                                    />
                                    <ProductStatus
                                        isProductStatus={isProductStatus}
                                        setIsProductStatus={setIsProductStatus}
                                        fields={fields}
                                        setFields={setFields}
                                        isHasDetails={isHasDetails}
                                        setIsHasDetails={setIsHasDetails}
                                    />

                                    {/* New Product Fields */}
                                    <div className="form-input-wrapper mt-4">
                                        <div className="form-input-header">
                                            <h2>Product Delivery Area </h2>
                                        </div>
                                        <div className="form-input-body">
                                            <div className="row">
                                                <div className="col-md-6">
                                                    <div className="form-input-item">
                                                        <label htmlFor="order_return_time">
                                                            Order Return Time
                                                        </label>
                                                        <input
                                                            type="text"
                                                            id="order_return_time"
                                                            name="order_return_time"
                                                            value={
                                                                inputField.order_return_time
                                                            }
                                                            onChange={
                                                                inputsHandler
                                                            }
                                                            placeholder="e.g., 7 days return policy, No return"
                                                        />
                                                        <small className="text-start">
                                                            Describe your return
                                                            policy
                                                        </small>
                                                    </div>
                                                </div>
                                                <div className="col-md-6">
                                                    <div className="form-input-item">
                                                        <label htmlFor="whatsapp_order">
                                                            WhatsApp Order
                                                            Number
                                                        </label>
                                                        <input
                                                            type="text"
                                                            id="whatsapp_order"
                                                            name="whatsapp_order"
                                                            value={
                                                                inputField.whatsapp_order
                                                            }
                                                            onChange={
                                                                inputsHandler
                                                            }
                                                            placeholder="e.g., +8801234567890"
                                                        />
                                                        <small className="form-text text-muted">
                                                            WhatsApp number for
                                                            ordering this
                                                            product
                                                        </small>
                                                    </div>
                                                </div>
                                                <div className="col-md-6">
                                                    <div className="form-input-item">
                                                        <label htmlFor="delivery_time">
                                                            Delivery Time
                                                        </label>
                                                        <input
                                                            type="text"
                                                            id="delivery_time"
                                                            name="delivery_time"
                                                            value={
                                                                inputField.delivery_time
                                                            }
                                                            onChange={
                                                                inputsHandler
                                                            }
                                                            placeholder="e.g., 3-5 business days, Same day"
                                                        />
                                                        <small className="text-start">
                                                            Expected delivery
                                                            time for this
                                                            product
                                                        </small>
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
                                                        }}
                                                        onFocus={e => {
                                                            e.target.style.borderColor =
                                                                '#7922e6'
                                                        }}
                                                        onBlur={e => {
                                                            e.target.style.borderColor =
                                                                '#e9ecef'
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

                                                                                                            border:
                                                                                                                '1px solid #f8f9fa',
                                                                                                        }}></div>
                                                                                                )}
                                                                                            </div>
                                                                                            <div className="flex-grow-1">
                                                                                                <h6
                                                                                                    className="mb-1"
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
                                                                                            className="btn btn-sm  text-white w-100"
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
                                                                                                        '2px solid #28a745',
                                                                                                }}>
                                                                                                <i className="fas fa-image text-success"></i>
                                                                                            </div>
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
                                        inputsHandler={inputsHandler}
                                        isChecked={isChecked}
                                        setIsChecked={setIsChecked}
                                        variantForms={variantForms}
                                        setVariantForms={setVariantForms}
                                    /> */}

                                    {user?.status == 2 ? (
                                        ''
                                    ) : (
                                        <button
                                            type="submit"
                                            className="custom-btn-alt mt-4 w-100"
                                            disabled={loading}>
                                            <span>
                                                <IoMdAdd />
                                            </span>
                                            {loading
                                                ? ` Creating Product... ${progress}%`
                                                : ' Add Product'}
                                        </button>
                                    )}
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
                        />
                    </div>
                </form>
            </div>
        </>
    )
}

AddProductShopPage.layout = DashboardLayout
export default AddProductShopPage
