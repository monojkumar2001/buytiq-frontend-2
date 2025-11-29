import React from 'react'
import styles from '../../style/pages/HomePage/ContactBtn.module.css'
import Link from 'next/link'
import Image from 'next/image'
function ContactBtn({ alt }) {
    return (
        <div>
            {/* {/ ===============================contact us btn ================ /} */}
            <section id="contact" className={`${styles.contact_us_btn} cpb-6`}>
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            <div
                                className={styles.contact_us_btn_wrapper}
                                data-aos="fade-up"
                                data-aos-duration="1500">
                                <div className={styles.contact_us_btn_con}>
                                    <div className={styles.contact_us_btn_wrap}>
                                        <h2>
                                            Be a part of the e-commerce
                                            revolution
                                        </h2>
                                        <p>
                                            Launch your store today & take your
                                            business to the next level!
                                        </p>
                                        <button className={styles.ContactUsBtn}>
                                            <Link href="/login">
                                                GET STARTED
                                            </Link>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className={styles.red_filter}></div>
                <div className={styles.green_filter}></div>
            </section>
            {/* {/ ===============================contact us btn end ================ /} */}
        </div>
    )
}

export default ContactBtn
