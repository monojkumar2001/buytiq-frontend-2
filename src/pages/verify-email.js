import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import axios from 'axios'
import GuestLayout from '@/components/Layouts/GuestLayout'
import { useAuth } from '@/hooks/auth'
import toast from 'react-hot-toast'
import Head from 'next/head'

const apiUrl = process.env.NEXT_PUBLIC_BACKEND_URL

const VerifyEmail = () => {
    const router = useRouter()
    const { email } = router.query
    const { user } = useAuth({
        middleware: 'guest',
    })
    const [formData, setFormData] = useState({
        verification_code: '',
        email: '' || user?.email,
    })

    const [message, setMessage] = useState('')
    const [error, setError] = useState('')
    const [resendStatus, setResendStatus] = useState('')
    const [resendDisabled, setResendDisabled] = useState(false)
    const [countdown, setCountdown] = useState(120) // 2 minutes countdown

    useEffect(() => {
        if (email) {
            setFormData(prevFormData => ({ ...prevFormData, email }))
        }
    }, [email])

    const handleInputChange = e => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleVerifyEmail = async () => {
        setMessage('')
        setError('')

        try {
            const response = await axios.post(
                `${apiUrl}/api/auth/verify`,
                formData,
            )
            // setMessage(response.data.message)

            toast.success(response.data.message, {
                duration: 3000,
                position: 'top-right',
            })

            if (response.data.message.includes('User verified successfully')) {
                router.push('/login')
            }
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                    'Email verification failed. Please try again.',
                {
                    duration: 3000,
                    position: 'top-right',
                },
            )
            // setError(
            //     error.response?.data?.message ||
            //     'Email verification failed. Please try again.',
            // )
        }
    }

    const handleResendVerification = async () => {
        setResendStatus('')
        setError('')
        setResendDisabled(true) // Disable button

        try {
            const response = await axios.post(
                `${apiUrl}/api/auth/resend-verification`,
                { email: formData.email },
            )
            // setResendStatus(response.data.message)

            toast.success(response.data.message, {
                duration: 3000,
                position: 'top-right',
            })

            // Start countdown for 2 minutes
            let timeLeft = 120
            const interval = setInterval(() => {
                timeLeft -= 1
                setCountdown(timeLeft)
                if (timeLeft <= 0) {
                    clearInterval(interval)
                    setResendDisabled(false) // Enable button after 2 minutes
                }
            }, 1000)
        } catch (error) {
            // setError(
            //     error.response?.data?.message ||
            //     'Failed to resend verification email. Try again later.',
            // )

            toast.error(
                error.response?.data?.message ||
                    'Failed to resend verification email. Try again later.',
                {
                    duration: 3000,
                    position: 'top-right',
                },
            )
            setResendDisabled(false) // Enable button if error occurs
        }
    }

    return (
        <>
            <Head>
                <title>
                    Email Verification - Confirm Your BuyTiq Account and Get
                    Started
                </title>
                <meta property="og:site_name" content="BuyTiq" />
                <meta
                    name="google-site-verification"
                    content="WjLWyjryf6y_7lzImaVsvu4CF7xc-qDidzIKD47dmVo"
                />
                <meta property="og:type" content="website" />
                <meta
                    property="og:url"
                    content="https://www.buytiq.com/terms"
                />
                <link rel="canonical" href="https://www.buytiq.com/terms" />
                <meta
                    name="description"
                    content="Verify your email address to activate your BuyTiq account. Complete the process and start managing your online store with BuyTiq’s powerful eCommerce platform."
                />
                <meta
                    property="og:description"
                    content="Verify your email address to activate your BuyTiq account. Complete the process and start managing your online store with BuyTiq’s powerful eCommerce platform."
                />
                <meta
                    property="og:title"
                    content="Email Verification - Confirm Your BuyTiq Account and Get Started"
                />
                <meta property="og:image" content="/assets/img/meta/1.jpg" />
                <meta property="image" content="/assets/img/meta/1.jpg" />
                <meta
                    name="keywords"
                    content="terms and conditions, BuyTiq terms, platform usage policy, user responsibilities, BuyTiq services, eCommerce terms, BuyTiq guidelines, service agreement"
                />
                <meta name="robots" content="index, follow" />
                <link rel="icon" type="image/png" href="/favicon.png" />
            </Head>

            <div className="login-page cpt-6 cpb-7">
                <div className="container">
                    <div className="login-content">
                        <div className="logo-img d-flex align-items-center justify-content-center mb-3">
                            <img src="/assets/img/logo/logo.png" alt="Logo" />
                        </div>
                        <h1>Verify Your Email Account</h1>
                        <p>{formData.email}</p>

                        <div className="login-wrapper">
                            <div className="input-fulid-item">
                                <label>Verification Code</label>
                                <input
                                    type="text"
                                    name="verification_code"
                                    placeholder="Enter Your Verification Code"
                                    onChange={handleInputChange}
                                />
                            </div>
                            <div className="verify-btn-warpper">
                                <div className="verify-btn-item">
                                    <button
                                        onClick={handleVerifyEmail}
                                        className="custom-btn-alt">
                                        <span>Verify Email</span>
                                    </button>
                                    {message && (
                                        <p className="text-red">{message}</p>
                                    )}
                                    {error && (
                                        <p className="text-red">{error}</p>
                                    )}
                                </div>
                                <div className="verify-btn-item">
                                    <button
                                        onClick={handleResendVerification}
                                        className="custom-btn-alt "
                                        disabled={resendDisabled}>
                                        {user ? (
                                            <span>
                                                {resendDisabled
                                                    ? `Resend in ${countdown}s`
                                                    : 'Send Verification Code'}
                                            </span>
                                        ) : (
                                            <span>
                                                {resendDisabled
                                                    ? `Resend in ${countdown}s`
                                                    : 'Resend Verification Code'}
                                            </span>
                                        )}
                                    </button>
                                    {resendStatus && (
                                        <p className="text-red">
                                            {resendStatus}
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
VerifyEmail.layout = GuestLayout

export default VerifyEmail
