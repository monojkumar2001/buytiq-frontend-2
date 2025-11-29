import GuestLayout from '@/components/Layouts/GuestLayout'
import Head from 'next/head'
import Link from 'next/link'
function Custom404() {
    return (
        <>
            <Head>
                <title>404 - Page Not Found on BuyTiq</title>
                <meta property="og:site_name" content="BuyTiq" />
                <meta
                    name="google-site-verification"
                    content="WjLWyjryf6y_7lzImaVsvu4CF7xc-qDidzIKD47dmVo"
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://www.buytiq.com/404" />
                <link rel="canonical" href="https://www.buytiq.com/404" />
                <meta
                    name="description"
                    content="Sorry, the page you are looking for does not exist on BuyTiq. Please check the URL or go back to the homepage to continue browsing.
"
                />
                <meta
                    property="og:description"
                    content="Sorry, the page you are looking for does not exist on BuyTiq. Please check the URL or go back to the homepage to continue browsing.
"
                />
                <meta
                    property="og:title"
                    content=" 404 - Page Not Found on BuyTiq"
                />
                <meta property="og:image" content="/assets/img/meta/1.jpg" />
                <meta property="image" content="/assets/img/meta/1.jpg" />
                <meta
                    name="keywords"
                    content="404 error, page not found, BuyTiq, broken link, page missing, website error, page error, 404 page BuyTiq
"
                />
                <meta name="robots" content="index, follow" />
                <link rel="icon" type="image/png" href="/favicon.png" />
            </Head>

            <div className="error">
                <div className="container">
                    <section className="section-404">
                        <img src="/assets/imgs/404.png" alt="404" />
                        <h3>Page Not Found!</h3>
                        <p className="raleway-grey-16">
                            Oops! The page you are looking for does not exist.
                            It might have been moved or deleted.
                        </p>
                        <Link href="/">
                            <button className="custom-btn">
                                <span>Back Home</span>
                            </button>
                        </Link>
                    </section>
                </div>
            </div>
        </>
    )
}

Custom404.layout = GuestLayout

export default Custom404
