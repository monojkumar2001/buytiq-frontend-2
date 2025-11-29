import Head from 'next/head'
import GuestLayout from '@/components/Layouts/GuestLayout'
import CreateShopInfoForm from '@/components/Dashboard/CreateShopInfoForm'
import MessagePopop from '@/components/AllModel/MessagePopop'
import { useRouter } from 'next/router'
import { useEffect, useState } from 'react'
import { useAuth } from '@/hooks/auth'

function CreateShop() {
    const [showPopup, setShowPopup] = useState(false) // Set to false initially, show after certain actions
    const [message, setMessage] = useState('')
    const router = useRouter()
    const { user, isLoading } = useAuth({ middleware: 'auth' }) // Assuming you might want to handle loading state here

    // Redirect logic after the user data is available
    useEffect(() => {
        if (!isLoading && user) {
            if (user.hasShop) {
                router.push('/dashboard')
            } else {
                setShowPopup(true) // Only show the popup after user data is loaded and no shop exists
            }
        }
    }, [user, isLoading, router])

    return (
        <>
            <Head>
                <title>
                    Create Your Shop - Start Selling Online with BuyTiq
                </title>
                <meta property="og:site_name" content="BuyTiq" />
                <meta
                    name="google-site-verification"
                    content="WjLWyjryf6y_7lzImaVsvu4CF7xc-qDidzIKD47dmVo"
                />
                <meta property="og:type" content="website" />
                <meta
                    property="og:url"
                    content="https://www.buytiq.com/createshop"
                />
                <link
                    rel="canonical"
                    href="https://www.buytiq.com/createshop"
                />
                <meta
                    name="description"
                    content="Create your online store with BuyTiq in just a few simple steps. Customize your shop, add products, and start selling today with our easy-to-use eCommerce platform."
                />
                <meta
                    property="og:description"
                    content="Create your online store with BuyTiq in just a few simple steps. Customize your shop, add products, and start selling today with our easy-to-use eCommerce platform."
                />
                <meta
                    property="og:title"
                    content="Create Your Shop - Start Selling Online with BuyTiq"
                />
                <meta property="og:image" content="/assets/img/meta/1.jpg" />
                <meta property="image" content="/assets/img/meta/1.jpg" />
                <meta
                    name="keywords"
                    content="create online shop, BuyTiq shop setup, eCommerce store creation, start selling online, BuyTiq shop, create eCommerce website, online store builder, start your business"
                />
                <meta name="robots" content="index, follow" />
                <link rel="icon" type="image/png" href="/favicon.png" />
            </Head>

            {/* ================= Hero section ====================== */}
            <section className="create-shop-page">
                <div className="container">
                    <div className="create-shop-wrapper">
                        <h2 className="dasbhoard-header-title ">
                            Create Business Shop
                        </h2>
                        <div className="row">
                            <div className="col-md-12">
                                <CreateShopInfoForm
                                    setShowPopup={setShowPopup}
                                    setMessage={setMessage}
                                />
                            </div>
                        </div>
                        {showPopup && <MessagePopop message={message} />}
                    </div>
                </div>
            </section>
        </>
    )
}

CreateShop.layout = GuestLayout

export default CreateShop
