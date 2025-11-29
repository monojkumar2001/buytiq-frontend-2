import React from 'react'
import Head from 'next/head'
import GuestLayout from '@/components/Layouts/GuestLayout'

function RefundPolicy() {
    return (
        <>
            <Head>
                <title>
                    Refund Policy - BuyTiq Money-Back Guarantee and Refund Terms
                </title>
                <meta property="og:site_name" content="BuyTiq"></meta>
                <meta property="og:type" content="website"></meta>
                <meta
                    property="og:url"
                    content="https://buytiq.com/refund-policy"
                />
                <meta
                    name="google-site-verification"
                    content="WjLWyjryf6y_7lzImaVsvu4CF7xc-qDidzIKD47dmVo"
                />
                <link rel="canonical" href="https://buytiq.com/refund-policy" />

                <meta
                    name="description"
                    content="Learn about BuyTiq's refund policy and how we handle refunds for our services. Our policy ensures customer satisfaction with clear guidelines for refund requests and conditions."></meta>
                <meta
                    name="og:description"
                    content="Learn about BuyTiq's refund policy and how we handle refunds for our services. Our policy ensures customer satisfaction with clear guidelines for refund requests and conditions."></meta>
                <meta property="og:type" content="article" />
                <meta
                    property="og:title"
                    content=" Refund Policy - BuyTiq Money-Back Guarantee and Refund Terms"
                />
                <meta
                    property="og:image"
                    content="assets/img/meta/contact.jpg"
                />
                <meta property="image" content="assets/img/meta/contact.jpg" />
                <meta
                    name="keywords"
                    content="refund policy, BuyTiq refund, money-back guarantee, eCommerce refund, BuyTiq terms, refund process, customer satisfaction, refund request, service refund"></meta>
                <link rel="icon" type="image" href="/favicon.png"></link>
            </Head>

            <main className="cpt-6">
                <section className="terms">
                    <div className="container">
                        <div className="section-title">
                            <p className="sm-title">Refund Policy</p>
                            <h2 className="sec-title">Refund Policy</h2>
                        </div>

                        <div className="terms-conditions">
                            <h2 className="pp-title">1. Overview</h2>
                            <p className="urbanist-black-16">
                                At <strong>BuyTiq</strong>, we take pride in
                                delivering high-performance NFT, Metaverse, and
                                Web3 solutions. We understand that investing in
                                these services is a significant decision, and
                                customer satisfaction is our top priority.
                                However, we also acknowledge that managing a
                                Web3 platform can be complex. Therefore, we have
                                established a fair and transparent refund
                                policy. While we strive to accommodate refund
                                requests, <strong>BuyTiq</strong> reserves the
                                right to approve or deny refunds at our sole
                                discretion.
                            </p>
                            <br />

                            <h2 className="pp-title">2. Refund Eligibility</h2>
                            <p className="urbanist-black-16">
                                We may issue refunds under the following
                                conditions:
                                <ul>
                                    <li>
                                        If a purchased service has{' '}
                                        <strong>not</strong> been delivered or
                                        initiated within the agreed timeline.
                                    </li>
                                    <li>
                                        If there are{' '}
                                        <strong>technical issues</strong> on our
                                        end that prevent the service from being
                                        completed.
                                    </li>
                                    <li>
                                        If the service provided{' '}
                                        <strong>does not match</strong> the
                                        described features or specifications.
                                    </li>
                                    <li>
                                        If a refund request is made within{' '}
                                        <strong>7 days</strong> of purchase,
                                        subject to review.
                                    </li>
                                </ul>
                            </p>
                            <p className="urbanist-black-16 mt-2">
                                🚫 <strong>Non-Refundable Cases:</strong>
                                <ul>
                                    <li>
                                        Services that have already been
                                        delivered and utilized.
                                    </li>
                                    <li>
                                        Custom development work that has been
                                        started or completed.
                                    </li>
                                    <li>
                                        Delays caused by third-party
                                        integrations or client-side issues.
                                    </li>
                                    <li>
                                        Change of mind or lack of understanding
                                        of the service purchased.
                                    </li>
                                </ul>
                            </p>
                            <br />

                            <h2 className="pp-title">3. Refund Process</h2>
                            <p className="urbanist-black-16">
                                - Refunds can be issued as{' '}
                                <strong>store credit</strong> or returned to the
                                original <strong>credit/debit card</strong> or{' '}
                                <strong>cryptocurrency wallet</strong> used for
                                the transaction.
                                <br />- Store credit is applied{' '}
                                <strong>instantly</strong>, while card and
                                crypto refunds may take{' '}
                                <strong>5–7 business days</strong> to process.
                                <br />- To request a refund, customers must{' '}
                                <strong>submit a written request</strong> via
                                our official support channels with proof of
                                purchase and a valid reason.
                            </p>
                            <br />

                            <h2 className="pp-title">4. Policy Changes</h2>
                            <p className="urbanist-black-16">
                                We reserve the right to update or modify this{' '}
                                <strong>Refund Policy</strong> at any time
                                without prior notice. It is the customer’s
                                responsibility to review this policy
                                periodically.
                            </p>
                            <br />
                            <p className="urbanist-black-16">
                                For any refund-related inquiries, please contact
                                us at{' '}
                                <a href="mailto:support@buytiq.com">
                                    support@buytiq.com
                                </a>
                                .
                            </p>
                        </div>
                    </div>
                </section>
            </main>
        </>
    )
}
RefundPolicy.layout = GuestLayout
export default RefundPolicy
