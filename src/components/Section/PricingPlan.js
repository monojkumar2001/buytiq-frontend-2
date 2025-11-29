import React, { useState, useEffect, useRef } from 'react'

import { FaGift } from 'react-icons/fa'
import { Swiper, SwiperSlide } from 'swiper/react'
import { FaBuildingColumns } from 'react-icons/fa6'
import 'swiper/css'
import { FaCrown } from 'react-icons/fa'
import { MdCheckCircle } from 'react-icons/md'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import { Navigation } from 'swiper'
import useSWR from 'swr'
import Skeleton from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css'
import { SiBasicattentiontoken } from 'react-icons/si'

import Link from 'next/link'
import { fetcher } from '@/lib/fetcher'

const PricingPlan = () => {
    const prevRef = useRef(null)
    const nextRef = useRef(null)

    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL

    const { data, error } = useSWR(`${baseUri}/api/pricing-plan`, fetcher)

    console.log('Error fetching pricing plans:', data)
    return (
        <>
            <section
                id="pricing"
                className="pricing-plan"
                data-aos="fade-up"
                data-aos-duration="1500">
                <div className="container">
                    <div className="pricing-plan-con">
                        <div className="pricing-plan-wrrap">
                            <div className="pricing-plan-wrapper">
                                <div className="pricing-plan-header">
                                    <h2>Plans & Pricing</h2>
                                    <p>
                                        Whether you’re just starting or scaling
                                        up, we’ve got a plan for you!
                                    </p>
                                </div>
                                <div className="pricing-plan-content">
                                    <Swiper
                                        modules={[Navigation]}
                                        spaceBetween={40}
                                        navigation={{
                                            prevEl: prevRef.current,
                                            nextEl: nextRef.current,
                                        }}
                                        onBeforeInit={swiper => {
                                            swiper.params.navigation.prevEl =
                                                prevRef.current
                                            swiper.params.navigation.nextEl =
                                                nextRef.current
                                        }}
                                        breakpoints={{
                                            1024: {
                                                slidesPerView: 3,
                                                spaceBetween: 40,
                                            },
                                            768: {
                                                slidesPerView: 2.2,
                                                spaceBetween: 20,
                                            },
                                            640: {
                                                slidesPerView: 2.2,
                                                spaceBetween: 20,
                                            },
                                            0: {
                                                slidesPerView: 1,
                                                spaceBetween: 20,
                                            },
                                        }}
                                        className="mySwiper">
                                        {data?.map((item, index) => (
                                            <SwiperSlide key={index}>
                                                <div
                                                    className={`pricing-plan-item ${item.package_time == 1
                                                        ? 'active'
                                                        : ''
                                                        }`}>
                                                    {/* <button className="subscription-btn-item">
                                                Monthly
                                            </button> */}

                                                    <div className="pricing-header">
                                                        <div className="d-flex align-align-items-center justify-content-between gap-2">
                                                            {item.package_time ===
                                                                'free' ? (
                                                                <div className="pricing-logo">
                                                                    <SiBasicattentiontoken />
                                                                </div>
                                                            ) : (
                                                                <div className="pricing-logo">
                                                                    <FaCrown />
                                                                </div>
                                                            )}

                                                            {item.package_time ==
                                                                1 && (
                                                                    <span
                                                                        type="button"
                                                                        className="most-popular">
                                                                        Most Popular
                                                                    </span>
                                                                )}
                                                        </div>
                                                        <h5> {item.name} </h5>
                                                        <h4 className="pricing-name">
                                                            {item.offer_price} ৳{' '}
                                                            <span className="pricing-name-dash">
                                                                {' '}
                                                                {
                                                                    item.price
                                                                }৳{' '}
                                                            </span>{' '}
                                                            <span>
                                                                /{' '}
                                                                {item.package_time ==
                                                                    'free'
                                                                    ? 'Free'
                                                                    : item.package_time ==
                                                                        '1 Year'
                                                                        ? '1 Year'
                                                                        : item.package_time ==
                                                                            '1'
                                                                            ? '1 Month'
                                                                            : item.package_time}
                                                            </span>
                                                        </h4>
                                                        {item.package_time ===
                                                            'free' ? (
                                                            <p>
                                                                Free plan for
                                                                startups and
                                                                individuals!
                                                            </p>
                                                        ) : (
                                                            <p>
                                                                Perfect for
                                                                small to medium
                                                                businesses!
                                                            </p>
                                                        )}
                                                    </div>
                                                    <div className="pricing-plan-btn">
                                                        {item.package_time ===
                                                            'free' ? (
                                                            <Link
                                                                href={`/register`}>
                                                                <button className="custom-btn-alt">
                                                                    Get Started
                                                                </button>
                                                            </Link>
                                                        ) : (
                                                            <Link
                                                                href={`/subscription/${item.id}`}>
                                                                <button className="custom-btn-alt">
                                                                    Subscribe
                                                                    Now
                                                                </button>
                                                            </Link>
                                                        )}
                                                    </div>
                                                    <ul className="pricing-plan-list">
                                                        {item.features.map(
                                                            (
                                                                feature,
                                                                index,
                                                            ) => (
                                                                <li>
                                                                    <span>
                                                                        <MdCheckCircle />
                                                                    </span>
                                                                    <p>
                                                                        {
                                                                            feature
                                                                        }
                                                                    </p>
                                                                </li>
                                                            ),
                                                        )}
                                                    </ul>
                                                </div>
                                            </SwiperSlide>
                                        ))}

                                        {/* <SwiperSlide>
                                            <div className="pricing-plan-item">
                                                <div className="pricing-header">
                                                    <div className="pricing-logo">
                                                        <FaBuildingColumns />
                                                    </div>
                                                    <h5> Enterprise Plan</h5>
                                                    <h4 className="pricing-name">
                                                        Custom Pricing
                                                    </h4>
                                                    <p>
                                                        Tailored for big brands!
                                                    </p>
                                                </div>
                                                <ul className="pricing-plan-list">
                                                    <li>
                                                        <span>
                                                            <MdCheckCircle />
                                                        </span>
                                                        <p>
                                                            Custom e-commerce
                                                            solutions
                                                        </p>
                                                    </li>
                                                    <li>
                                                        <span>
                                                            <MdCheckCircle />
                                                        </span>
                                                        <p>
                                                            Personalized
                                                            marketing support
                                                        </p>
                                                    </li>
                                                    <li>
                                                        <span>
                                                            <MdCheckCircle />
                                                        </span>
                                                        <p>
                                                            Dedicated success
                                                            manager
                                                        </p>
                                                    </li>
                                                    <li>
                                                        <span>
                                                            <MdCheckCircle />
                                                        </span>
                                                        <p>
                                                            marketing & SEO
                                                            tools
                                                        </p>
                                                    </li>
                                                    <li>
                                                        <span>
                                                            <MdCheckCircle />
                                                        </span>
                                                        <p>
                                                            Pathao, Steadfast
                                                            Courier
                                                        </p>
                                                    </li>
                                                    <li>
                                                        <span>
                                                            <MdCheckCircle />
                                                        </span>
                                                        <p>
                                                            Facebook Pixel and
                                                            Server
                                                        </p>
                                                    </li>
                                                    <li>
                                                        <span>
                                                            <MdCheckCircle />
                                                        </span>
                                                        <p>
                                                            Tracking User &
                                                            Visitor
                                                        </p>
                                                    </li>
                                                    <li>
                                                        <span>
                                                            <MdCheckCircle />
                                                        </span>
                                                        <p>
                                                            Tracking Secure SSL
                                                        </p>
                                                    </li>
                                                    <li>
                                                        <span>
                                                            <MdCheckCircle />
                                                        </span>
                                                        <p>
                                                            Certification
                                                            Super-fast
                                                        </p>
                                                    </li>
                                                    <li>
                                                        <span>
                                                            <MdCheckCircle />
                                                        </span>
                                                        <p>
                                                            0.5s Load Time Smart
                                                            Fake
                                                        </p>
                                                    </li>
                                                    <li>
                                                        <span>
                                                            <MdCheckCircle />
                                                        </span>
                                                        <p>
                                                            Order Protection
                                                            Automatic
                                                        </p>
                                                    </li>
                                                    <li>
                                                        <span>
                                                            <MdCheckCircle />
                                                        </span>
                                                        <p>
                                                            Invoice Generation
                                                            Strong
                                                        </p>
                                                    </li>
                                                    <li>
                                                        <span>
                                                            <MdCheckCircle />
                                                        </span>
                                                        <p>
                                                            Security and Privacy
                                                        </p>
                                                    </li>
                                                    <li>
                                                        <span>
                                                            <MdCheckCircle />
                                                        </span>
                                                        <p>
                                                            Protection User
                                                            Order
                                                        </p>
                                                    </li>
                                                    <li>
                                                        <span>
                                                            <MdCheckCircle />
                                                        </span>
                                                        <p>
                                                            Tracking Powerful
                                                            SEO Tools
                                                        </p>
                                                    </li>
                                                    <li>
                                                        <span>
                                                            <MdCheckCircle />
                                                        </span>
                                                        <p>
                                                            Smart Review
                                                            Management 24/7
                                                        </p>
                                                    </li>
                                                    <li>
                                                        <span>
                                                            <MdCheckCircle />
                                                        </span>
                                                        <p>Customer Support</p>
                                                    </li>
                                                </ul>
                                                <div className="pricing-plan-btn">
                                                    <Link href={'/contact'}>
                                                        <button className="custom-btn-alt">
                                                            Contact Us
                                                        </button>
                                                    </Link>
                                                </div>
                                            </div>
                                        </SwiperSlide> */}
                                    </Swiper>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default PricingPlan
