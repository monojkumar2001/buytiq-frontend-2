import React from 'react'
import Faq from 'react-faq-component'
import Link from 'next/link'
import Image from 'next/image'
import Styles from '../../style/pages/HomePage/HomeFaq.module.css'

const Faqq = ({ data, alt }) => {
    const styles = {
        titleTextColor: 'blue',
        rowTitleColor: 'blue',
    }

    return (
        <>
            <section
                id="faq"
                className={`${Styles.faqs_section} cpb-6`}
                data-aos="fade-up"
                data-aos-duration="1500">
                <div className="container">
                    <div className={Styles.faq_wrapper}>
                        <div className="content">
                            <div className={Styles.left_faq}>
                                <h2>Frequently Asked Questions</h2>
                                <p>
                                    If you can not find what you are looking for
                                    <span className={Styles.faq_Link_Item}>
                                        {' '}
                                        <Link href={'/contact'}>
                                            send us a message!
                                        </Link>
                                    </span>
                                </p>
                            </div>

                            <Faq data={data} styles={styles} />
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Faqq
