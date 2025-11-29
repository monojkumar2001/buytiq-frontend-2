import Head from 'next/head'
import Footer from './Footer'
import Header from './Header'
import WhatsApp from './WhatsApp'
const GuestLayout = ({ children }) => {
    return (
        <div>

            <Header />
            <div className="font-sans text-gray-900 antialiased">
                {children}
            </div>
            <WhatsApp />
            <Footer />
        </div>
    )
}

export default GuestLayout
