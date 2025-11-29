import useSWR, { mutate } from 'swr'
import { useAuth } from '@/hooks/auth'

import { fetcher } from '@/lib/fetcher'
import Link from 'next/link'
import DashboardLayout from '@/components/Layouts/DashboardLayout'
import { FaRegEdit } from 'react-icons/fa'
import Head from 'next/head'
import DeleteButton from '@/components/DeleteModel/DeleteButton'
import toast from 'react-hot-toast'
import axios from 'axios'
import { TbMoodSad2 } from 'react-icons/tb'
const PrivacyPolicyPage = () => {
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const { user, isLoading: userLoading } = useAuth({ middleware: 'auth' })

    const { data, error } = useSWR(
        user ? `${baseUri}/api/privacy?user_id=${user.id}` : null,
        fetcher,
    )
    const refreshPrivacy = () => {
        mutate(`${baseUri}/api/privacy?user_id=${user.id}`)
    }

    const isLoading = userLoading || !data

    if (error) {
        console.error('Error fetching privacy policy:', error)
        return <div>Error: {error.message}</div>
    }
    const handleDelete = async privacy_id => {
        try {
            await axios.delete(`${baseUri}/api/privacy/${privacy_id}`)
            mutate(`${baseUri}/api/privacy?user_id=${user.id}`)
            toast.success('Privacy deleted successfully!', {
                duration: 4000,
                position: 'top-right',
            })
        } catch (error) {
            toast.error('Failed to delete Privacy. Please try again.', {
                duration: 4000,
                position: 'top-right',
            })
        }
    }

    if (isLoading) {
        return <div>Loading...</div>
    }
    return (
        <>
            <Head>
                <title>Privacy Policy - Protecting Your Data on BuyTiq</title>
                <meta property="og:site_name" content="BuyTiq" />
                <meta
                    name="google-site-verification"
                    content="WjLWyjryf6y_7lzImaVsvu4CF7xc-qDidzIKD47dmVo"
                />
                <meta property="og:type" content="website" />
                <meta
                    property="og:url"
                    content="https://www.buytiq.com/setup-shop-pages/privacy"
                />
                <link
                    rel="canonical"
                    href="https://www.buytiq.com/setup-shop-pages/privacy"
                />
                <meta
                    name="description"
                    content="Read BuyTiq's Privacy Policy to understand how we protect and use your personal and business data. We are committed to safeguarding your privacy while you use our platform."
                />
                <meta
                    property="og:description"
                    content="Read BuyTiq's Privacy Policy to understand how we protect and use your personal and business data. We are committed to safeguarding your privacy while you use our platform."
                />
                <meta
                    property="og:title"
                    content="Privacy Policy - Protecting Your Data on BuyTiq"
                />
                <meta property="og:image" content="/assets/img/meta/1.jpg" />
                <meta property="image" content="/assets/img/meta/1.jpg" />
                <meta
                    name="keywords"
                    content="privacy policy, BuyTiq privacy, data protection, personal data security, user information, privacy terms, BuyTiq data use, secure online platform, privacy practices"
                />
                <meta name="robots" content="index, follow" />
                <link rel="icon" type="image/png" href="/favicon.png" />
            </Head>
            <div className="dashboard-content-wrapper">
                <div className="category-header d-flex align-items-center justify-content-between gap-3">
                    <h2 className="dasbhoard-header-title ">Privacy Policy</h2>
                    {data?.privacy.length === 0 && (
                        <Link href={'/setup-shop-pages/privacy/create'}>
                            <button className="custom-btn-alt">
                                Create Page
                            </button>
                        </Link>
                    )}
                </div>
                <div className="row">
                    <div className="col-md-12">
                        {data?.privacy && data?.privacy.length > 0 ? (
                            data.privacy.map(priv => (
                                <div
                                    className="form-input-wrapper mt-4"
                                    key={priv.id}>
                                    <div className="form-input-body">
                                        <div className="form-input-header p-3 d-flex align-items-center justify-content-between">
                                            <h2>Privacy Policy</h2>
                                            <div className="d-flex align-items-center gap-2">
                                                <Link
                                                    href={`/setup-shop-pages/privacy/${priv.id}`}>
                                                    <button className="category-edit-btn">
                                                        <FaRegEdit />
                                                    </button>
                                                </Link>
                                                <DeleteButton
                                                    onDelete={() =>
                                                        handleDelete(priv.id)
                                                    }
                                                />
                                            </div>
                                        </div>
                                        <div
                                            className="mt-3 p-2 about-desrciption-page"
                                            dangerouslySetInnerHTML={{
                                                __html: priv.privacy_policy.replace(
                                                    /<p>|<\/p>|<br>/g,
                                                    '',
                                                ),
                                            }}
                                        />
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="search-product-item-list mt-5">
                                <h2>
                                    <TbMoodSad2 />
                                </h2>
                                <h3>No Privacy Policy found</h3>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </>
    )
}

PrivacyPolicyPage.layout = DashboardLayout
export default PrivacyPolicyPage
