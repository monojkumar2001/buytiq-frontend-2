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

const EditPrivacyPage = ({ privacy }) => {
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const { user } = useAuth({ middleware: 'auth' })
    const { shop } = useShop()
    const router = useRouter()

    const [inputField, setInputField] = useState({
        privacy_policy: privacy?.privacy_policy || '',
    })
    const [isPrivacyStatus, setIsPrivacyStatus] = useState(
        privacy?.status === 1,
    )

    const { id } = router.query

    const handlePrivacyStatus = () => {
        setIsPrivacyStatus(prevStatus => !prevStatus)
    }

    const inputsHandler = (name, value) => {
        setInputField(prev => ({ ...prev, [name]: value }))
    }

    // Handle form submission
    const allInfoSubmit = async e => {
        e.preventDefault()

        try {
            const response = await axios.put(`${baseUri}/api/privacy/${id}`, {
                privacy_policy: inputField.privacy_policy,
                status: isPrivacyStatus ? 1 : 0,
            })

            if (response.data.status === 200) {
                toast.success('Privacy Policy updated successfully!', {
                    duration: 4000,
                    position: 'top-right',
                })
                router.push('/setup-shop-pages/privacy')
                mutate(`${baseUri}/api/privacy?user_id=${user.id}`)
            } else {
                toast.error(
                    response.data.message || 'Failed to update Privacy Policy.',
                    { duration: 4000, position: 'top-right' },
                )
            }
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                'Error updating Privacy Policy',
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
                    Update Privacy Policy - Modify Data Protection Terms for
                    Your BuyTiq Store
                </title>
                <meta property="og:site_name" content="BuyTiq" />
                <meta
                    name="google-site-verification"
                    content="WjLWyjryf6y_7lzImaVsvu4CF7xc-qDidzIKD47dmVo"
                />
                <meta property="og:type" content="website" />
                <meta
                    property="og:url"
                    content={`https://www.buytiq.com/setup-shop-pages/privacy/${id}`}
                />
                <link
                    rel="canonical"
                    href={`https://www.buytiq.com/setup-shop-pages/privacy/${id}`}
                />
                <meta
                    name="description"
                    content={`Update your BuyTiq store's Privacy Policy. Modify how user data is collected, used, and protected to comply with legal standards and maintain customer trust.`}
                />
                <meta
                    property="og:description"
                    content={`Update your BuyTiq store's Privacy Policy. Modify how user data is collected, used, and protected to comply with legal standards and maintain customer trust.`}
                />
                <meta
                    property="og:title"
                    content={`Update Privacy Policy - Modify Data Protection Terms for Your BuyTiq Store`}
                />
                <meta property="og:image" content="/assets/img/meta/1.jpg" />
                <meta property="image" content="/assets/img/meta/1.jpg" />
                <meta
                    name="keywords"
                    content="update privacy policy, modify privacy terms, BuyTiq privacy update, eCommerce privacy, data protection update, user data security, privacy policy modification, store privacy settings"
                />
                <meta name="robots" content="index, follow" />
                <link rel="icon" type="image/png" href="/favicon.png" />
            </Head>
            <div className="dashboard-content-wrapper">
                <h2 className="dasbhoard-header-title mb-3">
                    Edit Privacy Policy Page
                </h2>
                <div className="row">
                    <div className="col-md-12">
                        <form onSubmit={allInfoSubmit}>
                            <div className="form-input-wrapper mt-4">
                                <div className="form-input-header">
                                    <h2>Privacy Policy</h2>
                                </div>
                                <div className="form-input-body">
                                    <div className="row">
                                        <div className="col-md-12">
                                            <div className="form-input-item">
                                                <label htmlFor="privacy_policy">
                                                    Privacy Policy
                                                </label>
                                                <ReactQuill
                                                    value={
                                                        inputField.privacy_policy
                                                    }
                                                    modules={modules}

                                                    onChange={value =>
                                                        inputsHandler(
                                                            'privacy_policy',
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
                                            checked={isPrivacyStatus}
                                            onChange={handlePrivacyStatus}
                                        />
                                        <span className="toggle"></span>
                                    </label>
                                    <span className="status-label">
                                        {isPrivacyStatus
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
            `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/privacy/${id}/edit`,
        )

        if (!res.ok) {
            throw new Error('Failed to fetch privacy data')
        }

        const data = await res.json()

        return {
            props: {
                privacy: data.privacy ?? null, // Ensure correct key
            },
        }
    } catch (error) {
        console.error('Error fetching privacy data:', error)
        return { props: { privacy: null } }
    }
}

EditPrivacyPage.layout = DashboardLayout
export default EditPrivacyPage
