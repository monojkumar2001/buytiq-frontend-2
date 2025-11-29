import { useState, useEffect } from 'react'
import Layout from './Layout'
import useSWR from 'swr'
import RelatedPosts from '@/components/Blog/RelatedPosts'
import Head from 'next/head'

const fetcher = url => fetch(url).then(res => res.json())

const SingleBlogPage = ({ shop, blog_slug }) => {
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const { data, error } = useSWR(`${baseUri}/api/blog/${blog_slug}`, fetcher)
    const blog = data?.data

    // loader state
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const timer = setTimeout(() => {
            setLoading(false)
        }, 2000)
        return () => clearTimeout(timer)
    }, [])

    return (
        <Layout shop={shop}>
            <Head>
                <title>
                    {blog?.title
                        ? `${blog?.title} - Your Shop on BuyTiq`
                        : 'BuyTiq'}
                </title>
                <meta property="og:site_name" content="BuyTiq" />
                <meta
                    name="google-site-verification"
                    content="WjLWyjryf6y_7lzImaVsvu4CF7xc-qDidzIKD47dmVo"
                />
                <meta property="og:type" content="website" />
                <meta
                    property="og:url"
                    content={`https://www.buytiq.com/store/${shop?.shop_url}/single-blog`}
                />
                <link
                    rel="canonical"
                    href={`https://www.buytiq.com/store/${shop?.shop_url}/single-blog`}
                />
                <meta
                    name="description"
                    content={
                        shop?.meta_description ||
                        'Discover the best products on this BuyTiq store, shop now for great deals!'
                    }
                />
                <meta
                    property="og:description"
                    content={
                        shop?.meta_description ||
                        'Discover the best products on this BuyTiq store, shop now for great deals!'
                    }
                />
                <meta
                    property="og:title"
                    content={`${
                        shop?.meta_title || 'BuyTiq'
                    } - Your Shop on BuyTiq`}
                />
                <meta
                    property="og:image"
                    content={
                        `${baseUri}/${shop?.meta_image}` ||
                        '/assets/img/meta/1.jpg'
                    }
                />
                <meta
                    property="image"
                    content={
                        `${baseUri}/${shop?.meta_image}` ||
                        '/assets/img/meta/1.jpg'
                    }
                />
                <meta
                    name="keywords"
                    content={
                        shop?.meta_keyword ||
                        'online shopping, ecommerce, products, deals, sale, shop, BuyTiq, store'
                    }
                />
                <meta name="robots" content="index, follow" />
                <link
                    rel="icon"
                    type="image/png"
                    href={`${baseUri}/${shop?.fav_icon || shop?.logo}`}
                />
            </Head>
            <div className="dynamic-page">
                <div className="single-blog-page">
                    <div className="container">
                        {loading ? (
                            <div
                                className="d-flex justify-content-center align-items-center"
                                style={{ height: '60vh' }}>
                                <div className="lds-default">
                                    <div></div>
                                    <div></div>
                                    <div></div>
                                    <div></div>
                                    <div></div>
                                    <div></div>
                                    <div></div>
                                    <div></div>
                                    <div></div>
                                    <div></div>
                                    <div></div>
                                    <div></div>
                                </div>
                            </div>
                        ) : error ? (
                            <div className="text-center py-5">
                                <h3>Failed to load blog.</h3>
                            </div>
                        ) : !blog ? (
                            <div className="text-center py-5">
                                <h3>No blog found.</h3>
                            </div>
                        ) : (
                            <>
                                <div className="single-blog-header">
                                    <div className="blog-content-writter">
                                        <ul>
                                            <li>
                                                {blog?.created_at &&
                                                    new Date(
                                                        blog.created_at,
                                                    ).toLocaleDateString(
                                                        'en-US',
                                                        {
                                                            month: 'short',
                                                            day: '2-digit',
                                                            year: 'numeric',
                                                        },
                                                    )}
                                            </li>
                                            <li>
                                                <span>POST BY</span>{' '}
                                                {blog?.shop?.name}
                                            </li>
                                        </ul>
                                    </div>
                                    <h1 className="single-blog-title">
                                        {blog?.title}
                                    </h1>
                                </div>
                                <div className="single-blog-content-wrapper">
                                    <div className="row justify-content-center">
                                        <div className="col-lg-9">
                                            <div className="single-blog-img">
                                                <img
                                                    src={`${baseUri}/${blog?.image}`}
                                                    alt={blog?.title}
                                                />
                                            </div>
                                            <div
                                                className="blog-description"
                                                dangerouslySetInnerHTML={{
                                                    __html: blog?.description,
                                                }}></div>
                                        </div>
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </Layout>
    )
}

export default SingleBlogPage
