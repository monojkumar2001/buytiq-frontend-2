import React, { useState } from 'react'
import Head from 'next/head'
import DashboardLayout from '@/components/Layouts/DashboardLayout'

const OrderSettingPage = () => {
    const [settings, setSettings] = useState({
        enableOrderNote: false,
        enableEmailShow: false,
        deliveryOptions: {
            regular: false,
            specific: false,
        },
    })
    const handleCheckboxChange = e => {
        const { name, checked } = e.target
        setSettings(prev => ({
            ...prev,
            [name]: checked,
        }))
    }

    return (
        <>
            <Head>
                <title>Advance Delivery Payment - BuyTiq</title>
            </Head>

            <div className="dashboard-content-wrapper">
                <div className="subscription-plan-wrapper">
                    <div className="category-header d-flex align-items-center justify-content-between gap-3">
                        <h3 className="dashboard-header-title">
                            Order Setting
                        </h3>
                    </div>
                    <div className="row">
                        <div className="col-md-12 col-lg-12">
                            <div className="form-input-wrapper">
                                <div className="form-input-header">
                                    <h2>Order Setting</h2>
                                </div>
                                <div className="form-input-body">
                                    <form action="">
                                        <div className="form-input-item">
                                            <label>Enable Order Note</label>
                                            <div className="form-input-select">
                                                <input
                                                    className="input-checkbox"
                                                    type="checkbox"
                                                    id="enableOrderNote"
                                                    name="enableOrderNote"
                                                    checked={
                                                        settings.enableOrderNote
                                                    }
                                                    onChange={
                                                        handleCheckboxChange
                                                    }
                                                />
                                                <label htmlFor="enableOrderNote">
                                                    Enable Order Note?
                                                </label>
                                            </div>
                                        </div>
                                        <div className="form-input-item">
                                            <label>Enable Email Show</label>
                                            <div className="form-input-select">
                                                <input
                                                    className="input-checkbox"
                                                    type="checkbox"
                                                    id="enableEmailShow"
                                                    name="enableEmailShow"
                                                    checked={
                                                        settings.enableEmailShow
                                                    }
                                                    onChange={
                                                        handleCheckboxChange
                                                    }
                                                />
                                                <label htmlFor="enableEmailShow">
                                                    Enable Email Show?
                                                </label>
                                            </div>
                                        </div>

                                        {/* <div className="form-input-item">
                                            <label>Delivery Option Type</label>
                                            <div>
                                                <div className="form-input-select">
                                                    <input
                                                        className="input-radio"
                                                        type="radio"
                                                        id="regular"
                                                        name="deliveryOption"
                                                        value="regular"
                                                        checked={
                                                            settings.deliveryOption ===
                                                            'regular'
                                                        }
                                                        onChange={e =>
                                                            setSettings(
                                                                prev => ({
                                                                    ...prev,
                                                                    deliveryOption:
                                                                        e.target
                                                                            .value,
                                                                }),
                                                            )
                                                        }
                                                    />
                                                    <label htmlFor="regular">
                                                        Regular Delivery
                                                    </label>
                                                </div>

                                                <div className="form-input-select">
                                                    <input
                                                        className="input-radio"
                                                        type="radio"
                                                        id="specific"
                                                        name="deliveryOption"
                                                        value="specific"
                                                        checked={
                                                            settings.deliveryOption ===
                                                            'specific'
                                                        }
                                                        onChange={e =>
                                                            setSettings(
                                                                prev => ({
                                                                    ...prev,
                                                                    deliveryOption:
                                                                        e.target
                                                                            .value,
                                                                }),
                                                            )
                                                        }
                                                    />
                                                    <label htmlFor="specific">
                                                        Specific Delivery
                                                    </label>
                                                </div>
                                            </div>
                                        </div> */}

                                        <button
                                            type="submit"
                                            className="custom-btn-alt mt-3">
                                            Save Changes
                                        </button>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

OrderSettingPage.layout = DashboardLayout
export default OrderSettingPage
