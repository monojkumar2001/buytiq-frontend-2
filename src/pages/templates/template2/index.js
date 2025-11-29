import React, { useEffect, useState } from 'react'
import WhatsApp from '../template1/WhatsApp'
import Landing1Banner from '@/components/Template2/Landing1Banner'
import LandingProduct from '@/components/DropLanding/sections/LandingProduct'
import ProductFeature from '@/components/Template2/ProductFeature'
import LandingProductVideo from '@/components/Template2/LandingProductViewVideo'
import LandingProductGallery from '@/components/Template2/LandingProductGallery'
import useSWR from 'swr'
import Head from 'next/head'
import Link from 'next/link'
import LandingNewArrivalProduct from '@/components/Template2/LandingNewArrivalProduct'
import LandingFooter from '@/components/Template2/LandingFooter'

const fetcher = url => fetch(url).then(res => res.json())

const LandingSinglePage = ({ shop }) => {
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const userId = shop?.user_id
    const [loading, setLoading] = useState(false)
    const [activeLanguage, setActiveLanguage] = useState('en')
    const { data, error } = useSWR(`${baseUri}/api/products/hjgkfiu`, fetcher)
    const fontUrl = typeof window !== 'undefined' ? window.location.href : ''
    useEffect(() => {
        if (typeof window === 'undefined') return

        // Avoid duplicate script loading
        if (!window.googleTranslateScriptAdded) {
            const script = document.createElement('script')
            script.src =
                '//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit'
            script.async = true
            document.body.appendChild(script)
            window.googleTranslateScriptAdded = true
        }

        // Define init function
        window.googleTranslateElementInit = function () {
            new window.google.translate.TranslateElement(
                {
                    pageLanguage: 'en',
                    autoDisplay: false,
                },
                'google_translate_element',
            )
        }

        // Language switcher function
        window.changeLanguage = function (lang) {
            const tryTranslate = () => {
                const select = document.querySelector('select.goog-te-combo')
                if (select) {
                    select.value = lang
                    select.dispatchEvent(new Event('change'))
                } else {
                    setTimeout(tryTranslate, 500)
                }
            }
            tryTranslate()
        }
    }, [])

    const switchLanguage = lang => {
        if (
            typeof window !== 'undefined' &&
            typeof window.changeLanguage === 'function'
        ) {
            window.changeLanguage(lang)
            setActiveLanguage(lang)
        }
    }

    if (!data && !error) return <div>Loading product details...</div>
    if (error) return <div>Error loading product details</div>

    const product = data?.data

    return (
        <>
            <div className="template-page">
                <Head>
                    <script
                        dangerouslySetInnerHTML={{
                            __html: `
                            !function(f,b,e,v,n,t,s){
                                if(f.fbq)return;n=f.fbq=function(){
                                    n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};
                                if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
                                n.queue=[];t=b.createElement(e);t.async=!0;
                                t.src=v;s=b.getElementsByTagName(e)[0];
                                s.parentNode.insertBefore(t,s)
                            }(window, document,'script','https://connect.facebook.net/en_US/fbevents.js');
                            fbq('init', '${shop?.facebook_pixel_id}');  // Dynamic Pixel ID from shop data
                            fbq('track', 'PageView');
                        `,
                        }}
                    />
                </Head>
                <header className="header-landing">
                    <div className="container">
                        <div className="header-landing-top">
                            <div className="landing-header-logo">
                                <Link href={`/store/${shop?.shop_url}`}>
                                    <img
                                        src={
                                            `${baseUri}/${shop?.logo} ` ||
                                            'https://placehold.co/100x46'
                                        }
                                        alt="Logo"
                                        width={100}
                                    />
                                </Link>
                            </div>
                            <div className="marquee-landing">
                                <div class="marquee-text">
                                    ঢাকার মধ্যে ডেলিভারি একদম ফ্রি, আজই অর্ডার
                                    করুন
                                </div>
                            </div>
                            <div className="language-dropdown-btn">
                                <button
                                    className={`language-btn ${
                                        activeLanguage === 'bn' ? 'active' : ''
                                    }`}
                                    onClick={() => switchLanguage('bn')}>
                                    বাংলা
                                </button>
                                <button
                                    className={`language-btn ${
                                        activeLanguage === 'en' ? 'active' : ''
                                    }`}
                                    onClick={() => switchLanguage('en')}>
                                    English
                                </button>
                            </div>
                            <div
                                id="google_translate_element"
                                style={{ display: 'none' }}></div>
                        </div>
                    </div>
                </header>
                <Landing1Banner
                    shop={shop}
                    baseUri={baseUri}
                    setLoading={setLoading}
                />
                <LandingProduct />
                <LandingNewArrivalProduct />
                <LandingProductVideo />
                <ProductFeature />

                <LandingProductGallery
                    shop={shop}
                    product={product}
                    baseUri={baseUri}
                    setLoading={setLoading}
                />

                <LandingFooter shop={shop} />
                <WhatsApp shop={shop} />
            </div>
        </>
    )
}

export default LandingSinglePage
