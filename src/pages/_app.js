// pages/_app.js
import { useEffect } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'
// import 'nprogress/nprogress.css' // NProgress CSS
// import NProgress from 'nprogress' // NProgress import
// import Router from 'next/router'
import '../style/Layout.css'
import '../style/globals.css'
import '../style/bootstrap.min.css'
import '../style/master.css'
import { Toaster } from 'react-hot-toast'
import { ShopProvider } from '@/hooks/ShopContext'
import { DeletePopupProvider } from '@/components/DeleteModel/DeletePopupContext'
import DeleteConfirmation from '@/components/DeleteModel/DeleteConfirmation'
import { ShopDataProvider } from '@/hooks/ShopDataContext'
import Head from 'next/head'

const App = ({ Component, pageProps }) => {
    useEffect(() => {
        AOS.init()
        // Dynamically import Bootstrap's JS (only once)
        import('bootstrap/dist/js/bootstrap.bundle.min.js')
        // NProgress configuration
        // NProgress.configure({ showSpinner: false })

        // const handleRouteStart = () => NProgress.start()
        // const handleRouteDone = () => NProgress.done()

        // Router.events.on('routeChangeStart', handleRouteStart)
        // Router.events.on('routeChangeComplete', handleRouteDone)
        // Router.events.on('routeChangeError', handleRouteDone)

        // // Clean up events when component unmounts
        // return () => {
        //     Router.events.off('routeChangeStart', handleRouteStart)
        //     Router.events.off('routeChangeComplete', handleRouteDone)
        //     Router.events.off('routeChangeError', handleRouteDone)
        // }
    }, [])

    // Ensure that layout is defined
    const Layout = Component.layout || (({ children }) => <>{children}</>)

    return (
        <>
            <Head>
                <link
                    href="https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,100..900;1,100..900&display=swap"
                    rel="stylesheet"
                />
            </Head>
            <ShopDataProvider>
                <ShopProvider>
                    <DeletePopupProvider>
                        <Layout>
                            <Toaster />
                            <Component {...pageProps} />
                            <DeleteConfirmation />
                        </Layout>
                    </DeletePopupProvider>
                </ShopProvider>
            </ShopDataProvider>
        </>
    )
}

export default App
