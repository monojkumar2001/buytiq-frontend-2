import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import Styles from '../../style/pages/AboutPage/AboutPage.module.css'
const HeroSection = () => {
    return (
        <>
            <section id={Styles.hero_about}>
                <div className="container">
                    <div className={Styles.about_wrapper}>
                        <div
                            className={Styles.hero_content}
                            data-aos="fade-up"
                            data-aos-duration="1000">
                            <h1>ABOUT US</h1>
                            <p>Welcome to BuyTiq!</p>
                            <p>
                                We are Bangladesh's leading e-commerce
                                automation platform designed to help businesses
                                of all sizes build, grow, and manage their
                                online stores effortlessly. Our mission is to
                                make e-commerce accessible to everyone—whether
                                you're a startup or an established business.
                            </p>
                            <p>
                                At BuyTiq, we believe that launching and
                                managing an online business should be simple,
                                intuitive, and scalable. That's why we’ve
                                created a platform that combines easy-to-use
                                features with powerful automation tools to help
                                businesses reach their full potential.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default HeroSection
