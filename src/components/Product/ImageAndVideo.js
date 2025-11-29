import React, { useState, useCallback } from 'react'
import { LuImagePlus } from 'react-icons/lu'
import { IoCloseSharp } from 'react-icons/io5'
import Cropper from 'react-easy-crop'
import { FaMinus, FaPlus } from 'react-icons/fa'

function ImageAndVideo({
    images,
    setImages,
    videoLink,
    setVideoLink,
    thumbnailUrl,
    setThumbnailUrl,
}) {
    const [imageSrc, setImageSrc] = useState(null)
    const [crop, setCrop] = useState({ x: 0, y: 0 })
    const [zoom, setZoom] = useState(1) // Default zoom value
    const [croppedAreaPixels, setCroppedAreaPixels] = useState(null)
    const [cropping, setCropping] = useState(false)

    // Handle image selection
    const handleImageChange = e => {
        const file = e.target.files[0]
        if (file) {
            const reader = new FileReader()
            reader.onload = () => {
                setImageSrc(reader.result)
                setCropping(true)
            }
            reader.readAsDataURL(file)
        }
    }

    // Cropping Done
    const onCropComplete = useCallback((croppedArea, croppedAreaPixels) => {
        setCroppedAreaPixels(croppedAreaPixels)
    }, [])

    // Apply Cropping and Save Image
    const handleCropDone = async () => {
        const croppedImage = await getCroppedImg(imageSrc, croppedAreaPixels)
        setImages([...images, croppedImage])
        setCropping(false)
        setImageSrc(null)
    }

    // Remove an image
    const handleRemoveImage = index => {
        const newImages = [...images]
        newImages.splice(index, 1)
        setImages(newImages)
    }
    const closeModal = () => setCropping(false)
    const handleOverlayClick = e => {
        if (e.target.classList.contains('model-overlay')) {
            closeModal()
        }
    }

    // Video link handler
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

    return (
        <div className="col-md-4 new-product-reverce">
            <div className="form-input-wrapper h-auto">
                <div className="form-input-header">
                    <h2>Product Images</h2>
                </div>
                <div className="form-input-body">
                    <div className="row">
                        <div className="col-md-12">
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
                                        accept="image/*"
                                        onChange={handleImageChange}
                                    />
                                </div>

                                {/* Cropper Modal */}
                                {cropping && (
                                    <div
                                        className="model-overlay"
                                        onClick={handleOverlayClick}>
                                        <div className="cropper-modal">
                                            <h4 className="cropper-modal-title">
                                                Custom Resize Your Product Image
                                            </h4>
                                            <div className="cropper-content">
                                                <Cropper
                                                    image={imageSrc}
                                                    crop={crop}
                                                    zoom={zoom}
                                                    aspect={1}
                                                    onCropChange={setCrop}
                                                    onZoomChange={setZoom}
                                                    onCropComplete={
                                                        onCropComplete
                                                    }
                                                    restrictPosition={false}
                                                />
                                                {/* Zoom Controls */}
                                            </div>
                                            <div className="zoom-controls">
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setZoom(prev =>
                                                            Math.max(
                                                                0.5,
                                                                prev - 0.1,
                                                            ),
                                                        )
                                                    }
                                                    className="close-button">
                                                    <FaMinus />
                                                    Zoom Out
                                                </button>
                                                <span>
                                                    {(zoom * 100).toFixed(0)}%
                                                </span>
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setZoom(prev =>
                                                            Math.min(
                                                                3,
                                                                prev + 0.1,
                                                            ),
                                                        )
                                                    }
                                                    className="close-button">
                                                    <FaPlus /> Zoom In
                                                </button>
                                            </div>
                                            <div className="model-btn-items mt-3">
                                                <button
                                                    type="button"
                                                    onClick={handleCropDone}
                                                    className="custom-btn-alt">
                                                    Save
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setCropping(false)
                                                    }
                                                    className="close-button">
                                                    Cancel
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Display Uploaded Images */}
                                <div className="product-upload-img-card">
                                    {images.map((image, index) => (
                                        <div
                                            key={index}
                                            className="uploaded-image-container">
                                            <img
                                                src={image}
                                                alt={`uploaded-${index}`}
                                            />
                                            <button
                                                onClick={() =>
                                                    handleRemoveImage(index)
                                                }
                                                className="uploaded-image-remove">
                                                <IoCloseSharp />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Video Upload Section */}
            <div className="form-input-wrapper h-auto mt-4">
                <div className="form-input-header">
                    <h2>Product Video (YouTube Link)</h2>
                </div>
                <div className="form-input-body">
                    <div className="row">
                        <div className="col-md-12">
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
                                            alt=""
                                        />
                                    </div>
                                )}
                            </div>
                            <div className="form-input-item mt-3">
                                <input
                                    type="text"
                                    placeholder="Product video link"
                                    value={videoLink}
                                    onChange={handleInputVideoChange}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

// Utility function to get cropped image
async function getCroppedImg(imageSrc, crop) {
    return new Promise((resolve, reject) => {
        const image = new Image()
        image.src = imageSrc
        image.crossOrigin = 'anonymous'
        image.onload = () => {
            const canvas = document.createElement('canvas')
            const ctx = canvas.getContext('2d')

            canvas.width = 800
            canvas.height = 800
            // Fill the background with white
            ctx.fillStyle = 'white'
            ctx.fillRect(0, 0, canvas.width, canvas.height)

            // Draw the cropped image
            ctx.drawImage(
                image,
                crop.x,
                crop.y,
                crop.width,
                crop.height,
                0,
                0,
                800,
                800,
            )

            // Convert to Blob and return image
            canvas.toBlob(blob => {
                if (!blob) {
                    console.error('Canvas toBlob failed!')
                    return reject(new Error('Canvas toBlob failed'))
                }
                const objectUrl = URL.createObjectURL(blob)
                resolve(objectUrl)
            }, 'image/jpeg')
        }

        image.onerror = error => reject(error)
    })
}

export default ImageAndVideo
