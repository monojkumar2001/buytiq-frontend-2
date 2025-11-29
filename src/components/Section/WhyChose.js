import React from 'react'
import Image from 'next/image'
import styles from '../../style/pages/HomePage/WhyChose.module.css'
function WhyChose({ alt }) {
    return (
        <>
            <section className={`${styles.why_chose}`}>
                <div className="container">
                    <div className="chose-grid">
                        <div
                            className={styles.left_wrapper}
                            data-aos="fade-up"
                            data-aos-duration="1500">
                            <div className="chose-left">
                                <div className={styles.left_title}>
                                    <h2 className={styles.sec_title_left}>
                                        Why <span>Choose</span> Us
                                    </h2>
                                    <p>
                                        Your Business, Your Way! We make
                                        e-commerce effortless so you can focus
                                        on what matters – selling!
                                    </p>
                                </div>

                                <div className={styles.who_chose_list}>
                                    {choseData.map((item, i) => {
                                        return (
                                            <div
                                                className={
                                                    styles.chose_list_item
                                                }
                                                key={i}>
                                                <div
                                                    className={
                                                        styles.chose_item_icon
                                                    }>
                                                    <Image
                                                        width={40}
                                                        height={40}
                                                        loading="lazy"
                                                        src={item.img}
                                                        alt={alt}
                                                    />
                                                </div>

                                                <div
                                                    className={
                                                        styles.chose_list_item_content
                                                    }>
                                                    <h3>{item.title}</h3>
                                                    <p>{item.description}</p>
                                                </div>
                                            </div>
                                        )
                                    })}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className={styles.red_filter}></div>
            </section>
        </>
    )
}

export default WhyChose

const choseData = [
    {
        id: 1,
        img: '/assets/img/icon/chose1.svg',
        title: 'No Coding Needed',
        description:
            'Start your e-commerce business quickly and efficiently without the need for technical expertise.',
    },
    {
        id: 2,

        img: '/assets/images/service/9.svg',
        title: 'Affordable and Scalable Plans',
        description: `Whether you're starting small or scaling big, we have a plan for every stage of your business.`,
    },
    {
        id: 3,
        img: '/assets/images/service/11.svg',
        title: '24/7 Customer Support',
        description:
            'Our dedicated support team is here to help you at every step of your journey.',
    },
    {
        id: 4,
        img: '/assets/images/service/16.svg',
        title: 'Fast and Secure',
        description:
            'With BuyTiq, your online store runs smoothly, securely, and reliably.',
    },
    {
        id: 5,
        img: '/assets/images/service/19.svg',
        title: 'Endless Customization Options',
        description:
            'Easily customize your store with flexible themes and templates to match your brand.',
    },
    {
        id: 4,
        img: '/assets/images/service/34.svg',
        title: 'Automated Tools for Growth',
        description:
            'Automate your business with BuyTiq’s tools for order management, marketing, and customer support, making growth effortless.',
    },
    {
        id: 4,
        img: '/assets/images/service/25.svg',
        title: 'Integrated Payment Solutions',
        description:
            'Accept payments easily with BuyTiq’s integration with popular gateways, allowing you to focus on growing your business.',
    },
    {
        id: 4,
        img: '/assets/images/service/33.svg',
        title: 'Secure SSL Encryption',
        description:
            'SSL encryption ensures top-level security for your store and customer data.',
    },
]
