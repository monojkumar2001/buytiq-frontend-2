import React from 'react'
import Head from 'next/head'
import GuestLayout from '@/components/Layouts/GuestLayout'

const PrivacyPolicy = () => {
    return (
        <>
            <Head>
                <title>
                    Privacy Policy - BuyTiq Protects Your Personal Information
                </title>
                <meta property="og:site_name" content="BuyTiq"></meta>
                <meta property="og:type" content="website"></meta>
                <meta property="og:url" content="https://buytiq.com/privacy-policy" />
                <meta
                    name="google-site-verification"
                    content="WjLWyjryf6y_7lzImaVsvu4CF7xc-qDidzIKD47dmVo"
                />
                <link rel="canonical" href="https://buytiq.com/privacy-policy" />

                <meta
                    name="description"
                    content="Read BuyTiq's Privacy Policy to learn how we protect your personal and business data. We are committed to keeping your information secure and confidential while using our eCommerce platform."></meta>
                <meta
                    name="og:description"
                    content="Read BuyTiq's Privacy Policy to learn how we protect your personal and business data. We are committed to keeping your information secure and confidential while using our eCommerce platform."></meta>
                <meta property="og:type" content="article" />
                <meta
                    property="og:title"
                    content=" Privacy Policy - BuyTiq Protects Your Personal Information"
                />
                <meta
                    property="og:image"
                    content="assets/img/meta/contact.jpg"
                />
                <meta property="image" content="assets/img/meta/contact.jpg" />
                <meta
                    name="keywords"
                    content="Privacy Policy, BuyTiq privacy, data protection, user information, personal data security, eCommerce platform privacy, BuyTiq terms, online store security"></meta>
                <link rel="icon" type="image" href="/favicon.png"></link>
            </Head>

            <section className="privacy-policy">
                <div className="container">
                    <div className="section-title">
                        <h1 className="sec-title">Privacy Policy</h1>
                        <p className="sec-des">
                            Your privacy is important to us. This policy
                            explains how we collect, use, and safeguard your
                            personal information when you use BuyTiq.
                        </p>
                    </div>

                    <div className="policy-content">
                        <h2>1. Information We Collect</h2>
                        <p>
                            We collect personal information such as name,
                            email address, phone number, and payment details
                            when you interact with our platform.
                            Additionally, we may gather non-personal data,
                            including browsing history and device
                            information.
                        </p>

                        <h2>2. How We Use Your Information</h2>
                        <p>
                            The data collected helps us to:
                            <ul>
                                <li>
                                    Enhance user experience and improve our
                                    services.
                                </li>
                                <li>Process transactions securely.</li>
                                <li>
                                    Provide customer support and respond to
                                    inquiries.
                                </li>
                                <li>
                                    Send updates, promotional content, or
                                    security notifications.
                                </li>
                            </ul>
                        </p>

                        <h2>3. Data Security & Protection</h2>
                        <p>
                            We implement advanced security measures to
                            protect your personal data from unauthorized
                            access, alteration, or disclosure. However, no
                            online transmission is completely secure, and we
                            encourage users to take precautions.
                        </p>

                        <h2>4. Sharing of Information</h2>
                        <p>
                            We do not sell, trade, or rent user information.
                            Data may be shared with trusted third-party
                            services for business operations, legal
                            compliance, or fraud prevention.
                        </p>

                        <h2>5. Cookies & Tracking Technologies</h2>
                        <p>
                            We use cookies to enhance user experience and
                            analyze website traffic. Users can manage cookie
                            settings in their browser preferences.
                        </p>

                        <h2>6. User Rights & Control</h2>
                        <p>
                            Users have the right to access, update, or
                            request deletion of their personal information.
                            To exercise these rights, please contact our
                            support team.
                        </p>

                        <h2>7. Policy Updates</h2>
                        <p>
                            This privacy policy may be updated periodically
                            to reflect changes in our practices. Please
                            review it regularly to stay informed.
                        </p>
                    </div>
                </div>
            </section>
        </>
    )
}
PrivacyPolicy.layout = GuestLayout
export default PrivacyPolicy
