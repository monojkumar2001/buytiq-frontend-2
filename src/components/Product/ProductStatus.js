import React, { useEffect } from 'react'
import { IoCloseSharp } from 'react-icons/io5'
import { IoMdAdd } from 'react-icons/io'

function ProductStatus({
    isProductStatus,
    setIsProductStatus,
    fields,
    setFields,
    isHasDetails,
    setIsHasDetails,
}) {
    useEffect(() => {
        console.log(
            'Product Status Component - Product Status:',
            isProductStatus,
        )
        console.log('Product Status Component - Fields:', fields)
    }, [isProductStatus, fields])

    // Handle toggling product status
    const handleProductStatus = () => {
        setIsProductStatus(prevStatus => !prevStatus) // Toggle the status
    }

    // Handle changes in detail fields
    const handleInputChange = (index, fieldName, value) => {
        setFields(prevFields => {
            const newFields = [...prevFields]
            newFields[index][fieldName] = value
            return newFields
        })
    }

    // Add a new detail field
    const handleAddField = () => {
        setFields(prevFields => [
            ...prevFields,
            { detail_type: '', detail_description: '' },
        ])
    }

    // Remove a detail field
    const handleRemoveField = index => {
        setFields(prevFields => {
            const newFields = [...prevFields]
            newFields.splice(index, 1)
            return newFields
        })
    }

    // Toggle details section
    const handleToggleDetails = () => {
        setIsHasDetails(prev => !prev)
        if (!isHasDetails) {
            handleAddField()
        } else {
            setFields([])
        }
    }

    return (
        <div>
            <div className="row mt-3">
                <div className="col-md-12">
                    <div className="product-status-con">
                        <h3 className="product_shop_title">Product Status</h3>

                        <div className="d-flex align-items-center gap-2">
                            <span className="status-label">
                                {isProductStatus ? '[Active]' : '[Inactive]'}
                            </span>
                            <label>
                                <input
                                    type="checkbox"
                                    className="toggle-checkbox"
                                    checked={isProductStatus}
                                    onChange={handleProductStatus}
                                />
                                <span className="toggle"></span>
                            </label>
                        </div>
                    </div>
                    <p>
                        Toggle the switch to 'On' if you want the product to be
                        displayed and available for purchase on your ecommerce
                        website. When the switch is 'On' (active), the product
                        will be visible to customers. To temporarily hide the
                        product, simply switch it 'Off' (inactive).
                    </p>
                </div>
            </div>
            <div className="row mt-4">
                <div className="col-md-12">
                    <div className="product-details">
                        <h3>Product Details</h3>
                        <p>
                            You can add multiple product details for a single
                            product here, like Brand, Model, Serial Number,
                            Fabric Type, and EMI options, etc.
                        </p>
                    </div>

                    <div className="product-variant-header">
                        <h4>Is this detail required?</h4>
                        <div className="product-variant-status">
                            <label>
                                <input
                                    type="checkbox"
                                    className="toggle-checkbox"
                                    checked={isHasDetails}
                                    onChange={handleToggleDetails}
                                />
                                <span className="toggle"></span>
                            </label>
                        </div>
                    </div>
                    <p className="pb-2">
                        Toggle to <strong>Yes</strong> if the product must
                        include additional details before adding to the cart.
                    </p>

                    {isHasDetails &&
                        fields.map((field, index) => (
                            <div className="detail-types-item" key={index}>
                                <div className="form-input-item mb-0">
                                    <label htmlFor={`detail_type_${index}`}>
                                        Detail Type
                                    </label>
                                    <input
                                        type="text"
                                        name={`detail_type_${index}`}
                                        id={`detail_type_${index}`}
                                        placeholder="Detail Type"
                                        value={field.detail_type}
                                        onChange={e =>
                                            handleInputChange(
                                                index,
                                                'detail_type',
                                                e.target.value,
                                            )
                                        }
                                    />
                                </div>
                                <div className="form-input-item mb-0">
                                    <label
                                        htmlFor={`detail_description_${index}`}>
                                        Detail Description
                                    </label>
                                    <input
                                        type="text"
                                        name={`detail_description_${index}`}
                                        id={`detail_description_${index}`}
                                        placeholder="Detail Description"
                                        value={field.detail_description}
                                        onChange={e =>
                                            handleInputChange(
                                                index,
                                                'detail_description',
                                                e.target.value,
                                            )
                                        }
                                    />
                                </div>
                                <button
                                    type="button"
                                    className="detail_danger"
                                    onClick={() => handleRemoveField(index)}>
                                    <IoCloseSharp />
                                </button>
                            </div>
                        ))}

                    {isHasDetails && (
                        <button
                            type="button"
                            className="custom-btn-alt"
                            onClick={handleAddField}>
                            <span>
                                <IoMdAdd />
                            </span>
                            Add a new Detail
                        </button>
                    )}
                </div>
            </div>
        </div>
    )
}

export default ProductStatus
