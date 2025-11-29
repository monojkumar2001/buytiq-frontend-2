import React, { useState, useEffect } from 'react'
import LayoutModal from '../AllModel/LayoutModal'
import { IoCloseSharp } from 'react-icons/io5'
import { LuImagePlus } from 'react-icons/lu'
import axios from 'axios'
import toast from 'react-hot-toast'
import DeleteButton from '@/components/DeleteModel/DeleteButton'
import { FaRegEdit } from 'react-icons/fa'

const CustomerBenefit = ({ shop, baseUri, user }) => {
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [customerBenefit, setCustomerBenefit] = useState([])
    const [selectedFile, setSelectedFile] = useState(null)
    const [preview, setPreview] = useState('')
    const [name, setName] = useState('')
    const [shortDescription, setShortDescription] = useState('') // Added for Short Description
    const [editingProduct, setEditingProduct] = useState(null)
    const [canUpload, setCanUpload] = useState(true)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        if (shop?.id) {
            fetchCustomerBenefit()
        }
    }, [shop?.id, baseUri])

    // Fetch all Customer Benefits for the shop
    const fetchCustomerBenefit = async () => {
        setLoading(true)
        try {
            const response = await axios.get(
                `${baseUri}/api/customer-benefit/${shop.id}`,
            )
            setCustomerBenefit(response.data)
            setCanUpload(response.data.length < 5)
        } catch (error) {
            console.error('Error fetching Customer Benefits:', error)
        }
        setLoading(false)
    }

    // Handle file selection
    const handleImageChange = e => {
        const file = e.target.files[0]
        if (file) {
            setSelectedFile(file)
            setPreview(URL.createObjectURL(file))
        }
    }

    // Open the modal for adding a new Customer Benefit
    const handleAddProduct = () => {
        setIsModalOpen(true)
        setSelectedFile(null)
        setPreview('')
        setName('')
        setShortDescription('') // Reset Short Description
        setEditingProduct(null)
    }

    // Open the modal for editing a Customer Benefit
    const handleEditBenefit = product => {
        setIsModalOpen(true)
        setEditingProduct(product)
        setPreview(`${baseUri}/storage/${product.image}`)
        setName(product.name)
        setShortDescription(product.short_description) // Set Short Description
    }

    // Upload or update a Customer Benefit
    const handleUpload = async e => {
        e.preventDefault()

        if (!selectedFile && !editingProduct) {
            toast.error('Please select an image!', {
                position: 'top-right',
                autoClose: 3000,
            })
            return
        }

        const formData = new FormData()
        formData.append('user_id', user.id)
        formData.append('shop_id', shop.id)
        formData.append('name', name)
        formData.append('short_description', shortDescription) // Added Short Description

        if (selectedFile) {
            formData.append('image', selectedFile)
        }

        try {
            if (editingProduct) {
                await axios.post(
                    // Changed to PUT for updates
                    `${baseUri}/api/customer-benefit/${editingProduct.id}`,
                    formData,
                    {
                        headers: { 'Content-Type': 'multipart/form-data' },
                    },
                )
            } else {
                await axios.post(`${baseUri}/api/customer-benefit`, formData, {
                    headers: { 'Content-Type': 'multipart/form-data' },
                })
            }

            setIsModalOpen(false)
            toast.success('Customer Benefit saved successfully!', {
                position: 'top-right',
                autoClose: 3000,
            })
            fetchCustomerBenefit() // Refresh after upload or update
        } catch (error) {
            console.error('Error saving Customer Benefit:', error)
        }
    }

    const handleDeleteBenefit = async id => {
        try {
            await axios.delete(`${baseUri}/api/customer-benefit/${id}`)
            fetchCustomerBenefit()
            toast.success('Customer Benefit deleted successfully!', {
                position: 'top-right',
                autoClose: 3000,
            })
        } catch (error) {
            console.error('Error deleting Customer Benefit:', error)
            toast.error('Failed to delete Customer Benefit!', {
                position: 'top-right',
                autoClose: 3000,
            })
        }
    }

    return (
        <div className="custom-element-item">
            <div className="custom-element-header">
                <div className="custom-element-title">
                    <h3>Customer Benefits</h3>
                    <p>Select up to 5 items for your customer benefits.</p>
                </div>
                <button
                    className="custom-btn-alt"
                    onClick={handleAddProduct}
                    disabled={!canUpload}>
                    <span>
                        {canUpload
                            ? 'Upload Benefit'
                            : 'You have reached the limit'}
                    </span>
                </button>
            </div>

            <div className="custom-element-content">
                {loading ? (
                    <p>Loading benefits...</p>
                ) : customerBenefit.length === 0 ? (
                    <p>*** No Customer Benefits ***</p>
                ) : (
                    <div className="uploaded-images">
                        {customerBenefit.map((benefit, index) => (
                            <div
                                key={index}
                                className="uploaded-image-container">
                                <img
                                    src={`${baseUri}/storage/${benefit.image}`}
                                    alt={`Customer Benefit-${index}`}
                                />
                                <div className="image-actions">
                                    <button
                                        onClick={() =>
                                            handleEditBenefit(benefit)
                                        }
                                        className="edit-button category-edit-btn">
                                        <FaRegEdit />
                                    </button>
                                    <DeleteButton
                                        onDelete={() =>
                                            handleDeleteBenefit(benefit.id)
                                        }
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <LayoutModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}>
                <div className="custom-content-wrapper">
                    <form onSubmit={handleUpload}>
                        <h4 className="custom-theme-title">
                            {editingProduct
                                ? 'Edit Customer Benefit'
                                : 'Add Customer Benefit'}
                        </h4>

                        <div className="product-upload-img">
                            <div className="upload-btn-wrapper">
                                <button className="upload-btn">
                                    <span>
                                        <LuImagePlus />
                                    </span>
                                    Upload Image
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
                                            alt="Selected Product"
                                        />
                                    </div>
                                    <button
                                        onClick={() => setPreview('')}
                                        className="uploaded-image-remove">
                                        <IoCloseSharp />
                                    </button>
                                </div>
                            )}
                        </div>

                        <div className="form-input-item mt-3">
                            <label htmlFor="name">Customer Benefit </label>
                            <input
                                type="text"
                                id="name"
                                placeholder="Enter Benefit "
                                value={name}
                                onChange={e => setName(e.target.value)}
                            />
                        </div>

                        <div className="form-input-item mt-3">
                            <label htmlFor="short_description">
                                Short Description
                            </label>
                            <input
                                type="text"
                                id="short_description"
                                placeholder="Enter Short Description"
                                value={shortDescription}
                                onChange={e =>
                                    setShortDescription(e.target.value)
                                }
                            />
                        </div>

                        <div className="model-btn-items">
                            <button className="custom-btn-alt" type="submit">
                                {editingProduct ? 'Update' : 'Create'}
                            </button>
                            <button
                                type="button"
                                className="close-button"
                                onClick={() => setIsModalOpen(false)}>
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            </LayoutModal>
        </div>
    )
}

export default CustomerBenefit
