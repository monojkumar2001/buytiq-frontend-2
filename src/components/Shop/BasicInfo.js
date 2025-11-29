import React, { useState } from 'react'
import toast from 'react-hot-toast'
import { useRouter } from 'next/router'
import { useAuth } from '@/hooks/auth'
import axios from '@/lib/axios'
import Select from 'react-select'
import useSWR from 'swr'
import { fetcher } from '@/lib/fetcher'

const BasicInfo = ({ basicInfoData = {} }) => {
    const router = useRouter()
    const { user } = useAuth({ middleware: 'auth' })
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL

    const [inputField, setInputField] = useState({
        name: basicInfoData.name || '',
        email: basicInfoData.email || '',
        number: basicInfoData.number || '',
        country: basicInfoData.country || null,
        address: basicInfoData.address || '',
        details: basicInfoData.details || '',
        shop_type: basicInfoData.shop_type || null,
    })

    const [loading, setLoading] = useState(false) // Loading state

    const inputsHandler = (e, field) => {
        if (field === 'country' || field === 'shop_type') {
            setInputField({
                ...inputField,
                [field]: e ? e.value : null,
            })
        } else {
            setInputField({
                ...inputField,
                [e.target.name]: e.target.value,
            })
        }
    }

    const allInfoSubmit = async e => {
        e.preventDefault()
        setLoading(true) // Start loading

        const formData = new FormData()
        formData.append('name', inputField.name)
        formData.append('shop_type', inputField.shop_type)
        formData.append('email', inputField.email)
        formData.append('number', inputField.number)
        formData.append('country', inputField.country)
        formData.append('address', inputField.address)
        formData.append('details', inputField.details)
        formData.append('user_id', user.id)

        try {
            const res = await axios.post(
                `${baseUri}/api/update-shop/${basicInfoData.id}`,
                formData,
            )
            if (res.data.status === 200) {
                toast.success('Shop Info Updated Successfully!', {
                    duration: 3000,
                    position: 'top-right',
                })
            } else if (res.data.status === 422 && res.data.errors) {
                const fieldErrors = res.data.errors
                alert(`Validation errors: ${JSON.stringify(fieldErrors)}`)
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
            setLoading(false) // Stop loading after response
        }
    }

    const { data: shopTypes, error: businessError } = useSWR(
        `${baseUri}/api/business-type`,
        fetcher,
    )

    const { data: countries, error: countryError } = useSWR(
        `${baseUri}/api/country`,
        fetcher,
    )

    if (countryError) return <div>Error: {countryError.message}</div>
    if (!countries) return null

    if (businessError) return <div>Error: {businessError.message}</div>
    if (!shopTypes) return null

    const shopTypeOptions = shopTypes?.map(type => ({
        value: type.id,
        label: type.name,
    }))

    const countryOptions = countries?.map(country => ({
        value: country.id,
        label: country.name,
    }))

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
                                            name="shop_type"
                                            value={
                                                shopTypeOptions.find(
                                                    option =>
                                                        option.value ==
                                                        inputField.shop_type,
                                                ) || null
                                            }
                                            onChange={e =>
                                                inputsHandler(e, 'shop_type')
                                            }
                                            options={shopTypeOptions}
                                            isClearable={true}
                                            required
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
                                            value={inputField.email}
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
                                            value={inputField.number}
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
                                            name="country"
                                            value={
                                                countryOptions.find(
                                                    option =>
                                                        option.value ==
                                                        inputField.country,
                                                ) || null
                                            }
                                            onChange={e =>
                                                inputsHandler(e, 'country')
                                            }
                                            options={countryOptions}
                                            isClearable={true}
                                            required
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
                                            name="address"
                                            placeholder="Shop Address"
                                            id="address"
                                            onChange={inputsHandler}
                                            value={inputField.address}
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
                                            value={inputField.details}
                                            placeholder="Enter your Shop Details"
                                            onChange={inputsHandler}
                                            required></textarea>
                                    </div>
                                </div>
                            </div>
                            <button
                                type="submit"
                                className="custom-btn-alt"
                                disabled={loading}>
                                {loading ? 'Updating...' : 'Update Shop Info'}
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default BasicInfo
