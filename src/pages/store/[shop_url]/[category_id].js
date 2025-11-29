import ShopComponent from '@/hooks/ShopComponent';
import { useRouter } from 'next/router';
import Loading from '@/components/Loading'; // Assuming you have a Loading component

const CategoryPage = ({ shop_url, category_id, shop, error }) => {
    const router = useRouter();
    const { sub } = router.query;

    // If the page is still generating, show a loading state
    if (router.isFallback) {
        return <Loading />;
    }

    // Error handling if there is an error fetching the shop data
    if (error) {
        return <div>Error: {error}</div>;
    }

    // Check if shop data exists before rendering ShopComponent
    if (!shop) {
        return <div>Error: Shop data not found for {shop_url}</div>;
    }

    return (
        <div>
            <ShopComponent
                shop_url={shop_url}
                category_id={category_id}
                page="category"
                shop={shop}
                query={{ sub: sub || null }}
            />
        </div>
    );
};

export default CategoryPage;

export async function getStaticProps({ params }) {
    const { shop_url, category_id } = params;

    try {
        // Fetch shop data from the API
        const shopRes = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/view-shop/${shop_url}`);
        if (!shopRes.ok) {
            throw new Error(`Failed to fetch shop data. Status: ${shopRes.status}`);
        }
        const shopData = await shopRes.json();

        return {
            props: {
                shop_url,
                category_id,
                shop: shopData.shop,
            },
            revalidate: 60, // Re-generate the page every 60 seconds
        };
    } catch (error) {
        console.error('Error fetching shop data:', error.message);
        return {
            props: {
                shop_url,
                category_id,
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

        // Fetch all categories for each shop to generate paths
        const paths = await Promise.all(
            data.shops.map(async (shop) => {
                const categoriesRes = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/shop/${shop.url}/categories`);
                if (categoriesRes.ok) {
                    const categoriesData = await categoriesRes.json();
                    return categoriesData.categories.map(category => ({
                        params: { shop_url: shop.url, category_id: category.id.toString() },
                    }));
                } else {
                    console.error(`Failed to fetch categories for shop: ${shop.url}`);
                    return [];
                }
            })
        ).then(results => results.flat());

        return {
            paths,
            fallback: 'blocking', // Or true if you want to show a fallback page
        };
    } catch (error) {
        console.error('Error fetching shops data:', error.message);
        return { paths: [], fallback: 'blocking' };
    }
}