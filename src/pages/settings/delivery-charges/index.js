import React, { useState, useEffect } from 'react'
import toast from 'react-hot-toast'
import { useRouter } from 'next/router'
import useSWR from 'swr'
import axios from '@/lib/axios'
import { IoMdAdd } from 'react-icons/io'
import Select from 'react-select'
import { IoClose } from 'react-icons/io5'
import { useShop } from '@/hooks/ShopContext'
import DashboardLayout from '@/components/Layouts/DashboardLayout'
import Head from 'next/head'
const fetcher = url => axios.get(url).then(res => res.data)

const DeliveryChargesPage = () => {
    const router = useRouter()
    const { shop, isLoading, error, mutate } = useShop()
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const [loading, setLoading] = useState(false) // Loading state
    const [deliveryActive, setDeliveryActive] = useState()

    const handleDeliveryActive = index => {
        setDeliveryActive(index)
    }
    // State management for form inputs
    const [inputField, setInputField] = useState({
        ...shop,
    })

    useEffect(() => {
        if (shop) {
            setInsideDhakaCharge(shop.inside_dhaka || '')
            setOutsideDhakaCharge(shop.outside_dhaka || '')
            setFreeDeliveryCharge(shop.free_delivery_amount || '')
            setDeliveryActive(shop.delivery_option || 0)
        }
    }, [shop])

    const inputsHandler = e => {
        setInputField({
            ...inputField,
            [e.target.name]: e.target.value,
        })
    }

    // Delivery charges state
    const [deliveryCharges, setDeliveryCharges] = useState([])
    const [defaultCharge, setDefaultCharge] = useState('')
    const [deliveryProcessNote, setDeliveryProcessNote] = useState('')
    const [insideDhakaCharge, setInsideDhakaCharge] = useState('')
    const [outsideDhakaCharge, setOutsideDhakaCharge] = useState('')
    const [freeDeliveryCharge, setFreeDeliveryCharge] = useState('')

    useEffect(() => {
        if (shop) {
            if (shop.specific_delivery_charges) {
                setDeliveryCharges(JSON.parse(shop.specific_delivery_charges))
            }
            setDefaultCharge(shop.default_delivery_charge || '')
            setDeliveryProcessNote(shop.delivery_charge_note || '')
        }
    }, [shop])

    const handleSelectDeliveryCharge = (index, value) => {
        const newCharges = [...deliveryCharges]
        newCharges[index].area = value
        setDeliveryCharges(newCharges)
    }

    const handleInputChange = (index, value) => {
        const newCharges = [...deliveryCharges]
        newCharges[index].charge = value
        setDeliveryCharges(newCharges)
    }

    const handleAddButtonClick = () => {
        setDeliveryCharges([...deliveryCharges, { area: '', charge: '' }])
    }

    const handleRemoveButtonClick = index => {
        const newCharges = [...deliveryCharges]
        newCharges.splice(index, 0)
        setDeliveryCharges(newCharges)
    }

    const allInfoSubmit = async e => {
        e.preventDefault()
        setLoading(true) // Start Loading

        // Convert deliveryCharges to JSON string
        const deliveryChargesJson = JSON.stringify(deliveryCharges)

        const formData = new FormData()
        Object.keys(inputField).forEach(key => {
            formData.append(key, inputField[key])
        })

        formData.append('specific_delivery_charges', deliveryChargesJson)
        formData.append('default_delivery_charge', defaultCharge)
        formData.append('delivery_charge_note', deliveryProcessNote)
        formData.append('inside_dhaka', insideDhakaCharge)
        formData.append('outside_dhaka', outsideDhakaCharge)
        formData.append('free_delivery_amount', freeDeliveryCharge)
        formData.append('delivery_option', deliveryActive)

        try {
            const res = await axios.post(
                `${baseUri}/api/update-shop/${shop.id}`,
                formData,
            )

            if (res.data.status === 200) {
                toast.success('Delivery Charges Updated Successfully!', {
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

    // Fetch districts data based on selected country
    const { data: districts, error: districtsError } = useSWR(
        shop?.country
            ? `${baseUri}/api/countries/${shop?.country}/districts`
            : null,
        fetcher,
    )

    if (districtsError) return <div>Error loading districts</div>
    if (!districts || !Array.isArray(districts))
        return <div>No districts available</div>

    return (
        <>
            <Head>
                <title>
                    Set Delivery Charges - Manage Shipping Costs for Your Shop |
                    BuyTiq
                </title>

                <meta
                    name="description"
                    content="Easily set and manage delivery charges for your BuyTiq store. Customize shipping rates based on regions, weight, or order amount to suit your business model."
                />

                <meta
                    name="keywords"
                    content="delivery charges, shipping rates, BuyTiq delivery settings, manage shipping costs, eCommerce delivery setup, shop shipping configuration, set delivery fees, BuyTiq admin settings"
                />

                <meta
                    property="og:title"
                    content="Set Delivery Charges - Manage Shipping Costs for Your Shop | BuyTiq"
                />
                <meta
                    property="og:description"
                    content="Customize and manage delivery fees for your BuyTiq store to optimize your shipping strategy and improve order handling."
                />
                <meta
                    property="og:url"
                    content="https://www.buytiq.com/settings/delivery-charges"
                />
                <meta property="og:type" content="website" />
                <meta property="og:site_name" content="BuyTiq" />
                <meta property="og:image" content="/assets/img/meta/1.jpg" />
                <meta property="image" content="/assets/img/meta/1.jpg" />

                <link
                    rel="canonical"
                    href="https://www.buytiq.com/settings/delivery-charges"
                />
                <meta name="robots" content="index, follow" />
                <link rel="icon" type="image/png" href="/favicon.png" />
            </Head>

            <div className="dashboard-content-wrapper">
                <div className="subscription-plan-wrapper">
                    <div className="category-header d-flex align-items-center justify-content-between gap-3">
                        <h3 className="dashboard-header-title">
                            Delivery Charges
                        </h3>
                    </div>
                    <div className="row mt-2">
                        <div className="col-md-12">
                            <div className="form-input-wrapper">
                                <div className="form-input-header">
                                    <h2>Delivery Charges</h2>
                                </div>
                                <div className="form-input-body">
                                    <div className="free-domain-items">
                                        <div
                                            className={`free-domain-item ${
                                                deliveryActive == 0
                                                    ? 'active'
                                                    : ''
                                            }`}
                                            onClick={() =>
                                                handleDeliveryActive(0)
                                            }>
                                            Regular Delivery
                                        </div>
                                        <div
                                            className={`free-domain-item ${
                                                deliveryActive == 1
                                                    ? 'active'
                                                    : ''
                                            }`}
                                            onClick={() =>
                                                handleDeliveryActive(1)
                                            }>
                                            Specific Delivery
                                        </div>
                                        <div
                                            className={`free-domain-item ${
                                                deliveryActive == 2
                                                    ? 'active'
                                                    : ''
                                            }`}
                                            onClick={() =>
                                                handleDeliveryActive(2)
                                            }>
                                            Free Delivery
                                        </div>
                                    </div>
                                    <div className="free-domain-content-wrapper">
                                        <div
                                            className={`free-domain-content-item ${
                                                deliveryActive == 0
                                                    ? 'active'
                                                    : 'd-none'
                                            }`}>
                                            <form onSubmit={allInfoSubmit}>
                                                <div className="row">
                                                    <div className="col-md-6">
                                                        <div className="form-input-item">
                                                            <label htmlFor="inside_dhaka">
                                                                Inside Dhaka
                                                                Delivery Charge
                                                            </label>
                                                            <input
                                                                type="text"
                                                                name="inside_dhaka"
                                                                id="inside_dhaka"
                                                                placeholder="Enter Inside Dhaka Delivery Charge"
                                                                value={
                                                                    insideDhakaCharge
                                                                }
                                                                onChange={e =>
                                                                    setInsideDhakaCharge(
                                                                        e.target
                                                                            .value,
                                                                    )
                                                                }
                                                                required
                                                            />
                                                        </div>
                                                    </div>
                                                    <div className="col-md-6">
                                                        <div className="form-input-item">
                                                            <label htmlFor="outside_dhaka">
                                                                OutSide Dhaka
                                                                Delivery Charge
                                                            </label>
                                                            <input
                                                                type="text"
                                                                name="outside_dhaka"
                                                                id="outside_dhaka"
                                                                placeholder="Enter OutSide Dhaka Delivery Charge"
                                                                value={
                                                                    outsideDhakaCharge
                                                                }
                                                                onChange={e =>
                                                                    setOutsideDhakaCharge(
                                                                        e.target
                                                                            .value,
                                                                    )
                                                                }
                                                                required
                                                            />
                                                        </div>
                                                    </div>
                                                    <div className="col-md-12">
                                                        <div className="form-input-item">
                                                            <label htmlFor="free_delivery_amount">
                                                                Minimum Order
                                                                Amount for Free
                                                                Delivery
                                                                (optional)
                                                            </label>
                                                            <input
                                                                type="text"
                                                                onChange={e =>
                                                                    setFreeDeliveryCharge(
                                                                        e.target
                                                                            .value,
                                                                    )
                                                                }
                                                                value={
                                                                    freeDeliveryCharge
                                                                }
                                                                name="free_delivery_amount"
                                                                id="free_delivery_amount"
                                                                placeholder="Enter Amount"
                                                                required
                                                            />
                                                        </div>
                                                    </div>
                                                    <div className="col-md-12">
                                                        <div className="form-input-item">
                                                            <label htmlFor="delivery_charge_note">
                                                                Delivery Process
                                                                Note
                                                            </label>
                                                            <textarea
                                                                name="delivery_charge_note"
                                                                id="delivery_charge_note"
                                                                cols="30"
                                                                rows="5"
                                                                placeholder="Enter Delivery Process Note"
                                                                value={
                                                                    deliveryProcessNote
                                                                }
                                                                onChange={e =>
                                                                    setDeliveryProcessNote(
                                                                        e.target
                                                                            .value,
                                                                    )
                                                                }></textarea>
                                                        </div>
                                                    </div>
                                                </div>
                                                <button
                                                    type="submit"
                                                    className="custom-btn-alt"
                                                    disabled={loading}>
                                                    {loading
                                                        ? 'Updating...'
                                                        : 'Update Regular Charge'}
                                                </button>
                                            </form>
                                        </div>
                                        <div
                                            className={`free-domain-content-item ${
                                                deliveryActive == 1
                                                    ? 'active'
                                                    : 'd-none'
                                            }`}>
                                            <form onSubmit={allInfoSubmit}>
                                                <div className="row">
                                                    <div className="col-md-12">
                                                        <div className="form-input-item">
                                                            <label htmlFor="default_delivery_charge">
                                                                Default Delivery
                                                                Charges
                                                            </label>
                                                            <input
                                                                type="text"
                                                                name="default_delivery_charge"
                                                                id="default_delivery_charge"
                                                                placeholder="Enter Default Delivery Charge"
                                                                value={
                                                                    defaultCharge
                                                                }
                                                                onChange={e =>
                                                                    setDefaultCharge(
                                                                        e.target
                                                                            .value,
                                                                    )
                                                                }
                                                                required
                                                            />
                                                        </div>
                                                    </div>
                                                    <div className="form-input-item">
                                                        <label htmlFor="spacific_delivery_charges">
                                                            Specific Delivery
                                                            Charges
                                                        </label>
                                                        {deliveryCharges.map(
                                                            (charge, index) => (
                                                                <div
                                                                    className="delivery-charge-list"
                                                                    key={index}>
                                                                    <div className="w-100">
                                                                        {' '}
                                                                        <Select
                                                                            classNamePrefix="custom-select"
                                                                            options={districts.map(
                                                                                district => ({
                                                                                    value:
                                                                                        district.id,
                                                                                    label:
                                                                                        district.name,
                                                                                }),
                                                                            )}
                                                                            value={
                                                                                districts.find(
                                                                                    d =>
                                                                                        d.id ===
                                                                                        charge.area,
                                                                                )
                                                                                    ? {
                                                                                          value:
                                                                                              charge.area,
                                                                                          label: districts.find(
                                                                                              d =>
                                                                                                  d.id ===
                                                                                                  charge.area,
                                                                                          )
                                                                                              .name,
                                                                                      }
                                                                                    : null
                                                                            }
                                                                            onChange={selectedOption =>
                                                                                handleSelectDeliveryCharge(
                                                                                    index,
                                                                                    selectedOption.value,
                                                                                )
                                                                            }
                                                                            placeholder="Select District"
                                                                        />
                                                                    </div>
                                                                    <input
                                                                        type="number"
                                                                        value={
                                                                            charge.charge
                                                                        }
                                                                        onChange={e =>
                                                                            handleInputChange(
                                                                                index,
                                                                                e
                                                                                    .target
                                                                                    .value,
                                                                            )
                                                                        }
                                                                        placeholder="Enter Delivery Charge"
                                                                    />

                                                                    <div>
                                                                        <button
                                                                            type="button"
                                                                            className="delivery-remove-btn"
                                                                            onClick={() =>
                                                                                handleRemoveButtonClick(
                                                                                    index,
                                                                                )
                                                                            }>
                                                                            <IoClose />
                                                                        </button>
                                                                    </div>
                                                                </div>
                                                            ),
                                                        )}

                                                        <div
                                                            className="custom-btn-alt delivery-charge-list-btn"
                                                            onClick={
                                                                handleAddButtonClick
                                                            }>
                                                            <span>
                                                                <IoMdAdd />
                                                            </span>
                                                            Add
                                                        </div>
                                                    </div>
                                                    <div className="col-md-12">
                                                        <div className="form-input-item">
                                                            <label htmlFor="delivery_charge_note">
                                                                Delivery Process
                                                                Note
                                                            </label>
                                                            <textarea
                                                                name="delivery_charge_note"
                                                                id="delivery_charge_note"
                                                                cols="30"
                                                                rows="5"
                                                                placeholder="Enter Delivery Process Note"
                                                                value={
                                                                    deliveryProcessNote
                                                                }
                                                                onChange={e =>
                                                                    setDeliveryProcessNote(
                                                                        e.target
                                                                            .value,
                                                                    )
                                                                }></textarea>
                                                        </div>
                                                    </div>
                                                </div>
                                                <button
                                                    type="submit"
                                                    className="custom-btn-alt"
                                                    disabled={loading}>
                                                    {loading
                                                        ? 'Updating...'
                                                        : 'Update Specific Charge'}
                                                </button>
                                            </form>
                                        </div>
                                        <div
                                            className={`free-domain-content-item ${
                                                deliveryActive == 2
                                                    ? 'active'
                                                    : 'd-none'
                                            }`}>
                                            <form onSubmit={allInfoSubmit}>
                                                <div className="row">
                                                    <div className="col-md-12">
                                                        <div className="form-input-item">
                                                            <label htmlFor="delivery_charge_note">
                                                                Delivery Process
                                                                Note
                                                            </label>
                                                            <textarea
                                                                name="delivery_charge_note"
                                                                id="delivery_charge_note"
                                                                cols="30"
                                                                rows="5"
                                                                placeholder="Enter Delivery Process Note"
                                                                value={
                                                                    deliveryProcessNote
                                                                }
                                                                onChange={e =>
                                                                    setDeliveryProcessNote(
                                                                        e.target
                                                                            .value,
                                                                    )
                                                                }></textarea>
                                                        </div>
                                                    </div>
                                                </div>
                                                <button
                                                    type="submit"
                                                    className="custom-btn-alt"
                                                    disabled={loading}>
                                                    {loading
                                                        ? 'Updating...'
                                                        : 'Update Free Charge'}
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

DeliveryChargesPage.layout = DashboardLayout

export default DeliveryChargesPage
