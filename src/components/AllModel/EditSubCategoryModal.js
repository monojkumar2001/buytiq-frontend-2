import React, { useState, useEffect } from 'react'
import LayoutModal from './LayoutModal'
import { FaRegEdit } from 'react-icons/fa'
import { LuImagePlus } from 'react-icons/lu'
import axios from 'axios'
import toast from 'react-hot-toast'
import { mutate } from 'swr'
import { IoCloseSharp } from 'react-icons/io5'
import { useAuth } from '@/hooks/auth'

const EditSubCategoryModal = ({ subCategoryId, closeModal }) => {
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [subCategory, setSubCategory] = useState(null)
    const [preview, setPreview] = useState('')
    const [selectedFile, setSelectedFile] = useState(null)
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const { user } = useAuth({ middleware: 'auth' })

    const [isSubCategoryStatus, setIsSubCategoryStatus] = useState(false)
    const [categories, setCategories] = useState([])

    // Loading and Progress State
    const [loading, setLoading] = useState(false)
    const [progress, setProgress] = useState(0)

    // Fetch categories for dropdown
    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await axios.get(
                    `${baseUri}/api/categories?user_id=${user?.id}`,
                )
                if (response.data.categories) {
                    setCategories(response.data.categories)
                }
            } catch (error) {
                console.error('Error fetching categories:', error)
            }
        }

        if (user?.id) {
            fetchCategories()
        }
    }, [user?.id])

    useEffect(() => {
        if (subCategoryId) {
            const token = localStorage.getItem('token')
            axios
                .get(`${baseUri}/api/sub-categories/${subCategoryId}`, {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                })
                .then(response => {
                    const fetchedSubCategory = response.data.data
                    console.log(
                        'Fetched sub-category data:',
                        fetchedSubCategory,
                    )
                    setSubCategory(fetchedSubCategory)
                    setIsSubCategoryStatus(fetchedSubCategory.status === 1)

                    if (fetchedSubCategory.image) {
                        setPreview(
                            `${baseUri}/sub_category_images/${fetchedSubCategory.image}`,
                        )
                    }
                })
                .catch(error => {
                    console.error('Error fetching sub-category:', error)
                })
        }
    }, [subCategoryId])

    const openModal = () => {
        setIsModalOpen(true)
    }

    const handleImageChange = e => {
        const file = e.target.files[0]
        if (file) {
            setSelectedFile(file)
            setPreview(URL.createObjectURL(file))
        }
    }

    const handleUpdate = async e => {
        e.preventDefault()

        console.log('Current subCategory state:', subCategory)

        if (!subCategory || !subCategory.name || !subCategory.category_id) {
            toast.error('Sub-category name and category are required.', {
                duration: 4000,
                position: 'top-right',
            })
            return
        }

        const formData = new FormData()
        formData.append('_method', 'PUT')
        formData.append('name', subCategory.name || '')
        formData.append('description', subCategory.description || '')
        formData.append('category_id', subCategory.category_id || '')
        formData.append('sort_order', subCategory.sort_order || 0)
        formData.append('status', isSubCategoryStatus ? 1 : 0)

        if (selectedFile) {
            formData.append('image', selectedFile)
        }

        // Debug: Log the form data
        console.log('Form data being sent:')
        for (let [key, value] of formData.entries()) {
            console.log(key, value)
        }

        setLoading(true)
        setProgress(0)

        try {
            const token = localStorage.getItem('token')
            const response = await axios.post(
                `${baseUri}/api/sub-categories/${subCategoryId}`,
                formData,
                {
                    headers: {
                        'Content-Type': 'multipart/form-data',
                        Authorization: `Bearer ${token}`,
                    },
                    onUploadProgress: progressEvent => {
                        if (progressEvent.total) {
                            setProgress(
                                Math.round(
                                    (progressEvent.loaded * 100) /
                                        progressEvent.total,
                                ),
                            )
                        }
                    },
                },
            )

            if (response.data.success) {
                toast.success('Sub-category updated successfully.', {
                    duration: 4000,
                    position: 'top-right',
                })
                setIsModalOpen(false)
                closeModal()
                mutate(`${baseUri}/api/sub-categories`)
            } else {
                toast.error(
                    response.data.message ||
                        'Failed to update the sub-category.',
                    { duration: 4000, position: 'top-right' },
                )
            }
        } catch (error) {
            console.error('Error updating sub-category:', error)
            toast.error('An error occurred. Please try again.', {
                duration: 4000,
                position: 'top-right',
            })
        } finally {
            setLoading(false)
        }
    }

    return (
        <>
            <div className="category-item-left" onClick={openModal}>
                <button className="category-edit-btn">
                    <FaRegEdit />
                </button>
            </div>
            <LayoutModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}>
                <div className="model-content-wrapper">
                    <form onSubmit={handleUpdate}>
                        <h1 className="model-item-title">
                            Update Sub-Category
                        </h1>
                        {subCategory && (
                            <>
                                <div className="form-input-item mt-4">
                                    <label htmlFor="category_id">
                                        Parent Category
                                    </label>
                                    <select
                                        name="category_id"
                                        id="category_id"
                                        value={subCategory?.category_id || ''}
                                        onChange={e =>
                                            setSubCategory({
                                                ...subCategory,
                                                category_id: e.target.value,
                                            })
                                        }
                                        className="form-select"
                                        required>
                                        <option value="">
                                            Select Category
                                        </option>
                                        {categories.map(category => (
                                            <option
                                                key={category.id}
                                                value={category.id}>
                                                {category.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div className="form-input-item">
                                    <div className="product-upload-img">
                                        <div className="upload-btn-wrapper">
                                            <button className="upload-btn">
                                                <span>
                                                    <LuImagePlus />
                                                </span>
                                                Sub-Category Image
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
                                                <div className="uploaded-image-container-img uploaded-Sub-Category-container-img">
                                                    <img
                                                        src={preview}
                                                        alt="Selected Sub-Category"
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
                                    <small>
                                        N.B: Recommended Image size is 120 x 120
                                        pixels.
                                    </small>
                                </div>

                                <div className="form-input-item">
                                    <label htmlFor="name">
                                        Sub-Category Name
                                    </label>
                                    <input
                                        type="text"
                                        name="name"
                                        id="name"
                                        placeholder="Sub-Category Name"
                                        value={subCategory?.name || ''}
                                        onChange={e =>
                                            setSubCategory({
                                                ...subCategory,
                                                name: e.target.value,
                                            })
                                        }
                                        required
                                    />
                                </div>

                                <div className="form-input-item">
                                    <label htmlFor="description">
                                        Description
                                    </label>
                                    <textarea
                                        name="description"
                                        id="description"
                                        placeholder="Sub-Category Description"
                                        value={subCategory?.description || ''}
                                        onChange={e =>
                                            setSubCategory({
                                                ...subCategory,
                                                description: e.target.value,
                                            })
                                        }
                                        rows="3"
                                    />
                                </div>

                                {/* <div className="form-input-item">
                                    <label htmlFor="sort_order">Sort Order</label>
                                    <input
                                        type="number"
                                        name="sort_order"
                                        id="sort_order"
                                        placeholder="0"
                                        value={subCategory?.sort_order || 0}
                                        onChange={e =>
                                            setSubCategory({
                                                ...subCategory,
                                                sort_order: parseInt(e.target.value) || 0,
                                            })
                                        }
                                        min="0"
                                    />
                                </div> */}

                                <div className="mt-3">
                                    <p className="pb-2">Status:</p>
                                    <div className="d-flex align-items-center gap-2">
                                        <label>
                                            <input
                                                type="checkbox"
                                                className="toggle-checkbox"
                                                checked={isSubCategoryStatus}
                                                onChange={() =>
                                                    setIsSubCategoryStatus(
                                                        prevStatus =>
                                                            !prevStatus,
                                                    )
                                                }
                                            />
                                            <span className="toggle"></span>
                                        </label>
                                        <span className="status-label">
                                            {isSubCategoryStatus
                                                ? '[Active]'
                                                : '[Inactive]'}
                                        </span>
                                    </div>
                                </div>

                                {loading && (
                                    <div className="progress-wrapper">
                                        <div
                                            className="progress-bar"
                                            style={{
                                                width: `${progress}%`,
                                            }}></div>
                                        <small>Uploading... {progress}%</small>
                                    </div>
                                )}
                            </>
                        )}
                        <div className="model-btn-items mt-3">
                            <button
                                type="submit"
                                className="custom-btn-alt"
                                disabled={loading}>
                                {loading ? 'Updating...' : 'Update'}
                            </button>
                            <button
                                type="button"
                                className="close-button"
                                onClick={() => {
                                    setIsModalOpen(false)
                                    closeModal()
                                }}>
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            </LayoutModal>
        </>
    )
}

export default EditSubCategoryModal
