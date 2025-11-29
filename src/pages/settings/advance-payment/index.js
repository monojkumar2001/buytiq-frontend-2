import React, { useEffect, useState } from 'react'
import Head from 'next/head'
import useSWR from 'swr'
import { fetcher } from '@/lib/fetcher'
import DashboardLayout from '@/components/Layouts/DashboardLayout'
import Select from 'react-select'
import axios from '@/lib/axios'
import { toast } from 'react-hot-toast'
import { useShop } from '@/hooks/ShopContext'

const AdvancePaymentPage = () => {
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const [selectedCountry, setSelectedCountry] = useState(null)
    const [paymentMethods, setPaymentMethods] = useState(2)
    const [selectedDistricts, setSelectedDistricts] = useState([])
    const [selectAll, setSelectAll] = useState(false)
    const [loading, setLoading] = useState(false) // Loading state
    const { shop, isLoading, error, mutate } = useShop()

    const [isDelivery, setIsDelivery] = useState(false)
    const handleDelivery = () => {
        setIsDelivery(!isDelivery)
    }
    const [settings, setSettings] = useState({
        advanceOption: '', // Default to 'No Advance Payment'
        advanceAmount: '',
    })

    useEffect(() => {
        if (shop) {
            setSettings({
                advanceOption: shop.advance_type || '0',
                advanceAmount: shop.advance_parcent || '',
            })
        }
    }, [shop])

    const handleRadioChange = e => {
        setSettings({
            ...settings,
            advanceOption: e.target.value,
        })
    }
    const handleInputChange = e => {
        setSettings({
            ...settings,
            [e.target.name]: e.target.value,
        })
    }
    // Fetch countries
    const { data: countries } = useSWR(`${baseUri}/api/country`, fetcher)

    // Fetch districts based on selected country
    const { data: districts } = useSWR(
        selectedCountry
            ? `${baseUri}/api/countries/${selectedCountry}/districts`
            : null,
        fetcher,
    )

    const allInfoSubmit = async e => {
        e.preventDefault()
        setLoading(true)
        const formData = new FormData()

        formData.append('advance_type', settings.advanceOption)
        formData.append('advance_parcent', settings.advanceAmount)

        try {
            const res = await axios.post(
                `${baseUri}/api/update-shop/${shop.id}`,
                formData,
            )

            if (res.data.status === 200) {
                toast.success('Payment System Update Successfully!', {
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

    const handlePaymentMethodChange = index => {
        setPaymentMethods(index)
    }

    const handleCountryChange = selectedOption => {
        setSelectedCountry(selectedOption?.value || null)
        setSelectedDistricts([])
        setSelectAll(false)
    }

    const handleDistrictChange = id => {
        setSelectedDistricts(prev =>
            prev.includes(id) ? prev.filter(d => d !== id) : [...prev, id],
        )
    }

    const handleSelectAllToggle = () => {
        if (selectAll) {
            setSelectedDistricts([])
        } else if (districts) {
            setSelectedDistricts(districts.map(d => d.id))
        }
        setSelectAll(!selectAll)
    }

    return (
        <>
            <Head>
                <title>
                    Advance Payment Settings - Enable Prepaid Orders for Your
                    Store | BuyTiq
                </title>

                <meta
                    name="description"
                    content="Configure advance payment options for your BuyTiq store. Allow customers to pay upfront securely and streamline your order processing."
                />

                <meta
                    name="keywords"
                    content="advance payment, prepaid orders, BuyTiq payment settings, eCommerce payment setup, enable advance payment, online store payment options, secure payment methods"
                />

                <meta
                    property="og:title"
                    content="Advance Payment Settings - Enable Prepaid Orders for Your Store | BuyTiq"
                />
                <meta
                    property="og:description"
                    content="Set up advance payment options for better cash flow and secure transactions on your BuyTiq store."
                />
                <meta
                    property="og:url"
                    content="https://www.buytiq.com/settings/advance-payment"
                />
                <meta property="og:type" content="website" />
                <meta property="og:site_name" content="BuyTiq" />
                <meta property="og:image" content="/assets/img/meta/1.jpg" />
                <meta property="image" content="/assets/img/meta/1.jpg" />

                <link
                    rel="canonical"
                    href="https://www.buytiq.com/settings/advance-payment"
                />
                <meta name="robots" content="index, follow" />
                <link rel="icon" type="image/png" href="/favicon.png" />
            </Head>

            <div className="dashboard-content-wrapper">
                <div className="subscription-plan-wrapper">
                    <div className="category-header d-flex align-items-center justify-content-between gap-3">
                        <h3 className="dashboard-header-title">
                            Advance Payment
                        </h3>
                    </div>
                    <div className="row">
                        <div className="col-md-12 col-lg-12">
                            <div className="form-input-wrapper">
                                <div className="form-input-header">
                                    <h2> Advance Payment</h2>
                                </div>
                                <div className="form-input-body">
                                    <div className="free-domain-items">
                                        {/* <div
                                            className={`free-domain-item ${
                                                paymentMethods === 1
                                                    ? 'active'
                                                    : ''
                                            }`}
                                            onClick={() =>
                                                handlePaymentMethodChange(1)
                                            }>
                                            Advance Delivery Payment
                                        </div> */}
                                        <div
                                            className={`free-domain-item ${
                                                paymentMethods === 2
                                                    ? 'active'
                                                    : ''
                                            }`}
                                            onClick={() =>
                                                handlePaymentMethodChange(2)
                                            }>
                                            Advance Payment
                                        </div>
                                    </div>

                                    <div className="free-domain-content-wrapper">
                                        {/* <div
                                            className={`free-domain-content-item ${
                                                paymentMethods === 1
                                                    ? 'active'
                                                    : 'd-none'
                                            }`}>
                                            <form>
                                                <div className="row">
                                                    <div className="col-md-12">
                                                        <div className="form-input-item">
                                                            <label htmlFor="country">
                                                                Select Country
                                                            </label>
                                                            <Select
                                                                id="country"
                                                                classNamePrefix="custom-select"
                                                                options={
                                                                    countries?.map(
                                                                        country => ({
                                                                            value:
                                                                                country.id,
                                                                            label:
                                                                                country.name,
                                                                        }),
                                                                    ) || []
                                                                }
                                                                placeholder="Select Country"
                                                                onChange={
                                                                    handleCountryChange
                                                                }
                                                            />
                                                        </div>

                                                        {districts && (
                                                            <div className="form-input-item mt-3">
                                                                <label>
                                                                    Select
                                                                    Advance
                                                                    Delivery
                                                                    District
                                                                </label>

                                                                <div className="form-input-select">
                                                                    <input
                                                                        type="checkbox"
                                                                        id="select-all"
                                                                        checked={
                                                                            selectAll
                                                                        }
                                                                        onChange={
                                                                            handleSelectAllToggle
                                                                        }
                                                                    />
                                                                    <label htmlFor="select-all">
                                                                        Select
                                                                        All
                                                                    </label>
                                                                </div>
                                                                <div className="row">
                                                                    {districts.map(
                                                                        district => (
                                                                            <div
                                                                                className="col-md-4 col-6"
                                                                                key={
                                                                                    district.id
                                                                                }>
                                                                                <div className="form-input-select">
                                                                                    <input
                                                                                        className="input-checkbox"
                                                                                        type="checkbox"
                                                                                        id={`district-${district.id}`}
                                                                                        name="district"
                                                                                        value={
                                                                                            district.id
                                                                                        }
                                                                                        checked={selectedDistricts.includes(
                                                                                            district.id,
                                                                                        )}
                                                                                        onChange={() =>
                                                                                            handleDistrictChange(
                                                                                                district.id,
                                                                                            )
                                                                                        }
                                                                                    />
                                                                                    <label
                                                                                        htmlFor={`district-${district.id}`}>
                                                                                        {
                                                                                            district.name
                                                                                        }
                                                                                    </label>
                                                                                </div>
                                                                            </div>
                                                                        ),
                                                                    )}
                                                                </div>
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                                <div className="mt-3">
                                                    <p className="pb-2">
                                                        {' '}
                                                        Status:{' '}
                                                    </p>
                                                    <div className="d-flex align-items-center gap-2">
                                                        <label>
                                                            <input
                                                                type="checkbox"
                                                                className="toggle-checkbox"
                                                                checked={
                                                                    isDelivery
                                                                }
                                                                onChange={
                                                                    handleDelivery
                                                                }
                                                            />
                                                            <span className="toggle"></span>
                                                        </label>
                                                        <span className="status-label">
                                                            {isDelivery
                                                                ? '[Active]'
                                                                : '[Inactive]'}
                                                        </span>
                                                    </div>
                                                </div>
                                                <button
                                                    type="submit"
                                                    className="custom-btn-alt mt-3">
                                                    Save Changes
                                                </button>
                                            </form>
                                        </div> */}

                                        {/* <div
                                            className={`free-domain-content-item ${
                                                paymentMethods === 2
                                                    ? 'active'
                                                    : 'd-none'
                                            }`}>
                                            <form>
                                                <div className="col-md-12">
                                                    <div className="form-input-item">
                                                        <label>
                                                            Enable No Advance
                                                            Payment
                                                        </label>
                                                        <div className="form-input-select">
                                                            <input
                                                                className="input-checkbox"
                                                                type="checkbox"
                                                                id="noAdvancePayment"
                                                                name="noAdvancePayment"
                                                                checked={
                                                                    settings.noAdvancePayment
                                                                }
                                                                onChange={
                                                                    handleCheckboxChange
                                                                }
                                                            />
                                                            <label htmlFor="noAdvancePayment">
                                                                No Advance
                                                                Payment
                                                            </label>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="col-md-12">
                                                    <div className="form-input-item">
                                                        <label>
                                                            Enable Delivery
                                                            Charge
                                                        </label>
                                                        <div className="form-input-select">
                                                            <input
                                                                className="input-checkbox"
                                                                type="checkbox"
                                                                id="deliveryCharge"
                                                                name="deliveryCharge"
                                                                checked={
                                                                    settings.deliveryCharge
                                                                }
                                                                onChange={
                                                                    handleCheckboxChange
                                                                }
                                                            />
                                                            <label htmlFor="deliveryCharge">
                                                                Advance Delivery
                                                                Charge
                                                            </label>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="col-md-12">
                                                    <div className="form-input-item">
                                                        <label>
                                                            Enable Advance Full
                                                            Payment
                                                        </label>
                                                        <div className="form-input-select">
                                                            <input
                                                                className="input-checkbox"
                                                                type="checkbox"
                                                                id="fullAdvancePayment"
                                                                name="fullAdvancePayment"
                                                                checked={
                                                                    settings.fullAdvancePayment
                                                                }
                                                                onChange={
                                                                    handleCheckboxChange
                                                                }
                                                            />
                                                            <label htmlFor="fullAdvancePayment">
                                                                Advance Full
                                                                Payment
                                                            </label>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="col-md-12">
                                                    <div className="form-input-item">
                                                        <label>
                                                            Payment by
                                                            Percentage
                                                        </label>
                                                        <div className="form-input-select">
                                                            <input
                                                                className="input-checkbox"
                                                                type="checkbox"
                                                                id="percentagePayment"
                                                                name="percentagePayment"
                                                                checked={
                                                                    settings.percentagePayment
                                                                }
                                                                onChange={
                                                                    handleCheckboxChange
                                                                }
                                                            />
                                                            <label htmlFor="percentagePayment">
                                                                Enable
                                                                Percentage
                                                                Payment
                                                            </label>
                                                        </div>
                                                    </div>
                                                    <div className="form-input-item">
                                                        <input
                                                            type="text"
                                                            name="advanceAmount"
                                                            id="advanceAmount"
                                                            placeholder="Enter Advance Payment Amount"
                                                            value={
                                                                settings.advanceAmount ||
                                                                ''
                                                            }
                                                            onChange={
                                                                handleInputChange
                                                            }
                                                            required
                                                        />
                                                    </div>
                                                </div>
                                                <button
                                                    type="submit"
                                                    className="custom-btn-alt mt-3">
                                                    Save Changes
                                                </button>
                                            </form>
                                        </div> */}
                                        <div
                                            className={`free-domain-content-item ${
                                                paymentMethods === 2
                                                    ? 'active'
                                                    : 'd-none'
                                            }`}>
                                            <form onSubmit={allInfoSubmit}>
                                                <div className="col-md-12">
                                                    <div className="form-input-item">
                                                        <label>
                                                            Select Advance
                                                            Payment Option
                                                        </label>

                                                        <div className="form-input-select">
                                                            <input
                                                                type="radio"
                                                                id="noAdvancePayment"
                                                                name="advanceOption"
                                                                value="0"
                                                                checked={
                                                                    settings.advanceOption ===
                                                                    '0'
                                                                }
                                                                onChange={
                                                                    handleRadioChange
                                                                }
                                                            />
                                                            <label htmlFor="noAdvancePayment">
                                                                No Advance
                                                                Payment
                                                            </label>
                                                        </div>

                                                        <div className="form-input-select">
                                                            <input
                                                                type="radio"
                                                                id="deliveryCharge"
                                                                name="advanceOption"
                                                                value="1"
                                                                checked={
                                                                    settings.advanceOption ===
                                                                    '1'
                                                                }
                                                                onChange={
                                                                    handleRadioChange
                                                                }
                                                            />
                                                            <label htmlFor="deliveryCharge">
                                                                Advance Delivery
                                                                Charge
                                                            </label>
                                                        </div>

                                                        <div className="form-input-select">
                                                            <input
                                                                type="radio"
                                                                id="fullAdvancePayment"
                                                                name="advanceOption"
                                                                value="2"
                                                                checked={
                                                                    settings.advanceOption ===
                                                                    '2'
                                                                }
                                                                onChange={
                                                                    handleRadioChange
                                                                }
                                                            />
                                                            <label htmlFor="fullAdvancePayment">
                                                                Advance Full
                                                                Payment
                                                            </label>
                                                        </div>

                                                        <div className="form-input-select">
                                                            <input
                                                                type="radio"
                                                                id="percentagePayment"
                                                                name="advanceOption"
                                                                value="3"
                                                                checked={
                                                                    settings.advanceOption ===
                                                                    '3'
                                                                }
                                                                onChange={
                                                                    handleRadioChange
                                                                }
                                                            />
                                                            <label htmlFor="percentagePayment">
                                                                Payment by
                                                                Percentage
                                                            </label>
                                                        </div>
                                                    </div>

                                                    {/* Show amount input only when percentagePayment is selected */}
                                                    {settings.advanceOption ===
                                                        '3' && (
                                                        <div className="form-input-item mt-2">
                                                            <input
                                                                type="text"
                                                                name="advanceAmount"
                                                                id="advanceAmount"
                                                                placeholder="Enter Advance Payment Percentage"
                                                                max={100}
                                                                value={
                                                                    settings.advanceAmount ||
                                                                    ''
                                                                }
                                                                onChange={
                                                                    handleInputChange
                                                                }
                                                                required
                                                            />
                                                        </div>
                                                    )}
                                                </div>

                                                <button
                                                    type="submit"
                                                    className="custom-btn-alt mt-3">
                                                    Save Changes
                                                </button>
                                            </form>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

AdvancePaymentPage.layout = DashboardLayout
export default AdvancePaymentPage
