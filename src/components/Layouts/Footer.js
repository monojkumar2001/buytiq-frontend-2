import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import Styles from '../../style/section/Footer.module.css'
import { IoMdSend } from 'react-icons/io'
import { MdLocationOn, MdMail, MdLocalPhone } from 'react-icons/md'
import {
    FaDiscord,
    FaFacebook,
    FaInstagram,
    FaLinkedin,
    FaTelegram,
    FaTiktok,
    FaTwitter,
    FaWhatsapp,
    FaYoutube,
} from 'react-icons/fa'
function Footer() {
    return (
        <>
            <section className="dynamic-footer main-footer cpt-7">
                <div className="container">
                    <div className="row">
                        <div className="col-md-3">
                            <div className="dynamic-footer-item-1 dynamic-footer-item">
                                <Link href={'/'}>
                                    <div className="footer-logo">
                                        <img
                                            src="/assets/images/dashboard/logo.svg"
                                            alt=""
                                        />
                                    </div>
                                </Link>
                                <h4>Subscribe</h4>
                                <form action="">
                                    <div className="footer-input">
                                        <label htmlFor="">
                                            Get 10% off your first order
                                        </label>
                                        <div className="footer-email-item">
                                            <input
                                                type="text"
                                                placeholder="Enter your email"
                                            />
                                            <button>
                                                <IoMdSend />
                                            </button>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                        <div className="col-md-3">
                            <div className="dynamic-footer-item">
                                <h4>Support</h4>
                                <ul>
                                    <li>
                                        <span className="footer-icon">
                                            <MdLocationOn />
                                        </span>
                                        <span>
                                            Mohammadpur 1207, Dhaka, Bangladesh
                                        </span>
                                    </li>
                                    <li>
                                        <span className="footer-icon">
                                            <MdLocalPhone />
                                        </span>
                                        <a href="tel:+8801744-220807">
                                            +8801744-220807
                                        </a>
                                    </li>
                                    <li>
                                        <span className="footer-icon">
                                            <MdMail />
                                        </span>
                                        <a href="mailto:buytiq1@gmail.com">
                                            buytiq1@gmail.com
                                        </a>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="col-md-3">
                            <div className="dynamic-footer-item ">
                                <h4>Quick Link</h4>
                                <ul>
                                    <li>
                                        <Link href={`/about`}>About Us</Link>
                                    </li>
                                    <li>
                                        <Link href={`/privacy-policy`}>
                                            Privacy Policy
                                        </Link>
                                    </li>
                                    <li>
                                        <Link href={`/terms`}>
                                            Terms And Conditions
                                        </Link>
                                    </li>
                                    <li>
                                        <Link href={`/refund-policy`}>
                                            Refund Policy
                                        </Link>
                                    </li>
                                    <li>
                                        <Link href={`/contact`}>
                                            Contact Us
                                        </Link>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="col-md-3">
                            <div className="dynamic-footer-item">
                                <h4>FolLow Us</h4>
                                <ul>
                                    <li className="dynamic-social-item">
                                        <a
                                            href={
                                                'https://www.facebook.com/buytiq'
                                            }
                                            target="_blank"
                                            rel="noopener noreferrer">
                                            <span className="footer-icon">
                                                <FaFacebook />
                                            </span>
                                            <span>Facebook</span>
                                        </a>
                                    </li>

                                    <li className="dynamic-social-item">
                                        <a
                                            href="https://www.instagram.com/buytiq_official"
                                            target="_blank"
                                            rel="noopener noreferrer">
                                            <span className="footer-icon">
                                                <FaInstagram />
                                            </span>
                                            <span>Instagram</span>
                                        </a>
                                    </li>
                                    <li className="dynamic-social-item">
                                        <a
                                            href="https://www.linkedin.com/company/buytiq"
                                            target="_blank"
                                            rel="noopener noreferrer">
                                            <span className="footer-icon">
                                                <FaLinkedin />
                                            </span>
                                            <span>Linkedin</span>
                                        </a>
                                    </li>
                                    <li className="dynamic-social-item">
                                        <a
                                            href="https://www.youtube.com/@BuyTiq"
                                            target="_blank"
                                            rel="noopener noreferrer">
                                            <span className="footer-icon">
                                                <FaYoutube />
                                            </span>
                                            <span>YouTube</span>
                                        </a>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                    <div className="dynamic-copy-text">
                        <p>Copyright © 2025 BuyTiq ltd. All rights reserved.</p>
                    </div>
                </div>
            </section>
        </>
    )
}
export default Footer
