import React, { useState } from 'react'
import toast from 'react-hot-toast'
import axios from '@/lib/axios'
import { IoLockClosedOutline } from 'react-icons/io5'
import Link from 'next/link'

const ShopDomain = ({ shopDomain = {} }) => {
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const [loading, setLoading] = useState(false) // Loading state

    const [inputField, setInputField] = useState({
        shop_domain: shopDomain.shop_domain || '',
        shop_subdomain_name: shopDomain.shop_subdomain_name || '',
        domain_com: shopDomain.shop_domain_name || '',
        domain_shop: '',
        custom_domain: '',
    })

    const [isCopied, setCopied] = useState(false)
    const [domainActive, setDomainActive] = useState(1)

    const [copiedText, setCopiedText] = useState('')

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

    const dnsRecords = ['ns1.vercel-dns.com', 'ns2.vercel-dns.com']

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
                `${baseUri}/api/update-shop/${shopDomain.id}`,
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

    return (
        <div className="row mt-4">
            <div className="col-md-12">
                <form onSubmit={allInfoSubmit}>
                    <div className="form-input-wrapper ">
                        <div className="form-input-header">
                            <h2>Shop Domains</h2>
                        </div>
                        <div className="form-input-wrapper-subscriptions">
                            <div className="subscription-wrapper">
                                <div className="lock-icon">
                                    <IoLockClosedOutline />
                                </div>
                                <h1 className="subscription-title">
                                    To setup domain, upgrade your current plan
                                </h1>
                                <Link href={'/subscription'}>
                                    <button className="custom-btn-alt">
                                        Click here to Subscribe
                                    </button>
                                </Link>
                            </div>

                            {/* <div className="form-input-body">
                                <h4 className="free-domain-text">
                                    Your Free Domain
                                </h4>
                                <div className="free-domain-items">
                                    <div
                                        className={`free-domain-item ${
                                            domainActive === 1 ? 'active' : ''
                                        }`}
                                        onClick={() => handleDomainActive(1)}>
                                        buytiq.com
                                    </div>
                                   
                                </div>
                                <div className="free-domain-content-wrapper">
                                    <div
                                        className={`free-domain-content-item ${
                                            domainActive === 1
                                                ? 'active'
                                                : 'd-none'
                                        }`}>
                                        <div className="col-md-12">
                                            <div className="form-input-item">
                                                <input
                                                    type="text"
                                                    name="domain_com"
                                                    id="domain_com"
                                                    placeholder="myshop"
                                                    required
                                                    value={
                                                        inputField.domain_com
                                                    }
                                                    onChange={inputsHandler}
                                                />
                                                <p>.buytiq.com</p>
                                            </div>
                                        </div>
                                    </div>
                                   
                                </div>
                                <button
                                    type="submit"
                                    className="custom-btn-alt"
                                    disabled={loading}>
                                    {loading ? 'Updating...' : 'Save Domain'}
                                </button>
                            </div> */}
                            <div className="free-domain-header">
                                <h4 className="free-domain-text">
                                    Your Custom Domain
                                </h4>
                            </div>
                            <div className="form-input-body">
                                <div className="custom-domain-wrapper">
                                    <p>
                                        Make sure to add the following DNS
                                        records to your DNS. After adding the
                                        records, it may take up to 24 hours for
                                        your domain to be verified. For any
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
                                                    (record, idx) => (
                                                        <tr key={idx}>
                                                            <td>DNS</td>
                                                            <td className="flex items-center gap-3">
                                                                {record}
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
                                                {/* <tr>
                                                    <td>DNS</td>
                                                    <td className="flex items-center gap-3">
                                                        ns1.vercel-dns.com
                                                        <button
                                                            type="button"
                                                            className="copied-btn-item"
                                                            onClick={
                                                                handleCopyClick
                                                            }>
                                                            <img
                                                                src="/assets/imgs/copy.svg"
                                                                alt="Copy"
                                                            />
                                                        </button>
                                                        <span className="shop-copy-text">
                                                            {isCopied
                                                                ? 'Copied!'
                                                                : ''}
                                                        </span>
                                                    </td>
                                                </tr>
                                                <tr>
                                                    <td>DNS</td>
                                                    <td className="flex items-center gap-3">
                                                        ns2.vercel-dns.com
                                                        <button
                                                            type="button"
                                                            className="copied-btn-item"
                                                            onClick={
                                                                handleCopyClick
                                                            }>
                                                            <img
                                                                src="/assets/imgs/copy.svg"
                                                                alt="Copy"
                                                            />
                                                        </button>
                                                        <span className="shop-copy-text">
                                                            {isCopied
                                                                ? 'Copied!'
                                                                : ''}
                                                        </span>
                                                    </td>
                                                </tr> */}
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
                                                value={inputField.shop_domain}
                                                onChange={inputsHandler}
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
    )
}

export default ShopDomain
