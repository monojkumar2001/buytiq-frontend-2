import React, { useState } from 'react'
import LayoutModal from '../AllModel/LayoutModal'
import useSWR from 'swr'
import toast from 'react-hot-toast'
import { fetcher } from '@/lib/fetcher'
import { useRouter } from 'next/router'
import Link from 'next/link'
import { status } from 'nprogress'
import { RiCheckboxCircleLine } from 'react-icons/ri'

const UpdateSelectCouponProduct = ({
    closeModal,
    user,
    shop,
    baseUri,
    selectedProducts,
    setSelectedProducts,
    setStep,
}) => {
    const [searchQuery, setSearchQuery] = useState('')

    const { data: products = [], error } = useSWR(
        user && shop
            ? `${baseUri}/api/products?user_id=${user.id}&shop_id=${shop.id}`
            : null,
        fetcher,
    )

    const toggleProduct = product => {
        if (selectedProducts.includes(product.id)) {
            setSelectedProducts(
                selectedProducts.filter(id => id !== product.id),
            )
        } else {
            setSelectedProducts([...selectedProducts, product.id])
        }
    }

    console.log('selectedProducts:', selectedProducts)

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()),
    )

    return (
        <div className="custom-content-wrapper">
            <h4 className="custom-theme-title mt-2 coupon-theme-title text-start">
                Select Specific Product
            </h4>

            <div className="form-input-item mt-2">
                <input
                    type="text"
                    placeholder="Search Products"
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                />
            </div>

            <p>
                Showing results: {filteredProducts.length}/{products.length}
            </p>

            <div className="categories-select-items coupon-select-items">
                {filteredProducts.map(product => (
                    <div
                        key={product.id}
                        className={`category-select-item ${
                            selectedProducts.includes(product.id)
                                ? 'selected'
                                : ''
                        }`}
                        onClick={() => toggleProduct(product)}>
                        <div className="checkbox-select-icon">
                            {selectedProducts.includes(product.id) && (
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
        </div>
    )
}

export default UpdateSelectCouponProduct
