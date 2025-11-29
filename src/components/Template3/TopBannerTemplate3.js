import React, { useEffect } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/pagination'
import { Pagination } from 'swiper'
import Link from 'next/link'
import useSWR from 'swr'
import Skeleton from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css' // CSS for skeleton
const TopBannerTemplate3 = () => {
    return (
        <>
            <section className="banner top-banner">
                <div className="banner-wrapper">
                    <Swiper
                        pagination={true}
                        modules={[Pagination]}
                        className="mySwiper">
                        <SwiperSlide>
                            <div className="top-banner-3">
                                <div className="top-banner-3-img"></div>
                                <div className="top-banner-3-wrapper">
                                    <div className="container">
                                        <div className="row">
                                            <div className="col-lg-6">
                                                <div className="top-banner-3-content">
                                                    <div className="top-banner-3-short-title">
                                                        <p>
                                                            DJI Air 3 is an
                                                            advanced all-around
                                                            drone
                                                        </p>
                                                    </div>
                                                    <h2 className="top-banner-3-title">
                                                        DJI Air 3 is an advanced
                                                        all-around drone Ultra 8
                                                        Smart Watch
                                                    </h2>
                                                    <p>
                                                        a wide-angle and a 3x
                                                        medium telephoto. Enjoy
                                                        optimized flights with a
                                                        46-minute max
                                                    </p>
                                                    <div className="top-banner-3-btn">
                                                      <button className='custom-btn'>
                                                        <span>BUY NOW</span>
                                                      </button>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="col-lg-6">
                                              <div className="top-banner-3-img">
                                                <img src="/assets/template/product-3.png" alt="" />
                                              </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                    </Swiper>
                </div>
            </section>
        </>
    )
}

export default TopBannerTemplate3
