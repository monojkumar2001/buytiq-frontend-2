import React from 'react'
import { IoCloseSharp } from 'react-icons/io5'
import { IoMdAdd } from 'react-icons/io'

function ProductVariant({
    inputField,
    inputsHandler,
    isChecked,
    setIsChecked,
    variantForms,
    setVariantForms, // Ensure this is passed as a prop
}) {
    // Toggle variant requirement
    const handleToggle = () => {
        setIsChecked(!isChecked)
        if (!isChecked && variantForms.length === 0) {
            handleAddVariantForm()
        }
    }

    // Add a new variant form
    const handleAddVariantForm = () => {
        setVariantForms([
            ...variantForms,
            { option: '', cost: '' }, // Add an empty variant form
        ])
    }

    // Remove a specific variant form
    const handleRemoveVariantForm = index => {
        const updatedForms = [...variantForms]
        updatedForms.splice(index, 1)
        setVariantForms(updatedForms)
    }

    // Handle changes to variant form fields
    const handleVariantChange = (index, field, value) => {
        const updatedForms = [...variantForms]
        updatedForms[index][field] = value
        setVariantForms(updatedForms)
    }

    return (
        <div>
            <div className="row mt-4">
                <div className="col-md-12">
                    <div className="product-details">
                        <h3>Product Variant</h3>
                        <p>
                            You can add multiple variants for a single product
                            here, like Size, Color, and Weight, etc.
                        </p>
                    </div>
                    <div className="product-variant-from">
                        <div className="product-variant-header">
                            <h4>Is this variant required?</h4>
                            <div className="product-variant-status">
                                <label>
                                    <input
                                        type="checkbox"
                                        className="toggle-checkbox"
                                        checked={isChecked}
                                        onChange={handleToggle}
                                    />
                                    <span className="toggle"></span>
                                </label>
                            </div>
                        </div>
                        <p>
                            Toggle to <strong>Yes</strong> if the customer must
                            choose an option from this variant before adding the
                            product to their cart.
                        </p>
                        <div className="col-md-12">
                            <div className="form-input-item mb-3 mt-4">
                                <label htmlFor="">Product Variant Name</label>
                                <input
                                    name="variant_name"
                                    id="variant_name"
                                    type="text"
                                    placeholder="Enter the name of the variant (e.g., Color, Size, Material)"
                                    value={inputField.variant_name}
                                    onChange={inputsHandler}
                                />
                            </div>
                        </div>
                        {variantForms.map((variantForm, index) => (
                            <div key={index}>
                                <div className="detail-types-item">
                                    <div className="form-input-item mb-0">
                                        <label htmlFor="">Variant Option</label>
                                        <input
                                            type="text"
                                            placeholder="Enter Variant option (e.g., Red, Large, Cotton)"
                                            value={variantForm.option}
                                            onChange={e =>
                                                handleVariantChange(
                                                    index,
                                                    'option',
                                                    e.target.value,
                                                )
                                            }
                                        />
                                    </div>
                                    <div className="form-input-item mb-0">
                                        <label htmlFor="">
                                            Additional Cost
                                        </label>
                                        <input
                                            type="text"
                                            placeholder="Enter extra cost for this option"
                                            value={variantForm.cost}
                                            onChange={e =>
                                                handleVariantChange(
                                                    index,
                                                    'cost',
                                                    e.target.value,
                                                )
                                            }
                                        />
                                    </div>
                                    <button
                                        className="detail_danger"
                                        onClick={() =>
                                            handleRemoveVariantForm(index)
                                        }>
                                        <IoCloseSharp />
                                    </button>
                                </div>
                            </div>
                        ))}
                        {isChecked && (
                            <button
                                type="button"
                                className="custom-btn-alt"
                                onClick={handleAddVariantForm}>
                                Add More Option +
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ProductVariant
