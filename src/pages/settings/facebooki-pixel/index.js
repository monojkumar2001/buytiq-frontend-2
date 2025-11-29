import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import axios from '@/lib/axios'
import { useShop } from '@/hooks/ShopContext'

import DashboardLayout from '@/components/Layouts/DashboardLayout'
import Head from 'next/head'
const FacebookPixelPage = () => {
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const [loading, setLoading] = useState(false) // Loading state
    const { shop, isLoading, error, mutate } = useShop()
    const [inputField, setInputField] = useState({
        gtm_id: '',
        pixel_id: '',
        pixel_token_id: '',
        pixel_event_id: '',
    })

    // Initialize values when `shop` is available
    useEffect(() => {
        if (shop) {
            setInputField({
                gtm_id: shop.gtm_id || '',
                pixel_id: shop.facebook_pixel_id || '',
                pixel_token_id: shop.facebook_pixel_access_token || '',
                pixel_event_id: shop.facebook_pixel_event || '',
            })
        }
    }, [shop])

    const [errors, setErrors] = useState({})

    const inputsHandler = e => {
        setInputField({
            ...inputField,
            [e.target.name]: e.target.value,
        })
    }

    const allInfoSubmit = async e => {
        e.preventDefault()
        setErrors({}) // Reset errors
        setLoading(true) // Start loading

        try {
            const formData = new FormData()

            // Add fields to the FormData, even if they are empty
            formData.append('gtm_id', inputField.gtm_id || '')
            formData.append('facebook_pixel_id', inputField.pixel_id || '')
            formData.append(
                'facebook_pixel_access_token',
                inputField.pixel_token_id || '',
            )
            formData.append(
                'facebook_pixel_event',
                inputField.pixel_event_id || '',
            )

            if (!shop.id) {
                throw new Error('GTM Facebook Pixel ID is missing.')
            }

            const response = await axios.post(
                `${baseUri}/api/update-shop/${shop.id}`,
                formData,
            )

            if (response.data.status === 200) {
                toast.success('Form submitted successfully!', {
                    duration: 4000,
                    position: 'top-right',
                })
            } else if (response.data.status === 422) {
                setErrors(response.data.errors) // Set validation errors
            } else {
                toast.error('Failed to submit the form.', {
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
            setLoading(false) // Stop loading
        }
    }

    return (
        <>
            <Head>
                <title>
                    GTM & Facebook Pixel - Track Conversions and User Behavior |
                    BuyTiq
                </title>

                <meta
                    name="description"
                    content="Easily integrate Google Tag Manager and Facebook Pixel with your BuyTiq store. Track customer interactions, conversions, and optimize ad performance with real-time analytics."
                />

                <meta
                    name="keywords"
                    content="GTM, Facebook Pixel, BuyTiq tracking, conversion tracking, ad analytics, Facebook ads, pixel integration, Google Tag Manager setup, eCommerce analytics, marketing tools"
                />

                <meta
                    property="og:title"
                    content="GTM & Facebook Pixel - Track Conversions and User Behavior | BuyTiq"
                />
                <meta
                    property="og:description"
                    content="Connect GTM and Facebook Pixel to your BuyTiq store to monitor visitor activity, track conversions, and improve your ad targeting."
                />
                <meta
                    property="og:url"
                    content="https://www.buytiq.com/settings/facebook-pixel"
                />
                <meta property="og:type" content="website" />
                <meta property="og:site_name" content="BuyTiq" />
                <meta property="og:image" content="/assets/img/meta/1.jpg" />
                <meta property="image" content="/assets/img/meta/1.jpg" />

                <link
                    rel="canonical"
                    href="https://www.buytiq.com/settings/facebook-pixel"
                />
                <meta name="robots" content="index, follow" />
                <link rel="icon" type="image/png" href="/favicon.png" />
            </Head>

            <div className="dashboard-content-wrapper">
                <div className="subscription-plan-wrapper">
                    <div className="category-header d-flex align-items-center justify-content-between gap-3">
                        <h3 className="dashboard-header-title">
                            GTM & Facebook Pixel
                        </h3>
                    </div>
                    <div className="row mt-2">
                        <div className="col-md-12">
                            <form onSubmit={allInfoSubmit}>
                                <div className="form-input-wrapper">
                                    <div className="form-input-header">
                                        <h2>GTM & Facebook Pixel</h2>
                                    </div>
                                    <div className="form-input-body">
                                        <h4 className="free-domain-facebook-text">
                                            To setup GTM or Facebook Pixel,
                                            please setup your shop domain first.
                                        </h4>

                                        {/* Display errors if any */}
                                        {errors.form && (
                                            <div className="alert alert-danger">
                                                {errors.form}
                                            </div>
                                        )}

                                        <div className="facebook-pixel-item">
                                            <h4>Setup Google Tag Manager</h4>
                                            <div className="row">
                                                <div className="col-md-12">
                                                    <div className="form-input-item">
                                                        <label htmlFor="gtm_id">
                                                            GTM ID
                                                        </label>
                                                        <input
                                                            type="text"
                                                            name="gtm_id"
                                                            id="gtm_id"
                                                            placeholder="GTM ID"
                                                            value={
                                                                inputField.gtm_id
                                                            }
                                                            onChange={
                                                                inputsHandler
                                                            }
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="facebook-pixel-item">
                                            <h4>
                                                Setup Facebook Conversion API
                                                and Pixel ID
                                            </h4>
                                            <div className="row">
                                                <div className="col-md-12">
                                                    <div className="form-input-item">
                                                        <label htmlFor="pixel_id">
                                                            Pixel ID
                                                        </label>
                                                        <input
                                                            type="text"
                                                            name="pixel_id"
                                                            id="pixel_id"
                                                            placeholder="Pixel ID"
                                                            value={
                                                                inputField.pixel_id
                                                            }
                                                            onChange={
                                                                inputsHandler
                                                            }
                                                        />
                                                    </div>
                                                </div>
                                                <div className="col-md-12">
                                                    <div className="form-input-item">
                                                        <label htmlFor="pixel_token_id">
                                                            Pixel Access Token
                                                        </label>
                                                        <input
                                                            type="text"
                                                            name="pixel_token_id"
                                                            id="pixel_token_id"
                                                            placeholder="Pixel Access Token"
                                                            value={
                                                                inputField.pixel_token_id
                                                            }
                                                            onChange={
                                                                inputsHandler
                                                            }
                                                        />
                                                    </div>
                                                </div>
                                                <div className="col-md-12">
                                                    <div className="form-input-item">
                                                        <label htmlFor="pixel_event_id">
                                                            Pixel Test Event Id
                                                            <small>
                                                                (Just to test.
                                                                Clear after
                                                                testing is done)
                                                            </small>
                                                        </label>
                                                        <input
                                                            type="text"
                                                            name="pixel_event_id"
                                                            id="pixel_event_id"
                                                            placeholder="Pixel Test Event Id"
                                                            value={
                                                                inputField.pixel_event_id
                                                            }
                                                            onChange={
                                                                inputsHandler
                                                            }
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <button
                                            type="submit"
                                            className="custom-btn-alt"
                                            disabled={loading}>
                                            {loading ? 'Updating...' : 'Update'}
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

FacebookPixelPage.layout = DashboardLayout
export default FacebookPixelPage
