import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { useAuth } from '@/hooks/auth'
import axios from '@/lib/axios'
import { useShop } from '@/hooks/ShopContext'
import DashboardLayout from '@/components/Layouts/DashboardLayout'
import Head from 'next/head'

function SocialMediaLinkPage() {
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const [loading, setLoading] = useState(false)
    const { shop, isLoading, error, mutate } = useShop()

    const [inputField, setInputField] = useState({
        facebook: '',
        instagram: '',
        linkedin: '',
        youtube: '',
        tiktok: '',
        telegram: '',
        discord: '',
        whatsapp: '',
    })

    useEffect(() => {
        if (shop) {
            setInputField({
                facebook: shop.facebook || '',
                instagram: shop.instagram || '',
                linkedin: shop.linkedin || '',
                youtube: shop.youtube || '',
                tiktok: shop.tiktok || '',
                telegram: shop.telegram || '',
                discord: shop.discord || '',
                whatsapp: shop.whatsapp || '',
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

        try {
            const formData = new FormData()
            formData.append('facebook', inputField.facebook || '')
            formData.append('instagram', inputField.instagram || '')
            formData.append('linkedin', inputField.linkedin || '')
            formData.append('youtube', inputField.youtube || '')
            formData.append('tiktok', inputField.tiktok || '')
            formData.append('telegram', inputField.telegram || '')
            formData.append('discord', inputField.discord || '')
            formData.append('whatsapp', inputField.whatsapp || '')

            const response = await axios.post(
                `${baseUri}/api/update-shop/${shop.id}`,
                formData,
            )

            if (response.data.status === 200) {
                toast.success('Social Media Links Updated Successfully!', {
                    duration: 4000,
                    position: 'top-right',
                })
            } else {
                toast.error('Failed to submit the form.', {
                    duration: 4000,
                    position: 'top-right',
                })
            }
        } catch (error) {
            console.error('An error occurred:', error)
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
                    Social Media Settings - Connect Your Store to Facebook,
                    Instagram & More | BuyTiq
                </title>

                <meta
                    name="description"
                    content="Link your BuyTiq store with your social media accounts. Easily add Facebook, Instagram, YouTube, LinkedIn, and more to grow your brand presence online."
                />

                <meta
                    name="keywords"
                    content="social media settings, BuyTiq social links, connect Facebook, connect Instagram, store social profiles, eCommerce social integration, online store branding, link social pages"
                />

                <meta
                    property="og:title"
                    content="Social Media Settings - Connect Your Store to Facebook, Instagram & More | BuyTiq"
                />
                <meta
                    property="og:description"
                    content="Manage and connect your store’s social media links to strengthen branding and drive traffic from platforms like Facebook, Instagram, and YouTube."
                />
                <meta
                    property="og:url"
                    content="https://www.buytiq.com/settings/social-media-link"
                />
                <meta property="og:type" content="website" />
                <meta property="og:site_name" content="BuyTiq" />
                <meta property="og:image" content="/assets/img/meta/1.jpg" />
                <meta property="image" content="/assets/img/meta/1.jpg" />

                <link
                    rel="canonical"
                    href="https://www.buytiq.com/settings/social-media-link"
                />
                <meta name="robots" content="index, follow" />
                <link rel="icon" type="image/png" href="/favicon.png" />
            </Head>

            <div className="dashboard-content-wrapper">
                <div className="subscription-plan-wrapper">
                    <div className="category-header d-flex align-items-center justify-content-between gap-3">
                        <h3 className="dashboard-header-title">
                            Social Media Setting
                        </h3>
                    </div>

                    <div className="row mt-4">
                        <div className="col-md-12">
                            <form onSubmit={allInfoSubmit}>
                                <div className="form-input-wrapper">
                                    <div className="form-input-header">
                                        <h2>Social Media Setting</h2>
                                    </div>
                                    <div className="form-input-body">
                                        <div className="row">
                                            {[
                                                'facebook',
                                                'instagram',
                                                'linkedin',
                                                'youtube',
                                                'tiktok',
                                                'discord',
                                                'telegram',
                                                'whatsapp',
                                            ].map(platform => (
                                                <div
                                                    className="col-md-12"
                                                    key={platform}>
                                                    <div className="form-input-item">
                                                        <label
                                                            htmlFor={platform}>
                                                            {platform
                                                                .charAt(0)
                                                                .toUpperCase() +
                                                                platform.slice(
                                                                    1,
                                                                )}
                                                        </label>
                                                        <input
                                                            type="text"
                                                            name={platform}
                                                            id={platform}
                                                            placeholder={`https://www.${platform}.com/myshop`}
                                                            value={
                                                                inputField[
                                                                    platform
                                                                ]
                                                            }
                                                            onChange={
                                                                inputsHandler
                                                            }
                                                        />
                                                    </div>
                                                </div>
                                            ))}
                                        </div>

                                        <button
                                            type="submit"
                                            className="custom-btn-alt"
                                            disabled={loading}>
                                            {loading
                                                ? 'Social Link Updating...'
                                                : 'Update Social Links'}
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

SocialMediaLinkPage.layout = DashboardLayout

export default SocialMediaLinkPage
