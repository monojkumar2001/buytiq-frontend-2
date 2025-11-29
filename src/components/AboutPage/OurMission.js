import React from 'react'
import Styles from '../../style/pages/AboutPage/AboutPage.module.css'
const OurMission = () => {
    return (
        <>
            <section className="our-mission cpt-6">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-6">
                            <div className={Styles.our_mission_item}>
                                <h2>Our Vision</h2>
                                <p>
                                    To empower entrepreneurs and businesses to
                                    thrive in the digital age by providing an
                                    all-in-one e-commerce solution that enables
                                    growth, simplifies operations, and maximizes
                                    sales.
                                </p>
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <div className={Styles.our_mission_item}>
                                <h2>Our Promise</h2>
                                <p>
                                    At BuyTiq, we are committed to providing a
                                    platform that is reliable, user-friendly,
                                    and constantly evolving to meet the needs of
                                    our customers. We are here to help you
                                    succeed in the world of e-commerce!
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default OurMission
