import React from 'react'
import DashboardLayout from '@/components/Layouts/DashboardLayout'
import { fetcher } from '@/lib/fetcher'
import useSWR from 'swr'
import { useRouter } from 'next/router'
import Head from 'next/head'

function ShowContacts() {
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const router = useRouter()
    const { id } = router.query // Get Contact ID from URL

    // Fetch Contact Data
    const { data, error, isLoading } = useSWR(
        id ? `${baseUri}/api/contactus/email/${id}` : null,
        fetcher,
    )

    if (isLoading) return <div>Loading...</div>
    if (error) return <div>Error: {error.message}</div>
    if (!data || data.error) return <div>Contact Not Found</div>

    const contact = data.data

    return (
        <>
            <Head>
                <title>
                    View Contact Details - Manage Customer Inquiries on BuyTiq
                </title>
                <meta property="og:site_name" content="BuyTiq" />
                <meta
                    name="google-site-verification"
                    content="WjLWyjryf6y_7lzImaVsvu4CF7xc-qDidzIKD47dmVo"
                />
                <meta property="og:type" content="website" />
                <meta
                    property="og:url"
                    content="https://www.buytiq.com/contacts"
                />
                <link rel="canonical" href="https://www.buytiq.com/contacts" />
                <meta
                    name="description"
                    content="View detailed contact information, including the subject, name, message, and response. Manage and follow up on customer inquiries directly from your BuyTiq dashboard."
                />
                <meta
                    property="og:description"
                    content="View detailed contact information, including the subject, name, message, and response. Manage and follow up on customer inquiries directly from your BuyTiq dashboard."
                />
                <meta
                    property="og:title"
                    content=" View Contact Details - Manage Customer Inquiries on BuyTiq"
                />
                <meta property="og:image" content="/assets/img/meta/1.jpg" />
                <meta property="image" content="/assets/img/meta/1.jpg" />
                <meta
                    name="keywords"
                    content="contact details, customer inquiries, BuyTiq contacts, view contact, manage customer messages, contact message details, eCommerce communication, customer support page"
                />
                <meta name="robots" content="index, follow" />
                <link rel="icon" type="image/png" href="/favicon.png" />
            </Head>
            <div className="dashboard-content-wrapper">
                <div className="review-content-details">
                    <h2>Contact Details</h2>
                    <div className="review-details">
                        <p>
                            <strong>Name:</strong> {contact.name}
                        </p>
                        <p>
                            <strong>Subject:</strong> {contact.subject}
                        </p>
                        <p>
                            <strong>Phone:</strong> {contact.phone}
                        </p>
                        <p>
                            <strong>Message:</strong> {contact.message}
                        </p>
                        {contact.reply && (
                            <p>
                                <strong>Reply:</strong> {contact.reply}
                            </p>
                        )}

                        <div className="replay-btn-area">
                            <button
                                className="custom-btn-alt back-review-btn"
                                onClick={() => router.back()}>
                                Back to Contact
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

ShowContacts.layout = DashboardLayout
export default ShowContacts
