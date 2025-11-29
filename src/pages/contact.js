import Head from 'next/head'
import Contract from '@/Inner/Contract'
import GuestLayout from '@/components/Layouts/GuestLayout'

function ContractPage() {
    return (
        <>
            <Head>
                <title>
                    Contact Us - Get in Touch with BuyTiq for Support and
                    Inquiries
                </title>
                <meta property="og:site_name" content="BuyTiq"></meta>
                <meta property="og:type" content="website"></meta>
                <meta property="og:url" content="https://www.buytiq.com" />
                <meta
                    name="google-site-verification"
                    content="WjLWyjryf6y_7lzImaVsvu4CF7xc-qDidzIKD47dmVo"
                />

                <meta
                    name="description"
                    content="Have questions or need support? Contact the BuyTiq team for assistance with setting up or managing your online store. We're here to help you succeed in your eCommerce journey.
"></meta>
                <meta
                    name="og:description"
                    content="Have questions or need support? Contact the BuyTiq team for assistance with setting up or managing your online store. We're here to help you succeed in your eCommerce journey.
"></meta>
                <meta property="og:type" content="article" />
                <meta
                    property="og:title"
                    content="Contact Us - Get in Touch with BuyTiq for Support and Inquiries
"
                />
                <meta
                    property="og:image"
                    content="assets/img/meta/contact.jpg"
                />
                <meta property="image" content="assets/img/meta/contact.jpg" />
                <meta
                    name="keywords"
                    content="contact BuyTiq, eCommerce support, contact us, BuyTiq inquiries, online store assistance, customer support, business inquiries, contact BuyTiq team
"></meta>
                <link rel="icon" type="image" href="/favicon.png"></link>
            </Head>

            <div className="cpt-6">
                <Contract />
            </div>
        </>
    )
}
ContractPage.layout = GuestLayout

export default ContractPage
