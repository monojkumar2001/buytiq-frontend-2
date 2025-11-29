import React, { useEffect, useState } from 'react'
import 'swiper/css'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, A11y, Pagination, Autoplay, EffectCoverflow } from 'swiper'
import Image from 'next/image'
import styles from '../../style/pages/HomePage/Review.module.css'
import { FaAngleLeft, FaAngleRight } from 'react-icons/fa'

function Review({ alt }) {
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const [clientReviews, setClientReviews] = useState([])

    useEffect(() => {
        // Fetch client reviews from API
        const fetchClientReviews = async () => {
            try {
                // Check if baseUri is available
                if (!baseUri) {
                    console.warn(
                        'NEXT_PUBLIC_BACKEND_URL is not set, using fallback data',
                    )
                    setClientReviews(slideItem)
                    return
                }

                const response = await fetch(`${baseUri}/api/get-clients`)

                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`)
                }

                const data = await response.json()

                // Validate that data is an array
                if (Array.isArray(data) && data.length > 0) {
                    setClientReviews(data)
                } else {
                    console.warn(
                        'API returned empty or invalid data, using fallback',
                    )
                    setClientReviews(slideItem)
                }
            } catch (error) {
                console.error('Error fetching client reviews:', error)
                // Use fallback data when API fails
                setClientReviews(slideItem)
            }
        }

        fetchClientReviews()
    }, [baseUri])

    console.log('clientReviews', clientReviews)

    return (
        <>
            {/* ============= What Our Client Says =========== */}
            <section
                id="testimonials"
                className="client-say"
                data-aos="fade-up"
                data-aos-duration="1500">
                <div className="purple-filter main-filter"></div>
                <div className="yellow-filter main-filter"></div>
                <div className="container">
                    <h1 className="section-title text-center">
                        What<span> Our Client Says</span>
                    </h1>
                    <div className="client-say-wrapper">
                        <Swiper
                            modules={[Navigation, EffectCoverflow, Autoplay]}
                            effect={'coverflow'}
                            grabCursor={true}
                            centeredSlides={true}
                            slidesPerView={2.5} // Show 3 items (1 main large, 2 smaller)
                            spaceBetween={20} // Gap between slides
                            coverflowEffect={{
                                rotate: 0,
                                stretch: 0,
                                depth: 200,
                                modifier: 1,
                                slideShadows: false, // You can enable this if you want shadows
                                scale: 0.8, // Controls the size difference between the main and side slides
                            }}
                            autoplay={{
                                delay: 3000, // Slide change delay in milliseconds
                                disableOnInteraction: false, // Keep autoplay even after user interaction
                            }}
                            breakpoints={{
                                320: { slidesPerView: 1 },
                                600: { slidesPerView: 2 },
                                768: { slidesPerView: 2.5 },
                            }}
                            navigation={{
                                prevEl: '.prev',
                                nextEl: '.next',
                            }}
                            loop={true}>
                            {clientReviews.map(review => (
                                <SwiperSlide key={review.id}>
                                    <div className="client-say-item">
                                        <div className="client-icon-img">
                                            <img
                                                src={
                                                    review.icon ||
                                                    '/assets/images/review/review-icon.svg'
                                                }
                                                alt="Client Icon"
                                            />
                                        </div>
                                        <div className="client-img">
                                            <img
                                                src={
                                                    review.image
                                                        ? review.image.startsWith(
                                                            'http',
                                                        )
                                                            ? review.image
                                                            : `${baseUri}/${review.image}`
                                                        : review.userImg ||
                                                        '/assets/images/review/user-img-3.webp'
                                                }
                                                alt={
                                                    review.name ||
                                                    review.userName ||
                                                    'Client'
                                                }
                                            />
                                        </div>
                                        <div className="client-review-title">
                                            <h2>
                                                {review.name ||
                                                    review.userName ||
                                                    'Anonymous'}
                                            </h2>
                                            <h4>
                                                {review.shop_name ||
                                                    review.profession ||
                                                    'Customer'}
                                            </h4>
                                        </div>
                                        <p>
                                            {review.description ||
                                                review.des ||
                                                'Great service!'}
                                        </p>
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>
                        <div className="client-btn">
                            <div className="prev">
                                <span>
                                    <FaAngleLeft />
                                </span>
                            </div>

                            <div className="next">
                                <span>
                                    <FaAngleRight />
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Review

const slideItem = [
    {
        id: 1,
        icon: '/assets/images/review/review-icon.svg',
        userImg: '/assets/images/review/user-img-3.webp',
        title: 'Labonno BD',
        des: `BuyTiq made it super easy for me to start my fashion store. I launched in minutes without any coding! Highly recommended.`,
        userName: 'Aisha R.',
        profession: 'Fashion Store Owner',
    },
    {
        id: 2,
        icon: '/assets/images/review/review-icon.svg',
        userImg: '/assets/images/review/user-img-5.webp',
        title: 'Boosted My Sales',
        des: `I switched from another platform, and now I get 3x more sales. The built-in marketing tools work like magic!`,
        userName: 'Tanvir H.',
        profession: 'Electronics Retailer',
    },
    {
        id: 3,
        icon: '/assets/images/review/review-icon.svg',
        userImg: '/assets/images/review/user-img-5.webp',
        title: 'Super User-Friendly',
        des: `I had zero experience with online stores, but BuyTiq's drag-and-drop builder made it a breeze. Love it!`,
        userName: 'Zahin K.',
        profession: 'Small Business Owner',
    },
    {
        id: 4,
        icon: '/assets/images/review/review-icon.svg',
        userImg: '/assets/images/review/user-img-5.webp',
        title: 'Seamless Payment Integration',
        des: `Managing payments used to be a hassle, but BuyTiq's built-in payment system makes transactions effortless.`,
        userName: 'Emily J.',
        profession: 'Handmade Crafts Seller',
    },
    {
        id: 5,
        icon: '/assets/images/review/review-icon.svg',
        userImg: '/assets/images/review/user-img-5.webp',
        title: 'Great Customer Support',
        des: `Whenever I have a question, BuyTiq's support team is always there to help. Amazing service!`,
        userName: 'Michael D.',
        profession: 'Gadget Store Owner',
    },
]
