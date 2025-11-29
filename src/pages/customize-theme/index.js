import React, { useState, useEffect } from 'react'
import DashboardLayout from '@/components/Layouts/DashboardLayout'
import { WiStars } from 'react-icons/wi'
import { AiOutlineUpload } from 'react-icons/ai'
import HomeBanner from '@/components/CustomTheme/HomeBanner'
import SelectCategory from '@/components/CustomTheme/SelectCategory'
import NewArrivalBanner from '@/components/CustomTheme/NewArrivalBanner'
import TodaySell from '@/components/CustomTheme/TodaySell'
import NewArrivalProduct from '@/components/CustomTheme/NewArrivalProduct'
import TopSellingProduct from '@/components/CustomTheme/TopSellingProduct'
import { useAuth } from '@/hooks/auth'
import { useShop } from '@/hooks/ShopContext'
import OfferProduct from '@/components/CustomTheme/OfferProduct'
import HotDeal from '@/components/CustomTheme/HotDeal'
import FlashDeal from '@/components/CustomTheme/FlashDeal'
import TopRated from '@/components/CustomTheme/TopRated'
import CustomerBenefit from '@/components/CustomTheme/CustomerBenefit'
import AdditionalSetting from '@/components/Shop/AdditionalSetting'
import useSWR, { mutate } from 'swr'
import { fetcher } from '@/lib/fetcher'
import Head from 'next/head'
import { IoMdSettings } from 'react-icons/io'
import LayoutModal from '@/components/AllModel/LayoutModal'

