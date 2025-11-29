import Select from 'react-select'
import React, { useState, useEffect } from 'react'
import { LuImagePlus } from 'react-icons/lu'
import { IoCloseSharp } from 'react-icons/io5'
import { useAuth } from '@/hooks/auth'
import { toast } from 'react-hot-toast'


const NagodMethod = ({ paymentMethods }) => {
    const [inputField, setInputField] = useState({})
    const [preview, setPreview] = useState('')
    const [selectedFile, setSelectedFile] = useState(null)
    const baseUrl = process.env.NEXT_PUBLIC_BACKEND_URL
    const { user } = useAuth({ middleware: 'auth' })

    const handleImageChange = e => {
        const file = e.target.files[0]
        if (file) {
            setSelectedFile(file)
            setPreview(URL.createObjectURL(file))
        }
    }
    const handleInputChange = e => {
        const { name, value } = e.target
        setInputField(prev => ({ ...prev, [name]: value }))
    }

    const handleSelectChange = selectedOption => {
        const selectedMethod = selectedOption ? selectedOption.value : ''
        setInputField(prev => ({
            ...prev,
            method: selectedMethod,
            production_api: '',
            username: '',
            password: '',
            api_key: '',
            secret_key: '',
            bkash_number: '',
        }))
    }

    const handleProductionApiChange = selectedOption => {
        setInputField(prev => ({
            ...prev,
            production_api: selectedOption ? selectedOption.value : '',
        }))
    }
    const methodOptions = [
        { value: 'send_money', label: 'Sent Money (Manual)' },
        { value: 'payment', label: 'Payment (Manual)' },
    ]
    const [isNagadMethod, setIsNagadMethod] = useState(false)

    const handleNagadMethod = () => {
        setIsNagadMethod(!isNagadMethod)
    }
    const productionApiOptions = [
        { value: 'Yes', label: 'Yes' },
        { value: 'No', label: 'No' },
    ]

    const handleSubmit = async e => {
        e.preventDefault()

        const formData = new FormData()
        formData.append('name', 'Nagad')
        formData.append('getwaya_id', paymentMethods)
        formData.append('type', inputField.method || '')
        formData.append('account_number', inputField.account_number || '')
        formData.append('getwaya_instruction', inputField.instruction || '')
        formData.append('status', isNagadMethod ? 1 : 0)

        if (selectedFile) {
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

            toast.success(result.message || 'Payment gateway saved successfully.', {
                duration: 4000,
                position: 'top-right',
            })


            // Reset
            setInputField({
                method: '',
                account_number: '',
                instruction: '',
            })
            setSelectedFile(null)
            setPreview('')
            setIsNagadMethod(false)
        } catch (err) {
            toast.error('Something went wrong. Please try again!', {
                duration: 4000,
                position: 'top-right',
            })
        }
    }
    useEffect(() => {
        const fetchExistingData = async () => {
            if (!user?.id || !inputField.method || !paymentMethods) return

            try {
                const res = await fetch(`${baseUrl}/api/payment-gateways/get/${user.id}/${paymentMethods}/${inputField.method}`)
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

                    setIsNagadMethod(data.status == 1)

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




    return (
        <>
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
                                    option =>
                                        option.value === inputField.method,
                                )}
                                onChange={handleSelectChange}
                            />
                        </div>
                    </div>
                    {inputField.method === 'send_money' && (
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
                            <div className="col-md-12">
                                <div className="form-input-item">
                                    <label>Payment Instruction</label>
                                    <textarea
                                        name="instruction"
                                        value={inputField.instruction}
                                        onChange={handleInputChange}
                                        placeholder="Enter Payment Instruction"
                                        cols="30"
                                        rows="4"></textarea>
                                </div>
                            </div>
                        </>
                    )}

                    {inputField.method === 'payment' && (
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
                            <div className="col-md-12">
                                <div className="form-input-item">
                                    <label>Payment QR Image (optional) </label>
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
                                                accept="image/png, image/jpg, image/jpeg, image/svg+xml, image/webp"
                                                onChange={handleImageChange}
                                            />
                                        </div>

                                        {preview && (
                                            <div className="uploaded-image-container">
                                                <div className="uploaded-image-container-img">
                                                    <img
                                                        src={preview}
                                                        alt="Selected Product"
                                                    />
                                                </div>
                                                <button
                                                    onClick={() =>
                                                        setPreview('')
                                                    }
                                                    className="uploaded-image-remove">
                                                    <IoCloseSharp />
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-12">
                                <div className="form-input-item">
                                    <label>Payment Instruction</label>
                                    <textarea
                                        name="instruction"
                                        value={inputField.instruction}
                                        onChange={handleInputChange}
                                        placeholder="Enter Payment Instruction"
                                        cols="30"
                                        rows="4"></textarea>
                                </div>
                            </div>
                        </>
                    )}
                </div>
                <div className="mt-3">
                    <p className="pb-2"> Status: </p>
                    <div className="d-flex align-items-center gap-2">
                        <label>
                            <input
                                type="checkbox"
                                className="toggle-checkbox"
                                checked={isNagadMethod}
                                onChange={handleNagadMethod}
                            />
                            <span className="toggle"></span>
                        </label>
                        <span className="status-label">
                            {isNagadMethod ? '[Active]' : '[Inactive]'}
                        </span>
                    </div>
                </div>
                <button type="submit" className="custom-btn-alt mt-3">
                    Save Changes
                </button>
            </form>
        </>
    )
}

export default NagodMethod
