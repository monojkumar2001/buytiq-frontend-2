import GuestLayout from '@/components/Layouts/GuestLayout'
import { useState } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'
import Head from 'next/head'

const ForgotPassword = () => {
    const [email, setEmail] = useState('')
    const [errors, setErrors] = useState([])
    const [status, setStatus] = useState(null)
    const [loading, setLoading] = useState(false)
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL

    const forgotPassword = async ({ email }) => {
        try {
            setErrors([])
            setStatus(null)
            const response = await axios.post(`${baseUri}/password/email`, {
                email,
            })

            // Check if the response status is success
            if (response?.data.message) {
                toast.success(
                    response.data.message ||
                        'Check your email for the password reset instructions.',
                    {
                        duration: 3000,
                        position: 'top-right',
                    },
                )
            } else {
                toast.error(
                    response.data.message ||
                        'Failed to send reset email. Please try again.',
                    {
                        duration: 3000,
                        position: 'top-right',
                    },
                )
            }
        } catch (error) {
            const message =
                error?.response?.data?.message ||
                'Something went wrong. Please try again.'
            setErrors(error.response?.data?.errors?.email || [])

            toast.error(message, {
                duration: 3000,
                position: 'top-right',
            })
            setStatus({ message, type: 'error' })
        }
    }

    const submitForm = event => {
        event.preventDefault()
        setLoading(true)
        forgotPassword({ email })
            .then(() => setLoading(false))
            .catch(() => setLoading(false))
    }

    return (
        <>
            <Head>
                <title>Forgot Password - Recover Your BuyTiq Account</title>
                <meta property="og:site_name" content="BuyTiq"></meta>
                <meta property="og:type" content="website"></meta>
                <meta
                    property="og:url"
                    content="https://buytiq.com/forgot-password"
                />
                <meta
                    name="google-site-verification"
                    content="WjLWyjryf6y_7lzImaVsvu4CF7xc-qDidzIKD47dmVo"
                />

                <link
                    rel="canonical"
                    href="https://buytiq.com/forgot-password"
                />

                <meta
                    name="description"
                    content="Forgot your password? Reset it quickly and securely to regain access to your BuyTiq account. Follow the simple steps to create a new password and continue managing your online store."></meta>
                <meta
                    name="og:description"
                    content="Forgot your password? Reset it quickly and securely to regain access to your BuyTiq account. Follow the simple steps to create a new password and continue managing your online store."></meta>
                <meta property="og:type" content="article" />
                <meta
                    property="og:title"
                    content="Forgot Password - Recover Your BuyTiq Account
"
                />
                <meta
                    property="og:image"
                    content="assets/img/meta/contact.jpg"
                />
                <meta property="image" content="assets/img/meta/contact.jpg" />
                <meta
                    name="keywords"
                    content="forgot password, reset password, BuyTiq account recovery, password recovery, recover BuyTiq account, password reset, BuyTiq login issues"></meta>
                <link rel="icon" type="image" href="/favicon.png"></link>
            </Head>
            <div className="login-page cpt-6 cpb-7">
                <div className="container">
                    <div className="login-content">
                        <div className="logo-img d-flex align-items-center justify-content-center mb-3">
                            <img src="/assets/img/logo/logo.png" alt="Logo" />
                        </div>
                        <div className="login-wrapper-forget">
                            <h1>Forgot your password?</h1>
                            <p className="login-dis-text">
                                Fear not. We’ll email you instructions to reset
                                your password.
                            </p>

                            {/* Display the status message */}

                            <form onSubmit={submitForm}>
                                <div className="input-fulid-item mt-3">
                                    <label>Forgot Email</label>
                                    <input
                                        id="email"
                                        type="email"
                                        name="email"
                                        value={email}
                                        className="block mt-1 w-full"
                                        onChange={event =>
                                            setEmail(event.target.value)
                                        }
                                        required
                                        autoFocus
                                    />
                                </div>
                                {status && (
                                    <div
                                        className={`text-${
                                            status.type == 'error'
                                                ? 'danger'
                                                : ''
                                        } mb-3`}>
                                        {status.message}
                                    </div>
                                )}

                                <button
                                    type="submit"
                                    className="custom-btn mt-2 mb-3"
                                    disabled={loading}>
                                    {loading ? (
                                        <span>Email Sending...</span>
                                    ) : (
                                        <span>Forgot My Password</span>
                                    )}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

ForgotPassword.layout = GuestLayout

export default ForgotPassword
