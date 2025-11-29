import React from 'react'
import styles from '../../style/pages/HomePage/HomeService.module.css'

const FeatureItem = ({ limit }) => {
    // Slice the first 8 items from the data array
    const limitedData = limit ? data.slice(0, limit) : data

    return (
        <>
            <div className={styles.service_grid}>
                {limitedData.map((item, i) => {
                    return (
                        <div className={styles.service_car} key={i}>
                            <div className={styles.service_icon}>
                                <img
                                    loading="lazy"
                                    src={item.image}
                                    alt={item.title}
                                />
                            </div>
                            <div className={styles.service_content}>
                                <h3>{item.title}</h3>
                                <p>{item.des}</p>
                            </div>
                        </div>
                    )
                })}
            </div>
        </>
    )
}

export default FeatureItem

const data = [
    {
        id: 1,
        title: 'One-Click Store Setup',
        image: '/assets/images/service/1.svg',
        des: `Launch your store in minutes with zero technical hassle.`,
    },
    {
        id: 2,
        title: 'Customizable Theme Templates',
        image: '/assets/images/service/2.svg',
        des:
            'Choose from a wide variety of professionally designed templates or customize them to match your brand’s identity for a unique look and feel.',
    },
    {
        id: 3,
        title: 'Advanced Product Management',
        image: '/assets/images/service/3.svg',
        des:
            'Add new products with just a few clicks. Include images, descriptions, pricing, and variants without any hassle.',
    },
    {
        id: 24,
        title: 'Pathao, Steadfast Courier',
        image: '/assets/images/service/24.svg',
        des:
            'Whether near or far, express or standard—enjoy seamless delivery everywhere, anytime!',
    },
    {
        id: 4,
        title: 'User & Visitor Tracking',
        image: '/assets/images/service/5.svg',
        des:
            'Track real-time user activities and visitor interactions to optimize user experience and marketing strategies.',
    },
    {
        id: 13,
        title: 'Facebook Pixel and Server Tracking',
        image: '/assets/images/service/13.svg',
        des:
            'Track server side for free like Stape.io using the Conversion API and ensure the highest conversion rates.',
    },

    {
        id: 7,
        title: 'Custom Domain Integration',
        image: '/assets/images/service/7.svg',
        des: 'Integrate your custom domain for a professional brand presence.',
    },
    {
        id: 8,
        title: 'Mobile-Friendly UI/UX',
        image: '/assets/images/service/8.svg',
        des:
            'Fast, smooth, and customizable design ensures a great mobile-friendly experience.',
    },
    {
        id: 5,
        title: 'Website QR Code',
        image: '/assets/images/service/4.svg',
        des:
            'Enhance online visibility with a Website QR Code, making it easier for customers to access your store instantly.',
    },
    {
        id: 9,
        title: 'Secure SSL Certification',
        image: '/assets/images/service/9.svg',
        des:
            'Make your website secure and trusted for users by using SSL encryption!',
    },
    {
        id: 10,
        title: 'Product Import and Export',
        image: '/assets/images/service/10.svg',
        des:
            'Easily import and export your product data, making store management seamless.',
    },
    {
        id: 11,
        title: '24/7 Customer Support',
        image: '/assets/images/service/11.svg',
        des:
            'Get round-the-clock support for any issue that may arise with your store.',
    },
    {
        id: 12,
        title: 'Super-fast 0.5s Load Time',
        image: '/assets/images/service/12.svg',
        des:
            'It will load in just 0.5 seconds, ensuring the best user experience.',
    },
    {
        id: 6,
        title: 'Advanced Analytics',
        image: '/assets/images/service/6.svg',
        des:
            'Gain insights into your sales and customer behavior with detailed analytics and reporting tools.',
    },
    {
        id: 15,
        title: 'Advanced Delivery Charge Payment',
        image: '/assets/images/service/15.svg',
        des:
            'Collect delivery fees in advance if necessary for a seamless and transparent checkout!',
    },
    {
        id: 16,
        title: 'Highly Secure and Scalable',
        image: '/assets/images/service/16.svg',
        des:
            'Ensure top-quality security and gain reliability with a scalable system for uninterrupted growth!',
    },
    {
        id: 17,
        title: 'Smart Fake Order Protection',
        image: '/assets/images/service/17.svg',
        des:
            'Detect and prevent false orders, ensuring genuine sales and smooth business operations.',
    },
    {
        id: 18,
        title: 'Automatic Invoice Generation',
        image: '/assets/images/service/18.svg',
        des:
            'Generate instant invoices for every order, ensuring a smooth and hassle-free process.',
    },
    {
        id: 19,
        title: 'Simplified Order Management',
        image: '/assets/images/service/19.svg',
        des:
            'Manage orders via message, call, or website and use advanced reporting for smooth operations!',
    },
    {
        id: 20,
        title: 'Live Chat System',
        image: '/assets/images/service/20.svg',
        des:
            'Ensure instant customer connection through Messenger, WhatsApp, and custom live chat!',
    },

    {
        id: 21,
        title: 'Strong Security and Privacy Protection',
        image: '/assets/images/service/21.svg',
        des:
            'Keep your data safe with advanced security and strict privacy protection!',
    },
    {
        id: 22,
        title: 'Advanced Stock Management',
        image: '/assets/images/service/22.svg',
        des:
            'Stay updated by receiving low-stock alerts, best-selling insights, and slow-moving product reports!',
    },
    {
        id: 23,
        title: 'Multi-Admin Access and Control',
        image: '/assets/images/service/23.svg',
        des:
            'Easily manage roles and permissions with secure and flexible admin controls!',
    },

    {
        id: 25,
        title: 'Connect Your Own Payment Gateway',
        image: '/assets/images/service/25.svg',
        des:
            'Receive payments directly to your account via SSLCommerz, bKash, Nagad and more!',
    },

    {
        id: 26,
        title: 'Retail and Wholesale Management',
        image: '/assets/images/service/26.svg',
        des: 'Easily manage retail and wholesale sales on the same platform!',
    },
    {
        id: 27,
        title: 'User Order Tracking',
        image: '/assets/images/service/27.svg',
        des:
            'Give customers the best shopping experience with real-time order tracking!',
    },
    {
        id: 28,
        title: 'Custom Delivery Charge Setup',
        image: '/assets/images/service/28.svg',
        des:
            'Set custom delivery charges for inbound and outbound cities or specific locations!',
    },
    {
        id: 29,
        title: 'Social Media Management',
        image: '/assets/images/service/29.svg',
        des:
            'Easily manage and integrate your business across multiple social platforms!',
    },
    {
        id: 30,
        title: 'Smart Review Management',
        image: '/assets/images/service/30.svg',
        des:
            'Collect accurate customer reviews from multiple platforms and easily manage feedback!',
    },

    {
        id: 31,
        title: 'Powerful SEO Tools',
        image: '/assets/images/service/31.svg',
        des:
            'Improve rankings using on-page SEO, keyword management, and content suggestions!',
    },
    {
        id: 32,
        title: 'Basic Account Management',
        image: '/assets/images/service/32.svg',
        des: 'Manage finances easily using basic accounting tools!',
    },
    {
        id: 33,
        title: 'Global Sales Expansion',
        image: '/assets/images/service/33.svg',
        des:
            'Use our smart sales management to grow your business locally and internationally!',
    },
    {
        id: 34,
        title: 'Powerful Sales Growth Tools',
        image: '/assets/images/service/34.svg',
        des:
            'Increase sales using smart strategies, analytics, and automation!',
    },
    {
        id: 35,
        title: 'Multi-layer Category Management',
        image: '/assets/images/service/35.svg',
        des:
            'Organize products using multi-layer categories for better filtering and easier searching!',
    },

    {
        id: 36,
        title: 'Multi-analytics Integration',
        image: '/assets/images/service/36.svg',
        des:
            'Get deeper insights and advanced tracking by connecting Google, Facebook, and Microsoft Analytics!',
    },
    {
        id: 37,
        title: 'Additional Page Management',
        image: '/assets/images/service/37.svg',
        des:
            'Easily manage terms, privacy policy, about us, and other important pages!',
    },
    {
        id: 38,
        title: 'Dynamic Design and Themes',
        image: '/assets/images/service/38.svg',
        des:
            'Change the look of your website anytime with flexible and customizable themes!',
    },
    {
        id: 39,
        title: 'Easy Setup and Customization',
        image: '/assets/images/service/39.svg',
        des:
            'Easily set up and customize your website using flexible and user-friendly options!',
    },

    {
        id: 40,
        title: 'Video Guide for Every Feature',
        image: '/assets/images/service/40.svg',
        des: 'Get step-by-step video tutorials for easy management!',
    },
    {
        id: 41,
        title: 'Easy Product Listing and Variations',
        image: '/assets/images/service/41.svg',
        des:
            'Easily add products and control variations for a better shopping experience!',
    },

    {
        id: 42,
        title: 'Full Customer Control Panel',
        image: '/assets/images/service/42.svg',
        des:
            'Manage orders, wishlists, reports, and block/unblock users with full insights!',
    },
    {
        id: 43,
        title: 'Engaging Offer Management',
        image: '/assets/images/service/43.svg',
        des:
            'Increase engagement with new user deals, payment method offers, and exclusive discounts!',
    },
    {
        id: 44,
        title: 'Sales Boosting Toolkit',
        image: '/assets/images/service/44.svg',
        des:
            'Increase sales through advanced marketing, automation, and data-driven strategies!',
    },
    {
        id: 45,
        title: 'Ultra-fast and Secure Hosting',
        image: '/assets/images/service/45.svg',
        des:
            'Enjoy lightning-fast speeds and top-tier security for a smooth and safe experience!',
    },
]
