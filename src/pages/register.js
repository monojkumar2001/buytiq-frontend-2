import { useState, useEffect } from 'react'
import axios from 'axios'
import { useRouter } from 'next/router'
import GuestLayout from '@/components/Layouts/GuestLayout'
import toast from 'react-hot-toast'
import Link from 'next/link'
import { FaEye, FaEyeSlash } from 'react-icons/fa'
import Head from 'next/head'

const apiUrl = process.env.NEXT_PUBLIC_BACKEND_URL

const Register = () => {
    const router = useRouter()
    const currentPathname = router.pathname
    useEffect(() => {
        const queryRef = router.query.ref
        if (queryRef) {
            setFormData(prev => ({ ...prev, referral_code: queryRef }))
        }
    }, [router.query])

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        password: '',
        referral_code: '',
    })

    const [showPassword, setShowPassword] = useState(false)
    const [message, setMessage] = useState('')
    const [loading, setLoading] = useState(false) // Loading state

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword)
    }

    const handleInputChange = e => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleRegister = async e => {
        e.preventDefault() // Prevent the default form submission behavior
        setLoading(true) // Start loading
        setMessage('') // Clear previous messages
        const { email, name, password, phone, referral_code } = formData

        // Basic email validation
        const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
        if (!emailPattern.test(email)) {
            toast.error('Please enter a valid email address.', {
                position: 'top-right',
                autoClose: 3000,
            })
            setLoading(false)
            return
        }

        // Check if password meets basic criteria
        if (password.length < 6) {
            toast.error('Password must be at least 6 characters long.', {
                position: 'top-right',
                autoClose: 3000,
            })
            setLoading(false)
            return
        }

        try {
            const response = await axios.post(
                `${apiUrl}/api/register`,
                formData,
            )
            setMessage(response.data.message)

            if (response.data.message?.includes('Registration successful')) {
                // Show success toast
                toast.success('Registration successful! Redirecting...', {
                    position: 'top-right',
                    autoClose: 3000,
                })

                setFormData({
                    name: '',
                    email: '',
                    phone: '',
                    password: '',
                    referral_code: '',
                })

                const encodedEmail = encodeURIComponent(email)
                router.push(`/verify-email?email=${encodedEmail}`)
            }
        } catch (error) {
            // Check if error response contains the email error
            if (error.response?.data?.error?.email) {
                toast.error(error.response.data.error.email[0], {
                    position: 'top-right',
                    autoClose: 3000,
                })
            } else {
                toast.error('Something went wrong. Please try again.', {
                    position: 'top-right',
                    autoClose: 3000,
                })
            }
        } finally {
            setLoading(false) // Stop loading
        }
    }
    console.log('Form Data before submission:', formData)
    return (
        <>
            <Head>
                <title>
                    Register - The Ultimate E-Commerce Platform to Launch &
                    Scale Your Online Store
                </title>
                <meta property="og:site_name" content="BuyTiq" />

                <meta
                    name="google-site-verification"
                    content="WjLWyjryf6y_7lzImaVsvu4CF7xc-qDidzIKD47dmVo"
                />
                <script
                    async
                    src="https://www.googletagmanager.com/gtag/js?id=G-PK24EG0DPY"></script>
                <script
                    dangerouslySetInnerHTML={{
                        __html: `
                                  window.dataLayer = window.dataLayer || [];
                                  function gtag(){dataLayer.push(arguments);}
                                  gtag('js', new Date());
                                  gtag('config', 'G-PK24EG0DPY');
                                `,
                    }}
                />

                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://www.buytiq.com" />
                <link rel="canonical" href="https://www.buytiq.com/" />
                <meta
                    name="description"
                    content="Create and scale your online business with BuyTiq. No coding required—set up your store in minutes, customize your brand, and start selling with built-in payment and marketing tools."
                />
                <meta
                    property="og:description"
                    content="Create and scale your online business with BuyTiq. No coding required—set up your store in minutes, customize your brand, and start selling with built-in payment and marketing tools."
                />
                <meta
                    property="og:title"
                    content="BuyTiq - The Ultimate E-Commerce Platform to Launch & Scale Your Online Store"
                />
                <meta property="og:image" content="/assets/img/meta/1.jpg" />
                <meta property="image" content="/assets/img/meta/1.jpg" />
                <meta
                    name="keywords"
                    content="eCommerce platform, online store builder, no-code store, sell online, BuyTiq SaaS, digital business, dropshipping, easy online shop setup, best eCommerce tools, startup eCommerce"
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
                        <h1>Create a new account</h1>
                        <p className="login-dis-text">
                            Already have an account?{' '}
                            <span>
                                <Link href="/login">Login</Link>
                            </span>
                        </p>
                        <div className="login-wrapper">
                            <div className="login-header d-flex align-items-center mb-3">
                                <Link href="/login">
                                    <div
                                        className={`login-list-item ${
                                            currentPathname === '/login'
                                                ? 'active'
                                                : ''
                                        }`}>
                                        <button className="login-btn">
                                            Login
                                        </button>
                                    </div>
                                </Link>
                                <Link href="/register">
                                    <div
                                        className={`login-list-item ${
                                            currentPathname === '/register'
                                                ? 'active'
                                                : ''
                                        }`}>
                                        <button className="login-btn">
                                            Sign Up
                                        </button>
                                    </div>
                                </Link>
                            </div>
                            <form onSubmit={handleRegister}>
                                <div className="input-fulid-item">
                                    <label>
                                        Full Name{' '}
                                        <span className="text-danger">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        name="name"
                                        onChange={handleInputChange}
                                        placeholder="Enter Your Full Name"
                                        required
                                    />
                                </div>
                                <div className="input-fulid-item">
                                    <label>
                                        Email{' '}
                                        <span className="text-danger">*</span>
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        placeholder="Enter Your Email"
                                        required
                                        onChange={handleInputChange}
                                    />
                                </div>
                                <div className="input-fulid-item">
                                    <label>Phone</label>
                                    <input
                                        type="text"
                                        name="phone"
                                        placeholder="Enter Your Phone"
                                        required
                                        onChange={handleInputChange}
                                    />
                                </div>
                                <div className="input-fulid-items">
                                    <label>Password</label>
                                    <div className="input-fulid-item-show">
                                        <input
                                            type={
                                                showPassword
                                                    ? 'text'
                                                    : 'password'
                                            }
                                            name="password"
                                            placeholder="Enter Your Password"
                                            onChange={handleInputChange}
                                            required
                                        />
                                        <div
                                            className="password-toggle"
                                            onClick={togglePasswordVisibility}>
                                            {showPassword ? (
                                                <FaEye />
                                            ) : (
                                                <FaEyeSlash />
                                            )}
                                        </div>
                                    </div>
                                </div>
                                <div className="input-fulid-item-checkbox">
                                    <label>
                                        <input type="checkbox" required />
                                        <p>
                                            {' '}
                                            I agree to the Terms of Service,
                                            General{' '}
                                            <span>
                                                <Link
                                                    target="_blank"
                                                    href="/terms">
                                                    Terms and Conditions
                                                </Link>
                                            </span>{' '}
                                            and{' '}
                                            <span>
                                                <Link
                                                    target="_blank"
                                                    href="/privacy-policy">
                                                    Privacy Policy
                                                </Link>
                                            </span>
                                            .
                                        </p>
                                    </label>
                                </div>
                                <button
                                    type="submit"
                                    className="custom-btn-alt w-100"
                                    disabled={loading}>
                                    {loading ? (
                                        <span>Signing Up...</span>
                                    ) : (
                                        <span>Sign Up</span>
                                    )}
                                </button>
                            </form>
                            {/* {message && <p>{message}</p>} */}
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

Register.layout = GuestLayout

export default Register
