import React from 'react'
import Link from 'next/link'
import styles from '../../style/pages/HomePage/HomeService.module.css'
import FeatureItem from './FeatureItem'

const Service = () => {
    return (
        <>
            <section
                id="features"
                data-aos="fade-up"
                data-aos-duration="1500"
                className={`${styles.service} cpb-6 cpt-6`}>
                <div className="container">
                    <div className="section-title">
                        <h2 className="sec-title">Our Features</h2>
                        <p className="sec-des pt-2">
                            Discover the powerful feature that make our
                            e-commerce SaaS product a game-changer.
                        </p>
                    </div>
                    <FeatureItem limit={8} />
                    <div className="mt-5 d-flex justify-content-center">
                        <Link href={'/feature'}>
                            <button className="custom-btn">
                                <span>See More</span>
                            </button>
                        </Link>
                    </div>
                </div>
                <div className={styles.green_filter}></div>
            </section>
        </>
    )
}

export default Service
