import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import axios from '@/lib/axios'
import { IoLockClosedOutline } from 'react-icons/io5'
import Link from 'next/link'
import { useShop } from '@/hooks/ShopContext'
import DashboardLayout from '@/components/Layouts/DashboardLayout'
import Head from 'next/head'
import { useAuth } from '@/hooks/auth'
const ShopDomainPage = () => {
    const { user, logout } = useAuth({ middleware: 'auth' })
    const { shop, isLoading, error, mutate } = useShop()
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const [loading, setLoading] = useState(false) // Loading state

    const [inputField, setInputField] = useState(null)
    const [domainActive, setDomainActive] = useState(1)
    const [copiedText, setCopiedText] = useState('')
    const dnsRecords = [
        'dns1.namecheaphosting.com',
        'dns2.namecheaphosting.com',
    ]
    useEffect(() => {
        if (shop) {
            setInputField({
                shop_domain: shop.shop_domain || '',
                shop_subdomain_name: shop.shop_subdomain_name || '',
                domain_com: shop.shop_domain_name || '',
                domain_shop: '',
                custom_domain: '',
            })
        }
    }, [shop])
    const handleCopyClick = async textToCopy => {
        try {
            await navigator.clipboard.writeText(textToCopy)
            setCopiedText(textToCopy)
            toast.success('Link copied to clipboard!', {
                duration: 3000,
                position: 'top-right',
            })
        } catch (err) {
            console.error('Unable to copy text to clipboard.', err)
            toast.error('Failed to copy the link.', {
                duration: 4000,
                position: 'top-right',
            })
        }
    }
    const handleDomainActive = index => {
        setDomainActive(index)
    }

    const inputsHandler = e => {
        setInputField({
            ...inputField,
            [e.target.name]: e.target.value,
        })
    }

    const allInfoSubmit = async e => {
        e.preventDefault()
        setLoading(true) // Start Loading

        const formData = new FormData()
        formData.append('shop_domain', inputField.shop_domain || '')
        formData.append('subdomain_id', domainActive || '')
        formData.append('shop_domain_name', inputField.domain_com || '')
        formData.append(
            'shop_subdomain_name',
            domainActive === 1
                ? `${inputField.domain_com}.zoomtechit.com`
                : `${inputField.domain_com}.buytiq.com`,
        )

        try {
            const res = await axios.post(
                `${baseUri}/api/update-shop/${shop.id}`,
                formData,
            )

            if (res.data.status === 200) {
                toast.success('Form submitted successfully!', {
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
            toast.error('An error occurred. Please try again!', {
                duration: 4000,
                position: 'top-right',
            })
        } finally {
            setLoading(false) // Stop Loading
        }
    }
    if (isLoading || !shop || !inputField) {
        return <div className="text-center mt-5">Loading...</div>
    }
    return (
        <>
            <Head>
                <title>
                    Shop Domains - Manage Custom Domains for Your Store | BuyTiq
                </title>

                <meta
                    name="description"
                    content="Connect and manage your custom domain for your BuyTiq store. Easily set up branded URLs to build trust and boost your store’s online presence."
                />

                <meta
                    name="keywords"
                    content="shop domain, custom domain, BuyTiq domain settings, connect domain, store URL, branded domain, eCommerce domain setup, DNS settings, online store domain"
                />

                <meta
                    property="og:title"
                    content="Shop Domains - Manage Custom Domains for Your Store | BuyTiq"
                />
                <meta
                    property="og:description"
                    content="Add or update your custom domain for a professional storefront. Manage DNS settings and domain redirects easily within BuyTiq."
                />
                <meta
                    property="og:url"
                    content="https://www.buytiq.com/settings/shop-domain"
                />
                <meta property="og:type" content="website" />
                <meta property="og:site_name" content="BuyTiq" />
                <meta property="og:image" content="/assets/img/meta/1.jpg" />
                <meta property="image" content="/assets/img/meta/1.jpg" />

                <link
                    rel="canonical"
                    href="https://www.buytiq.com/settings/shop-domain"
                />
                <meta name="robots" content="index, follow" />
                <link rel="icon" type="image/png" href="/favicon.png" />
            </Head>

            <div className="dashboard-content-wrapper">
                <div className="subscription-plan-wrapper">
                    <div className="category-header d-flex align-items-center justify-content-between gap-3">
                        <h3 className="dashboard-header-title">Shop Domains</h3>
                    </div>
                    <div className="row mt-2">
                        <div className="col-md-12">
                            <form onSubmit={allInfoSubmit}>
                                <div className="form-input-wrapper ">
                                    <div className="form-input-header">
                                        <h2>Shop Domains</h2>
                                    </div>
                                    <div className="form-input-wrapper-subscriptions">
                                        {!user.subscription && (
                                            <div className="subscription-wrapper open">
                                                <div className="lock-icon">
                                                    <IoLockClosedOutline />
                                                </div>
                                                <h1 className="subscription-title">
                                                    To setup domain, upgrade
                                                    your current plan
                                                </h1>
                                                <Link href="/subscription">
                                                    <button className="custom-btn-alt">
                                                        Click here to Subscribe
                                                    </button>
                                                </Link>
                                            </div>
                                        )}

                                        <div className="free-domain-header mt-4">
                                            <h4 className="free-domain-text">
                                                Your Custom Domain
                                            </h4>
                                        </div>
                                        <div className="form-input-body">
                                            <div className="custom-domain-wrapper">
                                                <p>
                                                    Make sure to add the
                                                    following DNS records to
                                                    your DNS. After adding the
                                                    records, it may take up to
                                                    24 hours for your domain to
                                                    be verified. For any
                                                    support, please contact us.
                                                </p>
                                                <div className="custom-domain-table">
                                                    <table className="table custom-mobile-table">
                                                        <thead>
                                                            <tr>
                                                                <th>Type</th>
                                                                <th>Value</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody>
                                                            {dnsRecords.map(
                                                                (
                                                                    record,
                                                                    idx,
                                                                ) => (
                                                                    <tr
                                                                        key={
                                                                            idx
                                                                        }>
                                                                        <td>
                                                                            DNS
                                                                        </td>
                                                                        <td className="flex items-center gap-3">
                                                                            {
                                                                                record
                                                                            }
                                                                            <button
                                                                                type="button"
                                                                                className="copied-btn-item"
                                                                                onClick={() =>
                                                                                    handleCopyClick(
                                                                                        record,
                                                                                    )
                                                                                }>
                                                                                <img
                                                                                    src="/assets/imgs/copy.svg"
                                                                                    alt="Copy"
                                                                                />
                                                                            </button>
                                                                            <span className="shop-dcopy-text">
                                                                                {copiedText ===
                                                                                record
                                                                                    ? ''
                                                                                    : ''}
                                                                            </span>
                                                                        </td>
                                                                    </tr>
                                                                ),
                                                            )}
                                                        </tbody>
                                                    </table>
                                                </div>
                                            </div>
                                            <div className="row">
                                                <div className="col-md-12">
                                                    <div className="form-input-item">
                                                        <input
                                                            type="text"
                                                            name="shop_domain"
                                                            id="shop_domain"
                                                            placeholder="shop domain"
                                                            required
                                                            value={
                                                                inputField.shop_domain
                                                            }
                                                            onChange={
                                                                inputsHandler
                                                            }
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                            <button
                                                type="submit"
                                                className="custom-btn-alt"
                                                disabled={loading}>
                                                {loading
                                                    ? 'Updating...'
                                                    : 'Save Custom Domain'}
                                            </button>
                                        </div>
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
ShopDomainPage.layout = DashboardLayout
export default ShopDomainPage
