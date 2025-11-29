import React, { useEffect, useState, useRef } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/navigation'
import { Navigation } from 'swiper'
import useSWR from 'swr'
import Skeleton from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css'
import { IoMdClose } from 'react-icons/io'

const fetcher = url => fetch(url).then(res => res.json())

const ProductRelatedTemplate3 = ({ shop, baseUri, setLoading }) => {
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [selectedImage, setSelectedImage] = useState(null)
    const prevRef = useRef(null)
    const nextRef = useRef(null)

    return (
        <>
            <section className="new-arrival-banner cpb-7">
                <div className="container">
                    <div className="landing-product-header landing-product-3">
                        <span>Ultra Series 8</span>
                        <h1>
                            Ultra Smartwatch Series 8 Waterproof Long Battery
                            Life
                        </h1>
                    </div>
                    <Swiper
                        modules={[Navigation]}
                        spaceBetween={30}
                        navigation={{
                            prevEl: prevRef.current,
                            nextEl: nextRef.current,
                        }}
                        onBeforeInit={swiper => {
                            swiper.params.navigation.prevEl = prevRef.current
                            swiper.params.navigation.nextEl = nextRef.current
                        }}
                        breakpoints={{
                            1024: { slidesPerView: 4, spaceBetween: 20 },
                            768: { slidesPerView: 3, spaceBetween: 15 },
                            640: { slidesPerView: 2, spaceBetween: 10 },
                            0: { slidesPerView: 1.3, spaceBetween: 10 },
                        }}
                        className="mySwiper">
                        <SwiperSlide>
                            <div
                                className="smartwatch hover-img-two"
                                onClick={() => {
                                    setSelectedImage(``)
                                    setIsModalOpen(true)
                                }}>
                                <figure className="imgg">
                                    <img
                                        src="/assets/template/services-1.jpg"
                                        alt="img"
                                    />
                                    <img
                                        src="/assets/template/services-1.jpg"
                                        alt="img"
                                    />
                                </figure>
                                <a href="#">Tough and Firm</a>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide >
                            <div
                                className="smartwatch hover-img-two"
                                onClick={() => {
                                    setSelectedImage(``)
                                    setIsModalOpen(true)
                                }}>
                                <figure className="imgg">
                                    <img
                                        src="/assets/template/services-1.jpg"
                                        alt="img"
                                    />
                                    <img
                                        src="/assets/template/services-1.jpg"
                                        alt="img"
                                    />
                                </figure>
                                <a href="#">Tough and Firm</a>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide >
                            <div
                                className="smartwatch hover-img-two"
                                onClick={() => {
                                    setSelectedImage(``)
                                    setIsModalOpen(true)
                                }}>
                                <figure className="imgg">
                                    <img
                                        src="/assets/template/services-1.jpg"
                                        alt="img"
                                    />
                                    <img
                                        src="/assets/template/services-1.jpg"
                                        alt="img"
                                    />
                                </figure>
                                <a href="#">Tough and Firm</a>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide >
                            <div
                                className="smartwatch hover-img-two"
                                onClick={() => {
                                    setSelectedImage(``)
                                    setIsModalOpen(true)
                                }}>
                                <figure className="imgg">
                                    <img
                                        src="/assets/template/services-1.jpg"
                                        alt="img"
                                    />
                                    <img
                                        src="/assets/template/services-1.jpg"
                                        alt="img"
                                    />
                                </figure>
                                <a href="#">Tough and Firm</a>
                            </div>
                        </SwiperSlide>
                    </Swiper>
                </div>
            </section>

            {/* Full-Screen Modal */}
            {isModalOpen && (
                <div
                    className="model-overlay"
                    onClick={() => setIsModalOpen(false)}>
                    <div
                        className="modal-content-img custom-content-wrapper"
                        onClick={e => e.stopPropagation()}>
                        <img
                            src={selectedImage}
                            alt="Full View"
                            className="full-image"
                        />
                        <button
                            className="close-btn"
                            onClick={() => setIsModalOpen(false)}>
                            <IoMdClose />
                        </button>
                    </div>
                </div>
            )}
        </>
    )
}

export default ProductRelatedTemplate3
