import Head from 'next/head'
import GuestLayout from '@/components/Layouts/GuestLayout'
import Link from 'next/link'
function InternalServerErrorPage() {
    return (
        <>
            <Head>
                <title>
                    Internal Server Error - Something Went Wrong on BuyTiq
                </title>
                <meta property="og:site_name" content="BuyTiq" />
                <meta
                    name="google-site-verification"
                    content="WjLWyjryf6y_7lzImaVsvu4CF7xc-qDidzIKD47dmVo"
                />
                <meta property="og:type" content="website" />
                <meta
                    property="og:url"
                    content="https://www.buytiq.com/500"
                />
                <link rel="canonical" href="https://www.buytiq.com/500" />
                <meta
                    name="description"
                    content="Oops! Something went wrong on BuyTiq. Our team is working on it. Please try again later. We apologize for the inconvenience.
"
                />
                <meta
                    property="og:description"
                    content="Oops! Something went wrong on BuyTiq. Our team is working on it. Please try again later. We apologize for the inconvenience.
"
                />
                <meta
                    property="og:title"
                    content=" Internal Server Error - Something Went Wrong on BuyTiq"
                />
                <meta property="og:image" content="/assets/img/meta/1.jpg" />
                <meta property="image" content="/assets/img/meta/1.jpg" />
                <meta
                    name="keywords"
                    content="Oops! Something went wrong on BuyTiq. Our team is working on it. Please try again later. We apologize for the inconvenience.
"
                />
                <meta name="robots" content="index, follow" />
                <link rel="icon" type="image/png" href="/favicon.png" />
            </Head>

            <div className="error">
                <div className="container">
                    <section className="section-404">
                        <img
                            src="assets/imgs/server.png"
                            className="server-img"
                            alt="404"
                        />
                        <h3>Internal Server Error</h3>
                        <p className="raleway-grey-16">
                            The server has been deserted for a while. Please be
                            patient or try again later.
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

InternalServerErrorPage.layout = GuestLayout

export default InternalServerErrorPage
