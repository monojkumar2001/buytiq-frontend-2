import React, { useState } from 'react'
import toast from 'react-hot-toast'
import axios from '@/lib/axios'

const GtmFacebookPixel = ({ gtmFacebookPixel = {} }) => {
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const [loading, setLoading] = useState(false) // Loading state

    const [inputField, setInputField] = useState({
        gtm_id: gtmFacebookPixel.gtm_id || '',
        pixel_id: gtmFacebookPixel.facebook_pixel_id || '',
        pixel_token_id: gtmFacebookPixel.facebook_pixel_access_token || '',
        pixel_event_id: gtmFacebookPixel.facebook_pixel_event || '',
    })

    const [errors, setErrors] = useState({})

    const inputsHandler = e => {
        setInputField({
            ...inputField,
            [e.target.name]: e.target.value,
        })
    }

    const allInfoSubmit = async e => {
        e.preventDefault()
        setErrors({}) // Reset errors
        setLoading(true) // Start loading

        try {
            const formData = new FormData()

            // Add fields to the FormData, even if they are empty
            formData.append('gtm_id', inputField.gtm_id || '')
            formData.append('facebook_pixel_id', inputField.pixel_id || '')
            formData.append(
                'facebook_pixel_access_token',
                inputField.pixel_token_id || '',
            )
            formData.append(
                'facebook_pixel_event',
                inputField.pixel_event_id || '',
            )

            if (!gtmFacebookPixel.id) {
                throw new Error('GTM Facebook Pixel ID is missing.')
            }

            const response = await axios.post(
                `${baseUri}/api/update-shop/${gtmFacebookPixel.id}`,
                formData,
            )

            if (response.data.status === 200) {
                toast.success('Form submitted successfully!', {
                    duration: 4000,
                    position: 'top-right',
                })
            } else if (response.data.status === 422) {
                setErrors(response.data.errors) // Set validation errors
            } else {
                toast.error('Failed to submit the form.', {
                    duration: 4000,
                    position: 'top-right',
                })
            }
        } catch (error) {
            console.error('An error occurred:', error)
            setErrors({ form: 'An error occurred. Please try again.' })
            toast.error('An error occurred. Please try again.', {
                duration: 4000,
                position: 'top-right',
            })
        } finally {
            setLoading(false) // Stop loading
        }
    }

    return (
        <div className="row mt-4">
            <div className="col-md-12">
                <form onSubmit={allInfoSubmit}>
                    <div className="form-input-wrapper">
                        <div className="form-input-header">
                            <h2>GTM and Facebook Pixel</h2>
                        </div>
                        <div className="form-input-body">
                            <h4 className="free-domain-facebook-text">
                                To setup GTM or Facebook Pixel, please setup
                                your shop domain first.
                            </h4>

                            {/* Display errors if any */}
                            {errors.form && (
                                <div className="alert alert-danger">
                                    {errors.form}
                                </div>
                            )}

                            <div className="facebook-pixel-item">
                                <h4>Setup Google Tag Manager</h4>
                                <div className="row">
                                    <div className="col-md-12">
                                        <div className="form-input-item">
                                            <label htmlFor="gtm_id">
                                                GTM ID
                                            </label>
                                            <input
                                                type="text"
                                                name="gtm_id"
                                                id="gtm_id"
                                                placeholder="GTM ID"
                                                value={inputField.gtm_id}
                                                onChange={inputsHandler}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="facebook-pixel-item">
                                <h4>
                                    Setup Facebook Conversion API and Pixel ID
                                </h4>
                                <div className="row">
                                    <div className="col-md-12">
                                        <div className="form-input-item">
                                            <label htmlFor="pixel_id">
                                                Pixel ID
                                            </label>
                                            <input
                                                type="text"
                                                name="pixel_id"
                                                id="pixel_id"
                                                placeholder="Pixel ID"
                                                value={inputField.pixel_id}
                                                onChange={inputsHandler}
                                            />
                                        </div>
                                    </div>
                                    <div className="col-md-12">
                                        <div className="form-input-item">
                                            <label htmlFor="pixel_token_id">
                                                Pixel Access Token
                                            </label>
                                            <input
                                                type="text"
                                                name="pixel_token_id"
                                                id="pixel_token_id"
                                                placeholder="Pixel Access Token"
                                                value={
                                                    inputField.pixel_token_id
                                                }
                                                onChange={inputsHandler}
                                            />
                                        </div>
                                    </div>
                                    <div className="col-md-12">
                                        <div className="form-input-item">
                                            <label htmlFor="pixel_event_id">
                                                Pixel Test Event Id
                                                <small>
                                                    (Just to test. Clear after
                                                    testing is done)
                                                </small>
                                            </label>
                                            <input
                                                type="text"
                                                name="pixel_event_id"
                                                id="pixel_event_id"
                                                placeholder="Pixel Test Event Id"
                                                value={
                                                    inputField.pixel_event_id
                                                }
                                                onChange={inputsHandler}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="custom-btn-alt"
                                disabled={loading}>
                                {loading ? 'Updating...' : 'Update'}
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default GtmFacebookPixel
