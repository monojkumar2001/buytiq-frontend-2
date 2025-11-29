import { useEffect, useState } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'
import { mutate } from 'swr'
import { useAuth } from '@/hooks/auth'
import { useShop } from '@/hooks/ShopContext'
import dynamic from 'next/dynamic'
import 'react-quill/dist/quill.snow.css'
import DashboardLayout from '@/components/Layouts/DashboardLayout'
import { useRouter } from 'next/router'
import Head from 'next/head'
const ReactQuill = dynamic(() => import('react-quill'), { ssr: false })

const CreateCancellationPage = () => {
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const { user } = useAuth({ middleware: 'auth' })
    const { shop } = useShop()
    const router = useRouter()
    const [inputField, setInputField] = useState({ terms_con: '' })
    const [isCancellationStatus, setIsCancellationStatus] = useState(false)
    const handleSizeStatus = () => {
        setIsCancellationStatus(prevStatus => !prevStatus)
    }
    const inputsHandler = (name, value) => {
        setInputField(prev => ({ ...prev, [name]: value }))
    }

    const allInfoSubmit = async e => {
        e.preventDefault()

        try {
            const formData = new FormData()
            formData.append('cancellation', inputField.cancellation)
            formData.append('user_id', user.id)
            formData.append('shop_id', shop.id)
            formData.append('status', isCancellationStatus ? 1 : 0)
            const response = await axios.post(
                `${baseUri}/api/cancellation/store`,
                formData,
            )

            if (response.data.status === 200) {
                toast.success('Cancellation Page created successfully!', {
                    duration: 4000,
                    position: 'top-right',
                })
                router.push('/setup-shop-pages/cancellation')
                // Trigger SWR revalidation
                mutate(`${baseUri}/api/cancellation?user_id=${user.id}`)
            } else {
                toast.error(
                    response.data.message ||
                    'Failed to create Cancellation Page.',
                    {
                        duration: 4000,
                        position: 'top-right',
                    },
                )
            }
        } catch (error) {
            toast.error(error.response?.data?.message, {
                duration: 4000,
                position: 'top-right',
            })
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
                    Create Return and Cancellation Policy - Set Up Refunds and
                    Returns for Your BuyTiq Store
                </title>
                <meta property="og:site_name" content="BuyTiq" />
                <meta
                    name="google-site-verification"
                    content="WjLWyjryf6y_7lzImaVsvu4CF7xc-qDidzIKD47dmVo"
                />
                <meta property="og:type" content="website" />
                <meta
                    property="og:url"
                    content="https://www.buytiq.com/setup-shop-pages/cancellation/create"
                />
                <link
                    rel="canonical"
                    href="https://www.buytiq.com/setup-shop-pages/cancellation/create"
                />
                <meta
                    name="description"
                    content="Create and customize your BuyTiq store's Return and Cancellation Policy. Set up refund and return terms to ensure customer satisfaction and clarify return processes."
                />
                <meta
                    property="og:description"
                    content="Create and customize your BuyTiq store's Return and Cancellation Policy. Set up refund and return terms to ensure customer satisfaction and clarify return processes."
                />
                <meta
                    property="og:title"
                    content=" Create Return and Cancellation Policy - Set Up Refunds and Returns for Your BuyTiq Store"
                />
                <meta property="og:image" content="/assets/img/meta/1.jpg" />
                <meta property="image" content="/assets/img/meta/1.jpg" />
                <meta
                    name="keywords"
                    content="create return policy, set up return and cancellation, BuyTiq return policy, refund policy setup, eCommerce returns, customer return policy, store cancellation terms, return and refund setup"
                />
                <meta name="robots" content="index, follow" />
                <link rel="icon" type="image/png" href="/favicon.png" />
            </Head>
            <div className="dashboard-content-wrapper">
                <h2 className="dasbhoard-header-title mb-3">
                    Create Return and Cancellation Policy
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
                                            onChange={handleSizeStatus}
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
                                Create
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </>
    )
}

CreateCancellationPage.layout = DashboardLayout
export default CreateCancellationPage
