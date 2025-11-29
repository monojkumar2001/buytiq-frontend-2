import ShopComponent from '@/hooks/ShopComponent'

export default function Products({ shop_url, shop, error }) {
    // Error handling if there is an error fetching the shop data
    if (error) {
        return <div>Error: {error}</div>;
    }

    return (
        <div>
            <ShopComponent
                shop_url={shop_url}
                page="products"
                shop={shop} // Passing shop data to ShopComponent
            />
        </div>
    )
}

// Static Generation with Incremental Static Regeneration (ISR)
export async function getStaticProps(context) {
    const { shop_url } = context.params // Extract shop_url

    try {
        // Fetch shop data from the API
        const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/view-shop/${shop_url}`);

        if (!res.ok) {
            throw new Error(`Failed to fetch shop data. Status: ${res.status}`);
        }

        const data = await res.json();

        return {
            props: {
                shop_url,
                shop: data.shop // Fetching the shop data from the API
            },
            revalidate: 60, // Re-generate the page every 60 seconds
        }
    } catch (error) {
        console.error('Error fetching shop data:', error.message);

        // Return error message if there is an error
        return {
            props: {
                shop_url,
                shop: null,
                error: error.message || 'Something went wrong while fetching shop data.',
            }
        }
    }
}

// Static Paths for SSG with dynamic shop_url
export async function getStaticPaths() {
    const apiUrl = `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/shops`;

    try {
        const res = await fetch(apiUrl);

        if (!res.ok) {
            throw new Error(`Failed to fetch shops data. Status: ${res.status}`);
        }

        const data = await res.json();

        const paths = data.shops.map(shop => ({
            params: { shop_url: shop.url }
        }));

        return {
            paths,
            fallback: 'blocking',  // Block until the page is generated
        };

    } catch (error) {
        console.error("Error fetching shops data:", error.message);

        return { paths: [], fallback: 'blocking' };
    }
}
