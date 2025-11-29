import React, { useState, useEffect } from 'react'
import Head from 'next/head'
import DashboardLayout from '@/components/Layouts/DashboardLayout'
import { useAuth } from '@/hooks/auth'
import { useShop } from '@/hooks/ShopContext'
import { IoLogoYoutube } from 'react-icons/io5'
import { IoMdClose } from 'react-icons/io'

function Tutorial() {
    const { user, isLoading: userLoading } = useAuth({ middleware: 'auth' })
    const { shop } = useShop()
    const [showModal, setShowModal] = useState(false)
    const [selectedVideoUrl, setSelectedVideoUrl] = useState(null)
    const [videos, setVideos] = useState([])
    const baseUrl = process.env.NEXT_PUBLIC_BACKEND_URL

    useEffect(() => {
        const fetchTutorials = async () => {
            try {
                const res = await fetch(`${baseUrl}/api/get-tutorial`)
                const data = await res.json()
                setVideos(data)
            } catch (error) {
                console.error('Failed to fetch tutorials:', error)
            }
        }

        fetchTutorials()
    }, [baseUrl])

    const getEmbedUrl = youtubeUrl => {
        try {
            const url = new URL(youtubeUrl)
            let videoId = ''

            if (url.hostname === 'youtu.be') {
                videoId = url.pathname.slice(1) // remove the "/" at the beginning
            } else {
                videoId = url.searchParams.get('v')
            }

            return `https://www.youtube.com/embed/${videoId}`
        } catch (e) {
            return '' // fallback if URL is invalid
        }
    }

    return (
        <>
            <Head>
                <title>
                    BuyTiq Tutorials | Learn How to Build and Manage Your Online
                    Store
                </title>
                <meta property="og:site_name" content="BuyTiq" />

                <meta
                    name="google-site-verification"
                    content="WjLWyjryf6y_7lzImaVsvu4CF7xc-qDidzIKD47dmVo"
                />
                <script
                    async
                    src="https://www.googletagmanager.com/gtag/js?id=G-PK24EG0DPY"></script>
                <script
                    dangerouslySetInnerHTML={{
                        __html: `
                          window.dataLayer = window.dataLayer || [];
                          function gtag(){dataLayer.push(arguments);}
                          gtag('js', new Date());
                          gtag('config', 'G-PK24EG0DPY');
                        `,
                    }}
                />

                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://buytiq.com/tutorial" />
                <link rel="canonical" href="https://buytiq.com/tutorial/" />
                <meta
                    name="description"
                    content="Explore step-by-step tutorials on how to set up, customize, and grow your online store with BuyTiq. Master the tools you need to succeed in eCommerce."
                />
                <meta
                    property="og:description"
                    content="Explore step-by-step tutorials on how to set up, customize, and grow your online store with BuyTiq. Master the tools you need to succeed in eCommerce."
                />
                <meta
                    property="og:title"
                    content=" BuyTiq Tutorials | Learn How to Build and Manage Your Online
                    Store"
                />
                <meta property="og:image" content="/assets/img/meta/1.jpg" />
                <meta property="image" content="/assets/img/meta/1.jpg" />
                <meta
                    name="keywords"
                    content="BuyTiq tutorials, BuyTiq guide, how to use BuyTiq, BuyTiq setup tutorial, eCommerce SaaS tutorial, online store builder guide, create online store BuyTiq, BuyTiq documentation, BuyTiq beginner guide, BuyTiq step-by-step, manage store BuyTiq, BuyTiq help center, SaaS eCommerce platform tutorial, how to start store on BuyTiq, BuyTiq features explained"
                />

                <meta name="robots" content="index, follow" />
                <link rel="icon" type="image/png" href="/favicon.png" />
            </Head>

            <div className="dashboard-content-wrapper">
                <div className="category-header d-flex align-items-center justify-content-between gap-3">
                    <h3 className="dashboard-header-title">All Tutorial</h3>
                </div>

                <div className="tutorial-wrapper">
                    <div className="row">
                        {videos.map((video, index) => (
                            <div className="col-md-4 col-sm-6" key={index}>
                                <div className="tutorial-card">
                                    <img
                                        onClick={() => {
                                            setSelectedVideoUrl(video.link)
                                            setShowModal(true)
                                        }}
                                        src={`${baseUrl}/${video.image}`}
                                        alt={video.name}
                                        className="tutorial-image"
                                    />
                                    <button
                                        onClick={() => {
                                            setSelectedVideoUrl(video.link)
                                            setShowModal(true)
                                        }}
                                        className="tutorial-play-button">
                                        <IoLogoYoutube />
                                    </button>
                                    <div className="tutorial-content-item">
                                        <div className="tutorial-logo">
                                            <img
                                                src={`/favicon.png`}
                                                alt="logo"
                                                className="tutorial-logo-image"
                                            />
                                        </div>
                                        <p
                                            onClick={() => {
                                                setSelectedVideoUrl(video.link)
                                                setShowModal(true)
                                            }}>
                                            {video.name}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {showModal && selectedVideoUrl && (
                    <div
                        className="video-modal-overlay"
                        onClick={() => setShowModal(false)}>
                        <div
                            className="video-modal-content"
                            onClick={e => e.stopPropagation()}>
                            <button
                                className="video-close-button"
                                onClick={() => setShowModal(false)}>
                                <IoMdClose />
                            </button>
                            <div style={{ aspectRatio: '16/9', width: '100%' }}>
                                <iframe
                                    src={getEmbedUrl(selectedVideoUrl)}
                                    title="YouTube video"
                                    frameBorder="0"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                    style={{
                                        width: '100%',
                                        height: '100%',
                                    }}></iframe>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </>
    )
}

Tutorial.layout = DashboardLayout
export default Tutorial
