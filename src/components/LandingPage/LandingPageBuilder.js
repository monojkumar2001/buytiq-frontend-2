import React, { useState, useEffect, useCallback } from 'react'
import LayoutModal from '../AllModel/LayoutModal'
import { IoCloseSharp } from 'react-icons/io5'
import { LuImagePlus } from 'react-icons/lu'
import axios from 'axios'
import toast from 'react-hot-toast'
import DeleteButton from '@/components/DeleteModel/DeleteButton'
import { FaRegEdit } from 'react-icons/fa'
import useSWR from 'swr'
import { fetcher } from '@/lib/fetcher'

const LandingPageBuilder = ({ shop, baseUri, user }) => {
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [activeSection, setActiveSection] = useState(null)
    const [sections, setSections] = useState([])
    const [loading, setLoading] = useState(false)

    // Fetch all sections
    const { data: sectionsData, error, mutate } = useSWR(
        user && shop ? `${baseUri}/api/landing-pages/sections/${user.id}/${shop.id}` : null,
        fetcher
    )

    useEffect(() => {
        if (sectionsData) {
            setSections(sectionsData)
        }
    }, [sectionsData])

    const sectionTypes = [
        { id: 'hero', name: 'Hero Section', icon: '🏠' },
        { id: 'banner', name: 'Top Banner', icon: '🎯' },
        { id: 'product', name: 'Product Showcase', icon: '📦' },
        { id: 'features', name: 'Features', icon: '⭐' },
        { id: 'benefits', name: 'Customer Benefits', icon: '💎' },
        { id: 'video', name: 'Product Video', icon: '🎥' },
        { id: 'testimonials', name: 'Testimonials', icon: '💬' },
        { id: 'cta', name: 'Call to Action', icon: '📢' },
        { id: 'footer', name: 'Footer', icon: '🔗' }
    ]

    const handleAddSection = (sectionType) => {
        setActiveSection(sectionType)
        setIsModalOpen(true)
    }

    const handleEditSection = (section) => {
        setActiveSection(section)
        setIsModalOpen(true)
    }

    const handleDeleteSection = async (sectionId) => {
        try {
            await axios.delete(`${baseUri}/api/landing-pages/sections/${sectionId}`)
            toast.success('Section deleted successfully!')
            mutate()
        } catch (error) {
            console.error('Error deleting section:', error)
            toast.error('Failed to delete section!')
        }
    }

    const handleSaveSection = async (sectionData) => {
        setLoading(true)
        try {
            if (activeSection.id) {
                // Update existing section
                await axios.put(`${baseUri}/api/landing-pages/sections/${activeSection.id}`, {
                    ...sectionData,
                    user_id: user.id,
                    shop_id: shop.id
                })
                toast.success('Section updated successfully!')
            } else {
                // Create new section
                await axios.post(`${baseUri}/api/landing-pages/sections`, {
                    ...sectionData,
                    user_id: user.id,
                    shop_id: shop.id,
                    section_type: activeSection.id
                })
                toast.success('Section created successfully!')
            }
            mutate()
            setIsModalOpen(false)
            setActiveSection(null)
        } catch (error) {
            console.error('Error saving section:', error)
            toast.error('Failed to save section!')
        } finally {
            setLoading(false)
        }
    }

    const moveSection = async (sectionId, direction) => {
        try {
            await axios.post(`${baseUri}/api/landing-pages/sections/${sectionId}/move`, {
                direction: direction
            })
            mutate()
        } catch (error) {
            console.error('Error moving section:', error)
            toast.error('Failed to move section!')
        }
    }

    if (error) {
        return (
            <div className="custom-element-item">
                <div className="alert alert-danger">
                    Error loading sections: {error.message}
                </div>
            </div>
        )
    }

    return (
        <div className="custom-element-item">
            <div className="custom-element-header">
                <div className="custom-element-title">
                    <h3>Landing Page Builder</h3>
                    <p>Build your landing page by adding and arranging sections</p>
                </div>
            </div>

            {/* Available Sections */}
            <div className="available-sections mb-4">
                <h5>Available Sections</h5>
                <div className="row">
                    {sectionTypes.map(sectionType => (
                        <div key={sectionType.id} className="col-md-4 mb-3">
                            <button
                                className="btn btn-outline-primary w-100 d-flex align-items-center justify-content-center"
                                onClick={() => handleAddSection(sectionType)}
                                style={{ minHeight: '60px' }}
                            >
                                <span className="me-2">{sectionType.icon}</span>
                                {sectionType.name}
                            </button>
                        </div>
                    ))}
                </div>
            </div>

            {/* Current Sections */}
            <div className="current-sections">
                <h5>Current Sections</h5>
                {sections.length === 0 ? (
                    <div className="alert alert-info">
                        No sections added yet. Add sections from above to build your landing page.
                    </div>
                ) : (
                    <div className="sections-list">
                        {sections.map((section, index) => (
                            <div key={section.id} className="section-item d-flex align-items-center justify-content-between p-3 mb-2 border rounded">
                                <div className="d-flex align-items-center">
                                    <span className="me-3">{sectionTypes.find(s => s.id === section.section_type)?.icon || '📄'}</span>
                                    <div>
                                        <h6 className="mb-0">{section.title || sectionTypes.find(s => s.id === section.section_type)?.name}</h6>
                                        <small className="text-muted">{section.section_type}</small>
                                    </div>
                                </div>
                                <div className="d-flex align-items-center gap-2">
                                    <button
                                        className="btn btn-sm btn-outline-secondary"
                                        onClick={() => moveSection(section.id, 'up')}
                                        disabled={index === 0}
                                    >
                                        ↑
                                    </button>
                                    <button
                                        className="btn btn-sm btn-outline-secondary"
                                        onClick={() => moveSection(section.id, 'down')}
                                        disabled={index === sections.length - 1}
                                    >
                                        ↓
                                    </button>
                                    <button
                                        className="btn btn-sm btn-outline-primary"
                                        onClick={() => handleEditSection(section)}
                                    >
                                        <FaRegEdit />
                                    </button>
                                    <DeleteButton
                                        onDelete={() => handleDeleteSection(section.id)}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Section Editor Modal */}
            <LayoutModal
                isOpen={isModalOpen}
                onClose={() => {
                    setIsModalOpen(false)
                    setActiveSection(null)
                }}
            >
                <div className="custom-content-wrapper">
                    <h4 className="custom-theme-title">
                        {activeSection?.id ? 'Edit Section' : 'Add Section'}
                    </h4>
                    
                    {activeSection && (
                        <SectionEditor
                            sectionType={activeSection}
                            onSave={handleSaveSection}
                            onCancel={() => {
                                setIsModalOpen(false)
                                setActiveSection(null)
                            }}
                            loading={loading}
                            baseUri={baseUri}
                            user={user}
                            shop={shop}
                        />
                    )}
                </div>
            </LayoutModal>
        </div>
    )
}

// Section Editor Component
const SectionEditor = ({ sectionType, onSave, onCancel, loading, baseUri, user, shop }) => {
    const [formData, setFormData] = useState({
        title: '',
        content: '',
        image: null,
        preview: '',
        settings: {}
    })

    const handleInputChange = (field, value) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }))
    }

    const handleImageChange = (e) => {
        const file = e.target.files[0]
        if (file) {
            setFormData(prev => ({
                ...prev,
                image: file,
                preview: URL.createObjectURL(file)
            }))
        }
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        onSave(formData)
    }

    return (
        <form onSubmit={handleSubmit}>
            <div className="form-input-item mt-3">
                <label>Section Title</label>
                <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => handleInputChange('title', e.target.value)}
                    placeholder="Enter section title"
                    required
                />
            </div>

            {sectionType.id === 'banner' && (
                <>
                    <div className="form-input-item mt-3">
                        <label>Banner Image</label>
                        <div className="upload-btn-wrapper">
                            <button type="button" className="upload-btn">
                                <LuImagePlus /> Upload Image
                            </button>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleImageChange}
                            />
                        </div>
                        {formData.preview && (
                            <div className="uploaded-image-container mt-2">
                                <img src={formData.preview} alt="Preview" style={{ maxWidth: '200px' }} />
                            </div>
                        )}
                    </div>
                </>
            )}

            <div className="form-input-item mt-3">
                <label>Content</label>
                <textarea
                    value={formData.content}
                    onChange={(e) => handleInputChange('content', e.target.value)}
                    placeholder="Enter section content"
                    rows="4"
                />
            </div>

            <div className="model-btn-items mt-3">
                <button
                    type="submit"
                    className="custom-btn-alt"
                    disabled={loading}
                >
                    {loading ? 'Saving...' : 'Save Section'}
                </button>
                <button
                    type="button"
                    className="close-button"
                    onClick={onCancel}
                >
                    Cancel
                </button>
            </div>
        </form>
    )
}

export default LandingPageBuilder
