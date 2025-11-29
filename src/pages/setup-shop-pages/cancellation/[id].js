import { useState } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'
import { mutate } from 'swr'
import { useAuth } from '@/hooks/auth'
import { useShop } from '@/hooks/ShopContext'
import dynamic from 'next/dynamic'
import 'react-quill/dist/quill.snow.css'
import { useRouter } from 'next/router'
import DashboardLayout from '@/components/Layouts/DashboardLayout'
import Head from 'next/head'

const ReactQuill = dynamic(() => import('react-quill'), { ssr: false })

const EditCancellationPage = ({ cancellation }) => {
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const { user } = useAuth({ middleware: 'auth' })
    const { shop } = useShop()
    const router = useRouter()

    const [inputField, setInputField] = useState({
        cancellation: cancellation?.cancellation || '',
    })
    const [isCancellationStatus, setIsCancellationStatus] = useState(
        cancellation?.status === 1,
    )

    const { id } = router.query

    const handleCancellationStatus = () => {
        setIsCancellationStatus(prevStatus => !prevStatus)
    }

    const inputsHandler = (name, value) => {
        setInputField(prev => ({ ...prev, [name]: value }))
    }

    // Handle form submission
    const allInfoSubmit = async e => {
        e.preventDefault()

        try {
            const response = await axios.put(
                `${baseUri}/api/cancellation/${id}`,
                {
                    cancellation: inputField.cancellation,
                    status: isCancellationStatus ? 1 : 0,
                },
            )

            if (response.data.status === 200) {
                toast.success('Cancellation updated successfully!', {
                    duration: 4000,
                    position: 'top-right',
                })
                router.push('/setup-shop-pages/cancellation')
                mutate(`${baseUri}/api/cancellation?user_id=${user.id}`)
            } else {
                toast.error(
                    response.data.message || 'Failed to update Cancellation.',
                    { duration: 4000, position: 'top-right' },
                )
            }
        } catch (error) {
            toast.error(
                error.response?.data?.message || 'Error updating Cancellation',
                { duration: 4000, position: 'top-right' },
            )
        }
    }
    const modules = {
        toolbar: [
            [{ 'header': '1' }, { 'header': '2' }, { 'font': [] }],
            [{ 'list': 'ordered' }, { 'list': 'bullet' }],
            [{ 'align': [] }],
            ['bold', 'italic', 'underline'],
            ['link', 'image', 'video'],
            [{ 'color': [] }, { 'background': [] }],
            ['blockquote', 'code-block'],


        ],
    };
    return (
        <>
            <Head>
                <title>
                    Update Return and Cancellation Policy - Modify Refund and
                    Return Terms for Your BuyTiq Store
                </title>
                <meta property="og:site_name" content="BuyTiq" />
                <meta
                    name="google-site-verification"
                    content="WjLWyjryf6y_7lzImaVsvu4CF7xc-qDidzIKD47dmVo"
                />
                <meta property="og:type" content="website" />
                <meta
                    property="og:url"
                    content={`https://www.buytiq.com/setup-shop-pages/cancellation/${id}`}
                />
                <link
                    rel="canonical"
                    href={`https://www.buytiq.com/setup-shop-pages/cancellation/${id}`}
                />
                <meta
                    name="description"
                    content={`Update your BuyTiq store's Return and Cancellation Policy. Modify your refund, return, and cancellation terms to provide clarity and ensure customer satisfaction.`}
                />
                <meta
                    property="og:description"
                    content={`Update your BuyTiq store's Return and Cancellation Policy. Modify your refund, return, and cancellation terms to provide clarity and ensure customer satisfaction.`}
                />
                <meta
                    property="og:title"
                    content={`Update Return and Cancellation Policy - Modify Refund and Return Terms for Your BuyTiq Store`}
                />
                <meta property="og:image" content="/assets/img/meta/1.jpg" />
                <meta property="image" content="/assets/img/meta/1.jpg" />
                <meta
                    name="keywords"
                    content="update return policy, modify cancellation policy, BuyTiq return policy, update refund policy, store return terms, cancel order policy, customer refund terms, eCommerce return policy"
                />
                <meta name="robots" content="index, follow" />
                <link rel="icon" type="image/png" href="/favicon.png" />
            </Head>
            <div className="dashboard-content-wrapper">
                <h2 className="dasbhoard-header-title mb-3">
                    Edit Return and Cancellation Policy Page
                </h2>
                <div className="row">
                    <div className="col-md-12">
                        <form onSubmit={allInfoSubmit}>
                            <div className="form-input-wrapper mt-4">
                                <div className="form-input-header">
                                    <h2>Return and Cancellation Policy</h2>
                                </div>
                                <div className="form-input-body">
                                    <div className="row">
                                        <div className="col-md-12">
                                            <div className="form-input-item">
                                                <label htmlFor="cancellation">
                                                    Return and Cancellation
                                                    Policy
                                                </label>
                                                <ReactQuill
                                                    value={
                                                        inputField.cancellation
                                                    }
                                                    modules={modules}

                                                    onChange={value =>
                                                        inputsHandler(
                                                            'cancellation',
                                                            value,
                                                        )
                                                    }
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-4">
                                <p className="pb-2"> Status: </p>
                                <div className="d-flex align-items-center gap-2">
                                    <label>
                                        <input
                                            type="checkbox"
                                            className="toggle-checkbox"
                                            checked={isCancellationStatus}
                                            onChange={handleCancellationStatus}
                                        />
                                        <span className="toggle"></span>
                                    </label>
                                    <span className="status-label">
                                        {isCancellationStatus
                                            ? '[Active]'
                                            : '[Inactive]'}
                                    </span>
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="custom-btn-alt mt-4 px-5">
                                Update
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </>
    )
}

export async function getServerSideProps({ params }) {
    const { id } = params

    try {
        const res = await fetch(
            `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/cancellation/${id}/edit`,
        )

        if (!res.ok) {
            throw new Error('Failed to fetch cancellation data')
        }

        const data = await res.json()

        return {
            props: {
                cancellation: data.cancellation ?? null, // Ensure correct key
            },
        }
    } catch (error) {
        console.error('Error fetching cancellation data:', error)
        return { props: { cancellation: null } }
    }
}

EditCancellationPage.layout = DashboardLayout
export default EditCancellationPage
