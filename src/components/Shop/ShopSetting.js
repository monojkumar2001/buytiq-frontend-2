import React, { useState } from 'react'
import toast from 'react-hot-toast'
import axios from '@/lib/axios'

const ShopSetting = ({ shopSetting = {} }) => {
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL

    const [inputField, setInputField] = useState({
        vat_tax: shopSetting.vat_tax || '',
        payment_message: shopSetting.payment_message || '',
    })

    const [isStockQuantityChecked, setIsStockQuantityChecked] = useState(
        shopSetting.stock_management || false,
    )
    const [isProductSoldCountChecked, setIsProductSoldCountChecked] = useState(
        shopSetting.show_product_sold_count || false,
    )

    const [loading, setLoading] = useState(false) // Loading State

    const handleStockQuantityToggle = () => {
        setIsStockQuantityChecked(!isStockQuantityChecked)
    }

    const handleProductSoldCountToggle = () => {
        setIsProductSoldCountChecked(!isProductSoldCountChecked)
    }

    const inputsHandler = e => {
        setInputField({
            ...inputField,
            [e.target.name]: e.target.value,
        })
    }

    const allInfoSubmit = async e => {
        e.preventDefault()
        setLoading(true) // Start Loading

        const formData = new FormData()
        formData.append('vat_tax', inputField.vat_tax)
        formData.append('payment_message', inputField.payment_message)
        formData.append('stock_management', isStockQuantityChecked ? 1 : 0)
        formData.append(
            'show_product_sold_count',
            isProductSoldCountChecked ? 1 : 0,
        )

        try {
            const res = await axios.post(
                `${baseUri}/api/update-shop/${shopSetting.id}`,
                formData,
            )

            if (res.data.status === 200) {
                toast.success('Shop Settings Updated successfully!', {
                    duration: 4000,
                    position: 'top-right',
                })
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
            setLoading(false) // Stop Loading
        }
    }

    return (
        <div className="row mt-4">
            <div className="col-md-12">
                <form onSubmit={allInfoSubmit}>
                    <div className="form-input-wrapper">
                        <div className="form-input-header">
                            <h2>Shop Settings</h2>
                        </div>
                        <div className="form-input-body">
                            <div className="shop-item-list">
                                <div className="d-flex align-items-center pb-2 justify-content-between">
                                    <h3>Maintain Stock Quantity</h3>
                                    <div className="d-flex align-items-center gap-2">
                                        <span className="status-label">
                                            {isStockQuantityChecked
                                                ? '[Yes]'
                                                : '[No]'}
                                        </span>
                                        <label>
                                            <input
                                                type="checkbox"
                                                className="toggle-checkbox"
                                                checked={isStockQuantityChecked}
                                                onChange={
                                                    handleStockQuantityToggle
                                                }
                                            />
                                            <span className="toggle"></span>
                                        </label>
                                    </div>
                                </div>
                                <p>
                                    Enabling this option ensures that products
                                    with zero stock will be marked as "Out of
                                    Stock" on the website.
                                </p>
                            </div>
                            <div className="mb-3">
                                <div className="d-flex align-items-center pb-2 justify-content-between">
                                    <h3>Show Product Sold Count</h3>
                                    <div className="d-flex align-items-center gap-2">
                                        <span className="status-label">
                                            {isProductSoldCountChecked
                                                ? '[Yes]'
                                                : '[No]'}
                                        </span>
                                        <label>
                                            <input
                                                type="checkbox"
                                                className="toggle-checkbox"
                                                checked={
                                                    isProductSoldCountChecked
                                                }
                                                onChange={
                                                    handleProductSoldCountToggle
                                                }
                                            />
                                            <span className="toggle"></span>
                                        </label>
                                    </div>
                                </div>
                                <p>
                                    Enabling this option ensures that products
                                    will show sold count on your website.
                                </p>
                            </div>
                            <div className="row">
                                <div className="col-md-12">
                                    <div className="form-input-item">
                                        <label htmlFor="vat_tax">
                                            VAT / Tax Percentage
                                        </label>
                                        <input
                                            type="number"
                                            name="vat_tax"
                                            id="vat_tax"
                                            placeholder="Enter VAT/Tax Percentage"
                                            required
                                            value={inputField.vat_tax}
                                            onChange={inputsHandler}
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="row">
                                <div className="col-md-12">
                                    <div className="form-input-item">
                                        <label htmlFor="payment_message">
                                            Payment Process Message Note
                                        </label>
                                        <textarea
                                            name="payment_message"
                                            id="payment_message"
                                            cols="30"
                                            rows="5"
                                            value={inputField.payment_message}
                                            placeholder="Payment process message note"
                                            onChange={inputsHandler}
                                        />
                                    </div>
                                </div>
                            </div>
                            <button
                                type="submit"
                                className="custom-btn-alt"
                                disabled={loading}>
                                {loading
                                    ? 'Updating...'
                                    : 'Update Shop Settings'}
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default ShopSetting
