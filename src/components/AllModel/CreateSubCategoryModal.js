import React, { useState, useEffect } from 'react'
import toast from 'react-hot-toast'
import axios from 'axios'
import { mutate } from 'swr'
import { useAuth } from '@/hooks/auth'
import LayoutModal from './LayoutModal'
import { LuImagePlus } from 'react-icons/lu'
import { IoCloseSharp } from 'react-icons/io5'

const CreateSubCategoryModal = ({ closeModal }) => {
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [errors, setErrors] = useState({})
    const { user } = useAuth({ middleware: 'auth' })
    const [preview, setPreview] = useState('')
    const [selectedFile, setSelectedFile] = useState(null)
    const [isSubCategoryStatus, setIsSubCategoryStatus] = useState(false)
    const [inputField, setInputField] = useState({
        name: '',
        description: '',
        category_id: '',
        sort_order: 0,
    })
    const [loading, setLoading] = useState(false)
    const [progress, setProgress] = useState(0)
    const [categories, setCategories] = useState([])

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

    const openModal = () => setIsModalOpen(true)
    const closeModalHandler = () => setIsModalOpen(false)

    const handleSubCategoryStatus = () => {
        setIsSubCategoryStatus(prevStatus => !prevStatus)
    }

    const inputsHandler = e => {
        const { name, value } = e.target
        setInputField({ ...inputField, [name]: value })
        setErrors(prev => ({ ...prev, [name]: null }))
    }

    const handleImageChange = e => {
        const file = e.target.files[0]
        if (file) {
            setSelectedFile(file)
            setPreview(URL.createObjectURL(file))
            setErrors(prev => ({ ...prev, image: null }))
        }
    }

    const allInfoSubmit = async e => {
        e.preventDefault()

        if (!inputField.category_id) {
            toast.error('Please select a category.', {
                duration: 4000,
                position: 'top-right',
            })
            return
        }

        setLoading(true)
        setProgress(0)

        try {
            const formData = new FormData()
            formData.append('name', inputField.name)
            formData.append('description', inputField.description)
            formData.append('category_id', inputField.category_id)
            formData.append('sort_order', inputField.sort_order)

            // Append image file if selected
            if (selectedFile) {
                formData.append('image', selectedFile)
            }
            formData.append('status', isSubCategoryStatus ? 1 : 0)

            // Get token for authentication
            const token = localStorage.getItem('token')

            // Axios request with progress tracking
            const response = await axios.post(
                `${baseUri}/api/sub-categories`,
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
                toast.success('Sub-category created successfully!', {
                    duration: 4000,
                    position: 'top-right',
                })
                closeModalHandler()
                setInputField({
                    name: '',
                    description: '',
                    category_id: '',
                    sort_order: 0,
                })
                setPreview('')
                setSelectedFile(null)

                // Trigger SWR revalidation
                mutate(`${baseUri}/api/sub-categories`)
                if (closeModal) closeModal()
            } else {
                toast.error(
                    response.data.message || 'Failed to create sub-category.',
                    {
                        duration: 4000,
                        position: 'top-right',
                    },
                )
            }
        } catch (error) {
            if (error.response?.status === 422) {
                setErrors(error.response.data.errors || {})
            } else if (
                error.response?.status === 404 &&
                error.response?.data?.message?.includes('No shop found')
            ) {
                toast.error(
                    'Please create a shop first before adding sub-categories.',
                    {
                        duration: 4000,
                        position: 'top-right',
                    },
                )
            } else {
                toast.error(
                    error.response?.data?.message || 'An error occurred.',
                    {
                        duration: 4000,
                        position: 'top-right',
                    },
                )
            }
        } finally {
            setLoading(false)
        }
    }

    return (
        <>
            <div className="category-item-cards">
                <div
                    onClick={openModal}
                    className="custom-btn-alt create-category-btn">
                    New Sub-Category
                </div>
                <LayoutModal isOpen={isModalOpen} onClose={closeModalHandler}>
                    <div className="model-content-wrapper">
                        <form onSubmit={allInfoSubmit}>
                            <h1 className="model-item-title">
                                New Sub-Category
                            </h1>

                            <div className="form-input-item mt-4">
                                <label htmlFor="category_id">
                                    Parent Category
                                </label>
                                <select
                                    name="category_id"
                                    id="category_id"
                                    onChange={inputsHandler}
                                    value={inputField.category_id}
                                    className="form-select"
                                    required>
                                    <option value="">Select Category</option>
                                    {categories.map(category => (
                                        <option
                                            key={category.id}
                                            value={category.id}>
                                            {category.name}
                                        </option>
                                    ))}
                                </select>
                                {errors.category_id && (
                                    <small className="text-danger text-start">
                                        {errors.category_id[0]}
                                    </small>
                                )}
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
                                            accept="image/png, image/jpg, image/jpeg, image/svg+xml, image/webp"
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
                                                onClick={() => setPreview('')}
                                                className="uploaded-image-remove">
                                                <IoCloseSharp />
                                            </button>
                                        </div>
                                    )}
                                </div>
                                {errors.image && (
                                    <small className="text-danger text-start">
                                        {errors.image[0]}
                                    </small>
                                )}
                                <small>
                                    N.B: Recommended Image size is 120 x 120
                                    pixels.
                                </small>
                            </div>

                            <div className="form-input-item">
                                <label htmlFor="name">Sub-Category Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    id="name"
                                    onChange={inputsHandler}
                                    value={inputField.name}
                                    placeholder="Sub-Category Name"
                                    required
                                />
                                {errors.name && (
                                    <small className="text-danger text-start">
                                        {errors.name[0]}
                                    </small>
                                )}
                            </div>

                            <div className="form-input-item">
                                <label htmlFor="description">Description</label>
                                <textarea
                                    name="description"
                                    id="description"
                                    onChange={inputsHandler}
                                    value={inputField.description}
                                    placeholder="Sub-Category Description"
                                    rows="3"
                                />
                                {errors.description && (
                                    <small className="text-danger text-start">
                                        {errors.description[0]}
                                    </small>
                                )}
                            </div>

                            {/* <div className="form-input-item">
                                <label htmlFor="sort_order">Sort Order</label>
                                <input
                                    type="number"
                                    name="sort_order"
                                    id="sort_order"
                                    onChange={inputsHandler}
                                    value={inputField.sort_order}
                                    placeholder="0"
                                    min="0"
                                />
                                {errors.sort_order && (
                                    <small className="text-danger text-start">
                                        {errors.sort_order[0]}
                                    </small>
                                )}
                            </div> */}

                            <div className="mt-3">
                                <p className="pb-2">Status:</p>
                                <div className="d-flex align-items-center gap-2">
                                    <label>
                                        <input
                                            type="checkbox"
                                            className="toggle-checkbox"
                                            checked={isSubCategoryStatus}
                                            onChange={handleSubCategoryStatus}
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
                                        style={{ width: `${progress}%` }}></div>
                                    <small>Uploading... {progress}%</small>
                                </div>
                            )}

                            <div className="model-btn-items mt-3">
                                <button
                                    className="custom-btn-alt"
                                    type="submit"
                                    disabled={loading}>
                                    {loading ? 'Creating...' : 'Create'}
                                </button>
                                <button
                                    type="button"
                                    className="close-button"
                                    onClick={closeModalHandler}>
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                </LayoutModal>
            </div>
        </>
    )
}

export default CreateSubCategoryModal
