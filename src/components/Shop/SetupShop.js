import React, { useState } from 'react'
import toast from 'react-hot-toast'
import axios from '@/lib/axios'
import Link from 'next/link'

const SetupShop = () => {
    return (
        <div className="row mt-4">
            <div className="col-md-12">
                <div className="form-input-wrapper">
                    <div className="form-input-header">
                        <h2>Setup Shop Pages</h2>
                    </div>
                    <div className="form-input-body">
                        <ul className="shop-page-setting">
                            <li>1. About Us</li>
                            <li>2. Privacy Policy</li>
                            <li>3. Terms and Conditions</li>
                            <li>4. Return and Cancellation Policy</li>
                        </ul>
                        <Link href={'/manage-shop/setup-shop-pages'}>
                            <a className="custom-btn-alt mt-3">Setup Shop Pages</a>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default SetupShop
