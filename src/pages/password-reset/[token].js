import GuestLayout from '@/components/Layouts/GuestLayout'
import { useAuth } from '@/hooks/auth'
import { useState } from 'react'
import { useRouter } from 'next/router'
import Head from 'next/head'

export async function getServerSideProps(context) {
    const { token } = context.params
    return {
        props: { token },
    }
}

const PasswordReset = ({ token }) => {
    const router = useRouter()
    const { resetPassword } = useAuth({ middleware: 'guest' })

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [passwordConfirmation, setPasswordConfirmation] = useState('')
    const [errors, setErrors] = useState([])
    const [status, setStatus] = useState(null)

    const submitForm = async event => {
        event.preventDefault()

        // Clear previous errors
        setErrors([])
        setStatus(null)

        // Ensure passwords match
        if (password !== passwordConfirmation) {
            setErrors(['Passwords do not match'])
            return
        }

        try {
            // Call the resetPassword function with necessary data
            await resetPassword({
                email,
                password,
                password_confirmation: passwordConfirmation,
                token, // Include token in the resetPassword call
                setErrors,
                setStatus,
            })

            // Redirect to login page upon success
            router.push('/login')
        } catch (error) {
            // Log the error in case of failure and display it
            console.error('Password reset failed:', error)
            setErrors([
                error?.response?.data?.message || 'Something went wrong',
            ])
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
                    content="https://www.buytiq.com/password-reset"
                />
                <link
                    rel="canonical"
                    href="https://www.buytiq.com/password-reset"
                />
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
                        <div className="logo-img d-flex align-items-center justify-content-center mb-3 ">
                            <img src="/assets/img/logo/logo.png" alt="" />
                        </div>
                        <h1>Reset Your Password</h1>
                        <form onSubmit={submitForm} className="space-y-4">
                            {status && (
                                <div className="text-green-600">{status}</div>
                            )}
                            {errors.length > 0 && (
                                <div className="text-red-600">
                                    {errors.map((error, index) => (
                                        <p key={index}>{error}</p>
                                    ))}
                                </div>
                            )}

                            <div className="input-fulid-item">
                                <label>Email</label>
                                <input
                                    name="email"
                                    placeholder="Enter Your Email"
                                    type="email"
                                    value={email}
                                    onChange={event =>
                                        setEmail(event.target.value)
                                    }
                                    className="block mt-1 w-full"
                                    required
                                    autoFocus
                                />
                            </div>

                            <div className="input-fulid-item">
                                <label htmlFor="password">New Password</label>
                                <input
                                    id="password"
                                    type="password"
                                    value={password}
                                    className="block mt-1 w-full"
                                    onChange={event =>
                                        setPassword(event.target.value)
                                    }
                                    required
                                />
                            </div>

                            <div className="input-fulid-item">
                                <label htmlFor="passwordConfirmation">
                                    Confirm Password
                                </label>
                                <input
                                    id="passwordConfirmation"
                                    type="password"
                                    value={passwordConfirmation}
                                    className="block mt-1 w-full"
                                    onChange={event =>
                                        setPasswordConfirmation(
                                            event.target.value,
                                        )
                                    }
                                    required
                                />
                            </div>

                            <div className="flex items-center justify-end mt-4">
                                <button
                                    type="submit"
                                    className="custom-btn-alt w-100">
                                    Reset Password
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </>
    )
}
PasswordReset.layout = GuestLayout

export default PasswordReset
