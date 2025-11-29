import React, { useState, useEffect } from 'react'
import LayoutModal from '../AllModel/LayoutModal'
import { IoCloseSharp } from 'react-icons/io5'
import { LuImagePlus } from 'react-icons/lu'
import axios from 'axios'
import toast from 'react-hot-toast'
import DeleteButton from '@/components/DeleteModel/DeleteButton'
import { FaRegEdit } from 'react-icons/fa'

const LandingProductVideo = ({ shop, baseUri, user }) => {
    const [videoLink, setVideoLink] = useState('')
    const [thumbnailUrl, setThumbnailUrl] = useState('')
    const [loading, setLoading] = useState(false)
    const handleInputVideoChange = e => {
        const url = e.target.value
        setVideoLink(url)
        const videoId = extractVideoId(url)
        if (videoId) {
            setThumbnailUrl(
                `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`,
            )
        } else {
            setThumbnailUrl('')
        }
    }

    // Extract YouTube video ID
    const extractVideoId = url => {
        const regex = /(?:https?:\/\/)?(?:www\.)?youtube\.com\/(?:watch\?v=|embed\/|v\/|.+\?v=)([^&|\n]+)/
        const matches = url.match(regex)
        return matches ? matches[1] : null
    }

    const handleSaveVideo = async e => {
        e.preventDefault()
        
        if (!videoLink) {
            toast.error('Please enter a YouTube video link!', {
                position: 'top-right',
            })
            return
        }

        const videoId = extractVideoId(videoLink)
        if (!videoId) {
            toast.error('Please enter a valid YouTube video link!', {
                position: 'top-right',
            })
            return
        }

        setLoading(true)

        try {
            await axios.post(`${baseUri}/api/landing-pages/product-video`, {
                user_id: user.id,
                shop_id: shop.id,
                video_link: videoLink,
                video_id: videoId,
            })

            toast.success('Video saved successfully!', {
                position: 'top-right',
            })
        } catch (error) {
            console.error('Error saving video:', error)
            toast.error('Failed to save video!', {
                position: 'top-right',
            })
        } finally {
            setLoading(false)
        }
    }
    return (
        <div className="custom-element-item">
            <div className="custom-element-header">
                <div className="custom-element-title">
                    <h3>Product Video (YouTube Link)</h3>
                </div>
            </div>
            <form onSubmit={handleSaveVideo}>
                <div className="custom-element-content">
                    <div className="product-video-img">
                        {thumbnailUrl ? (
                            <img
                                className="w-100"
                                src={thumbnailUrl}
                                alt="YouTube Thumbnail"
                            />
                        ) : (
                            <div className="product-video-img">
                                <img
                                    className="w-100"
                                    src="https://img.youtube.com/vi/0/hqdefault.jpg"
                                    alt="YouTube Placeholder"
                                />
                            </div>
                        )}
                    </div>
                    <div className="form-input-item mt-3">
                        <label htmlFor="videoLink">YouTube Video Link</label>
                        <input
                            id="videoLink"
                            type="url"
                            placeholder="https://www.youtube.com/watch?v=..."
                            value={videoLink}
                            onChange={handleInputVideoChange}
                            required
                        />
                    </div>
                    <button 
                        type="submit" 
                        className="custom-btn-alt w-100"
                        disabled={loading}>
                        {loading ? 'Saving...' : 'Save Video'}
                    </button>
                </div>
            </form>
        </div>
    )
}

export default LandingProductVideo
