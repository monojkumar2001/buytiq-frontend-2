import React from 'react'
import Head from 'next/head'
import GuestLayout from '@/components/Layouts/GuestLayout'
import FeatureItem from '@/components/HomePage/FeatureItem'
import ContactBtn from '@/components/Section/ContactBtn'
function FeaturePage() {
    return (
        <>
            <Head>
                <title>
                    BuyTiq - The Ultimate E-Commerce Platform to Launch & Scale
                    Your Online Store
                </title>
                <meta property="og:site_name" content="BuyTiq" />
                <meta
                    name="google-site-verification"
                    content="WjLWyjryf6y_7lzImaVsvu4CF7xc-qDidzIKD47dmVo"
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://www.buytiq.com" />
                <link rel="canonical" href="https://www.buytiq.com/" />
                <meta
                    name="description"
                    content="Create and scale your online business with BuyTiq. No coding required—set up your store in minutes, customize your brand, and start selling with built-in payment and marketing tools."
                />
                <meta
                    property="og:description"
                    content="Create and scale your online business with BuyTiq. No coding required—set up your store in minutes, customize your brand, and start selling with built-in payment and marketing tools."
                />
                <meta
                    property="og:title"
                    content="BuyTiq - The Ultimate E-Commerce Platform to Launch & Scale Your Online Store"
                />
                <meta property="og:image" content="/assets/img/meta/1.jpg" />
                <meta property="image" content="/assets/img/meta/1.jpg" />
                <meta
                    name="keywords"
                    content="eCommerce platform, online store builder, no-code store, sell online, BuyTiq SaaS, digital business, dropshipping, easy online shop setup, best eCommerce tools, startup eCommerce"
                />
                <meta name="robots" content="index, follow" />
                <link rel="icon" type="image/png" href="/favicon.png" />
            </Head>
            <section
                className="feature-section"
                data-aos="fade-up"
                data-aos-duration="1500">
                <div className="container">
                    <div className="feature-section-header">
                        <h1>
                            Buytiq Is The First And Most Potent E-commerce
                            Automation Solution In Bangladesh!
                        </h1>
                        <p>
                            All in one location, from launching an online
                            business to automating and growing it!
                        </p>
                        <p>
                            BUYTIQ offers you a completely automated, quick, and
                            simple company administration system. method,
                            allowing you to do great things with less time and
                            effort!
                        </p>
                    </div>
                    <h5 className="feature-section-title">All Features</h5>
                    <FeatureItem />
                </div>
            </section>
            {/* ===============================contact us ================ */}
            <ContactBtn alt="BuyTiq" />
        </>
    )
}
FeaturePage.layout = GuestLayout

export default FeaturePage
