import React, { useState } from 'react'
import LayoutModal from '../AllModel/LayoutModal'
import { IoCloseSharp } from 'react-icons/io5'
import { LuImagePlus } from 'react-icons/lu'
import axios from 'axios'
import toast from 'react-hot-toast'

const TopMarquee = ({ shop, baseUri, user }) => {
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [announcements, setAnnouncements] = useState([
        { id: Date.now(), title: '' },
    ])
    const [loading, setLoading] = useState(false)

    const handleInputChange = (index, field, value) => {
        setAnnouncements(prev =>
            prev.map((announcement, i) =>
                i === index
                    ? { ...announcement, [field]: value }
                    : announcement,
            ),
        )
    }

    const handleSubmit = async e => {
        e.preventDefault()
        setLoading(true)

        try {
            await axios.post(`${baseUri}/api/landing-pages/top-banner`, {
                user_id: user.id,
                top_banners: announcements,
            })

            toast.success('Announcement Updated Successfully!', {
                position: 'top-right',
            })
            setIsModalOpen(false)
        } catch (error) {
            console.error(
                'Error updating Announcement:',
                error?.response?.data || error,
            )
            toast.error('Failed to update Announcement!', {
                position: 'top-right',
            })
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="custom-element-item">
            {/* Header */}
            <div className="custom-element-header">
                <div className="custom-element-title">
                    <h3>Top Offer Announcement</h3>
                </div>
                <button
                    className="custom-btn-alt"
                    onClick={() => setIsModalOpen(true)}>
                    <span>Add Offer</span>
                </button>
            </div>

            {/* Live Preview */}
            {announcements.map(announcement => (
                <div key={announcement.id} className="banner-preview">
                    <h4>{announcement.title}</h4>
                </div>
            ))}

            {/* Modal */}
            <LayoutModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}>
                <div className="custom-content-wrapper">
                    <h4 className="custom-theme-title">Offer Announcement</h4>
                    <form onSubmit={handleSubmit}>
                        {announcements.map((announcement, index) => (
                            <div
                                key={announcement.id}
                                className="banner-section">
                                <h5>Offer Announcement</h5>
                                <div className="form-input-item mt-1">
                                    <label htmlFor={`title-${announcement.id}`}>
                                        Title
                                    </label>
                                    <input
                                        type="text"
                                        id={`title-${announcement.id}`}
                                        placeholder="Title"
                                        value={announcement.title}
                                        onChange={e =>
                                            handleInputChange(
                                                index,
                                                'title',
                                                e.target.value,
                                            )
                                        }
                                    />
                                </div>
                            </div>
                        ))}

                        <div className="model-btn-items mt-3">
                            <button
                                type="submit"
                                className="custom-btn-alt"
                                disabled={loading}>
                                {loading ? 'Saving...' : 'Save'}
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

export default TopMarquee
