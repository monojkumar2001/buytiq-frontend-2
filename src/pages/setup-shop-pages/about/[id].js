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

const EditAboutPage = ({ about }) => {
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const { user } = useAuth({ middleware: 'auth' })
    const { shop } = useShop()
    const router = useRouter()

    const [inputField, setInputField] = useState({
        about_us: about?.about_us || '',
    })
    const [isAboutStatus, setIsAboutStatus] = useState(about?.status === 1)

    const { id } = router.query // Get the ID from the URL query

    // Handle the checkbox toggle for status
    const handleAboutStatus = () => {
        setIsAboutStatus(prevStatus => !prevStatus)
    }

    // Handle input field changes
    const inputsHandler = (name, value) => {
        setInputField(prev => ({ ...prev, [name]: value }))
    }

    // Handle form submission
    const allInfoSubmit = async e => {
        e.preventDefault()

        if (!id || !user?.id) {
            toast.error('Missing required data for update.', {
                duration: 4000,
                position: 'top-right',
            })
            return
        }

        try {
            const response = await axios.put(`${baseUri}/api/abouts/${id}`, {
                about_us: inputField.about_us || '',
                status: isAboutStatus ? 1 : 0,
            })

            if (response.data.status === 200) {
                toast.success('About Page updated successfully!', {
                    duration: 4000,
                    position: 'top-right',
                })

                router.push('/setup-shop-pages/about')
                mutate(`${baseUri}/api/abouts?user_id=${user.id}`)
            } else {
                toast.error(
                    response.data.message || 'Failed to update About Page.',
                    {
                        duration: 4000,
                        position: 'top-right',
                    },
                )
            }
        } catch (error) {
            toast.error(
                error?.response?.data?.message || 'Error updating About Page',
                {
                    duration: 4000,
                    position: 'top-right',
                },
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
                    Update About Page - Edit "About Us" Content for Your BuyTiq
                    Store
                </title>
                <meta property="og:site_name" content="BuyTiq" />
                <meta
                    name="google-site-verification"
                    content="WjLWyjryf6y_7lzImaVsvu4CF7xc-qDidzIKD47dmVo"
                />
                <meta property="og:type" content="website" />
                <meta
                    property="og:url"
                    content={`https://www.buytiq.com/setup-shop-pages/about/${id}`}
                />
                <link
                    rel="canonical"
                    href={`https://www.buytiq.com/setup-shop-pages/about/${id}`}
                />
                <meta
                    name="description"
                    content={`Update and modify your BuyTiq store's "About Us" content. Edit your mission, vision, and story to better connect with customers and enhance your store’s credibility.`}
                />
                <meta
                    property="og:description"
                    content={`Update and modify your BuyTiq store's "About Us" content. Edit your mission, vision, and story to better connect with customers and enhance your store’s credibility.`}
                />
                <meta
                    property="og:title"
                    content={`Update About Page - Edit "About Us" Content for Your BuyTiq Store`}
                />
                <meta property="og:image" content="/assets/img/meta/1.jpg" />
                <meta property="image" content="/assets/img/meta/1.jpg" />
                <meta
                    name="keywords"
                    content="update about page, BuyTiq About Us, edit about us content, eCommerce store about us, online store story update, mission and vision update, BuyTiq store customization"
                />
                <meta name="robots" content="index, follow" />
                <link rel="icon" type="image/png" href="/favicon.png" />
            </Head>
            <div className="dashboard-content-wrapper">
                <h2 className="dasbhoard-header-title mb-3">
                    Edit About Us Page
                </h2>
                <div className="row">
                    <div className="col-md-12">
                        <form onSubmit={allInfoSubmit}>
                            <div className="form-input-wrapper mt-4">
                                <div className="form-input-header">
                                    <h2>About Us</h2>
                                </div>
                                <div className="form-input-body">
                                    <div className="row">
                                        <div className="col-md-12">
                                            <div className="form-input-item">
                                                <label htmlFor="about_us">
                                                    About Us
                                                </label>
                                                <ReactQuill
                                                    value={inputField.about_us}
                                                    modules={modules}

                                                    onChange={value =>
                                                        inputsHandler(
                                                            'about_us',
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
                                            checked={isAboutStatus}
                                            onChange={handleAboutStatus}
                                        />
                                        <span className="toggle"></span>
                                    </label>
                                    <span className="status-label">
                                        {isAboutStatus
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
            `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/abouts/${id}/edit`,
        )

        if (!res.ok) {
            throw new Error('Failed to fetch about data')
        }

        const data = await res.json()

        return {
            props: {
                about: data.about ?? null, // Ensure correct key
            },
        }
    } catch (error) {
        console.error('Error fetching about data:', error)
        return { props: { about: null } }
    }
}

EditAboutPage.layout = DashboardLayout
export default EditAboutPage
