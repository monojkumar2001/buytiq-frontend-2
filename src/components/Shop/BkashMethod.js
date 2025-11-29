import React, { useState, useEffect } from 'react'
import Select from 'react-select'
import { LuImagePlus } from 'react-icons/lu'
import { IoCloseSharp } from 'react-icons/io5'
import { useAuth } from '@/hooks/auth'
import { toast } from 'react-hot-toast'

const BkashMethod = ({ paymentMethods }) => {
    const baseUrl = process.env.NEXT_PUBLIC_BACKEND_URL
    const { user } = useAuth({ middleware: 'auth' })

    const [inputField, setInputField] = useState({
        method: '',
        production_api: '',
        username: '',
        password: '',
        api_key: '',
        secret_key: '',
        account_number: '',
        instruction: '',
    })

    console.log('payment methods', paymentMethods)
    const [preview, setPreview] = useState('')
    const [selectedFile, setSelectedFile] = useState(null)
    const [isBkashMethod, setIsBkashMethod] = useState(false)

    const methodOptions = [
        // { value: 'bkash_api', label: 'Bkash Api (Automatic Payment)' },
        { value: 'send_money', label: 'Sent Money (Manual)' },
        { value: 'payment', label: 'Payment (Manual)' },
    ]
    const productionApiOptions = [
        { value: 'Yes', label: 'Yes' },
        { value: 'No', label: 'No' },
    ]

    const handleInputChange = e => {
        const { name, value } = e.target
        setInputField(prev => ({ ...prev, [name]: value }))
    }

    useEffect(() => {
        const fetchExistingData = async () => {
            if (!user?.id || !inputField.method || !paymentMethods) return

            try {
                const res = await fetch(
                    `${baseUrl}/api/payment-gateways/get/${user.id}/${paymentMethods}/${inputField.method}`,
                )
                const result = await res.json()

                if (res.ok && result.data) {
                    const data = result.data

                    setInputField(prev => ({
                        ...prev,
                        production_api: data.api_mood || '',
                        username: data.store_id || '',
                        password: data.store_password || '',
                        api_key: data.api_key || '',
                        secret_key: data.api_secret || '',
                        account_number: data.account_number || '',
                        instruction: data.getwaya_instruction || '',
                    }))

                    setIsBkashMethod(data.status == 1)

                    if (data.qr_code_image) {
                        setPreview(`${baseUrl}${data.qr_code_image}`)
                    }
                }
            } catch (err) {
                console.error('Error fetching existing data:', err)
            }
        }

        fetchExistingData()
    }, [user?.id, inputField.method, paymentMethods])

    const handleSelectChange = selectedOption => {
        setInputField(prev => ({
            ...prev,
            method: selectedOption?.value || '',
            production_api: '',
            username: '',
            password: '',
            api_key: '',
            secret_key: '',
            account_number: '',
            instruction: '',
        }))
    }

    const handleProductionApiChange = selectedOption => {
        setInputField(prev => ({
            ...prev,
            production_api: selectedOption?.value || '',
        }))
    }

    const handleImageChange = e => {
        const file = e.target.files[0]
        if (file) {
            setSelectedFile(file)
            setPreview(URL.createObjectURL(file))
        }
    }

    const handleBkashMethod = () => {
        setIsBkashMethod(!isBkashMethod)
    }

    const handleSubmit = async e => {
        e.preventDefault()

        const formData = new FormData()
        formData.append('name', 'Bkash')
        formData.append('getwaya_id', paymentMethods)
        formData.append('type', inputField.method)
        formData.append('status', isBkashMethod ? 1 : 0)

        if (inputField.method === 'bkash_api') {
            formData.append('store_id', inputField.username)
            formData.append('store_password', inputField.password)
            formData.append('api_key', inputField.api_key)
            formData.append('api_secret', inputField.secret_key)
            formData.append('api_mood', inputField.production_api)
        } else {
            formData.append('account_number', inputField.account_number)
            formData.append('getwaya_instruction', inputField.instruction)
        }

        if (inputField.method === 'payment' && selectedFile) {
            formData.append('qr_code_image', selectedFile)
        }

        try {
            const res = await fetch(
                `${baseUrl}/api/payment-gateways/store/${user?.id}`,
                {
                    method: 'POST',
                    body: formData,
                    headers: {
                        Accept: 'application/json',
                    },
                },
            )

            const result = await res.json()

            if (!res.ok) {
                toast.error(result.message || 'Something went wrong!', {
                    duration: 4000,
                    position: 'top-right',
                })
                return
            }

            toast.success(
                result.message || 'Payment gateway saved successfully.',
                {
                    duration: 4000,
                    position: 'top-right',
                },
            )

            // Reset
            setInputField({
                method: '',
                production_api: '',
                username: '',
                password: '',
                api_key: '',
                secret_key: '',
                account_number: '',
                instruction: '',
            })
            setSelectedFile(null)
            setPreview('')
            setIsBkashMethod(false)
        } catch (err) {
            toast.error('Something went wrong. Please try again!', {
                duration: 4000,
                position: 'top-right',
            })
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <div className="row">
                <div className="col-md-12">
                    <div className="form-input-item">
                        <label>Select Payment Type</label>
                        <Select
                            classNamePrefix="custom-select"
                            options={methodOptions}
                            placeholder="Select method"
                            isClearable
                            value={methodOptions.find(
                                option => option.value == inputField.method,
                            )}
                            onChange={handleSelectChange}
                        />
                    </div>
                </div>

                {inputField.method === 'bkash_api' && (
                    <>
                        <div className="col-md-12">
                            <div className="form-input-item">
                                <label>Is Production Api?</label>
                                <Select
                                    classNamePrefix="custom-select"
                                    options={productionApiOptions}
                                    placeholder="Select"
                                    isClearable
                                    value={productionApiOptions.find(
                                        option =>
                                            option.value ===
                                            inputField.production_api,
                                    )}
                                    onChange={handleProductionApiChange}
                                />
                            </div>
                        </div>
                        {['username', 'password', 'api_key', 'secret_key'].map(
                            field => (
                                <div className="col-md-12" key={field}>
                                    <div className="form-input-item">
                                        <label>
                                            {field
                                                .replace(/_/g, ' ')
                                                .toUpperCase()}
                                        </label>
                                        <input
                                            type="text"
                                            name={field}
                                            value={inputField[field]}
                                            onChange={handleInputChange}
                                            placeholder={`Enter ${field.replace(
                                                /_/g,
                                                ' ',
                                            )}`}
                                            required
                                        />
                                    </div>
                                </div>
                            ),
                        )}
                    </>
                )}

                {(inputField.method === 'send_money' ||
                    inputField.method === 'payment') && (
                    <>
                        <div className="col-md-12">
                            <div className="form-input-item">
                                <label>Account Number</label>
                                <input
                                    type="text"
                                    name="account_number"
                                    value={inputField.account_number}
                                    onChange={handleInputChange}
                                    placeholder="Enter Account Number"
                                    required
                                />
                            </div>
                        </div>

                        {inputField.method === 'payment' && (
                            <div className="col-md-12">
                                <div className="form-input-item">
                                    <label>Payment QR Image (optional)</label>
                                    <div className="product-upload-img">
                                        <div className="upload-btn-wrapper">
                                            <button className="upload-btn">
                                                <span>
                                                    <LuImagePlus />
                                                </span>
                                                Payment QR Image
                                            </button>
                                            <input
                                                type="file"
                                                name="image"
                                                accept="image/*"
                                                onChange={handleImageChange}
                                            />
                                        </div>
                                        {preview && (
                                            <div className="uploaded-image-container">
                                                <div className="uploaded-image-container-img">
                                                    <img
                                                        src={preview}
                                                        alt="QR Code"
                                                    />
                                                </div>
                                                <button
                                                    onClick={() => {
                                                        setPreview('')
                                                        setSelectedFile(null)
                                                    }}
                                                    className="uploaded-image-remove">
                                                    <IoCloseSharp />
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        )}

                        <div className="col-md-12">
                            <div className="form-input-item">
                                <label>Payment Instruction</label>
                                <textarea
                                    name="instruction"
                                    value={inputField.instruction}
                                    onChange={handleInputChange}
                                    placeholder="Enter Payment Instruction"
                                    rows="4"
                                />
                            </div>
                        </div>
                    </>
                )}
            </div>

            <div className="mt-3">
                <p className="pb-2">Status:</p>
                <div className="d-flex align-items-center gap-2">
                    <label>
                        <input
                            type="checkbox"
                            className="toggle-checkbox"
                            checked={isBkashMethod}
                            onChange={handleBkashMethod}
                        />
                        <span className="toggle"></span>
                    </label>
                    <span className="status-label">
                        {isBkashMethod ? '[Active]' : '[Inactive]'}
                    </span>
                </div>
            </div>

            <button type="submit" className="custom-btn-alt mt-3">
                Save Changes
            </button>
        </form>
    )
}

export default BkashMethod
