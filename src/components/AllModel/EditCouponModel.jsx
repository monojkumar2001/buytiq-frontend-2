import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import axios from 'axios'
import { mutate } from 'swr'
import { FaRegEdit } from 'react-icons/fa'
import { LuImagePlus } from 'react-icons/lu'
import { IoCloseSharp } from 'react-icons/io5'
import Select from 'react-select'
import LayoutModal from './LayoutModal'
import { useShop } from '@/hooks/ShopContext'
import { useAuth } from '@/hooks/auth'
import SelectCouponProduct from '../Coupon/SelectCouponProduct'
import UpdateSelectCouponProduct from '../Coupon/UpdateSelectCouponProduct'

const EditCouponModel = ({ couponId, closeModal }) => {
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const { shop } = useShop()
    const { user } = useAuth({ middleware: 'auth' })
    const [step, setStep] = useState(1)
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [errors, setErrors] = useState({})
    const [preview, setPreview] = useState('')
    const [selectedFile, setSelectedFile] = useState(null)
    const [isCouponStatus, setIsCouponStatus] = useState(false)
    const [loading, setLoading] = useState(false)
    const [progress, setProgress] = useState(0)

    // ✅ FIX 1: State for input fields
    const [inputField, setInputField] = useState({
        user_id: user?.id || '',
        shop_id: shop?.id || '',
        name: '',
        code: '',
        discount_type: '',
        discount_value: '',
        min_amount: '',
        usage_limit: '',
        start_date: '',
        end_date: '',
        coupon_type: '',
        product_ids: [],
    })

    // Fetch and populate coupon data
    useEffect(() => {
        if (couponId) {
            axios
                .get(`${baseUri}/api/coupons/${couponId}`)
                .then(response => {
                    const fetchedCoupon = response.data.coupon
                    setIsCouponStatus(fetchedCoupon.status === 1)

                    // ✅ FIX 2: Populate input fields
                    setInputField({
                        name: fetchedCoupon.name || '',
                        code: fetchedCoupon.code || '',
                        discount_type: fetchedCoupon.discount_type || '',
                        discount_value: fetchedCoupon.discount_value || '',
                        min_amount: fetchedCoupon.min_amount || '',
                        usage_limit: fetchedCoupon.usage_limit || '',
                        start_date: fetchedCoupon.start_date
                            ? fetchedCoupon.start_date.replace(' ', 'T')
                            : '',
                        end_date: fetchedCoupon.end_date
                            ? fetchedCoupon.end_date.replace(' ', 'T')
                            : '',
                        coupon_type: fetchedCoupon.coupon_type || '', // ✅ এটা add করতে হবে
                        product_ids:
                            fetchedCoupon.products?.map(p => p.id) || [],
                    })

                    if (fetchedCoupon.image) {
                        setPreview(`${baseUri}/${fetchedCoupon.image}`)
                    }
                })
                .catch(error => {
                    console.error('Error fetching coupon:', error)
                })
        }
    }, [couponId])
    const openModal = () => setIsModalOpen(true)
    const closesModal = () => setIsModalOpen(false)
    const discountOptions = [
        { value: 'percentage', label: 'Percentage' },
        { value: 'fixed', label: 'Fixed Amount' },
    ]
    const SelectProductOptions = [
        { value: 'all_products', label: 'All Products' },
        { value: 'single_product', label: 'Specific Product(s)' },
    ]
    const handleCouponTypeChange = option => {
        setInputField(prev => ({
            ...prev,
            coupon_type: option ? option.value : '',
            product_ids:
                option?.value === 'single_product' ? prev.product_ids : [],
        }))
        setErrors(prev => ({ ...prev, coupon_type: null }))
    }

    console.log('Selected Coupon Type:', inputField.product_ids)

    const handleCouponStatus = () => {
        setIsCouponStatus(prev => !prev)
    }

    const inputsHandler = e => {
        const { name, value } = e.target
        setInputField(prev => ({ ...prev, [name]: value }))
        setErrors(prev => ({ ...prev, [name]: null }))
    }

    const handleImageChange = e => {
        const file = e.target.files[0]
        if (file) {
            setSelectedFile(file)
            setPreview(URL.createObjectURL(file))
            setErrors(prev => ({ ...prev, image: null }))
        }
    }

    const handleDiscountTypeChange = option => {
        setInputField(prev => ({
            ...prev,
            discount_type: option ? option.value : '',
        }))
        setErrors(prev => ({ ...prev, discount_type: null }))
    }

    const allInfoSubmit = async e => {
        e.preventDefault()
        setLoading(true)
        setProgress(0)

        try {
            const formData = new FormData()
            formData.append('name', inputField.name)
            formData.append('code', inputField.code)
            formData.append('discount_type', inputField.discount_type)
            formData.append('discount_value', inputField.discount_value)
            formData.append('min_amount', inputField.min_amount)
            formData.append('usage_limit', inputField.usage_limit)
            formData.append('start_date', inputField.start_date)
            formData.append('end_date', inputField.end_date)
            formData.append('user_id', user.id)
            formData.append('shop_id', shop.id)
            formData.append('status', isCouponStatus ? 1 : 0)
            formData.append('coupon_type', inputField.coupon_type)
            if (
                inputField.coupon_type === 'single_product' &&
                inputField.product_ids?.length
            ) {
                inputField.product_ids.forEach(id => {
                    formData.append('product_ids[]', id)
                })
            }
            if (selectedFile) {
                formData.append('image', selectedFile)
            }
            const response = await axios.post(
                `${baseUri}/api/coupons/${couponId}`,
                formData,
                {
                    headers: { 'Content-Type': 'multipart/form-data' },
                    onUploadProgress: progressEvent => {
                        if (progressEvent.total) {
                            setProgress(
                                Math.round(
                                    (progressEvent.loaded * 100) /
                                        progressEvent.total,
                                ),
                            )
                        }
                    },
                },
            )

            if (response.data.success || response.data.status === 200) {
                toast.success('Coupon updated successfully!', {
                    duration: 4000,
                    position: 'top-right',
                })
                setIsModalOpen(false)
                closeModal()
                mutate(`${baseUri}/api/coupons?user_id=${user.id}`)
            } else {
                toast.error(
                    response.data.message || 'Failed to update coupon.',
                    { duration: 4000, position: 'top-right' },
                )
            }
        } catch (error) {
            if (error.response?.status === 422) {
                setErrors(error.response.data.errors || {})
            } else {
                toast.error(
                    error.response?.data?.message || 'An error occurred.',
                    { duration: 4000, position: 'top-right' },
                )
            }
        } finally {
            setLoading(false)
        }
    }

    return (
        <>
            <div className="category-item-lefts" onClick={openModal}>
                <button className="category-edit-btn">
                    <FaRegEdit />
                </button>
            </div>
            <LayoutModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}>
                <div className="custom-content-wrapper custom-coupon-wrapper">
                    <form onSubmit={allInfoSubmit}>
                        <h1 className="custom-theme-title">
                            Update New Coupon
                        </h1>
                        {step === 1 && (
                            <div className="row mt-4">
                                <div className="col-lg-12">
                                    <div className="form-input-item">
                                        <label>
                                            Select Coupon Type
                                            <span className="text-danger">
                                                {' '}
                                                *
                                            </span>
                                        </label>
                                        <Select
                                            classNamePrefix="custom-select"
                                            options={SelectProductOptions}
                                            placeholder="Select Coupon Type"
                                            isClearable
                                            value={SelectProductOptions.find(
                                                opt =>
                                                    opt.value ===
                                                    inputField.coupon_type,
                                            )}
                                            onChange={handleCouponTypeChange} // <-- আগে ভুল ছিল
                                        />
                                        {errors.coupon_type && (
                                            <small className="text-danger">
                                                {errors.coupon_type[0]}
                                            </small>
                                        )}
                                    </div>
                                </div>

                                {inputField.coupon_type ===
                                    'single_product' && (
                                    <UpdateSelectCouponProduct
                                        closeModal={closeModal}
                                        user={user}
                                        shop={shop}
                                        setStep={setStep}
                                        baseUri={baseUri}
                                        selectedProducts={
                                            inputField.product_ids
                                        }
                                        setSelectedProducts={ids =>
                                            setInputField(prev => ({
                                                ...prev,
                                                product_ids: ids,
                                            }))
                                        }
                                    />
                                )}
                                <div className="model-btn-items mt-4">
                                    <button
                                        className="custom-btn-alt"
                                        onClick={() => setStep(2)}
                                        type="button">
                                        Save & Continue
                                    </button>
                                    <button
                                        type="button"
                                        className="close-button"
                                        onClick={closesModal}>
                                        Cancel
                                    </button>
                                </div>
                            </div>
                        )}
                        {step === 2 && (
                            <>
                                <div className="row mt-4">
                                    <div className="col-lg-6">
                                        <div className="form-input-item">
                                            <label>
                                                Name{' '}
                                                <span className="text-danger">
                                                    *
                                                </span>
                                            </label>
                                            <input
                                                type="text"
                                                name="name"
                                                value={inputField.name}
                                                onChange={inputsHandler}
                                                placeholder="Enter Name"
                                            />
                                            {errors.name && (
                                                <small className="text-danger">
                                                    {errors.name[0]}
                                                </small>
                                            )}
                                        </div>
                                    </div>

                                    <div className="col-lg-6">
                                        <div className="form-input-item">
                                            <label>
                                                Coupon Code
                                                <span className="text-danger">
                                                    *
                                                </span>
                                            </label>
                                            <input
                                                type="text"
                                                name="code"
                                                value={inputField.code}
                                                onChange={inputsHandler}
                                                placeholder="Enter Coupon Code"
                                            />
                                            {errors.code && (
                                                <small className="text-danger">
                                                    {errors.code[0]}
                                                </small>
                                            )}
                                        </div>
                                    </div>

                                    <div className="col-lg-6">
                                        <div className="form-input-item">
                                            <label>
                                                Discount Type{' '}
                                                <span className="text-danger">
                                                    *
                                                </span>
                                            </label>
                                            <Select
                                                classNamePrefix="custom-select"
                                                options={discountOptions}
                                                placeholder="Select"
                                                isClearable
                                                value={discountOptions.find(
                                                    opt =>
                                                        opt.value ===
                                                        inputField.discount_type,
                                                )}
                                                onChange={
                                                    handleDiscountTypeChange
                                                }
                                            />
                                            {errors.discount_type && (
                                                <small className="text-danger">
                                                    {errors.discount_type[0]}
                                                </small>
                                            )}
                                        </div>
                                    </div>

                                    <div className="col-lg-6">
                                        <div className="form-input-item">
                                            <label>
                                                Discount Amount{' '}
                                                <span className="text-danger">
                                                    *
                                                </span>
                                            </label>
                                            <input
                                                type="number"
                                                name="discount_value"
                                                value={
                                                    inputField.discount_value
                                                }
                                                onChange={inputsHandler}
                                                placeholder="Enter Discount Amount"
                                            />
                                            {errors.discount_value && (
                                                <small className="text-danger">
                                                    {errors.discount_value[0]}
                                                </small>
                                            )}
                                        </div>
                                    </div>

                                    <div className="col-lg-6">
                                        <div className="form-input-item">
                                            <label>
                                                Minimum Amount{' '}
                                                <span className="text-danger">
                                                    *
                                                </span>
                                            </label>
                                            <input
                                                type="number"
                                                name="min_amount"
                                                value={inputField.min_amount}
                                                onChange={inputsHandler}
                                                placeholder="Enter Minimum Amount"
                                            />
                                            {errors.min_amount && (
                                                <small className="text-danger">
                                                    {errors.min_amount[0]}
                                                </small>
                                            )}
                                        </div>
                                    </div>
                                    <div className="col-lg-6">
                                        <div className="form-input-item">
                                            <label>
                                                Usage Limit
                                                <span className="text-danger">
                                                    *
                                                </span>
                                            </label>
                                            <input
                                                type="number"
                                                name="usage_limit"
                                                value={inputField.usage_limit}
                                                onChange={inputsHandler}
                                                placeholder="Enter Usage Limit"
                                            />
                                            {errors.usage_limit && (
                                                <small className="text-danger">
                                                    {errors.usage_limit[0]}
                                                </small>
                                            )}
                                        </div>
                                    </div>
                                    <div className="col-lg-6">
                                        <div className="form-input-item">
                                            <label>
                                                Start Date Time{' '}
                                                <span className="text-danger">
                                                    *
                                                </span>
                                            </label>
                                            <input
                                                type="datetime-local"
                                                name="start_date"
                                                value={inputField.start_date}
                                                onChange={inputsHandler}
                                            />
                                            {errors.start_date && (
                                                <small className="text-danger">
                                                    {errors.start_date[0]}
                                                </small>
                                            )}
                                        </div>
                                    </div>

                                    <div className="col-lg-6">
                                        <div className="form-input-item">
                                            <label>
                                                End Date Time{' '}
                                                <span className="text-danger">
                                                    *
                                                </span>
                                            </label>
                                            <input
                                                type="datetime-local"
                                                name="end_date"
                                                value={inputField.end_date}
                                                onChange={inputsHandler}
                                            />
                                            {errors.end_date && (
                                                <small className="text-danger">
                                                    {errors.end_date[0]}
                                                </small>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-1">
                                    <p className="pb-2">Status:</p>
                                    <div className="d-flex align-items-center gap-2">
                                        <label>
                                            <input
                                                type="checkbox"
                                                className="toggle-checkbox"
                                                checked={isCouponStatus}
                                                onChange={handleCouponStatus}
                                            />
                                            <span className="toggle"></span>
                                        </label>
                                        <span className="status-label">
                                            {isCouponStatus
                                                ? '[Active]'
                                                : '[Inactive]'}
                                        </span>
                                    </div>
                                </div>

                                {loading && (
                                    <div className="progress-wrapper">
                                        <div
                                            className="progress-bar"
                                            style={{
                                                width: `${progress}%`,
                                            }}></div>
                                        <small>Uploading... {progress}%</small>
                                    </div>
                                )}

                                <div className="model-btn-items mt-3">
                                    <button
                                        type="button"
                                        className="close-button"
                                        onClick={() =>
                                            setStep(prev => prev - 1)
                                        }
                                        disabled={step === 1}>
                                        Back
                                    </button>
                                    <button
                                        className="custom-btn-alt"
                                        type="submit"
                                        disabled={loading}>
                                        {loading ? 'Update...' : 'Update'}
                                    </button>
                                </div>
                            </>
                        )}
                    </form>
                </div>
            </LayoutModal>
        </>
    )
}

export default EditCouponModel
