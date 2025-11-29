// /src/pages/store/[shop_url]/privacy-policy.js
import ShopComponent from '@/hooks/ShopComponent';
import { useRouter } from 'next/router';
import Loading from '@/components/Loading'; // Assuming you have a Loading component

export default function PrivacyPolicyPage({ shop_url, shop, error }) {
    const router = useRouter();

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
                page="privacy-policy"
                shop={shop} // Passing shop data to ShopComponent
            />
        </div>
    );
}

export async function getStaticProps({ params }) {
    const { shop_url } = params; // Extract shop_url

    try {
        // Fetch shop data from the API
        const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/view-shop/${shop_url}`);
        if (!res.ok) {
            throw new Error(`Failed to fetch shop data. Status: ${res.status}`);
        }
        const data = await res.json();

        // Returning shop_url and shop data as props
        return {
            props: {
                shop_url,
                shop: data.shop // Fetching the shop data from the API
            },
            revalidate: 60, // Re-generate the page every 60 seconds
        };
    } catch (error) {
        console.error('Error fetching shop data:', error.message);
        return {
            props: {
                shop_url,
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

        // Generate paths for each shop
        const paths = data.shops.map(shop => ({
            params: { shop_url: shop.url },
        }));

        return {
            paths,
            fallback: 'blocking', // Or true if you want to show a fallback page
        };
    } catch (error) {
        console.error('Error fetching shops data:', error.message);
        return { paths: [], fallback: 'blocking' };
    }
}