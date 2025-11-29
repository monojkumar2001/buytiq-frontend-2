import React, { useState } from 'react'
import Head from 'next/head'
import DashboardLayout from '@/components/Layouts/DashboardLayout'

import BkashMethod from '@/components/Shop/BkashMethod'
import NagodMethod from '@/components/Shop/NagodMethod '
import RocketMethod from '@/components/Shop/RocketMethod'
import SSICommerzMethod from '@/components/Shop/SSICommerzMethod'
import { IoMdCheckmarkCircle } from 'react-icons/io'
import { useAuth } from '@/hooks/auth'

const PaymentMethodsPage = () => {
    const baseUrl = process.env.NEXT_PUBLIC_BACKEND_URL
    const { user } = useAuth({ middleware: 'auth' })

    const [paymentMethods, setPaymentMethods] = useState(1)

    const handlePaymentMethodChange = index => {
        setPaymentMethods(index)
    }

    return (
        <>
            <Head>
                <title>
                    Payment Methods - Configure Your Store’s Payment Options |
                    BuyTiq
                </title>

                <meta
                    name="description"
                    content="Manage and configure payment methods for your BuyTiq store. Enable secure options like cash on delivery, mobile banking, and online gateways for smooth transactions."
                />

                <meta
                    name="keywords"
                    content="payment methods, BuyTiq payment options, eCommerce payment setup, cash on delivery, online payment gateway, mobile banking, secure payments, shop payment settings"
                />

                <meta
                    property="og:title"
                    content="Payment Methods - Configure Your Store’s Payment Options | BuyTiq"
                />
                <meta
                    property="og:description"
                    content="Set up multiple payment options to offer your customers flexibility and improve your store’s checkout experience on BuyTiq."
                />
                <meta
                    property="og:url"
                    content="https://www.buytiq.com/settings/payment-methods"
                />
                <meta property="og:type" content="website" />
                <meta property="og:site_name" content="BuyTiq" />
                <meta property="og:image" content="/assets/img/meta/1.jpg" />
                <meta property="image" content="/assets/img/meta/1.jpg" />

                <link
                    rel="canonical"
                    href="https://www.buytiq.com/settings/payment-methods"
                />
                <meta name="robots" content="index, follow" />
                <link rel="icon" type="image/png" href="/favicon.png" />
            </Head>

            <div className="dashboard-content-wrapper">
                <div className="subscription-plan-wrapper">
                    <div className="category-header d-flex align-items-center justify-content-between gap-3">
                        <h3 className="dashboard-header-title">
                            Payment Methods
                        </h3>
                    </div>
                    <div className="row">
                        <div className="col-md-12">
                            <div className="form-input-wrapper">
                                <div className="form-input-header">
                                    <h2> Payment Methods</h2>
                                </div>
                                <div className="form-input-body">
                                    <div className="free-domain-items">
                                        <button
                                            type="button"
                                            className={`free-domain-item payment-method-item ${
                                                paymentMethods === 1
                                                    ? 'active'
                                                    : ''
                                            }`}
                                            onClick={() =>
                                                handlePaymentMethodChange(1)
                                            }>
                                            <span>
                                                <IoMdCheckmarkCircle />
                                            </span>
                                            Bkash
                                        </button>
                                        <button
                                            type="button"
                                            className={`free-domain-item payment-method-item ${
                                                paymentMethods === 2
                                                    ? 'active'
                                                    : ''
                                            }`}
                                            onClick={() =>
                                                handlePaymentMethodChange(2)
                                            }>
                                            <span>
                                                <IoMdCheckmarkCircle />
                                            </span>
                                            Nagad
                                        </button>
                                        <button
                                            type="button"
                                            className={`free-domain-item payment-method-item ${
                                                paymentMethods === 3
                                                    ? 'active'
                                                    : ''
                                            }`}
                                            onClick={() =>
                                                handlePaymentMethodChange(3)
                                            }>
                                            <span>
                                                <IoMdCheckmarkCircle />
                                            </span>
                                            Rocket
                                        </button>
                                        {/* <button
                                            type="button"
                                            className={`free-domain-item payment-method-item ${
                                                paymentMethods === 4
                                                    ? 'active'
                                                    : ''
                                            }`}
                                            onClick={() =>
                                                handlePaymentMethodChange(4)
                                            }>
                                            <span>
                                                <IoMdCheckmarkCircle />
                                            </span>
                                            SSl Commerz
                                        </button> */}
                                    </div>

                                    <div className="free-domain-content-wrapper">
                                        <div
                                            className={`free-domain-content-item ${
                                                paymentMethods == 1
                                                    ? 'active'
                                                    : 'd-none'
                                            }`}>
                                            <BkashMethod
                                                paymentMethods={paymentMethods}
                                            />
                                        </div>

                                        <div
                                            className={`free-domain-content-item ${
                                                paymentMethods == 2
                                                    ? 'active'
                                                    : 'd-none'
                                            }`}>
                                            <NagodMethod
                                                paymentMethods={paymentMethods}
                                            />
                                        </div>
                                        <div
                                            className={`free-domain-content-item ${
                                                paymentMethods == 3
                                                    ? 'active'
                                                    : 'd-none'
                                            }`}>
                                            <RocketMethod
                                                paymentMethods={paymentMethods}
                                            />
                                        </div>
                                        {/* <div
                                            className={`free-domain-content-item ${paymentMethods == 4
                                                ? 'active'
                                                : 'd-none'
                                                }`}>
                                            <SSICommerzMethod paymentMethods={paymentMethods} />
                                        </div> */}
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

PaymentMethodsPage.layout = DashboardLayout
export default PaymentMethodsPage
