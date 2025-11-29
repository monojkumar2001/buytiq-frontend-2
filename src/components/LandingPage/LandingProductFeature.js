import React, { useState, useEffect } from 'react'
import LayoutModal from '../AllModel/LayoutModal'
import { IoCloseSharp } from 'react-icons/io5'
import { LuImagePlus } from 'react-icons/lu'
import axios from 'axios'
import toast from 'react-hot-toast'
import DeleteButton from '@/components/DeleteModel/DeleteButton'
import { FaRegEdit } from 'react-icons/fa'

const LandingProductFeature = ({ shop, baseUri, user }) => {
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [newProudctFeature, setNewProudctFeature] = useState([])
    const [preview, setPreview] = useState('')
    const [featureBlocks, setFeatureBlocks] = useState([
        {
            file: null,
            preview: '',
            title: '',
            description: '',
        },
    ])
    const [editingProduct, setEditingProduct] = useState(null)
    const [canUpload, setCanUpload] = useState(true)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        if (shop?.id) {
            fetchNewProudctFeature()
        }
    }, [shop?.id, baseUri])

    const fetchNewProudctFeature = async () => {
        setLoading(true)
        try {
            const response = await axios.get(
                `${baseUri}/api/new-arrival/${shop.id}`,
            )
            setNewProudctFeature(response.data)
            setCanUpload(response.data.length < 3)
        } catch (error) {
            console.error('Error fetching Product Feature:', error)
        }
        setLoading(false)
    }
    const removeFeatureBlock = indexToRemove => {
        setFeatureBlocks(prevBlocks =>
            prevBlocks.filter((_, index) => index !== indexToRemove),
        )
    }
    const handleImageChange = (e, index) => {
        const file = e.target.files[0]
        if (file) {
            const updated = [...featureBlocks]
            updated[index].file = file
            updated[index].preview = URL.createObjectURL(file)
            setFeatureBlocks(updated)
        }
    }
    const handleProductImageChange = e => {
        const file = e.target.files[0]
        if (file) {
            const imageUrl = URL.createObjectURL(file)
            setPreview(imageUrl)
        }
    }
    const handleFieldChange = (index, field, value) => {
        const updated = [...featureBlocks]
        updated[index][field] = value
        setFeatureBlocks(updated)
    }

    const addMoreFeatureBlock = () => {
        setFeatureBlocks([
            ...featureBlocks,
            { file: null, preview: '', title: '', description: '' },
        ])
    }

    const handleUpload = async e => {
        e.preventDefault()

        if (featureBlocks.length === 0) return

        for (const block of featureBlocks) {
            const formData = new FormData()
            formData.append('user_id', user.id)
            formData.append('shop_id', shop.id)
            formData.append('feature_title', block.title)
            formData.append('feature_description', block.description)
            if (block.file) formData.append('image', block.file)

            try {
                await axios.post(`${baseUri}/api/new-arrival`, formData, {
                    headers: { 'Content-Type': 'multipart/form-data' },
                })
            } catch (error) {
                console.error('Upload failed:', error)
                toast.error('Upload failed for one of the products.')
            }
        }

        toast.success('Product features uploaded!', { position: 'top-right' })
        setIsModalOpen(false)
        setFeatureBlocks([
            { file: null, preview: '', title: '', description: '' },
        ])
        fetchNewProudctFeature()
    }

    const handleDeleteBanner = async id => {
        try {
            await axios.delete(`${baseUri}/api/new-arrival/${id}`)
            toast.success('Deleted successfully!')
            fetchNewProudctFeature()
        } catch (error) {
            console.error('Delete failed:', error)
        }
    }

    return (
        <div className="custom-element-item">
            <div className="custom-element-header">
                <div className="custom-element-title">
                    <h3>Product Feature</h3>
                </div>
                <button
                    className="custom-btn-alt"
                    onClick={() => setIsModalOpen(true)}
                    disabled={!canUpload}>
                    {canUpload
                        ? 'Upload Product'
                        : 'You have reached the limit'}
                </button>
            </div>

            <div className="custom-element-content">
                {loading ? (
                    <p>Loading banners...</p>
                ) : newProudctFeature.length === 0 ? (
                    <p>*** No Product Feature ***</p>
                ) : (
                    <div className="uploaded-images">
                        {newProudctFeature.map((item, index) => (
                            <div
                                key={index}
                                className="uploaded-image-container">
                                <img
                                    src={`${baseUri}/storage/${item.image}`}
                                    alt={`Banner-${index}`}
                                />
                                <div className="image-actions">
                                    <button
                                        onClick={() =>
                                            setEditingProduct(item)
                                        }
                                        className="edit-button category-edit-btn">
                                        <FaRegEdit />
                                    </button>
                                    <DeleteButton
                                        onDelete={() =>
                                            handleDeleteBanner(item.id)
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
                            Add Product Features
                        </h4>
                        <div className="product-upload-img">
                            <label className="mb-2">Product Image</label>
                            <div className="upload-btn-wrapper">
                                <button className="upload-btn">
                                    <span>
                                        <LuImagePlus />
                                    </span>
                                    Product Image
                                </button>
                                <input
                                    type="file"
                                    name="image"
                                    accept="image/*"
                                    onChange={handleProductImageChange}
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
                        {featureBlocks.map((block, index) => (
                            <div key={index} className="feature-product-block">
                                {index > 0 && (
                                    <button
                                        type="button"
                                        className="remove-feature-block-btn"
                                        onClick={() =>
                                            removeFeatureBlock(index)
                                        }>
                                        Remove
                                    </button>
                                )}
                                <div className="product-upload-img">
                                    <label className="mb-3">
                                        Features Image
                                    </label>
                                    <div className="upload-btn-wrapper">
                                        <button
                                            className="upload-btn"
                                            type="button">
                                            <LuImagePlus /> Features Image
                                        </button>
                                        <input
                                            type="file"
                                            name="image"
                                            accept="image/*"
                                            onChange={e =>
                                                handleImageChange(e, index)
                                            }
                                        />
                                    </div>
                                    {block.preview && (
                                        <div className="uploaded-image-container">
                                            <div className="uploaded-image-container-img">
                                                <img
                                                    src={block.preview}
                                                    alt="Preview"
                                                />
                                            </div>
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    const updated = [
                                                        ...featureBlocks,
                                                    ]
                                                    updated[index].preview = ''
                                                    updated[index].file = null
                                                    setFeatureBlocks(updated)
                                                }}
                                                className="uploaded-image-remove">
                                                <IoCloseSharp />
                                            </button>
                                        </div>
                                    )}
                                </div>
                                <div className="form-input-item mt-3">
                                    <label>Feature Title</label>
                                    <input
                                        type="text"
                                        placeholder="Enter title"
                                        value={block.title}
                                        onChange={e =>
                                            handleFieldChange(
                                                index,
                                                'title',
                                                e.target.value,
                                            )
                                        }
                                    />
                                </div>
                                <div className="form-input-item mt-3">
                                    <label>Short Description</label>
                                    <textarea
                                        type="text"
                                        placeholder="Enter description"
                                        maxLength={50}
                                        value={block.description}
                                        onChange={e =>
                                            handleFieldChange(
                                                index,
                                                'description',
                                                e.target.value,
                                            )
                                        }
                                        cols="30"
                                        rows="2"></textarea>

                                    <small className="d-flex justify-content-end">
                                        {block.description.length}/50
                                    </small>
                                </div>
                            </div>
                        ))}

                        <button
                            type="button"
                            className="custom-btn-alt "
                            onClick={addMoreFeatureBlock}>
                            + ADD MORE
                        </button>

                        <div className="model-btn-items mt-3">
                            <button type="submit" className="custom-btn-alt">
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

export default LandingProductFeature
