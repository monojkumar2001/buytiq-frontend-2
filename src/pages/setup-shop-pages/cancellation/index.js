import useSWR, { mutate } from 'swr'
import { useAuth } from '@/hooks/auth'
import { fetcher } from '@/lib/fetcher'
import Link from 'next/link'
import DashboardLayout from '@/components/Layouts/DashboardLayout'
import { FaRegEdit } from 'react-icons/fa'
import { TbMoodSad2 } from 'react-icons/tb'
import Head from 'next/head'
import DeleteButton from '@/components/DeleteModel/DeleteButton'
import axios from 'axios'
import toast from 'react-hot-toast'
const CancellationPage = () => {
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const { user, isLoading: userLoading } = useAuth({ middleware: 'auth' })

    const { data, error } = useSWR(
        user ? `${baseUri}/api/cancellation?user_id=${user.id}` : null,
        fetcher,
    )
    const refreshCancellation = () => {
        mutate(`${baseUri}/api/cancellation?user_id=${user.id}`)
    }

    const isLoading = userLoading || !data

    if (error) {
        console.error('Error fetching Cancellation:', error)
        return <div>Error: {error.message}</div>
    }
    const handleDelete = async cancellation_id => {
        try {
            await axios.delete(`${baseUri}/api/cancellation/${cancellation_id}`)
            mutate(`${baseUri}/api/cancellation?user_id=${user.id}`)
            toast.success('Cancellation deleted successfully!', {
                duration: 4000,
                position: 'top-right',
            })
        } catch (error) {
            toast.error('Failed to delete Cancellation. Please try again.', {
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
                    Return and Cancellation Policy - BuyTiq Store Refunds and
                    Returns
                </title>
                <meta property="og:site_name" content="BuyTiq" />
                <meta
                    name="google-site-verification"
                    content="WjLWyjryf6y_7lzImaVsvu4CF7xc-qDidzIKD47dmVo"
                />
                <meta property="og:type" content="website" />
                <meta
                    property="og:url"
                    content="https://www.buytiq.com/setup-shop-pages/cancellation"
                />
                <link
                    rel="canonical"
                    href="https://www.buytiq.com/setup-shop-pages/cancellation"
                />
                <meta
                    name="description"
                    content="Review BuyTiq's Return and Cancellation Policy. Learn about our easy return process, refund options, and cancellation terms to ensure customer satisfaction and trust."
                />
                <meta
                    property="og:description"
                    content="Review BuyTiq's Return and Cancellation Policy. Learn about our easy return process, refund options, and cancellation terms to ensure customer satisfaction and trust."
                />
                <meta
                    property="og:title"
                    content=" Return and Cancellation Policy - BuyTiq Store Refunds and Returns"
                />
                <meta property="og:image" content="/assets/img/meta/1.jpg" />
                <meta property="image" content="/assets/img/meta/1.jpg" />
                <meta
                    name="keywords"
                    content="return policy, cancellation policy, BuyTiq returns, product returns, eCommerce refund policy, store return terms, BuyTiq cancellation, refund process, customer satisfaction"
                />
                <meta name="robots" content="index, follow" />
                <link rel="icon" type="image/png" href="/favicon.png" />
            </Head>
            <div className="dashboard-content-wrapper">
                <div className="category-header d-flex align-items-center justify-content-between gap-3">
                    <h2 className="dasbhoard-header-title">
                        Return and Cancellation
                    </h2>
                    {data?.cancellation.length === 0 && (
                        <Link href={'/setup-shop-pages/cancellation/create'}>
                            <button className="custom-btn-alt">
                                Create Page
                            </button>
                        </Link>
                    )}
                </div>
                <div className="row">
                    <div className="col-md-12">
                        {data?.cancellation && data?.cancellation.length > 0 ? (
                            data.cancellation.map(item => (
                                <div
                                    className="form-input-wrapper mt-4"
                                    key={item.id}>
                                    <div className="form-input-body">
                                        <div className="form-input-header p-3 d-flex align-items-center justify-content-between">
                                            <h2>
                                                Return and Cancellation Policy
                                            </h2>
                                            <div className="d-flex align-items-center gap-2">
                                                <Link
                                                    href={`/setup-shop-pages/cancellation/${item.id}`}>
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
                                                __html: item.cancellation.replace(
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
                                <h3>No Return and Cancellation found</h3>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </>
    )
}

CancellationPage.layout = DashboardLayout
export default CancellationPage
