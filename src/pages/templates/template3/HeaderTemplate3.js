

import React, { useEffect, useState } from 'react'
import { FaSearch, FaRegHeart } from 'react-icons/fa'
import { BsCart2 } from 'react-icons/bs'
import { IoCloseSharp } from 'react-icons/io5'
import Link from 'next/link'
import toast from 'react-hot-toast'
import { MdLocalPhone } from 'react-icons/md'
import Head from 'next/head'

const HeaderTemplate3 = ({ shop }) => {
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const [categories, setCategories] = useState([])
    const [loading, setLoading] = useState(true)
    const [cart, setCart] = useState([])
    const userId = shop?.user_id

    // Fetch categories from API
    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const res = await fetch(
                    `${baseUri}/api/shop-category/${userId}`,
                )
                const data = await res.json()
                if (data.message) {
                    alert(data.message)
                } else {
                    setCategories(data)
                }
            } catch (error) {
                console.error('Error fetching categories:', error)
            }
            setLoading(false)
        }

        fetchCategories()
    }, [userId])

    // Function to load cart from Local Storage
    const loadCart = () => {
        const storedCart = JSON.parse(localStorage.getItem('cart')) || []
        setCart(storedCart)
    }

    // Load cart when component mounts & listen for updates
    useEffect(() => {
        loadCart()

        const handleCartUpdate = () => {
            loadCart()
        }

        // Listen for custom event "cartUpdated"
        window.addEventListener('cartUpdated', handleCartUpdate)
        // Listen for localStorage changes (for cross-tab updates)
        window.addEventListener('storage', handleCartUpdate)

        return () => {
            window.removeEventListener('cartUpdated', handleCartUpdate)
            window.removeEventListener('storage', handleCartUpdate)
        }
    }, [])

    // Remove item from cart
    const removeFromCart = key => {
        let updatedCart = cart.filter(item => item.key !== key)
        setCart(updatedCart)
        localStorage.setItem('cart', JSON.stringify(updatedCart))

        // Dispatch event to update all components instantly
        window.dispatchEvent(new Event('cartUpdated'))

        // Show alert
        toast.error('Product removed from cart.', {
            duration: 4000,
            position: 'top-right',
        })
    }

    // Calculate total items & total price
    const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0)
    const totalPrice = cart
        .reduce((acc, item) => acc + Number(item.price) * item.quantity, 0)
        .toFixed(2)

    return (
        <>
            <Head>
                <script
                    dangerouslySetInnerHTML={{
                        __html: `
                            !function(f,b,e,v,n,t,s){
                                if(f.fbq)return;n=f.fbq=function(){
                                    n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};
                                if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
                                n.queue=[];t=b.createElement(e);t.async=!0;
                                t.src=v;s=b.getElementsByTagName(e)[0];
                                s.parentNode.insertBefore(t,s)
                            }(window, document,'script','https://connect.facebook.net/en_US/fbevents.js');
                            fbq('init', '${shop?.facebook_pixel_id}');  // Dynamic Pixel ID from shop data
                            fbq('track', 'PageView');
                        `,
                    }}
                />
            </Head>

            <header className="header header-22">
                {/* Header Bottom (Categories & Navigation) */}
                <div className="wrap-container sticky-header">
                    <div className="header-middle header-landing">
                        <div className="container">
                            <div className="header-left">
                                <Link href={`/store/${shop?.shop_url}`}>
                                    <img
                                        src={
                                            `${baseUri}/${shop?.logo} ` ||
                                            'https://placehold.co/100x46'
                                        }
                                        alt="Logo"
                                        width={100}
                                    />
                                </Link>
                            </div>
                            <div className="header-center">
                                <nav className="main-nav">
                                    <ul className="menu">
                                        <li className="megamenu-container">
                                            <Link
                                                href={`/store/${shop?.shop_url}`}>
                                                Home
                                            </Link>
                                        </li>
                                        <li>
                                            <Link
                                                href={`/store/${shop?.shop_url}/about`}>
                                                About Me
                                            </Link>
                                        </li>

                                        <li>
                                            <Link
                                                href={`/store/${shop?.shop_url}/contact`}>
                                                Contact us
                                            </Link>
                                        </li>
                                    </ul>
                                </nav>
                            </div>
                            <div className="header-right">
                                <Link href={`tel:${shop?.number}`}>
                                    <a className="header-number">
                                        <span>
                                            <MdLocalPhone />
                                        </span>
                                        <span> {shop?.number}</span>
                                    </a>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </header>
        </>
    )
}

export default HeaderTemplate3
