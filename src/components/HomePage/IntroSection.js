import Link from 'next/link'
import React, { useEffect, useState } from 'react'
import { Typewriter } from 'react-simple-typewriter'
const IntroSection = () => {
    const [textIndex, setTextIndex] = useState(0)
    const textArray = ['Dream it', 'Build it', 'Own it']

    useEffect(() => {
        const interval = setInterval(() => {
            setTextIndex(prevIndex => (prevIndex + 1) % textArray.length)
        }, 2000) // Change every 2 seconds
        return () => clearInterval(interval) // Cleanup interval on component unmount
    }, [])

    return (
        <>
            <section id="home" className="intro-section">
                <div className="container intro-section-wrapper">
                    <div className="intro-content">
                        <h1>
                            <span>
                                Your Dream Business is now in Your Hands!
                            </span>{' '}
                            <div className="type-text-item">
                                <Typewriter
                                    words={[
                                        'One-Click Store Setup',
                                        'Customizable Themes',
                                        'Facebook Pixel',
                                        'Seamless Payments',
                                        'Mobile Responsive',
                                        '24/7 Support',
                                    ]}
                                    loop={true}
                                    cursor
                                    // cursorStyle="_"
                                    typeSpeed={100}
                                    deleteSpeed={60}
                                    delaySpeed={1500}
                                />
                            </div>
                        </h1>
                        <p>
                            The easiest way to launch, grow, and manage your
                            e-commerce business – no coding required!
                        </p>
                        <div className="custom-btn mt-3">
                            <Link href={'/login'}>
                                <span> Get Started for Free</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default IntroSection
