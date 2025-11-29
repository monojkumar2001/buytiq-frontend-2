import React from 'react'
import Head from 'next/head'
import Review from '../components/Section/Review'
import ContactBtn from '../components/Section/ContactBtn'
import Faqq from '../components/Section/Faqq'
import Service from '../components/HomePage/Service'
import GuestLayout from '@/components/Layouts/GuestLayout'
import PricingPlan from '@/components/Section/PricingPlan'
import IntroSection from '@/components/HomePage/IntroSection'
import GrowUs from '@/components/HomePage/GrowUs'
import WhyChose from '@/components/Section/WhyChose'

function Home() {
    return (
        <>
            <Head>
                <title>
                    BuyTiq | Build & Scale Your Online Store with the Best
                    E-Commerce SaaS
                </title>
                <meta property="og:site_name" content="BuyTiq" />

                <meta
                    name="google-site-verification"
                    content="WjLWyjryf6y_7lzImaVsvu4CF7xc-qDidzIKD47dmVo"
                />
                <script
                    async
                    src="https://www.googletagmanager.com/gtag/js?id=G-PK24EG0DPY"></script>
                <script
                    dangerouslySetInnerHTML={{
                        __html: `
                          window.dataLayer = window.dataLayer || [];
                          function gtag(){dataLayer.push(arguments);}
                          gtag('js', new Date());
                          gtag('config', 'G-PK24EG0DPY');
                        `,
                    }}
                />

                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://www.buytiq.com" />
                <link rel="canonical" href="https://www.buytiq.com/" />
                <meta
                    name="description"
                    content="Build and grow your online store with BuyTiq — the powerful no-code eCommerce platform. Launch in minutes, customize your brand, and sell with ease."
                />
                <meta
                    property="og:description"
                    content="Build and grow your online store with BuyTiq — the powerful no-code eCommerce platform. Launch in minutes, customize your brand, and sell with ease."
                />
                <meta
                    property="og:title"
                    content="BuyTiq | Build & Scale Your Online Store with the Best E-Commerce SaaS"
                />
                <meta name="twitter:card" content="summary_large_image" />
                <meta
                    name="twitter:title"
                    content="BuyTiq - Launch & Scale Your Online Store Fast"
                />
                <meta
                    name="twitter:description"
                    content="No coding needed. Build and manage your eCommerce store with BuyTiq's powerful tools. Start selling online today."
                />
                <meta
                    name="twitter:image"
                    content="https://www.buytiq.com/assets/img/meta/1.jpg"
                />
                <meta
                    name="viewport"
                    content="width=device-width, initial-scale=1"
                />
                <meta
                    property="og:image"
                    content="https://www.buytiq.com/assets/img/meta/1.jpg"
                />
                <meta
                    property="image"
                    content="https://www.buytiq.com/assets/img/meta/1.jpg"
                />
                <meta property="og:locale" content="en_US" />
                <meta property="og:site_name" content="BuyTiq" />
                <meta
                    name="keywords"
                    content="BuyTiq, eCommerce platform, online store builder, no-code eCommerce, no-code store, sell online, BuyTiq SaaS,launch online business, best eCommerce software, build your store, digital business, dropshipping, easy online shop setup, best eCommerce tools, startup eCommerce"
                />
                <meta name="robots" content="index, follow" />
                <link rel="icon" type="image/png" href="/favicon.png" />
            </Head>

            {/* ============= Hero Section ================== */}
            {/* <Intro /> */}

            <IntroSection />
            {/* ===================service section ================== */}
            <GrowUs />
            <Service />
            <div className="cpb-6">
                <WhyChose alt={'about'} />
            </div>
            {/* ================WHY CHOSE UP SECTION ================  */}
            {/* <div className=" cpb-7">
                <WhyChose alt="BuyTiq" />
            </div> */}
            {/* ===================Mentioned section ================== */}
            <PricingPlan />
            {/* =====================happy clients======================= */}
            <div className="cpy-6">
                <Review alt="BuyTiq" />
            </div>

            {/* ==========================faq================== */}
            <Faqq data={HomeFaqData} alt="BuyTiq" />

            {/* ===============================contact us ================ */}
            <ContactBtn alt="BuyTiq" />
        </>
    )
}
Home.layout = GuestLayout

export default Home

const HomeFaqData = {
    rows: [
        {
            title: 'How long does it take to set up my store?',
            content:
                'Less than 10 minutes! Just sign up, add products, and start selling.',
        },
        {
            title: 'Do I need any technical skills?',
            content:
                'No! Our easy-to-use platform requires zero coding knowledge.',
        },
        {
            title: 'Can I switch plans later?',
            content:
                'Absolutely! Upgrade or downgrade anytime as your business grows.',
        },
        {
            title: 'Is there a free trial available?',
            content:
                'Yes! You can try our platform for free before choosing a plan.',
        },
        {
            title: 'How secure is my store and customer data?',
            content:
                'We use top-tier security measures, including SSL encryption and secure payment gateways, to keep your store and customer data safe.',
        },
    ],
}
