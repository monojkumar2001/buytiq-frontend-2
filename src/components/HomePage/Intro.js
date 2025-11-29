import React from 'react'
import Image from 'next/image'
import styles from '../../style/pages/HomePage/Hero.module.css'
import Link from 'next/link'
const Intro = () => {
    return (
        <div id={styles.home1}>
            <section className={styles.hero}>
                <div className="container">
                    <div className={styles.hero_wrapper}>
                        <div
                            className={styles.hero_content_wrapper}
                            data-aos="fade-up"
                            data-aos-duration="1000">
                            <div className={styles.hero_content}>
                                <h1 className={styles.section_title}>
                                    BuyTiq – Build Your Dream Online Store in
                                    Minutes!
                                </h1>
                                <p>
                                    The easiest way to launch, grow, and manage
                                    your e-commerce business – no coding
                                    required!
                                </p>
                                <div className={styles.hero_content_list}>
                                    <h4>Sell More, Work Less!</h4>
                                    <ul>
                                        <li>
                                            Get a ready-made online store – just
                                            add products & start selling.
                                        </li>
                                        <li>
                                            No technical skills? No problem!
                                            100% beginner-friendly platform.
                                        </li>
                                        <li>
                                            SEO & marketing tools to bring more
                                            customers to your store.
                                        </li>
                                    </ul>
                                </div>
                                <div className="custom-btn mt-3">
                                    <Link href={'/login'}>
                                        <span> Start 30 day free trial</span>
                                    </Link>
                                </div>
                            </div>
                        </div>
                        <div
                            className={styles.hero_img}
                            data-aos="fade-up"
                            data-aos-duration="2000">
                            <img src="/assets/images/home/hero.png" alt="" />
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Intro
