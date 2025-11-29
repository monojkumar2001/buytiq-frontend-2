import Select from 'react-select'
import React, { useState } from 'react'
const SSICommerzMethod = () => {
    const [isSSIMethod, setIsSSIMethod] = useState(false)
    const handleSSIMethod = () => {
        setIsSSIMethod(!isSSIMethod)
    }
    const handleSubmit = e => {
        e.preventDefault()
        console.log('Submitting form data:', inputField)
        // TODO: Submit form data to backend
    }
    const [inputField, setInputField] = useState({
        method: 'SSl_Commerz', // default selected
    })
    const handleInputChange = e => {
        const { name, value } = e.target
        setInputField(prev => ({ ...prev, [name]: value }))
    }

    const handleSelectChange = selectedOption => {
        const selectedMethod = selectedOption ? selectedOption.value : ''
        setInputField(prev => ({
            ...prev,
            method: selectedMethod,
        }))
    }

    const handleProductionApiChange = selectedOption => {
        setInputField(prev => ({
            ...prev,
            production_api: selectedOption ? selectedOption.value : '',
        }))
    }
    const methodOptions = [
        {
            value: 'SSl_Commerz',
            label: 'SSl Commerz Api (Automatic Payment)',
        },
    ]

    const productionApiOptions = [
        { value: 'Yes', label: 'Yes' },
        { value: 'No', label: 'No' },
    ]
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
                                defaultValue={methodOptions[0]} // optional
                                onChange={handleSelectChange}
                            />
                        </div>
                    </div>

                    {inputField.method === 'SSl_Commerz' && (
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

                            <div className="col-md-12">
                                <div className="form-input-item">
                                    <label>Username / Store ID</label>
                                    <input
                                        type="text"
                                        name="username"
                                        value={inputField.username}
                                        onChange={handleInputChange}
                                        placeholder="Enter Store ID"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="col-md-12">
                                <div className="form-input-item">
                                    <label>Password / Store Password</label>
                                    <input
                                        type="text"
                                        name="password"
                                        value={inputField.password}
                                        onChange={handleInputChange}
                                        placeholder="Enter Password"
                                        required
                                    />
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
                                checked={isSSIMethod}
                                onChange={handleSSIMethod}
                            />
                            <span className="toggle"></span>
                        </label>
                        <span className="status-label">
                            {isSSIMethod ? '[Active]' : '[Inactive]'}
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

export default SSICommerzMethod
