import { useState } from 'react'
import dynamic from 'next/dynamic'
import Loading from '@/components/Loading'
import UnderMaintenance from '@/components/UnderMaintenance'
import NProgress from 'nprogress'

const ShopComponent = ({
    shop_url,
    page,
    shop,
    category_id,
    product_slug,
    blog_slug,
    query,
}) => {
    if (!shop) {
        // Show Loading if no shop data available
        return <Loading />
    }

    const { template, status } = shop

    if (status === 2) {
        // Show Under Maintenance page
        return <UnderMaintenance shop={shop} />
    }

    return (
        <>
            {template && (
                <TemplateView
                    templateId={template.id}
                    shop={shop}
                    page={page}
                    category_id={category_id}
                    product_slug={product_slug}
                    blog_slug={blog_slug}
                    query={query}
                />
            )}
        </>
    )
}

// Template Dynamic import with Suspense and NProgress
function TemplateView({
    templateId,
    shop,
    page,
    category_id,
    product_slug,
    blog_slug,
    query,
}) {
    const TemplateComponent = dynamic(
        () => {
            if (typeof window !== 'undefined') {
                NProgress.start() // Start loading bar only on client-side
            }
            return import(`../pages/templates/template${templateId}/${page}.js`)
                .then(mod => {
                    if (typeof window !== 'undefined') {
                        NProgress.done() // Stop loading bar after template loads
                    }
                    return mod
                })
                .catch(error => {
                    if (typeof window !== 'undefined') {
                        NProgress.done() // Stop loading bar on error
                    }
                    throw error
                })
        },
        { ssr: false, loading: () => <Loading /> },
    ) // Client-side rendering and loading state

    return (
        <TemplateComponent
            shop={shop}
            category_id={category_id}
            product_slug={product_slug}
            blog_slug={blog_slug}
            query={query}
        />
    )
}

export default ShopComponent
