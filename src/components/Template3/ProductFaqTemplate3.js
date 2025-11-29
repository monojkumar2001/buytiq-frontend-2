import React, { useState } from 'react'

const ProductFaqTemplate3 = () => {
    const [openIndex, setOpenIndex] = useState(null)

    const faqs = [
        {
            question: 'Can Smartwatch Work Without Phone?',
            answer:
                'Yes, some smartwatches can function independently with built-in SIM or Wi-Fi support.',
        },
        {
            question: 'What Are The Features Of A Smart Watch?',
            answer:
                'Smartwatches offer fitness tracking, notifications, GPS, and many more features.',
        },
        {
            question: 'Does A Smartwatch Need A SIM Card?',
            answer:
                'Not all smartwatches require a SIM card. Some work via Bluetooth with a smartphone.',
        },
        {
            question: 'What Is The Value Of Business Consulting?',
            answer:
                'Business consulting helps improve strategy, efficiency, and overall growth.',
        },
    ]

    const toggleFAQ = index => {
        setOpenIndex(openIndex === index ? null : index)
    }

    return (
        <section className="faq-template-3">
            <div className="container">
                <div className="row">
                    <div className="col-lg-7">
                        <div className="faq-template-3-content">
                            <h4>Inspiration Faqs. Client Guide!</h4>
                            <h2>Have questions? We've got answers.</h2>
                            <div className="faq-template-3-lists">
                                {faqs.map((faq, index) => (
                                    <div
                                        key={index}
                                        className="faq-item"
                                        onClick={() => toggleFAQ(index)}>
                                        <div className="faq-question">
                                            <h5>{faq.question}</h5>
                                            <span>
                                                {openIndex === index
                                                    ? '-'
                                                    : '+'}
                                            </span>
                                        </div>
                                        {openIndex === index && (
                                            <p className="faq-answer">
                                                {faq.answer}
                                            </p>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-5">
                        <div className="faq-template-3-img">
                            <img
                                src="/assets/template/girl-watch.png"
                                alt="FAQ Illustration"
                                className="img-fluid"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default ProductFaqTemplate3
