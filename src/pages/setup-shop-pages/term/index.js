import useSWR, { mutate } from 'swr'
import { useAuth } from '@/hooks/auth'

import { fetcher } from '@/lib/fetcher'
import Link from 'next/link'
import DashboardLayout from '@/components/Layouts/DashboardLayout'
import { FaRegEdit } from 'react-icons/fa'
import Head from 'next/head'
import axios from 'axios'
import toast from 'react-hot-toast'
import DeleteButton from '@/components/DeleteModel/DeleteButton'
import { TbMoodSad2 } from 'react-icons/tb'
const TermsConditionPage = () => {
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const { user, isLoading: userLoading } = useAuth({ middleware: 'auth' })

    const { data, error } = useSWR(
        user ? `${baseUri}/api/term?user_id=${user.id}` : null,
        fetcher,
    )
    const refreshTerm = () => {
        mutate(`${baseUri}/api/term?user_id=${user.id}`)
    }

    const isLoading = userLoading || !data

    if (error) {
        console.error('Error fetching term:', error)
        return <div>Error: {error.message}</div>
    }
    const handleDelete = async term_id => {
        try {
            await axios.delete(`${baseUri}/api/term/${term_id}`)
            mutate(`${baseUri}/api/term?user_id=${user.id}`)
            toast.success('Term deleted successfully!', {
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
                <title>
                    Terms and Conditions - Understand the Rules for Using BuyTiq
                </title>
                <meta property="og:site_name" content="BuyTiq" />
                <meta
                    name="google-site-verification"
                    content="WjLWyjryf6y_7lzImaVsvu4CF7xc-qDidzIKD47dmVo"
                />
                <meta property="og:type" content="website" />
                <meta
                    property="og:url"
                    content="https://www.buytiq.com/setup-shop-pages/term"
                />
                <link
                    rel="canonical"
                    href="https://www.buytiq.com/setup-shop-pages/term"
                />
                <meta
                    name="description"
                    content="Review BuyTiq's Terms and Conditions to understand the rules and guidelines for using our platform. Learn about your rights, obligations, and how we protect both users and store owners."
                />
                <meta
                    property="og:description"
                    content="Review BuyTiq's Terms and Conditions to understand the rules and guidelines for using our platform. Learn about your rights, obligations, and how we protect both users and store owners."
                />
                <meta
                    property="og:title"
                    content="Terms and Conditions - Understand the Rules for Using BuyTiq"
                />
                <meta property="og:image" content="/assets/img/meta/1.jpg" />
                <meta property="image" content="/assets/img/meta/1.jpg" />
                <meta
                    name="keywords"
                    content="terms and conditions, BuyTiq terms, platform usage rules, user agreement, eCommerce terms, BuyTiq guidelines, store owner terms, user rights, legal terms"
                />
                <meta name="robots" content="index, follow" />
                <link rel="icon" type="image/png" href="/favicon.png" />
            </Head>
            <div className="dashboard-content-wrapper">
                <div className="category-header d-flex align-items-center justify-content-between gap-3">
                    <h2 className="dasbhoard-header-title">
                        Terms and Conditions
                    </h2>
                    {data?.term.length === 0 && (
                        <Link href={'/setup-shop-pages/term/create'}>
                            <button className="custom-btn-alt">
                                Create Page
                            </button>
                        </Link>
                    )}
                </div>
                <div className="row">
                    <div className="col-md-12">
                        {data?.term && data?.term.length > 0 ? (
                            data.term.map(item => (
                                <div
                                    className="form-input-wrapper mt-4"
                                    key={item.id}>
                                    <div className="form-input-body">
                                        <div className="form-input-header p-3 d-flex align-items-center justify-content-between">
                                            <h2>Terms and Conditions</h2>
                                            <div className="d-flex align-items-center gap-2">
                                                <Link
                                                    href={`/setup-shop-pages/term/${item.id}`}>
                                                    <button className="category-edit-btn">
                                                        <FaRegEdit />
                                                    </button>
                                                </Link>
                                                <DeleteButton
                                                    onDelete={() =>
                                                        handleDelete(item.id)
                                                    }
                                                />
                                            </div>
                                        </div>
                                        <div
                                            className="mt-3 p-2 about-desrciption-page"
                                            dangerouslySetInnerHTML={{
                                                __html: item.terms_con.replace(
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
                                <h3>No Terms and Conditions found</h3>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </>
    )
}

TermsConditionPage.layout = DashboardLayout
export default TermsConditionPage
