import React, { useState, useEffect } from 'react'
import toast from 'react-hot-toast'
import { useRouter } from 'next/router'
import useSWR from 'swr'
import axios from '@/lib/axios'
import { IoMdAdd } from 'react-icons/io'
import Select from 'react-select'
import { IoClose } from 'react-icons/io5'

// Fetcher function for SWR
const fetcher = url => axios.get(url).then(res => res.data)

const DeliveryChargesForm = ({ deliveryChargeForm = {} }) => {
    const router = useRouter()
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const [loading, setLoading] = useState(false) // Loading state

    // State management for form inputs
    const [inputField, setInputField] = useState({
        ...deliveryChargeForm,
    })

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

    useEffect(() => {
        if (deliveryChargeForm) {
            if (deliveryChargeForm.specific_delivery_charges) {
                setDeliveryCharges(
                    JSON.parse(deliveryChargeForm.specific_delivery_charges),
                )
            }
            setDefaultCharge(deliveryChargeForm.default_delivery_charge || '')
            setDeliveryProcessNote(
                deliveryChargeForm.delivery_charge_note || '',
            )
        }
    }, [deliveryChargeForm])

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
        newCharges.splice(index, 1)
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

        try {
            const res = await axios.post(
                `${baseUri}/api/update-shop/${deliveryChargeForm.id}`,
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
        inputField.country
            ? `${baseUri}/api/countries/${inputField.country}/districts`
            : null,
        fetcher,
    )

    if (districtsError) return <div>Error loading districts</div>
    if (!districts || !Array.isArray(districts))
        return <div>No districts available</div>

    return (
        <div className="row mt-4">
            <div className="col-md-12">
                <form onSubmit={allInfoSubmit}>
                    <div className="form-input-wrapper">
                        <div className="form-input-header">
                            <h2>Delivery Charges</h2>
                        </div>
                        <div className="form-input-body">
                            <div className="row">
                                <div className="col-md-12">
                                    <div className="form-input-item">
                                        <label htmlFor="default_delivery_charge">
                                            Delivery Charge (Default)
                                        </label>
                                        <input
                                            type="text"
                                            name="default_delivery_charge"
                                            id="default_delivery_charge"
                                            placeholder="Enter Default Delivery Charge"
                                            value={defaultCharge}
                                            onChange={e =>
                                                setDefaultCharge(e.target.value)
                                            }
                                            required
                                        />
                                        <span>
                                            Default delivery charge will be
                                            applied to all areas, except for the
                                            specific zones listed below.
                                        </span>
                                    </div>
                                </div>
                            </div>
                            <div className="row">
                                <div className="form-input-item">
                                    <label htmlFor="country">
                                        Specific Delivery Charges
                                    </label>
                                    {deliveryCharges.map((charge, index) => (
                                        <div
                                            className="delivery-charge-list"
                                            key={index}>
                                            <div className="w-100">
                                                {' '}
                                                <Select
                                                    classNamePrefix="custom-select"
                                                    options={districts.map(
                                                        district => ({
                                                            value: district.id,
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
                                                                  ).name,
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
                                                value={charge.charge}
                                                onChange={e =>
                                                    handleInputChange(
                                                        index,
                                                        e.target.value,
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
                                    ))}

                                    <div
                                        className="custom-btn-alt delivery-charge-list-btn"
                                        onClick={handleAddButtonClick}>
                                        <span>
                                            <IoMdAdd />
                                        </span>
                                        Add
                                    </div>
                                </div>
                            </div>

                            <div className="row">
                                <div className="col-md-12">
                                    <div className="form-input-item">
                                        <label htmlFor="delivery_charge_note">
                                            Delivery Process Note
                                        </label>
                                        <textarea
                                            name="delivery_charge_note"
                                            id="delivery_charge_note"
                                            cols="30"
                                            rows="5"
                                            placeholder="Enter Delivery Process Note"
                                            value={deliveryProcessNote}
                                            onChange={e =>
                                                setDeliveryProcessNote(
                                                    e.target.value,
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
                                    : 'Update Delivery Charge'}
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default DeliveryChargesForm