const CustomizeThemePage = () => {
    const { user } = useAuth({ middleware: 'auth' })
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const { shop } = useShop()

    // shop color
    const [selectedColor, setSelectedColor] = useState('#000000')

    const handleColorChange = e => {
        setSelectedColor(e.target.value)
    }

    const [customThemeActive, setCustomThemeActive] = useState(1)
    const [isModalOpen, setIsModalOpen] = useState(false)
    const openModal = () => {
        setIsModalOpen(true)
    }
    const handleTheme = themeId => {
        setCustomThemeActive(themeId) // Correctly update the theme ID
    }

    useEffect(() => {
        setCustomThemeActive(shop?.template_type)
    }, [shop?.id, shop?.template_type])

    // Get settings from localStorage or use default values
    const initialSettings = JSON.parse(localStorage.getItem('settings')) || {
        slider: shop?.slider || false,
        top_category: true,
        today_sell: true,
        new_arrival: true,
        new_arrival_banner: true,
        top_selling: true,
        offer_product: true,
        hot_deal: true,
        flash_deal: true,
        top_rated: true,
        customer_benefit: true,
        custom_theme_enabled: shop?.additional_setting?.status || false,
    }

    const [settings, setSettings] = useState(initialSettings)

    const handleLeftBannerToggle = (key, checked) => {
        const updatedSettings = { ...settings, [key]: checked }
        setSettings(updatedSettings)

        // Save the updated settings to localStorage
        localStorage.setItem('settings', JSON.stringify(updatedSettings))
    }

    const { data: templates, error } = useSWR(
        user ? `${baseUri}/api/get-template` : null,
        fetcher,
    )

    if (error) return <p>Failed to load</p>
    if (!templates) return <p>Loading...</p>

    return (
        <>
            <Head>
                <title>
                    Customize Your Store Theme - Personalize Your BuyTiq Store
                    Design
                </title>
                <meta property="og:site_name" content="BuyTiq" />
                <meta
                    name="google-site-verification"
                    content="WjLWyjryf6y_7lzImaVsvu4CF7xc-qDidzIKD47dmVo"
                />
                <meta property="og:type" content="website" />
                <meta
                    property="og:url"
                    content="https://www.buytiq.com/customize-theme"
                />
                <link
                    rel="canonical"
                    href="https://www.buytiq.com/customize-theme"
                />
                <meta
                    name="description"
                    content="Customize and personalize the look and feel of your BuyTiq store. Choose from various themes, adjust settings, and tailor the design to match your brand’s identity and style."
                />
                <meta
                    property="og:description"
                    content="Customize and personalize the look and feel of your BuyTiq store. Choose from various themes, adjust settings, and tailor the design to match your brand’s identity and style."
                />
                <meta
                    property="og:title"
                    content=" Customize Your Store Theme - Personalize Your BuyTiq Store Design"
                />
                <meta property="og:image" content="/assets/img/meta/1.jpg" />
                <meta property="image" content="/assets/img/meta/1.jpg" />
                <meta
                    name="keywords"
                    content="customize store theme, BuyTiq theme customization, personalize eCommerce store, store design, eCommerce theme, BuyTiq store settings, store personalization, eCommerce branding"
                />
                <meta name="robots" content="index, follow" />
                <link rel="icon" type="image/png" href="/favicon.png" />
            </Head>

            <div className="dashboard-content-wrapper">
                {/* Header Section */}
                <div className="d-flex align-items-center justify-content-between gap-3">
                    <h3 className="dashboard-header-title">Customize Theme</h3>
                    <div>
                        <div
                            className="category-item-left additional-setting-btns"
                            onClick={openModal}>
                            <button className="category-edit-btn">
                                <IoMdSettings />
                            </button>
                        </div>
                        <LayoutModal
                            isOpen={isModalOpen}
                            onClose={() => setIsModalOpen(false)}>
                            <AdditionalSetting
                                onClose={() => setIsModalOpen(false)}
                                setting={shop}
                                customThemeActive={shop?.template_type}
                                handleLeftBannerToggle={handleLeftBannerToggle}
                            />
                        </LayoutModal>
                    </div>
                </div>

                <div className="custom-theme-wrapper">
                    <div className="row">
                        <div className="col-md-12">
                            <div className="custom-theme-header">
                                {templates.length > 0 ? (
                                    templates.map(theme => (
                                        <div
                                            key={theme.id}
                                            onClick={() =>
                                                handleTheme(theme.id)
                                            }
                                            className={`custom-theme-item ${
                                                customThemeActive === theme.id
                                                    ? 'active'
                                                    : ''
                                            }`}>
                                            <img
                                                src={`${baseUri}/${theme.image}`} // Image URL
                                                alt={theme.name}
                                            />
                                            <div className="custom-theme-item-content">
                                                <h3 className="theme-title">
                                                    {theme.name}
                                                </h3>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <p>No templates found</p>
                                )}

                                <div className="custom-theme-item custom-theme-coming-item">
                                    <span>
                                        <WiStars />
                                    </span>
                                    <p>More themes coming</p>
                                </div>
                            </div>

                            <div
                                className={`custom-theme-content ${
                                    customThemeActive === 1 ? 'active' : ''
                                }`}>
                                <div className="row">
                                    <div className="col-lg-9 ">
                                        <div className="form-input-wrapper custom-theme-scroll">
                                            {/* Render the components based on the checkbox states */}
                                            {settings?.slider && (
                                                <HomeBanner
                                                    shop={shop}
                                                    user={user}
                                                    baseUri={baseUri}
                                                />
                                            )}
                                            {settings.top_category && (
                                                <SelectCategory
                                                    user={user}
                                                    shop={shop}
                                                    baseUri={baseUri}
                                                />
                                            )}
                                            {settings.today_sell && (
                                                <TodaySell
                                                    user={user}
                                                    shop={shop}
                                                    baseUri={baseUri}
                                                />
                                            )}
                                            {settings.new_arrival && (
                                                <NewArrivalProduct
                                                    user={user}
                                                    shop={shop}
                                                    baseUri={baseUri}
                                                />
                                            )}
                                            {settings.new_arrival_banner && (
                                                <NewArrivalBanner
                                                    shop={shop}
                                                    user={user}
                                                    baseUri={baseUri}
                                                />
                                            )}
                                            {settings.top_selling && (
                                                <TopSellingProduct
                                                    user={user}
                                                    shop={shop}
                                                    baseUri={baseUri}
                                                />
                                            )}
                                            {settings.offer_product && (
                                                <OfferProduct
                                                    user={user}
                                                    shop={shop}
                                                    baseUri={baseUri}
                                                />
                                            )}
                                            {settings.hot_deal && (
                                                <HotDeal
                                                    user={user}
                                                    shop={shop}
                                                    baseUri={baseUri}
                                                />
                                            )}
                                            {settings.flash_deal && (
                                                <FlashDeal
                                                    user={user}
                                                    shop={shop}
                                                    baseUri={baseUri}
                                                />
                                            )}
                                            {settings.top_rated && (
                                                <TopRated
                                                    user={user}
                                                    shop={shop}
                                                    baseUri={baseUri}
                                                />
                                            )}
                                            {settings.customer_benefit && (
                                                <CustomerBenefit
                                                    shop={shop}
                                                    user={user}
                                                    baseUri={baseUri}
                                                />
                                            )}
                                        </div>
                                    </div>
                                    <div className="col-lg-3 additional-setting-con">
                                        <AdditionalSetting
                                            setting={shop}
                                            customThemeActive={
                                                shop?.template_type
                                            }
                                            handleLeftBannerToggle={
                                                handleLeftBannerToggle
                                            }
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

CustomizeThemePage.layout = DashboardLayout
export default CustomizeThemePage
