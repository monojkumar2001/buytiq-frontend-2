import React, { useState } from 'react'
import toast from 'react-hot-toast'
import useSWR from 'swr'
import axios from 'axios'
import { fetcher } from '@/lib/fetcher'
import { useAuth } from '@/hooks/auth'
import Select from 'react-select'
import { useRouter } from 'next/router'

function CreateShopInfoForm() {
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const router = useRouter()
    const { user } = useAuth({ middleware: 'auth' })
    const [selectedValue, setSelectedValue] = useState('')
    const [selectedCountry, setSelectedCountry] = useState('')

    // New states for loading and progress
    const [loading, setLoading] = useState(false)
    const [progress, setProgress] = useState(0)

    const [inputField, setInputField] = useState({
        name: '',
        email: '',
        number: '',
        country: selectedCountry,
        address: '',
        details: '',
        shop_type: selectedValue,
    })

    const inputsHandler = e => {
        e.persist()
        setInputField({
            ...inputField,
            [e.target.name]: e.target.value,
        })
    }

    const handleSelectChange = selectedOption => {
        setSelectedValue(selectedOption ? selectedOption.value : '')
        setInputField(prev => ({
            ...prev,
            shop_type: selectedOption ? selectedOption.value : '',
        }))
    }

    const handleSelectCountry = selectedOption => {
        setSelectedCountry(selectedOption ? selectedOption.value : '')
        setInputField(prev => ({
            ...prev,
            country: selectedOption ? selectedOption.value : '',
        }))
    }

    const allInfoSubmit = e => {
        e.preventDefault()

        // Start loading state
        setLoading(true)

        const formData = new FormData()
        formData.append('name', inputField.name)
        formData.append('shop_type', selectedValue)
        formData.append('email', inputField.email)
        formData.append('number', inputField.number)
        formData.append('country', selectedCountry)
        formData.append('address', inputField.address)
        formData.append('details', inputField.details)
        formData.append('user_id', user.id)

        axios
            .post(`${baseUri}/api/create-shop`, formData, {
                // Track upload progress
                onUploadProgress: progressEvent => {
                    let percent = Math.round(
                        (progressEvent.loaded * 100) / progressEvent.total
                    )
                    setProgress(percent)
                },
            })
            .then(res => {
                if (res.data.status === 200) {
                    toast.success('Shop Created Successfully!', {
                        duration: 4000,
                        position: 'top-right',
                    })
                    router.push('/manage-shop')
                } else if (res.data.status === 422 && res.data.errors) {
                    const fieldErrors = res.data.errors
                    setErrors(fieldErrors)
                } else {
                    toast.error('Failed to submit the form.', {
                        duration: 4000,
                        position: 'top-right',
                    })
                }
            })
            .catch(error => {
                console.error('An error occurred:', error)
                toast.error('Failed to submit the form.', {
                    duration: 4000,
                    position: 'top-right',
                })
            })
            .finally(() => {
                // Reset loading and progress after request completion
                setLoading(false)
                setProgress(0)
            })
    }

    // Fetch Business Types
    const { data: businessTypes, error: businessError } = useSWR(
        `${baseUri}/api/business-type`,
        fetcher,
    )
    const isBusinessLoading = !businessError && !businessTypes

    // Fetch Countries
    const { data: countries, error: countryError } = useSWR(
        `${baseUri}/api/country`,
        fetcher,
    )
    const isCountryLoading = !countryError && !countries

    const businessOptions = businessTypes?.map(item => ({
        value: item.id,
        label: item.name,
    }))

    const countryOptions = countries?.map(item => ({
        value: item.id,
        label: item.name,
    }))

    if (businessError || countryError)
        return (
            <div>Error: {businessError?.message || countryError?.message}</div>
        )
    // if (isBusinessLoading || isCountryLoading) return <div>Loading...</div>

    return (
        <div className="row">
            <div className="col-md-12">
                <form onSubmit={allInfoSubmit}>
                    <div className="form-input-wrapper">
                        <div className="form-input-header">
                            <h2>Shop Basic Info</h2>
                        </div>
                        <div className="form-input-body">
                            <div className="row">
                                <div className="col-md-6">
                                    <div className="form-input-item">
                                        <label htmlFor="name">
                                            Business Name
                                        </label>
                                        <input
                                            type="text"
                                            name="name"
                                            id="name"
                                            onChange={inputsHandler}
                                            value={inputField.name}
                                            placeholder="Enter Your Business Name"
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="form-input-item">
                                        <label htmlFor="shop_type">
                                            Business Type
                                        </label>
                                        <Select
                                            classNamePrefix="custom-select"
                                            aria-label="Select Business Type"
                                            options={businessOptions}
                                            placeholder="Select Business Type"
                                            isClearable={true}
                                            value={businessOptions?.find(
                                                option =>
                                                    option.value ===
                                                    inputField.shop_type,
                                            )}
                                            onChange={handleSelectChange}
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="row">
                                <div className="col-md-6">
                                    <div className="form-input-item">
                                        <label htmlFor="email">
                                            Shop Email
                                        </label>
                                        <input
                                            type="text"
                                            name="email"
                                            id="email"
                                            placeholder="Enter Your Business Email"
                                            onChange={inputsHandler}
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="form-input-item">
                                        <label htmlFor="number">
                                            Shop Phone Number
                                        </label>
                                        <input
                                            type="text"
                                            placeholder="Enter your Shop Phone Number"
                                            name="number"
                                            onChange={inputsHandler}
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="row">
                                <div className="col-md-6">
                                    <div className="form-input-item">
                                        <label htmlFor="country">Country</label>
                                        <Select
                                            classNamePrefix="custom-select"
                                            aria-label="Select Country"
                                            options={countryOptions}
                                            placeholder="Select Country"
                                            isClearable={true}
                                            value={countryOptions?.find(
                                                option =>
                                                    option.value ===
                                                    inputField.country,
                                            )}
                                            onChange={handleSelectCountry}
                                        />
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="form-input-item">
                                        <label htmlFor="address">
                                            Shop Address
                                        </label>
                                        <input
                                            type="text"
                                            placeholder="Shop Address"
                                            id="address"
                                            name="address"
                                            onChange={inputsHandler}
                                            required
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="row">
                                <div className="col-md-12">
                                    <div className="form-input-item">
                                        <label htmlFor="details">
                                            Shop Details
                                        </label>
                                        <textarea
                                            name="details"
                                            id="details"
                                            cols="30"
                                            rows="5"
                                            placeholder="Enter your Shop Details"
                                            onChange={inputsHandler}></textarea>
                                    </div>
                                </div>
                            </div>

                            {/* Show progress bar */}
                            {loading && (
                                <div className="progress" style={{ height: '8px' }}>
                                    <div
                                        className="progress-bar"
                                        role="progressbar"
                                        style={{ width: `${progress}%` }}
                                        aria-valuenow={progress}
                                        aria-valuemin="0"
                                        aria-valuemax="100"
                                    ></div>
                                </div>
                            )}

                            <div className="d-flex align-items-center justify-content-center">
                                <button
                                    type="submit"
                                    className="custom-btn-alt mt-2"
                                    disabled={loading}>
                                    {loading ? 'Creating Shop...' : 'Create Shop'}
                                </button>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default CreateShopInfoForm
