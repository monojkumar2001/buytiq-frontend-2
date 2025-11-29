// /src/pages/store/[shop_url]/404.js
import ShopComponent from '@/hooks/ShopComponent';

export default function Custom404({ shop_url }) {
    return (
        <>
            <ShopComponent
                shop_url={shop_url}
                page="404"
            />
        </>
    );
}

// Optionally, if you need shop data for branding etc.
export async function getServerSideProps(context) {
    const { shop_url } = context.params; // Extract shop_url

    try {
        // Fetch shop data from the API
        const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/view-shop/${shop_url}`);
        if (!res.ok) {
            console.error('Error fetching shop data for 404 page:', res.status);
            return {
                props: {
                    shop_url,
                    shop: null,
                },
            };
        }
        const data = await res.json();

        // Returning shop_url and shop data as props
        return {
            props: {
                shop_url,
                shop: data.shop, // Fetching the shop data from the API
            },
        };
    } catch (error) {
        console.error('Error fetching shop data for 404 page:', error.message);
        return {
            props: {
                shop_url,
                shop: null,
            },
        };
    }
}