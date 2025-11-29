import Head from 'next/head'
import Featured from '../components/Section/Featured'
import WhyChose from '../components/Section/WhyChose'
import ContactBtn from '../components/Section/ContactBtn'
import HeroSection from '../components/AboutPage/HeroSection'
import GuestLayout from '@/components/Layouts/GuestLayout'
import OurMission from '@/components/AboutPage/OurMission'
import Service from '@/components/HomePage/Service'
function About() {
    return (
        <>
            <Head>
                <title>
                    About BuyTiq - Empowering Entrepreneurs to Build Successful
                    Online Stores
                </title>
                <meta property="og:site_name" content="BuyTiq"></meta>
                <meta property="og:type" content="website"></meta>
                <meta property="og:url" content="https://buytiq.com/about" />
                <meta
                    name="google-site-verification"
                    content="WjLWyjryf6y_7lzImaVsvu4CF7xc-qDidzIKD47dmVo"
                />
                <link rel="canonical" href="https://buytiq.com/about" />

                <meta
                    name="description"
                    content="At BuyTiq, we empower businesses to thrive in the digital world. Our no-code eCommerce platform helps entrepreneurs create stunning online stores and scale their business effortlessly. Join us in revolutionizing the eCommerce experience!
"></meta>
                <meta
                    name="og:description"
                    content="At BuyTiq, we empower businesses to thrive in the digital world. Our no-code eCommerce platform helps entrepreneurs create stunning online stores and scale their business effortlessly. Join us in revolutionizing the eCommerce experience!
"></meta>
                <meta property="og:type" content="article" />
                <meta
                    property="og:title"
                    content="About BuyTiq - Empowering Entrepreneurs to Build Successful Online Stores
"
                />
                <meta property="og:image" content="assets/img/meta/about.jpg" />
                <meta property="image" content="assets/img/meta/about.jpg" />
                <meta
                    name="keywords"
                    content="BuyTiq eCommerce platform, build online stores, digital entrepreneurship, no-code business solutions, scale business online, create online store, BuyTiq mission, empowering entrepreneurs
"></meta>
                <link rel="icon" type="image" href="/favicon.png"></link>
            </Head>

            {/* ================= Hero section ====================== */}
            <HeroSection />
            <OurMission />
            <Service />
            <div className="cpb-6">
                <WhyChose alt={'about'} />
            </div>
            <ContactBtn alt={'about'} />
        </>
    )
}

About.layout = GuestLayout

export default About
