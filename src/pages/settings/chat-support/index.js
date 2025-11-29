import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import axios from '@/lib/axios'
import { useShop } from '@/hooks/ShopContext'
import DashboardLayout from '@/components/Layouts/DashboardLayout'
import Head from 'next/head'

const ChatSupportPage = () => {
    const { shop, isLoading, error, mutate } = useShop()
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL

    const [loading, setLoading] = useState(false)
    const [errors, setErrors] = useState({})

    const [inputField, setInputField] = useState({
        whatsapp_num: '',
        whatsapp_chat: '1',
    })

    // Update input field when shop is available
    useEffect(() => {
        if (shop) {
            setInputField({
                whatsapp_num: shop.live_chat_whatsapp || '',
                whatsapp_chat: shop.whatsapp_chat || '1',
            })
        }
    }, [shop])

    const inputsHandler = e => {
        setInputField({
            ...inputField,
            [e.target.name]: e.target.value,
        })
    }

    const allInfoSubmit = async e => {
        e.preventDefault()
        setLoading(true)
        setErrors({})

        const whatsappRegex = /^\+8801[3-9][0-9]{8}$/
        if (!whatsappRegex.test(inputField.whatsapp_num)) {
            setErrors({ whatsapp_num: 'Invalid WhatsApp number format!' })
            toast.error(
                'Invalid WhatsApp number format! Example: +8801*********',
                {
                    duration: 4000,
                    position: 'top-right',
                },
            )
            setLoading(false)
            return
        }

        try {
            const formData = new FormData()
            formData.append('live_chat_whatsapp', inputField.whatsapp_num)
            formData.append('whatsapp_chat', inputField.whatsapp_chat)

            const response = await axios.post(
                `${baseUri}/api/update-shop/${shop.id}`,
                formData,
            )

            if (response.data.status === 200) {
                toast.success('Chat Support Updated Successfully!', {
                    duration: 4000,
                    position: 'top-right',
                })
            } else if (response.data.status === 422 && response.data.errors) {
                setErrors(response.data.errors)
            } else {
                toast.error('Failed to update Chat Support.', {
                    duration: 4000,
                    position: 'top-right',
                })
            }
        } catch (error) {
            console.error('An error occurred:', error)
            setErrors({ form: 'An error occurred. Please try again.' })
            toast.error('An error occurred. Please try again.', {
                duration: 4000,
                position: 'top-right',
            })
        } finally {
            setLoading(false)
        }
    }

    if (isLoading || !shop) {
        return <p>Loading...</p>
    }

    return (
        <>
            <Head>
                <title>
                    Chat Support - Enable Live Messaging for Customer Assistance
                    | BuyTiq
                </title>

                <meta
                    name="description"
                    content="Add chat support to your BuyTiq store for real-time customer assistance. Integrate platforms like Messenger, WhatsApp, or custom chat widgets to enhance user experience."
                />

                <meta
                    name="keywords"
                    content="chat support, live chat, BuyTiq messaging, customer support, WhatsApp chat, Messenger chat, eCommerce support tools, online store communication, chat integration"
                />

                <meta
                    property="og:title"
                    content="Chat Support - Enable Live Messaging for Customer Assistance | BuyTiq"
                />
                <meta
                    property="og:description"
                    content="Set up live chat support on your BuyTiq store to provide instant help and boost customer satisfaction with real-time messaging."
                />
                <meta
                    property="og:url"
                    content="https://www.buytiq.com/settings/chat-support"
                />
                <meta property="og:type" content="website" />
                <meta property="og:site_name" content="BuyTiq" />
                <meta property="og:image" content="/assets/img/meta/1.jpg" />
                <meta property="image" content="/assets/img/meta/1.jpg" />

                <link
                    rel="canonical"
                    href="https://www.buytiq.com/settings/chat-support"
                />
                <meta name="robots" content="index, follow" />
                <link rel="icon" type="image/png" href="/favicon.png" />
            </Head>

            <div className="dashboard-content-wrapper">
                <div className="subscription-plan-wrapper">
                    <div className="category-header d-flex align-items-center justify-content-between gap-3">
                        <h3 className="dashboard-header-title">Chat Support</h3>
                    </div>
                    <div className="row mt-2">
                        <div className="col-md-12">
                            <form onSubmit={allInfoSubmit}>
                                <div className="form-input-wrapper">
                                    <div className="form-input-header">
                                        <h2>Chat Support</h2>
                                    </div>
                                    <div className="form-input-body">
                                        <div className="free-domain-items">
                                            <div className="free-domain-item active">
                                                WhatsApp
                                            </div>
                                        </div>
                                        <div className="free-domain-content-wrapper">
                                            <div className="col-md-12">
                                                <div className="form-input-item">
                                                    <label htmlFor="whatsapp_num">
                                                        WhatsApp number (Ex:
                                                        +8801*********)
                                                    </label>
                                                    <input
                                                        type="text"
                                                        name="whatsapp_num"
                                                        id="whatsapp_num"
                                                        placeholder="+8801*********"
                                                        required
                                                        value={
                                                            inputField.whatsapp_num
                                                        }
                                                        onChange={inputsHandler}
                                                    />
                                                    {errors.whatsapp_num && (
                                                        <p className="phone-number-text">
                                                            {
                                                                errors.whatsapp_num
                                                            }
                                                        </p>
                                                    )}
                                                </div>
                                            </div>
                                        </div>

                                        {errors.form && (
                                            <p className="phone-number-text">
                                                {errors.form}
                                            </p>
                                        )}

                                        <button
                                            type="submit"
                                            className="custom-btn-alt"
                                            disabled={loading}>
                                            {loading
                                                ? 'Chat Updating...'
                                                : 'Update Chat Support'}
                                        </button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

ChatSupportPage.layout = DashboardLayout

export default ChatSupportPage
