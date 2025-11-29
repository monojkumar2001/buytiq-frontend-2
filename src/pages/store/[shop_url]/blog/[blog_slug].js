import ShopComponent from '@/hooks/ShopComponent'
import { useRouter } from 'next/router'
import Loading from '@/components/Loading'

const BlogSinlePage = ({ shop_url, blog_slug, category_id, shop, error }) => {
    const router = useRouter()
    if (router.isFallback) {
        return <Loading />
    }
    if (error) {
        return <div>Error: {error}</div>
    }
    if (!shop) {
        return <div>Error: Shop data not found for {shop_url}</div>
    }
    if (!blog_slug) {
        return <div>Error: Product slug is missing</div>
    }

    return (
        <div>
            <ShopComponent
                shop_url={shop_url}
                blog_slug={blog_slug}
                category_id={category_id}
                page="single-blog"
                shop={shop}
            />
        </div>
    )
}

export default BlogSinlePage

export async function getStaticProps({ params }) {
    const { shop_url, blog_slug, category_id } = params

    try {
        const shopRes = await fetch(
            `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/view-shop/${shop_url}`,
        )
        if (!shopRes.ok) {
            throw new Error(
                `Failed to fetch shop data. Status: ${shopRes.status}`,
            )
        }
        const shopData = await shopRes.json()
        return {
            props: {
                shop_url,
                blog_slug,
                category_id: category_id || null,
                shop: shopData.shop,
            },
            revalidate: 60,
        }
    } catch (error) {
        console.error('Error fetching shop data:', error.message)
        return {
            props: {
                shop_url,
                blog_slug,
                category_id: category_id || null,
                shop: null,
                error:
                    error.message ||
                    'Something went wrong while fetching shop data.',
            },
            revalidate: 60,
        }
    }
}

export async function getStaticPaths() {
    const apiUrl = `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/shops`

    try {
        const res = await fetch(apiUrl)
        if (!res.ok) {
            throw new Error(`Failed to fetch shops data. Status: ${res.status}`)
        }
        const data = await res.json()

        const paths = data.shops.reduce((allPaths, shop) => {
            return [
                ...allPaths,
                { params: { shop_url: shop.url, blog_slug: 'placeholder' } },
            ]
        }, [])

        return {
            paths,
            fallback: 'blocking',
        }
    } catch (error) {
        console.error('Error fetching shops data:', error.message)
        return { paths: [], fallback: 'blocking' }
    }
}
