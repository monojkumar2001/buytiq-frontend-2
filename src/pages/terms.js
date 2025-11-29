import React from 'react'
import Head from 'next/head'
import GuestLayout from '@/components/Layouts/GuestLayout'

function TermsAndConditions() {
    return (
        <>
            <Head>
                <title>
                    Terms and Conditions - BuyTiq Platform Usage Guidelines
                </title>
                <meta property="og:site_name" content="BuyTiq" />
                <meta
                    name="google-site-verification"
                    content="WjLWyjryf6y_7lzImaVsvu4CF7xc-qDidzIKD47dmVo"
                />
                <meta property="og:type" content="website" />
                <meta
                    property="og:url"
                    content="https://www.buytiq.com/terms"
                />
                <link rel="canonical" href="https://www.buytiq.com/terms" />
                <meta
                    name="description"
                    content="Read BuyTiq’s Terms and Conditions to understand the guidelines for using our eCommerce platform. Learn about user responsibilities, rights, and the policies governing the use of our services."
                />
                <meta
                    property="og:description"
                    content="Read BuyTiq’s Terms and Conditions to understand the guidelines for using our eCommerce platform. Learn about user responsibilities, rights, and the policies governing the use of our services."
                />
                <meta
                    property="og:title"
                    content=" Terms and Conditions - BuyTiq Platform Usage Guidelines"
                />
                <meta property="og:image" content="/assets/img/meta/1.jpg" />
                <meta property="image" content="/assets/img/meta/1.jpg" />
                <meta
                    name="keywords"
                    content="terms and conditions, BuyTiq terms, platform usage policy, user responsibilities, BuyTiq services, eCommerce terms, BuyTiq guidelines, service agreement"
                />
                <meta name="robots" content="index, follow" />
                <link rel="icon" type="image/png" href="/favicon.png" />
            </Head>

            <main className="cpb-7 cpt-6">
                <section className="terms">
                    <div className="container">
                        <div className="section-title">
                            <p className="sm-title">Terms and Conditions</p>
                            <h2 className="sec-title">Terms and Conditions</h2>
                        </div>
                        <div className="policy-content">
                            <h2 className="pp-title">1. Agreement to Terms</h2>
                            <p className="urbanist-black-16">
                                By accessing and using BuyTiq’s website, you
                                agree to comply with and be bound by these Terms
                                and Conditions. If you do not agree, you must
                                not use our services.
                            </p>

                            <h2 className="pp-title">2. Use of Our Services</h2>
                            <p className="urbanist-black-16">
                                You may use our platform only for lawful
                                purposes. Unauthorized use, duplication, or
                                modification of our services is strictly
                                prohibited.
                            </p>

                            <h2 className="pp-title">
                                3. Intellectual Property
                            </h2>
                            <p className="urbanist-black-16">
                                All content, trademarks, and intellectual
                                property on this site are owned by BuyTiq. You
                                may not reproduce, distribute, or use our
                                content without prior written permission.
                            </p>

                            <h2 className="pp-title">4. User Conduct</h2>
                            <p className="urbanist-black-16">
                                You agree not to engage in any unlawful,
                                harmful, or disruptive behavior while using our
                                platform.
                            </p>

                            <h2 className="pp-title">
                                5. Limitation of Liability
                            </h2>
                            <p className="urbanist-black-16">
                                BuyTiq is not responsible for any losses or
                                damages resulting from your use of our website
                                or services.
                            </p>

                            <h2 className="pp-title">6. Changes to Terms</h2>
                            <p className="urbanist-black-16">
                                We reserve the right to update these Terms and
                                Conditions at any time. Continued use of our
                                services implies your acceptance of any changes.
                            </p>
                        </div>
                    </div>
                </section>
            </main>
        </>
    )
}
TermsAndConditions.layout = GuestLayout
export default TermsAndConditions
