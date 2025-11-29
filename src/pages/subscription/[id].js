import React, { useState } from 'react'
import useSWR from 'swr'
import Link from 'next/link'
import DashboardLayout from '@/components/Layouts/DashboardLayout'
import { useAuth } from '@/hooks/auth'
import { useShop } from '@/hooks/ShopContext'
import toast from 'react-hot-toast'
import Head from 'next/head'
const fetcher = url => fetch(url).then(res => res.json())
import { useRouter } from 'next/router'
import axios from 'axios'
import LayoutModal from '@/components/AllModel/LayoutModal'

const SubscriptionPage = () => {
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const { user } = useAuth({ middleware: 'auth' })
    const { shop } = useShop()
    const router = useRouter()
    const { id } = router.query
    const { data, error } = useSWR(
        `${baseUri}/api/pricing-plan-details/${id}`,
        fetcher,
    )

    const [isBkashModalOpen, setIsBkashModalOpen] = useState(false) // bKash modal state
    const [isNagadModalOpen, setIsNagadModalOpen] = useState(false) // Nagad modal state
    const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('') // Selected payment method
    const [transactionId, setTransactionId] = useState('') // Transaction ID

    const userId = user?.id
    const packageId = data?.id
    const amount = data?.offer_price ? data?.offer_price : data?.price
    const packageTime = data?.package_time
    const plan = data?.name
    const ragularPrice = data?.price
    const discount_amount = data?.offer_price ? data?.offer_price : 0

    const handlePaymentMethodChange = event => {
        setSelectedPaymentMethod(event.target.value)

        // Close both modals
        setIsBkashModalOpen(false)
        setIsNagadModalOpen(false)

        // Open the respective modal based on payment method
        if (event.target.value === 'bKash') {
            setIsBkashModalOpen(true)
        } else if (event.target.value === 'Nagad') {
            setIsNagadModalOpen(true)
        }
    }

    const handleTransactionIdChange = event => {
        setTransactionId(event.target.value)
    }

    const handleSubmit = async () => {
        if (!transactionId) {
            toast.error('Please enter the transaction ID')
            return
        }

        // Send the payment data to the backend
        try {
            const paymentData = {
                user_id: userId,
                package_id: packageId,
                amount: amount,
                ragularPrice: ragularPrice,
                discount_amount: discount_amount,
                package_time: packageTime,
                plan: plan,
                payment_method: selectedPaymentMethod,
                transaction_id: transactionId,
                status: 'pending',
            }

            const response = await axios.post(
                `${baseUri}/api/subscribe`, // Ensure this matches your Laravel route
                paymentData,
                {
                    headers: {
                        'Content-Type': 'application/json', // Change to JSON content type
                    },
                },
            )

            if (response.status === 200) {
                // Show success message from backend response if available
                toast.success(
                    response.data.message ||
                        'Payment and Subscription successfully created!XX',
                    {
                        duration: 4000,
                        position: 'top-right',
                    },
                )
            } else if (response.status === 400) {
                toast.error(
                    response.data.message ||
                        'You have a pending payment! Please wait for approval.',
                    {
                        duration: 4000,
                        position: 'top-right',
                    },
                )
            } else {
                // Show error message from backend response if available
                toast.error(response.data.error || 'Something went wrong!', {
                    duration: 4000,
                    position: 'top-right',
                })
            }
        } catch (error) {
            // Display any error message from backend or a generic error if none available
            const errorMessage =
                error.response?.data?.error ||
                'Failed to submit payment information'
            toast.error(errorMessage, {
                duration: 4000,
                position: 'top-right',
            })
        }
    }

    return (
        <>
            <Head>
                <title>
                    Dashboard - Manage Your BuyTiq Online Store Efficiently
                </title>
                <meta property="og:site_name" content="BuyTiq" />
                {/* Other meta tags */}
            </Head>

            <div className="dashboard-content-wrapper">
                <div className="subscription-plan-wrapper">
                    <div className="subscription-status-header">
                        <h5>Subscription</h5>
                    </div>
                    <div className="subscription-payment-page">
                        <div className="subscription-payment-content active">
                            <div className="form-input-wrapper">
                                <div className="subscription-payment-wrapper">
                                    <ul className="subscription-payment-list">
                                        <li>
                                            Subscription plan:{' '}
                                            <span>{data?.name}</span>
                                        </li>
                                        <li>
                                            Subscription Time:{' '}
                                            <span>
                                                {data?.package_time == 1
                                                    ? '1 Month'
                                                    : '1 Year'}
                                            </span>
                                        </li>
                                        {data?.offer_price ? (
                                            <li>
                                                Subscription amount:{' '}
                                                <span>{data?.offer_price}</span>{' '}
                                                BDT{' '}
                                                <small className="subscription-dis">
                                                    {data?.price} BDT
                                                </small>
                                            </li>
                                        ) : (
                                            <li>
                                                Price:{' '}
                                                <span>{data?.price}</span> BDT
                                            </li>
                                        )}

                                        <li>
                                            Vat: <span>0.00</span> BDT
                                        </li>
                                        <li className="subscription-payment-total">
                                            {data?.offer_price ? (
                                                <span>
                                                    Total: {data?.offer_price}{' '}
                                                    BDT
                                                </span>
                                            ) : (
                                                <span>
                                                    Total: {data?.price} BDT
                                                </span>
                                            )}
                                        </li>
                                    </ul>
                                    <div className="subscription-payment-method-con">
                                        <div className="subscription-payment-method">
                                            <input
                                                type="checkbox"
                                                name="payment-method"
                                                value="bKash"
                                                className="custom-control-input d-none"
                                                id="bkash"
                                                onChange={
                                                    handlePaymentMethodChange
                                                }
                                            />
                                            <label htmlFor="bkash">
                                                <img
                                                    src="/assets/images/dashboard/bkash_payment_logo.png"
                                                    alt="bKash Payment"
                                                />
                                            </label>
                                        </div>
                                        <div className="subscription-payment-method">
                                            <input
                                                type="checkbox"
                                                name="payment-method"
                                                value="Nagad"
                                                className="custom-control-input d-none"
                                                id="nagad"
                                                onChange={
                                                    handlePaymentMethodChange
                                                }
                                            />
                                            <label htmlFor="nagad">
                                                <img
                                                    src="/assets/images/dashboard/nagad_payment_logo.png"
                                                    alt="Nagad Payment"
                                                />
                                            </label>
                                        </div>
                                    </div>
                                    <LayoutModal
                                        isOpen={isBkashModalOpen}
                                        onClose={() =>
                                            setIsBkashModalOpen(false)
                                        }>
                                        <div className="payment-modal">
                                            <div className="payment-modal-content">
                                                <h4>bKash Payment</h4>
                                                <h2>Send Money</h2>
                                                <p>01792892198</p>
                                                <p>
                                                    Pay Amount:{' '}
                                                    {data?.offer_price
                                                        ? data?.offer_price
                                                        : data?.price}{' '}
                                                    BDT
                                                </p>
                                                <p>
                                                    After sending money, please
                                                    enter your bKash transaction
                                                    ID below.
                                                </p>

                                                <div className="form-input-item">
                                                    <input
                                                        type="text"
                                                        placeholder="Enter Transaction ID"
                                                        value={transactionId}
                                                        className="form-control"
                                                        onChange={
                                                            handleTransactionIdChange
                                                        }
                                                    />
                                                </div>
                                                <button
                                                    className="custom-btn-alt "
                                                    onClick={handleSubmit}>
                                                    Submit Payment
                                                </button>
                                            </div>
                                        </div>
                                    </LayoutModal>
                                    {/* Modal for bKash */}

                                    {/* Modal for Nagad */}
                                    <LayoutModal
                                        isOpen={isNagadModalOpen}
                                        onClose={() =>
                                            setIsNagadModalOpen(false)
                                        }>
                                        <div className="payment-modal">
                                            <div className="payment-modal-content">
                                                <h4>Nagad Payment</h4>
                                                <h2>Send Money</h2>
                                                <p>01792892198</p>
                                                <p>
                                                    Pay Amount:{' '}
                                                    {data?.offer_price
                                                        ? data?.offer_price
                                                        : data?.price}{' '}
                                                    BDT
                                                </p>
                                                <p>
                                                    After sending money, please
                                                    enter your Nagad transaction
                                                    ID below.
                                                </p>

                                                <div className="form-input-item">
                                                    <input
                                                        type="text"
                                                        placeholder="Enter Transaction ID"
                                                        className="form-control"
                                                        value={transactionId}
                                                        onChange={
                                                            handleTransactionIdChange
                                                        }
                                                    />
                                                </div>
                                                <button
                                                    className="custom-btn-alt"
                                                    onClick={handleSubmit}>
                                                    Submit Payment
                                                </button>
                                            </div>
                                        </div>
                                    </LayoutModal>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

SubscriptionPage.layout = DashboardLayout

export default SubscriptionPage
