import React, { useEffect, useState, useCallback } from 'react'
import { LuImagePlus } from 'react-icons/lu'
import { IoCloseSharp } from 'react-icons/io5'
import Cropper from 'react-easy-crop'

function ImageAndVideo({
    initialImages = [],
    images,
    setImages,
    videoLink,
    setVideoLink,
    thumbnailUrl,
    setThumbnailUrl,
    removedImages,
    setRemovedImages,
}) {
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL

    const [imageSrc, setImageSrc] = useState(null)
    const [crop, setCrop] = useState({ x: 0, y: 0 })
    const [zoom, setZoom] = useState(1)
    const [croppedAreaPixels, setCroppedAreaPixels] = useState(null)
    const [cropping, setCropping] = useState(false)

    // ✅ Zoom Min-Max Range
    const minZoom = 0.5 // **অরিজিনাল সাইজের 50% পর্যন্ত Zoom Out করা যাবে**
    const maxZoom = 3 // **Zoom In করা যাবে 3x পর্যন্ত**

    useEffect(() => {
        if (initialImages.length > 0) {
            setImages(initialImages)
        }
    }, [initialImages, setImages])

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

    const onCropComplete = useCallback((croppedArea, croppedAreaPixels) => {
        setCroppedAreaPixels(croppedAreaPixels)
    }, [])

    const handleCropDone = async () => {
        const croppedFile = await getCroppedImg(
            imageSrc,
            croppedAreaPixels,
            zoom,
        )

        setImages([...images, croppedFile]) // File object set করা হচ্ছে
        setCropping(false)
        setImageSrc(null)
    }

    // ✅ Zoom করলে Image কে Center-এ রাখার জন্য Crop X ও Y Adjust করা হচ্ছে
    const handleZoomChange = newZoom => {
        setZoom(newZoom)
        setCrop(prevCrop => ({
            x: (prevCrop.x * newZoom) / zoom,
            y: (prevCrop.y * newZoom) / zoom,
        }))
    }
    const handleInputVideoChange = e => {
        const url = e.target.value
        setVideoLink(url)
    }
    const closeModal = () => setCropping(false)
    const handleOverlayClick = e => {
        if (e.target.classList.contains('model-overlay')) {
            closeModal()
        }
    }
    const handleRemoveImage = index => {
        const removedImage = images[index]
        setRemovedImages(prev => [...prev, removedImage])
        setImages(prevImages => prevImages.filter((_, i) => i !== index))
    }

    useEffect(() => {
        const videoId = extractVideoId(videoLink)
        setThumbnailUrl(
            videoId
                ? `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`
                : '',
        )
    }, [videoLink, setThumbnailUrl])

    const extractVideoId = url => {
        const regex = /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/v\/|.+\?v=)([^&|\n]+)/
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

                                {cropping && (
                                    <div
                                        className="model-overlay"
                                        onClick={handleOverlayClick}>
                                        <div className="cropper-modal">
                                            <h4 className="cropper-modal-title">
                                                Custom Resize Edit Product Image
                                            </h4>
                                            <div className="cropper-content">
                                                <Cropper
                                                    image={imageSrc}
                                                    crop={crop}
                                                    zoom={zoom}
                                                    aspect={1}
                                                    onCropChange={setCrop}
                                                    onZoomChange={
                                                        handleZoomChange
                                                    } // ✅ Center Fix Function যুক্ত করা হলো
                                                    onCropComplete={
                                                        onCropComplete
                                                    }
                                                    restrictPosition={false} // ✅ Zoom Centered রাখার জন্য
                                                />
                                            </div>
                                            <div className="zoom-controls">
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setZoom(prev =>
                                                            Math.max(
                                                                prev - 0.1,
                                                                minZoom,
                                                            ),
                                                        )
                                                    }
                                                    className="close-button">
                                                    ➖ Zoom Out
                                                </button>
                                                <span>
                                                    {(zoom * 100).toFixed(0)}%
                                                </span>
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setZoom(prev =>
                                                            Math.min(
                                                                prev + 0.1,
                                                                maxZoom,
                                                            ),
                                                        )
                                                    }
                                                    className="close-button">
                                                    ➕ Zoom In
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

                                <div className="product-upload-img-card">
                                    {[...initialImages, ...images].map(
                                        (image, index) => (
                                            <div
                                                key={index}
                                                className="uploaded-image-container">
                                                <img
                                                    src={
                                                        image instanceof File ||
                                                        image instanceof Blob
                                                            ? URL.createObjectURL(
                                                                  image,
                                                              )
                                                            : `${baseUri}/${image.image_path}`
                                                    }
                                                    alt={`uploaded-${index}`}
                                                />
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        handleRemoveImage(index)
                                                    }
                                                    className="uploaded-image-remove">
                                                    <IoCloseSharp />
                                                </button>
                                            </div>
                                        ),
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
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
                                    name="video_link"
                                    id="video_link"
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

// ✅ Cropped Image Center Fix এবং White Space Handle
async function getCroppedImg(imageSrc, crop, zoom) {
    return new Promise((resolve, reject) => {
        const image = new Image()
        image.src = imageSrc
        image.crossOrigin = 'anonymous'
        image.onload = () => {
            const canvas = document.createElement('canvas')
            const ctx = canvas.getContext('2d')

            // ✅ Crop Box-এর সঠিক অংশ নেওয়া হচ্ছে
            const scaleX = image.naturalWidth / image.width
            const scaleY = image.naturalHeight / image.height

            const scaledCropX = crop.x * scaleX
            const scaledCropY = crop.y * scaleY
            const scaledCropWidth = crop.width * scaleX
            const scaledCropHeight = crop.height * scaleY

            // ✅ White Space Fix (Black -> White)
            canvas.width = 800
            canvas.height = 800

            ctx.fillStyle = 'white' // ✅ Background White করে দেওয়া হচ্ছে
            ctx.fillRect(0, 0, canvas.width, canvas.height)

            ctx.drawImage(
                image,
                scaledCropX,
                scaledCropY,
                scaledCropWidth,
                scaledCropHeight,
                0,
                0,
                800,
                800,
            )

            canvas.toBlob(blob => {
                if (!blob) {
                    console.error('Canvas toBlob failed!')
                    return reject(new Error('Canvas toBlob failed'))
                }

                const file = new File(
                    [blob],
                    `cropped_image_${Date.now()}.jpg`,
                    { type: 'image/jpeg' },
                )

                resolve(file)
            }, 'image/jpeg')
        }

        image.onerror = error => reject(error)
    })
}

export default ImageAndVideo
