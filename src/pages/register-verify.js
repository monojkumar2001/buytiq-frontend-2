import React, { useEffect } from 'react'
import axios from 'axios'
import { useRouter } from 'next/router'
import Header from '@/components/Layouts/Header'
import Footer from '@/components/Layouts/Footer'
import { useAuth } from '@/hooks/auth'
import GuestLayout from '@/components/Layouts/GuestLayout'
import Link from 'next/link'
import Head from 'next/head'

const RegisterVerifyPage = () => {
    // const { user } = useAuth({
    //     middleware: 'auth',
    //     redirectIfAuthenticated: '/dashboard',
    // })

    // const router = useRouter()
    // const { query } = router

    // useEffect(() => {
    //     const verificationUrl = query.verification_url

    //     if (verificationUrl) {
    //         axios
    //             .get(verificationUrl)
    //             .then(response => {
    //                 router.push('/dashboard')
    //             })
    //             .catch(error => {
    //                 // Handle verification error
    //                 console.error('Verification failed', error)
    //             })
    //     }
    // }, [query, router])

    return (
        <>
            <Head>
                <title>
                    Account Verification - Verify Your BuyTiq Account and Get
                    Started
                </title>
                <meta property="og:site_name" content="BuyTiq"></meta>
                <meta property="og:type" content="website"></meta>
                <meta
                    property="og:url"
                    content="https://buytiq.com/register-verify"
                />
                <meta
                    name="google-site-verification"
                    content="WjLWyjryf6y_7lzImaVsvu4CF7xc-qDidzIKD47dmVo"
                />
                <link
                    rel="canonical"
                    href="https://buytiq.com/register-verify"
                />

                <meta
                    name="description"
                    content="Complete your account registration by verifying your email. Ensure your BuyTiq account is activated and ready to use to launch and manage your online store."></meta>
                <meta
                    name="og:description"
                    content="Complete your account registration by verifying your email. Ensure your BuyTiq account is activated and ready to use to launch and manage your online store."></meta>
                <meta property="og:type" content="article" />
                <meta
                    property="og:title"
                    content="Account Verification - Verify Your BuyTiq Account and Get Started"
                />
                <meta
                    property="og:image"
                    content="assets/img/meta/contact.jpg"
                />
                <meta property="image" content="assets/img/meta/contact.jpg" />
                <meta
                    name="keywords"
                    content="account verification, BuyTiq registration, email verification, verify account, eCommerce account, activate account, BuyTiq login, account setup"></meta>
                <link rel="icon" type="image" href="/favicon.png"></link>
            </Head>
            <div className="login-page cpt-6 cpb-7" style={{ height: '60vh' }}>
                <div className="container">
                    <div className="login-content">
                        <div className="logo-img d-flex align-items-center justify-content-center mb-3 ">
                            <img src="/assets/img/logo/logo.png" alt="" />
                        </div>
                        <div>
                            <p>Your Email Verified Complete.</p>
                            <Link href="/dashboard">
                                <button className="custom-btn mt-3">
                                    <span>Click here</span>
                                </button>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
RegisterVerifyPage.layout = GuestLayout
export default RegisterVerifyPage
