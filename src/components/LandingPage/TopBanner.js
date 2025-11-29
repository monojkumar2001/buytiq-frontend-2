import React, { useState, useEffect, useCallback } from 'react'
import LayoutModal from '../AllModel/LayoutModal'
import { IoCloseSharp } from 'react-icons/io5'
import { LuImagePlus } from 'react-icons/lu'
import axios from 'axios'
import toast from 'react-hot-toast'
import useSWR from 'swr'
import { fetcher } from '@/lib/fetcher'
import { optimizeImage, validateLandingPageForm, debouncedSave } from '@/utils/landingPageUtils'

const TopBanner = ({ shop, baseUri, user }) => {
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [banners, setBanners] = useState([])
    const [loading, setLoading] = useState(false)

    // Fetch existing banners
    const { data: existingBanners, error, mutate } = useSWR(
        user && shop ? `${baseUri}/api/landing-pages/top-banners/${user.id}/${shop.id}` : null,
        fetcher
    )

    useEffect(() => {
        if (existingBanners) {
            setBanners(existingBanners.length > 0 ? existingBanners : [{
                id: Date.now(),
                background_image: '',
                product_image: '',
                small_title: '',
                title: '',
                short_description: '',
                button_name: '',
                button_link: '',
            }])
        }
    }, [existingBanners])
    const handleInputChange = (index, field, value) => {
        const updatedBanners = banners.map((banner, i) =>
            i === index ? { ...banner, [field]: value } : banner,
        )
        setBanners(updatedBanners)
    }

    const handleImageChange = (index, field, event) => {
        const file = event.target.files[0]
        if (file) {
            const reader = new FileReader()
            reader.onloadend = () => {
                handleInputChange(index, field, reader.result)
            }
            reader.readAsDataURL(file)
        }
    }

    const cloneBanner = index => {
        const newBanner = { ...banners[index], id: Date.now() }
        setBanners([...banners, newBanner])
    }

    const removeBanner = index => {
        const updatedBanners = banners.filter((_, i) => i !== index)
        setBanners(updatedBanners)
    }

    const handleSubmit = useCallback(async e => {
        e.preventDefault()

        // Validate form data
        const validation = validateLandingPageForm({ title: banners[0]?.title })
        if (!validation.isValid) {
            toast.error(validation.errors.title || 'Please fill in required fields')
            return
        }

        setLoading(true)
        try {
            await axios.post(`${baseUri}/api/landing-pages/top-banner`, {
                user_id: user.id,
                shop_id: shop.id,
                top_banners: banners,
            })

            toast.success('Top Banners Updated Successfully!', {
                position: 'top-right',
            })

            mutate() // Refresh data
            setIsModalOpen(false)
        } catch (error) {
            console.error('Error updating banners:', error.response?.data || error)
            toast.error('Failed to update banners!', { position: 'top-right' })
        } finally {
            setLoading(false)
        }
    }, [banners, user.id, shop.id, baseUri, mutate])
    const handleRemoveImage = index => {
        const updatedBanners = [...banners]
        updatedBanners[index].background_image = ''
        setBanners(updatedBanners)
    }
    return (
        <div className="custom-element-item">
            {/* 🟢 Live Preview Section */}
            <div className="custom-element-header">
                <div className="custom-element-title">
                    <h3>Top Banner</h3>
                    <p>Add multiple banners to enhance your website.</p>
                </div>
                <button
                    className="custom-btn-alt"
                    onClick={() => setIsModalOpen(true)}>
                    <span>Manage Banners</span>
                </button>
            </div>

            {/* 🟢 Live Preview */}
            {banners.map((banner, index) => (
                <div key={index} className="banner-preview">
                    {banner.background_image && (
                        <img src={banner.background_image} alt="Background" />
                    )}
                    <h4>{banner.title}</h4>
                    <p>{banner.short_description}</p>
                    {banner.button_name && (
                        <a href={banner.button_link} className="preview-button">
                            {banner.button_name}
                        </a>
                    )}
                </div>
            ))}

            {/* 🟢 Modal for Managing Banners */}
            <LayoutModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}>
                <div className="custom-content-wrapper">
                    <h4 className="custom-theme-title">Manage Top Banners</h4>

                    <form onSubmit={handleSubmit}>
                        {banners.map((banner, index) => (
                            <div key={banner.id} className="banner-section">
                                <h5>Banner {index + 1}</h5>
                                <div className="product-upload-img">
                                    <div className="upload-btn-wrapper">
                                        <button className="upload-btn">
                                            <span>
                                                <LuImagePlus />
                                            </span>
                                            Background Image
                                        </button>
                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={e =>
                                                handleImageChange(
                                                    index,
                                                    'background_image',
                                                    e,
                                                )
                                            }
                                        />
                                    </div>

                                    {banner.background_image && (
                                        <div className="uploaded-image-container">
                                            <div className="uploaded-image-container-img">
                                                <img
                                                    src={
                                                        banner.background_image
                                                    }
                                                    alt="Selected Product"
                                                />
                                            </div>
                                            <button
                                                onClick={() =>
                                                    handleRemoveImage(index)
                                                }
                                                className="uploaded-image-remove">
                                                <IoCloseSharp />
                                            </button>
                                        </div>
                                    )}
                                </div>

                                <div className="form-input-item mt-1">
                                    <label htmlFor="title">Title</label>
                                    <input
                                        type="text"
                                        id="title"
                                        placeholder="Title"
                                        value={banner.title}
                                        onChange={e =>
                                            handleInputChange(
                                                index,
                                                'title',
                                                e.target.value,
                                            )
                                        }
                                    />
                                </div>
                                <div className="form-input-item mt-3">
                                    <label htmlFor="short_description">
                                        Short Description
                                    </label>
                                    <textarea
                                        id="short_description"
                                        placeholder="Short Description"
                                        value={banner.short_description}
                                        onChange={e =>
                                            handleInputChange(
                                                index,
                                                'short_description',
                                                e.target.value,
                                            )
                                        }></textarea>
                                </div>
                                <div className="form-input-item mt-3">
                                    <label htmlFor="button_name">
                                        Button Name
                                    </label>
                                    <input
                                        type="text"
                                        id="button_name"
                                        placeholder="Button Name"
                                        value={banner.button_name}
                                        onChange={e =>
                                            handleInputChange(
                                                index,
                                                'button_name',
                                                e.target.value,
                                            )
                                        }
                                    />
                                </div>
                                <div className="form-input-item mt-3">
                                    <label htmlFor="button_link">
                                        Button Link
                                    </label>
                                    <input
                                        id="button_link"
                                        type="text"
                                        placeholder="Button Link"
                                        value={banner.button_link}
                                        onChange={e =>
                                            handleInputChange(
                                                index,
                                                'button_link',
                                                e.target.value,
                                            )
                                        }
                                    />
                                </div>

                                {loading && (
                                    <div className="progress-wrapper">
                                        <div
                                            className="progress-bar"
                                            style={{
                                                width: `${progress}%`,
                                            }}></div>
                                        <small>Saving... {progress}%</small>
                                    </div>
                                )}
                            </div>
                        ))}

                        <div className="model-btn-items mt-3">
                            <button
                                type="submit"
                                className="custom-btn-alt"
                                disabled={loading}>
                                {loading ? 'Save...' : 'Save'}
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

export default TopBanner
