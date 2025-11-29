import React, { useState, useEffect } from 'react'
import LayoutModal from '../AllModel/LayoutModal'
import { IoCloseSharp } from 'react-icons/io5'
import { LuImagePlus } from 'react-icons/lu'
import axios from 'axios'
import toast from 'react-hot-toast'
import DeleteButton from '@/components/DeleteModel/DeleteButton'
import { FaRegEdit } from 'react-icons/fa'

const NewArrivalBanner = ({ shop, baseUri, user }) => {
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [newArrivalBanners, setNewArrivalBanners] = useState([])
    const [selectedFile, setSelectedFile] = useState(null) // Stores the selected file
    const [preview, setPreview] = useState('') // Stores the preview URL
    const [link, setLink] = useState('') // Stores the product link
    const [editingProduct, setEditingProduct] = useState(null) // Stores the product being edited
    const [canUpload, setCanUpload] = useState(true) // Controls the "Upload Product" button
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        if (shop?.id) {
            fetchNewArrivalBanners()
        }
    }, [shop?.id, baseUri])

    // Fetch all new arrival Banners for the shop
    const fetchNewArrivalBanners = async () => {
        setLoading(true) // Start loading
        try {
            const response = await axios.get(
                `${baseUri}/api/new-arrival/${shop.id}`,
            )
            setNewArrivalBanners(response.data)
            setCanUpload(response.data.length < 3)
        } catch (error) {
            console.error('Error fetching new arrival Banners:', error)
        }
        setLoading(false) // Stop loading
    }

    // Handle file selection
    const handleImageChange = e => {
        const file = e.target.files[0]
        if (file) {
            setSelectedFile(file)
            setPreview(URL.createObjectURL(file))
        }
    }

    // Open the modal for adding a new new arrival product
    const handleAddProduct = () => {
        setIsModalOpen(true)
        setSelectedFile(null)
        setPreview('')
        setLink('')
        setEditingProduct(null)
    }

    // Open the modal for editing a new arrival product
    const handleEditBanner = product => {
        setIsModalOpen(true)
        setEditingProduct(product)
        setPreview(`${baseUri}/storage/${product.image}`)
        setLink(product.link)
    }

    // Upload or update a new arrival product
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
        formData.append('link', link)

        if (selectedFile) {
            formData.append('image', selectedFile)
        }

        try {
            if (editingProduct) {
                await axios.post(
                    `${baseUri}/api/new-arrival/${editingProduct.id}`,
                    formData,
                    {
                        headers: { 'Content-Type': 'multipart/form-data' },
                    },
                )
            } else {
                await axios.post(`${baseUri}/api/new-arrival`, formData, {
                    headers: { 'Content-Type': 'multipart/form-data' },
                })
            }

            setIsModalOpen(false)
            toast.success('Arrival Banner uploaded successfully!', {
                position: 'top-right',
                autoClose: 3000,
            })
            fetchNewArrivalBanners() // Refresh after upload or update
        } catch (error) {
            console.error('Error saving new arrival product:', error)
        }
    }

    const handleDeleteBanner = async id => {
        try {
            await axios.delete(`${baseUri}/api/new-arrival/${id}`)
            fetchNewArrivalBanners()
            toast.success('Arrival Banner deleted successfully!', {
                position: 'top-right',
                autoClose: 3000,
            })
        } catch (error) {
            console.error('Error deleting Arrival Banner:', error)
            toast.error('Failed to delete Arrival Banner!', {
                position: 'top-right',
                autoClose: 3000,
            })
        }
    }

    return (
        <div className="custom-element-item">
            <div className="custom-element-header">
                <div className="custom-element-title">
                    <h3>New Arrival Banners</h3>
                    <p>Select up to 3 items for your new arrivals.</p>
                </div>
                <button
                    className="custom-btn-alt"
                    onClick={handleAddProduct}
                    disabled={!canUpload}>
                    <span>
                        {canUpload
                            ? 'Upload Product'
                            : 'You have reached the limit'}
                    </span>
                </button>
            </div>

            <div className="custom-element-content">
                {loading ? (
                    <p>Loading banners...</p>
                ) : newArrivalBanners.length === 0 ? (
                    <p>*** No new arrival Banners ***</p>
                ) : (
                    <div className="uploaded-images">
                        {newArrivalBanners.map((banner, index) => (
                            <div
                                key={index}
                                className="uploaded-image-container">
                                <img
                                    src={`${baseUri}/storage/${banner.image}`}
                                    alt={`New Arrival-${index}`}
                                />
                                <div className="image-actions">
                                    <button
                                        onClick={() => handleEditBanner(banner)}
                                        className="edit-button category-edit-btn">
                                        <FaRegEdit />
                                    </button>
                                    <DeleteButton
                                        onDelete={() =>
                                            handleDeleteBanner(banner.id)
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
                                ? 'Edit New Arrival Banner'
                                : 'Add New Arrival Banner'}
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
                            <label htmlFor="link">Link</label>
                            <input
                                type="text"
                                name="link"
                                id="link"
                                placeholder="Enter Your Link"
                                value={link}
                                onChange={e => setLink(e.target.value)}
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

export default NewArrivalBanner
