import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import { FaEye, FaEyeSlash } from 'react-icons/fa'
import Link from 'next/link'
import GuestLayout from '@/components/Layouts/GuestLayout'
import { useAuth } from '@/hooks/auth'
import axios from 'axios'
import toast from 'react-hot-toast'
import Head from 'next/head'

const Login = () => {
    const { fetchCsrfToken, user, isAuthenticated } = useAuth({
        middleware: 'guest',
        redirectIfAuthenticated: '/dashboard',
    })

    const router = useRouter()

    const currentPathname = router.pathname

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [errors, setErrors] = useState([])
    const [status, setStatus] = useState(null)
    const [showPassword, setShowPassword] = useState(false)
    const [isLoading, setIsLoading] = useState(false) // Add loading state
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword)
    }

    const submitForm = async event => {
        event.preventDefault()

        setIsLoading(true) // Start loading when form is submitted

        await fetchCsrfToken() // Fetch CSRF token before submitting login data

        setErrors([])
        setStatus(null)

        try {
            const response = await axios.post(
                `${baseUri}/api/login`,
                { email, password },
                { withCredentials: true },
            )

            const { redirect, token, email: userEmail } = response.data

            // Save token and user info in localStorage
            localStorage.setItem('token', token)
            localStorage.setItem('user', JSON.stringify(response.data.user))
            if (redirect === '/verify-email') {
                const encodedEmail = encodeURIComponent(email)
                // setStatus('Your account is not verified. Redirecting to verification page...')
                toast.error(
                    'Your account is not verified. Redirecting to verification page...',
                    {
                        duration: 3000,
                        position: 'top-right',
                    },
                )
                router.push(`/verify-email?email=${encodedEmail}`)
            } else {
                router.push(redirect)
            }
        } catch (error) {
            if (error.response?.status === 422) {
                // setErrors(error.response.data.errors);
                toast.error(error.response.data.errors, {
                    duration: 3000,
                    position: 'top-right',
                })

                // Show error messages using toast
                if (error.response.data.errors.email) {
                    toast.error('Email not found or incorrect.', {
                        duration: 3000,
                        position: 'top-right',
                    })
                }
                if (error.response.data.errors.password) {
                    toast.error('Credential does not match.', {
                        duration: 3000,
                        position: 'top-right',
                    })
                }
            } else if (error.response?.status === 401) {
                toast.error('Invalid credentials. Please try again!', {
                    duration: 3000,
                    position: 'top-right',
                })
            } else if (error.response?.status === 403) {
                toast.error(
                    'Email not verified. Please check your email to verify!',
                    {
                        duration: 3000,
                        position: 'top-right',
                    },
                )
            } else {
                toast.error('Login failed. Please try again.', {
                    duration: 3000,
                    position: 'top-right',
                })
            }
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <>
            <Head>
                <title>
                    Login - Access Your BuyTiq Account and Manage Your Online
                    Store
                </title>
                <meta property="og:site_name" content="BuyTiq" />
                <meta
                    name="google-site-verification"
                    content="WjLWyjryf6y_7lzImaVsvu4CF7xc-qDidzIKD47dmVo"
                />
                <meta property="og:type" content="website" />
                <meta
                    property="og:url"
                    content="https://www.buytiq.com/dashboard"
                />
                <link rel="canonical" href="https://www.buytiq.com/dashboard" />
                <meta
                    name="description"
                    content="Log in to your BuyTiq account to manage your online store. Access your dashboard, track sales, and optimize your eCommerce business effortlessly."
                />
                <meta
                    property="og:description"
                    content="Log in to your BuyTiq account to manage your online store. Access your dashboard, track sales, and optimize your eCommerce business effortlessly."
                />
                <meta
                    property="og:title"
                    content=" Login - Access Your BuyTiq Account and Manage Your Online Store"
                />
                <meta property="og:image" content="/assets/img/meta/1.jpg" />
                <meta property="image" content="/assets/img/meta/1.jpg" />
                <meta
                    name="keywords"
                    content="BuyTiq login, eCommerce account, online store login, manage eCommerce, BuyTiq dashboard, seller login, eCommerce platform login"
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
                        <h1>Login your account</h1>
                        <p className="login-dis-text">
                            Don’t have an account?{' '}
                            <span>
                                <Link href="/register">Sign Up</Link>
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
                            <form onSubmit={submitForm}>
                                <div className="input-fulid-item">
                                    <label>Email</label>
                                    <input
                                        name="email"
                                        placeholder="Enter Your Email"
                                        type="email"
                                        value={email}
                                        onChange={e => setEmail(e.target.value)}
                                        className="block mt-1 w-full"
                                        required
                                        autoFocus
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
                                            value={password}
                                            onChange={e =>
                                                setPassword(e.target.value)
                                            }
                                            className="block mt-1 w-full"
                                            required
                                            autoComplete="current-password"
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
                                    <Link href="/forgot-password">
                                        Forget Password?
                                    </Link>
                                </div>
                                {/* <div className="input-fulid-item-checkbox">
                                    <label>
                                        <input
                                            id="remember_me"
                                            type="checkbox"
                                            name="remember"
                                            required
                                        />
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
                                </div> */}

                                <button
                                    type="submit"
                                    className="custom-btn-alt w-100"
                                    disabled={isLoading}>
                                    <span>
                                        {isLoading ? 'Logging in...' : 'Login'}
                                    </span>
                                    {/* {isLoading && (
                                    <div className="loading-spinner">
                                        <div className="spinner-border text-primary" role="status"></div>
                                    </div>
                                )} */}
                                </button>

                                {/* {errors.length > 0 && (
                                <div className="error-message">
                                    {errors.map((error, index) => (
                                        <p key={index}>{error}</p>
                                    ))}
                                </div>
                            )}

                            {status && <p>{status}</p>} */}
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

Login.layout = GuestLayout

export default Login
