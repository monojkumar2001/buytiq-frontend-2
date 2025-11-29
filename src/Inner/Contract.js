import React, { Component, useRef, useEffect, useState } from 'react'
import axios from 'axios'

import { useRouter } from 'next/router'
import toast from 'react-hot-toast'
import Styles from '../style/pages/ContactPage/ContactPage.module.css'
import { MdLocalPhone, MdLocationOn, MdMail } from 'react-icons/md'
// import Styles from "../../style/pages/ContactPage/ContactPage.module.css";

function Contract() {
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
    })

    const handleChange = e => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const isValidEmail = email => {
        const tempEmailRegex = /@(tempmail|mailinator|guerrillamail|dispostable|10minutemail|yopmail)\./i
        return (
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) &&
            !tempEmailRegex.test(email)
        )
    }

    const isValidPhone = phone => {
        return /^\d{11}$/.test(phone) // শুধুমাত্র ১১ ডিজিটের নাম্বার গ্রহন করবে
    }
    const handleSubmit = async e => {
        e.preventDefault()

        // Validation
        if (!isValidEmail(formData.email)) {
            toast.error('Invalid or temporary email not allowed!', {
                duration: 4000,
                position: 'top-right',
            })
            return
        }

        if (!isValidPhone(formData.phone)) {
            toast.error(' Please enter a valid phone number.', {
                duration: 4000,
                position: 'top-right',
            })
            return
        }

        try {
            const response = await axios.post(
                `${baseUri}/api/admin-contact`, // Ensure baseUri is correct
                formData, // Send form data without shop_id
                {
                    headers: {
                        'Content-Type': 'application/json',
                    },
                },
            )

            if (response.status === 200) {
                toast.success('Message sent successfully!', {
                    duration: 4000,
                    position: 'top-right',
                })
                setFormData({
                    name: '',
                    email: '',
                    phone: '',
                    subject: '',
                    message: '',
                })
            } else {
                toast.error(
                    response.data.message || 'Failed to send message.',
                    {
                        duration: 4000,
                        position: 'top-right',
                    },
                )
            }
        } catch (error) {
            toast.error(error.response?.data?.message || 'An error occurred.', {
                duration: 4000,
                position: 'top-right',
            })
        }
    }

    return (
        <>
            <section
                className={`${Styles.contact_area} cpb-6`}
                data-aos="fade-up"
                data-aos-duration="1500">
                <div className={Styles.yellow_filter}></div>
                <div className={Styles.blue_filter}></div>
                <div className="container">
                    <div className={`${Styles.section_title} cpb-7`}>
                        <h2 className={Styles.sec_title}>CONNECT WITH US</h2>
                        <p className="sec-des mt-3">
                            We’d love to hear from you! Our team is here to
                            assist you with any inquiries, collaborations, or
                            support requests. Whether you have questions about
                            our services or need expert guidance, we’re just a
                            message away.
                        </p>
                    </div>

                    <div className="row">
                        <div className="col-lg-6">
                            <div className="contact-us-touch ">
                                <h2>Get in Touch</h2>
                                <div className="dynamic-contact-info mt-4 ">
                                    <ul>
                                        <li>
                                            <div className="footer-icons">
                                                <span>
                                                    <MdLocationOn />
                                                </span>
                                            </div>
                                            <div className="dynamic-contact-address-text">
                                                <p>Location</p>
                                                <span>
                                                    Mohammadpur, Dhaka,
                                                    Bangladesh
                                                </span>
                                            </div>
                                        </li>
                                        <li>
                                            <div className="footer-icons">
                                                <span>
                                                    <MdLocalPhone />
                                                </span>
                                            </div>
                                            <div className="dynamic-contact-address-text">
                                                <p>Phone</p>
                                                <a href={`tel:+8801744-220807`}>
                                                    +8801744-220807
                                                </a>
                                            </div>
                                        </li>
                                        <li>
                                            <div className="footer-icons">
                                                <MdMail />
                                            </div>
                                            <div className="dynamic-contact-address-text">
                                                <p>Email</p>
                                                <a
                                                    href={`mailto:buytiq1@gmail.com`}>
                                                    buytiq1@gmail.com
                                                </a>
                                            </div>
                                        </li>
                                    </ul>
                                </div>
                                <div className="mt-5">
                                    <iframe
                                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14606.067940184505!2d90.34947031420218!3d23.764597896921593!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755c09f9ba3d447%3A0x1babce9f1c6c95a3!2sMohammadpur%2C%20Dhaka!5e0!3m2!1sen!2sbd!4v1741115306708!5m2!1sen!2sbd"
                                        className="contact-us-map-area"
                                        allowfullscreen=""
                                        loading="lazy"
                                        referrerpolicy="no-referrer-when-downgrade"></iframe>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <div className={Styles.request_form}>
                                <form onSubmit={handleSubmit}>
                                    <input
                                        type="hidden"
                                        onChange={handleChange}
                                        value={formData.do_not_fill}
                                        name="do_not_fill"
                                        placeholder="do_not_fill"
                                    />

                                    <div className={Styles.form_group_2}>
                                        <div
                                            className={Styles.input_group_item}>
                                            <label
                                                className={Styles.input_label}
                                                htmlFor="name">
                                                Your Name
                                            </label>
                                            <div className={Styles.input_label}>
                                                <input
                                                    type="text"
                                                    onChange={handleChange}
                                                    value={formData.name}
                                                    name="name"
                                                    className={
                                                        Styles.form_control
                                                    }
                                                    placeholder="Enter your name"
                                                />
                                            </div>
                                            {/* <small style={{ color: 'red' }}>
                                                {formData.error_log.name}
                                            </small> */}
                                        </div>
                                        <div
                                            className={Styles.input_group_item}>
                                            <label
                                                className={Styles.input_label}
                                                htmlFor="name">
                                                Your E-mail
                                            </label>
                                            <div className={Styles.input_label}>
                                                <input
                                                    type="email"
                                                    onChange={handleChange}
                                                    value={formData.email}
                                                    name="email"
                                                    className={
                                                        Styles.form_control
                                                    }
                                                    placeholder="Enter your email"
                                                />
                                            </div>
                                            {/* <small style={{ color: 'red' }}>
                                                {formData.error_log.email}
                                            </small> */}
                                        </div>
                                    </div>

                                    <div className={Styles.form_group_2}>
                                        <div
                                            className={Styles.input_group_item}>
                                            <label
                                                className={Styles.input_label}
                                                htmlFor="phone-number">
                                                Phone Number
                                            </label>
                                            <div className={Styles.input_label}>
                                                <input
                                                    type="tel"
                                                    onChange={handleChange}
                                                    value={formData.phone}
                                                    name="phone"
                                                    placeholder="+8801XXXXXXXXX"
                                                    className={`${Styles.form_control} with-select`}
                                                />
                                            </div>

                                            {/* <small style={{ color: 'red' }}>
                                                {formData.error_log.phone}
                                            </small> */}
                                        </div>
                                        <div
                                            className={Styles.input_group_item}>
                                            <label
                                                className={Styles.input_label}
                                                htmlFor="subject">
                                                Subject
                                            </label>
                                            <div className={Styles.input_label}>
                                                <input
                                                    type="text"
                                                    onChange={handleChange}
                                                    value={formData.subject}
                                                    name="subject"
                                                    placeholder="Subject"
                                                    className={`${Styles.form_control} with-select`}
                                                />
                                            </div>
                                            {/* <small style={{ color: 'red' }}>
                                                {formData.error_log.subject}
                                            </small> */}
                                        </div>
                                    </div>

                                    <div
                                        className="form-group "
                                        style={{ marginBottom: '20px' }}>
                                        <div
                                            className={Styles.input_group_item}>
                                            <label
                                                className={Styles.input_label}
                                                htmlFor="message">
                                                Message
                                            </label>
                                            <div className={Styles.input_label}>
                                                <textarea
                                                    onChange={handleChange}
                                                    value={formData.message}
                                                    name="message"
                                                    placeholder="Message"
                                                    className={
                                                        Styles.form_control
                                                    }
                                                    cols="30"
                                                    rows="7"></textarea>
                                            </div>
                                            {/* <small style={{ color: 'red' }}>
                                                {formData.error_log.message}
                                            </small> */}
                                        </div>
                                    </div>
                                    {/* localjost */}
                                    {/* <ReCAPTCHA
                    sitekey="6LeZXu4kAAAAAGFzu6tlXEQpi68T1C5xX-m_HKAn"
                    onChange={onChangeRecapcha} ref={captchaRef}
                  /> */}
                                    {/* live server */}

                                    <div className="form-group mt-3">
                                        <button
                                            className="custom-btn"
                                            type="submit">
                                            <span> Send Message</span>
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Contract
