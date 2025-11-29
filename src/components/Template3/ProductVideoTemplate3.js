import React, { useState } from 'react'
import Image from 'next/image'
import { FaRegPlayCircle } from 'react-icons/fa'
import LayoutModal from '../AllModel/LayoutModal'
import { IoMdClose } from 'react-icons/io'

const ProductVideoTemplate3 = () => {
    const [isModalOpen, setIsModalOpen] = useState(false)

    return (
        <div
            className="landing-video"
            style={{ backgroundImage: "url('/assets/template/full-img.jpg')" }}>
            <div className="container">
                <h2 className="video-title">Feature Product Video</h2>
                <div className="video-wrapper">
                    {/* <Image
                        src={`https://img.youtube.com/vi/ueMNqdB1QIE/hqdefault.jpg`}
                        alt="Video Thumbnail"
                        width={800}
                        height={450}
                        className="video-thumbnail"
                    /> */}
                    <img
                        src="https://img.youtube.com/vi/ueMNqdB1QIE/hqdefault.jpg"
                        alt=""
                    />
                    <button
                        className="play-button"
                        onClick={() => setIsModalOpen(true)}>
                        <FaRegPlayCircle className="play-icon" />
                    </button>
                </div>

                {/* <LayoutModal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}>
                    <div className="custom-content-wrapper">
                        <iframe
                            style={{ width: '100%', height: '100%' }}
                            src="https://www.youtube.com/embed/ueMNqdB1QIE?autoplay=1"
                            title="YouTube video player"
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen></iframe>
                    </div>
                </LayoutModal> */}
                {isModalOpen && (
                    <div className="model-overlay">
                        <div className="custom-video-wrapper">
                            <iframe
                                className="custom-video-item"
                                src="https://www.youtube.com/embed/ueMNqdB1QIE?autoplay=1"
                                title="YouTube video player"
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen></iframe>
                            <button
                                className="close-btn"
                                onClick={() => setIsModalOpen(false)}>
                                <IoMdClose />
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}

export default ProductVideoTemplate3
