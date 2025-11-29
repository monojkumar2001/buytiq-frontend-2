import React from 'react'
import GuestLayout from '@/components/Layouts/GuestLayout'
import Head from 'next/head'
import Faq from 'react-faq-component'
import Styles from '../style/pages/HomePage/HomeFaq.module.css'
import ContactBtn from '../components/Section/ContactBtn'

function FaqPage() {
    const data = {
        rows: [
            {
                title: 'What is BuyTiq?',
                content:
                    'BuyTiq is an all-in-one eCommerce SaaS platform that helps businesses create, manage, and grow their online stores efficiently.',
            },
            {
                title: 'How does BuyTiq work?',
                content:
                    'BuyTiq provides an easy-to-use dashboard where users can create a store, upload products, manage orders, and track analytics.',
            },
            {
                title: 'Who can use BuyTiq?',
                content:
                    'BuyTiq is designed for entrepreneurs, small businesses, and enterprises looking to launch and scale their eCommerce operations.',
            },
            {
                title: 'Is there a free trial available?',
                content:
                    'Yes, BuyTiq offers a free trial for new users. You can explore the platform before committing to a paid plan.',
            },
            {
                title: 'What payment methods does BuyTiq accept?',
                content:
                    'We accept major credit cards, PayPal, and cryptocurrencies for subscription payments.',
            },
            {
                title: 'Can I upgrade or downgrade my plan anytime?',
                content:
                    'Yes, you can upgrade or downgrade your plan from your account settings.',
            },
            {
                title: 'Does BuyTiq support multiple payment gateways?',
                content:
                    'Yes, we integrate with Stripe, PayPal, and other major payment providers.',
            },
            {
                title: 'Can I connect my custom domain?',
                content:
                    'Absolutely! You can link your own domain to your BuyTiq store.',
            },
            {
                title: 'Does BuyTiq provide marketing tools?',
                content:
                    'Yes, we offer SEO tools, email marketing, and social media integrations to help you grow your business.',
            },
            {
                title: 'Is my store data secure with BuyTiq?',
                content:
                    'Yes, we use advanced encryption and security protocols to protect your store and customer data.',
            },
            {
                title: 'What support options are available?',
                content:
                    'We offer 24/7 live chat, email support, and a knowledge base for troubleshooting.',
            },
        ],
    }

    const styles = {
        titleTextColor: 'blue',
        rowTitleColor: 'blue',
    }

    return (
        <>
            <Head>
                <title>
                    FAQ - Frequently Asked Questions About BuyTiq eCommerce
                    Platform
                </title>
                <meta property="og:site_name" content="BuyTiq"></meta>
                <meta property="og:type" content="website"></meta>
                <meta property="og:url" content="https://buytiq.com/faq" />
                <meta
                    name="google-site-verification"
                    content="WjLWyjryf6y_7lzImaVsvu4CF7xc-qDidzIKD47dmVo"
                />
                <link rel="canonical" href="https://buytiq.com/faq" />

                <meta
                    name="description"
                    content="Find answers to the most common questions about BuyTiq. Learn how our eCommerce platform works, the features we offer, payment methods, and much more."></meta>
                <meta
                    name="og:description"
                    content="Find answers to the most common questions about BuyTiq. Learn how our eCommerce platform works, the features we offer, payment methods, and much more."></meta>
                <meta property="og:type" content="article" />
                <meta
                    property="og:title"
                    content=" FAQ - Frequently Asked Questions About BuyTiq eCommerce
                    Platform"
                />
                <meta
                    property="og:image"
                    content="assets/img/meta/contact.jpg"
                />
                <meta property="image" content="assets/img/meta/contact.jpg" />
                <meta
                    name="keywords"
                    content="BuyTiq FAQ, frequently asked questions, eCommerce platform, BuyTiq features, BuyTiq support, online store, eCommerce tools, payment methods, customer support"></meta>
                <link rel="icon" type="image" href="/favicon.png"></link>
            </Head>

            <div
                className={`${Styles.faqs_section_page} cpb-6 cpt-7`}
                data-aos="fade-up"
                data-aos-duration="1500">
                <div className="container">
                    <div className="section-title">
                        <h2 className="sec-title">Your Questions Answered</h2>
                        <p className="mt-2">
                            Find answers to your questions about BuyTiq. Get the
                            information you need quickly and efficiently.
                        </p>
                    </div>
                    <div className={`${Styles.faq_content} cpt-7`}>
                        <Faq data={data} styles={styles} />
                    </div>
                </div>
            </div>
            <ContactBtn alt="BuyTiq" />
        </>
    )
}

FaqPage.layout = GuestLayout

export default FaqPage
