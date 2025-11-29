import React, { useState } from 'react'
import Footer from '../template1/Footer'
import WhatsApp from '../template1/WhatsApp'
import TopBanner from '@/components/Template2/Landing1Banner'
import LandingProduct from '@/components/DropLanding/sections/LandingProduct'
import ProductFeature from '@/components/Template2/ProductFeature'
import LandingProductVideo from '@/components/Template2/LandingProductViewVideo'
import LandingProductGallery from '@/components/Template2/LandingProductGallery'
import HeaderTemplate3 from './HeaderTemplate3'
import TopBannerTemplate3 from '@/components/Template3/TopBannerTemplate3'
import ProductRelatedTemplate3 from '@/components/Template3/ProductRelatedTemplate3'
import ProductBenefitTemplate3 from '@/components/Template3/ProductBenefitTemplate3'
import ProductFaqTemplate3 from '@/components/Template3/ProductFaqTemplate3'
import ProductVideoTemplate3 from '@/components/Template3/ProductVideoTemplate3'
import RecentProductTemplate3 from '@/components/Template3/RecentProductTemplate3'

const LandingSinglePage = ({ shop }) => {
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const userId = shop?.user_id
    const [loading, setLoading] = useState(false)
    return (
        <>
            <div className="template-page">
                <HeaderTemplate3 shop={shop} />
                <main>
                    <TopBannerTemplate3 shop={shop} baseUri={baseUri} />
                    <ProductRelatedTemplate3 shop={shop} baseUri={baseUri} />
                    <ProductBenefitTemplate3 shop={shop} baseUri={baseUri} />
                    <ProductFaqTemplate3 />
                    <ProductVideoTemplate3 />

                    <RecentProductTemplate3 shop={shop} baseUri={baseUri} />

                    {/* <TopBanner
                        shop={shop}
                        baseUri={baseUri}
                        setLoading={setLoading}
                    />
                    <LandingProduct />

                    <ProductFeature />
                    <LandingProductVideo/>
                    <LandingProductGallery shop={shop}
                        baseUri={baseUri}
                        setLoading={setLoading}/> */}
                </main>

                <Footer shop={shop} />
                <WhatsApp shop={shop} />
            </div>
        </>
    )
}

export default LandingSinglePage
