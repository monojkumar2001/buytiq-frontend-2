import useSWR, { mutate } from 'swr'
import { useAuth } from '@/hooks/auth'
import { fetcher } from '@/lib/fetcher'
import Link from 'next/link'
import DashboardLayout from '@/components/Layouts/DashboardLayout'
import { FaRegEdit } from 'react-icons/fa'
import Head from 'next/head'
import DeleteButton from '@/components/DeleteModel/DeleteButton'
import axios from 'axios'
import toast from 'react-hot-toast'
import { TbMoodSad2 } from 'react-icons/tb'
const AboutPage = () => {
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const { user, isLoading: userLoading } = useAuth({ middleware: 'auth' })

    const { data, error } = useSWR(
        user ? `${baseUri}/api/abouts?user_id=${user.id}` : null,
        fetcher,
    )
    const refreshAbouts = () => {
        mutate(`${baseUri}/api/about?user_id=${user.id}`)
    }

    const isLoading = userLoading || !data

    if (error) {
        console.error('Error fetching About us:', error)
        return <div>Error: {error.message}</div>
    }
    const handleDelete = async about_id => {
        try {
            await axios.delete(`${baseUri}/api/abouts/${about_id}`)
            mutate(`${baseUri}/api/abouts?user_id=${user.id}`)
            toast.success('About deleted successfully!', {
                duration: 4000,
                position: 'top-right',
            })
        } catch (error) {
            toast.error('Failed to delete About. Please try again.', {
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
                    About Us - Learn More About BuyTiq and Our Mission
                </title>
                <meta property="og:site_name" content="BuyTiq" />
                <meta
                    name="google-site-verification"
                    content="WjLWyjryf6y_7lzImaVsvu4CF7xc-qDidzIKD47dmVo"
                />
                <meta property="og:type" content="website" />
                <meta
                    property="og:url"
                    content="https://www.buytiq.com/setup-shop-pages/about"
                />
                <link
                    rel="canonical"
                    href="https://www.buytiq.com/setup-shop-pages/about"
                />
                <meta
                    name="description"
                    content="Learn about BuyTiq's mission, vision, and values. Discover how we help entrepreneurs create and scale their online stores with ease and innovative tools."
                />
                <meta
                    property="og:description"
                    content="Learn about BuyTiq's mission, vision, and values. Discover how we help entrepreneurs create and scale their online stores with ease and innovative tools."
                />
                <meta
                    property="og:title"
                    content=" About Us - Learn More About BuyTiq and Our Mission"
                />
                <meta property="og:image" content="/assets/img/meta/1.jpg" />
                <meta property="image" content="/assets/img/meta/1.jpg" />
                <meta
                    name="keywords"
                    content="about us, BuyTiq mission, BuyTiq vision, online store platform, eCommerce tools, entrepreneur support, scaling business, BuyTiq story, building online stores"
                />
                <meta name="robots" content="index, follow" />
                <link rel="icon" type="image/png" href="/favicon.png" />
            </Head>
            <div className="dashboard-content-wrapper">
                <div className="category-header d-flex align-items-center justify-content-between gap-3">
                    <h2 className="dasbhoard-header-title">About Us</h2>
                    {data?.abouts.length === 0 && (
                        <Link href={'/setup-shop-pages/about/create'}>
                            <button className="custom-btn-alt">
                                Create Page
                            </button>
                        </Link>
                    )}
                </div>
                <div className="row">
                    <div className="col-md-12">
                        {data?.abouts && data?.abouts.length > 0 ? (
                            data.abouts.map(about => (
                                <div
                                    className="form-input-wrapper mt-4"
                                    key={about.id}>
                                    <div className="form-input-body">
                                        <div className="form-input-header p-3 d-flex align-items-center justify-content-between">
                                            <h2>About Us</h2>
                                            <div className="d-flex align-items-center gap-2">
                                                <Link
                                                    href={`/setup-shop-pages/about/${about.id}`}>
                                                    <button className="category-edit-btn">
                                                        <FaRegEdit />
                                                    </button>
                                                </Link>

                                                <DeleteButton
                                                    onDelete={() =>
                                                        handleDelete(about.id)
                                                    }
                                                />
                                            </div>
                                        </div>
                                        <div
                                            className="mt-3 p-2 about-desrciption-page"
                                            dangerouslySetInnerHTML={{
                                                __html: about.about_us.replace(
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
                                <h3>No About Us found</h3>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </>
    )
}

AboutPage.layout = DashboardLayout
export default AboutPage
