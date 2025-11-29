import React, { useState, useEffect } from 'react'
import LayoutModal from '../AllModel/LayoutModal'
import { IoCloseSharp } from 'react-icons/io5'
import { LuImagePlus } from 'react-icons/lu'
import axios from 'axios'
import DeleteButton from '@/components/DeleteModel/DeleteButton'
import { FaRegEdit } from 'react-icons/fa'
import toast from 'react-hot-toast'
const HomeBanner = ({ shop, baseUri, user }) => {
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [banners, setBanners] = useState([])
    const [selectedFile, setSelectedFile] = useState(null)
    const [preview, setPreview] = useState('')
    const [link, setLink] = useState('')
    const [editingBanner, setEditingBanner] = useState(null)
    const [canUpload, setCanUpload] = useState(true)
    const [loading, setLoading] = useState(true)
    const [errorMessage, setErrorMessage] = useState('')
    useEffect(() => {
        if (shop?.id) {
            fetchBanners()
        }
    }, [shop?.id, baseUri])

    const fetchBanners = async () => {
        setLoading(true)
        try {
            const response = await axios.get(
                `${baseUri}/api/sliders/${shop.id}`,
            )
            console.log('Fetched Banners:', response.data)
            setBanners(response.data)
            setCanUpload(response.data.length < 5)
        } catch (error) {
            console.error('Error fetching banners:', error)
        }
        setLoading(false)
    }

    const handleImageChange = e => {
        const file = e.target.files[0]
        const maxSize = 4 * 1024 * 1024

        if (file) {
            if (file.size > maxSize) {
                setErrorMessage(
                    'File size exceeds 4MB. Please upload a smaller image.',
                )
                return
            }
            setErrorMessage('')
            setSelectedFile(file)
            const reader = new FileReader()
            reader.onloadend = () => setPreview(reader.result)
            reader.readAsDataURL(file)
        }
    }

    const handleAddBanner = () => {
        setIsModalOpen(true)
        setSelectedFile(null)
        setPreview('')
        setLink('')
        setEditingBanner(null)
    }

    const handleEditBanner = banner => {
        setIsModalOpen(true)
        setEditingBanner(banner)
        setPreview(`${baseUri}/storage/${banner.image}`)
        setLink(banner.link)
    }

    const handleUpload = async e => {
        e.preventDefault()

        if (!selectedFile && !editingBanner) {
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
            if (editingBanner) {
                await axios.post(
                    `${baseUri}/api/sliders/${editingBanner.id}`,
                    formData,
                    {
                        headers: { 'Content-Type': 'multipart/form-data' },
                    },
                )
            } else {
                await axios.post(`${baseUri}/api/sliders`, formData, {
                    headers: { 'Content-Type': 'multipart/form-data' },
                })
            }
            setIsModalOpen(false)
            toast.success('Banner uploaded successfully!', {
                position: 'top-right',
                autoClose: 4000,
            })
            fetchBanners()
        } catch (error) {
            console.error('Error saving banner:', error)
        }
    }

    const handleDeleteBanner = async id => {
        try {
            await axios.delete(`${baseUri}/api/sliders/${id}`)
            fetchBanners()
            toast.success('Banner deleted successfully!', {
                position: 'top-right',
                autoClose: 3000,
            })
        } catch (error) {
            console.error('Error deleting banner:', error)
            toast.error('Failed to delete banner!', {
                position: 'top-right',
                autoClose: 3000,
            })
        }
    }

    return (
        <div className="custom-element-item">
            <div className="custom-element-header">
                <div className="custom-element-title">
                    <h3>Add Home Banners</h3>
                    <p>Select 5 banners to display on your website.</p>
                </div>
                <button
                    className="custom-btn-alt"
                    onClick={handleAddBanner}
                    disabled={!canUpload}>
                    <span>
                        {canUpload
                            ? 'Upload Banner'
                            : 'Your Banner create limit reached'}
                    </span>
                </button>
            </div>

            <div className="custom-element-content">
                {loading ? (
                    <p>Loading banners...</p>
                ) : banners.length === 0 ? (
                    <p>***No banners available***</p>
                ) : (
                    <div className="uploaded-images">
                        {banners.map((banner, index) => (
                            <div
                                key={index}
                                className="uploaded-image-container">
                                <img
                                    src={`${baseUri}/storage/${banner.image}`}
                                    alt={`Banner-${index}`}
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
                            {editingBanner
                                ? 'Edit Home Page Banner'
                                : 'Add Home Page Banner'}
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
                                <div className="uploaded-image-container mb-2">
                                    <div className="uploaded-image-container-img">
                                        <img
                                            src={preview}
                                            alt="Selected Banner"
                                        />
                                    </div>
                                    <button
                                        onClick={() => setPreview('')}
                                        className="uploaded-image-remove">
                                        <IoCloseSharp />
                                    </button>
                                </div>
                            )}

                            {errorMessage && (
                                <p className="error-message">{errorMessage}</p>
                            )}
                        </div>

                        <p className="mt-2">
                            N.B: Recommended banner size is 1600x500 pixels. Max
                            file size is 4MB.
                        </p>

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
                                {editingBanner ? 'Update' : 'Create'}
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

export default HomeBanner
