import ShopComponent from '@/hooks/ShopComponent';
import { useRouter } from 'next/router';
import Loading from '@/components/Loading'; // Assuming you have a Loading component

const ProductPage = ({ shop_url, product_slug, category_id, shop, error }) => {
    const router = useRouter();

    // If the page is still generating, show a loading state
    if (router.isFallback) {
        return <Loading />;
    }

    // Error handling if there is an error fetching the shop or product data
    if (error) {
        return <div>Error: {error}</div>;
    }

    // Check if shop data exists before rendering ShopComponent
    if (!shop) {
        return <div>Error: Shop data not found for {shop_url}</div>;
    }

    // Check if product_slug exists before rendering ShopComponent
    if (!product_slug) {
        return <div>Error: Product slug is missing</div>;
    }

    return (
        <div>
            <ShopComponent
                shop_url={shop_url}
                product_slug={product_slug}
                category_id={category_id}
                page="single-product"
                shop={shop}
            />
        </div>
    );
};

export default ProductPage;

export async function getStaticProps({ params }) {
    const { shop_url, product_slug, category_id } = params;

    try {
        // Fetch shop data from the API
        const shopRes = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/view-shop/${shop_url}`);
        if (!shopRes.ok) {
            throw new Error(`Failed to fetch shop data. Status: ${shopRes.status}`);
        }
        const shopData = await shopRes.json();

        // You might want to fetch product specific data here as well
        // For now, we are just passing the shop data
        return {
            props: {
                shop_url,
                product_slug,
                category_id: category_id || null,
                shop: shopData.shop,
            },
            revalidate: 60, // Re-generate the page every 60 seconds
        };
    } catch (error) {
        console.error('Error fetching shop data:', error.message);
        return {
            props: {
                shop_url,
                product_slug,
                category_id: category_id || null,
                shop: null,
                error: error.message || 'Something went wrong while fetching shop data.',
            },
            revalidate: 60,
        };
    }
}

export async function getStaticPaths() {
    const apiUrl = `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/shops`;

    try {
        const res = await fetch(apiUrl);
        if (!res.ok) {
            throw new Error(`Failed to fetch shops data. Status: ${res.status}`);
        }
        const data = await res.json();


        const paths = data.shops.reduce((allPaths, shop) => {

            return [...allPaths, { params: { shop_url: shop.url, product_slug: 'placeholder' } }];
        }, []);

        return {
            paths,
            fallback: 'blocking', // Or true if you want to show a fallback page
        };
    } catch (error) {
        console.error('Error fetching shops data:', error.message);
        return { paths: [], fallback: 'blocking' };
    }
}