import React, { useState, useEffect } from 'react'
import { IoCloseSharp } from 'react-icons/io5'
import LayoutModal from '../AllModel/LayoutModal'
import useSWR from 'swr'
import toast from 'react-hot-toast'
import { fetcher } from '@/lib/fetcher'
import { RiCheckboxCircleLine } from 'react-icons/ri'

const TodaySell = ({ user, shop, baseUri }) => {
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [selectedProduct, setSelectedProduct] = useState([])
    const [searchQuery, setSearchQuery] = useState('')
    const [isSaving, setIsSaving] = useState(false)

    const openModal = () => setIsModalOpen(true)
    const closeModal = () => setIsModalOpen(false)

    // Fetch products dynamically
    const { data: products, error } = useSWR(
        user && shop
            ? `${baseUri}/api/products?user_id=${user.id}&shop_id=${shop.id}`
            : null,
        fetcher,
    )

    // Fetch previously selected products from backend
    const { data: selectedData, mutate: refreshSelectedProducts } = useSWR(
        user && shop
            ? `${baseUri}/api/get-today-sell-products?user_id=${user.id}&shop_id=${shop.id}`
            : null,
        fetcher,
    )

    useEffect(() => {
        if (selectedData?.products && Array.isArray(selectedData.products)) {
            setSelectedProduct(selectedData.products)
        }
    }, [selectedData])

    if (error) {
        toast.error('Failed to load products!', {
            duration: 3000,
            position: 'top-right',
        })
    }

    const toggleProduct = product => {
        if (selectedProduct.some(p => p.id === product.id)) {
            setSelectedProduct(selectedProduct.filter(p => p.id !== product.id))
        }else {
        setSelectedProduct([...selectedProduct, product])
    }
    }

    const handleRemoveProduct = async productId => {
        setSelectedProduct(selectedProduct.filter(p => p.id !== productId))

        try {
            const response = await fetch(
                `${baseUri}/api/delete-today-sell-product/${productId}`,
                {
                    method: 'DELETE',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        user_id: user?.id,
                        shop_id: shop?.id,
                    }),
                },
            )

            const result = await response.json()

            if (response.ok) {
                toast.success('Product removed successfully!', {
                    duration: 3000,
                    position: 'top-right',
                })
                refreshSelectedProducts() // Refresh selected products
            } else {
                toast.error('Failed to remove product.', {
                    duration: 3000,
                    position: 'top-right',
                })
            }
        } catch (error) {
            toast.error('Something went wrong. Please try again.', {
                duration: 3000,
                position: 'top-right',
            })
        }
    }

    const handleSaveProducts = async () => {
        if (selectedProduct.length < 6) {
            toast.error('Please select at least 6 products.', {
                duration: 3000,
                position: 'top-right',
            })
            return
        }

        setIsSaving(true)

        try {
            const response = await fetch(
                `${baseUri}/api/store-today-sell-products`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        user_id: user?.id,
                        shop_id: shop?.id,
                        products: selectedProduct.map(p => p.id),
                    }),
                },
            )

            const result = await response.json()

            if (response.ok) {
                toast.success('Today Sell saved successfully!', {
                    duration: 3000,
                    position: 'top-right',
                })
                refreshSelectedProducts()
                closeModal()
            } else {
                toast.error('Failed to save products.', {
                    duration: 3000,
                    position: 'top-right',
                })
            }
        } catch (error) {
            toast.error('Something went wrong. Please try again.', {
                duration: 3000,
                position: 'top-right',
            })
        } finally {
            setIsSaving(false)
        }
    }

    // Filter products based on search query
    const filteredProduct = products?.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()),
    )


    return (
        <>
            <div className="custom-element-item">
                <div className="custom-element-header">
                    <div className="custom-element-title">
                        <h3>Today Sell</h3>
                        <p>
                            Select at least 6 products (more is better) for
                            better visual impact.
                        </p>
                    </div>
                    <button className="custom-btn-alt" onClick={openModal}>
                        <span>
                            Select Products 
                        </span>
                    </button>
                </div>

                {/* Selected Products Display */}
                <div className="custom-element-content ">
                    {selectedProduct.length === 0 ? (
                        <p>*** No items selected ***</p>
                    ) : (
                        <div className="selected-categories">
                            {selectedProduct.map(product => (
                                <div
                                    key={product.id}
                                    className="selected-category">
                                    {product.image ? (
                                        <img
                                            src={product.image}
                                            alt={product.name}
                                        />
                                    ) : (
                                        <div className="skeleton-image"></div>
                                    )}
                                    <span className="dynamic-product-title">
                                        {product.name}
                                    </span>
                                    <button
                                        onClick={() =>
                                            handleRemoveProduct(product.id)
                                        }
                                        className="uploaded-image-remove ploaded-cat-remove">
                                        <IoCloseSharp />
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Modal for selecting products */}
                <LayoutModal isOpen={isModalOpen} onClose={closeModal}>
                    <div className="custom-content-wrapper">
                        <form onSubmit={e => e.preventDefault()}>
                            <h4 className="custom-theme-title">
                                Select Today Sell Products
                            </h4>

                            {/* Search Input */}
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
                                Showing results:{' '}
                                {filteredProduct ? filteredProduct.length : 0}/
                                {products ? products.length : 0}
                            </p>

                            {/* Product Selection */}
                            {/* Product Selection */}
                            <div className="categories-select-items">
                                {(filteredProduct || []).map((
                                    product, // Default to an empty array if filteredProduct is undefined or null
                                ) => (
                                    <div
                                        key={product.id}
                                        className={`category-select-item ${
                                            selectedProduct.some(
                                                cat => cat.id === product.id,
                                            )
                                                ? 'selected'
                                                : ''
                                        }`}
                                        onClick={() => toggleProduct(product)}>
                                                <div className="checkbox-select-icon">
                                                                                            {selectedProduct.some(
                                                                                                prod => prod.id === product.id,
                                                                                            ) && <RiCheckboxCircleLine />}
                                                                                     
                                                                                    </div>
                                        <img
                                            src={
                                                product.images.length > 0
                                                    ? `${baseUri}/${product.images[0].image_path}`
                                                    : '/images/product-img-placeholder.jpg'
                                            }
                                            alt={product.name}
                                        />
                                        <h4>{product.name}</h4>
                                    </div>
                                ))}
                            </div>

                            {/* Modal Buttons */}
                            <div className="model-btn-items">
                                <button
                                    className="custom-btn-alt"
                                    type="button"
                                    onClick={handleSaveProducts}
                                    disabled={isSaving}>
                                    {isSaving ? 'Saving...' : 'Save & Close'}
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
                </LayoutModal>
            </div>
        </>
    )
}

export default TodaySell
