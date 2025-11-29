import React, { useState } from 'react'
import toast from 'react-hot-toast'
import axios from '@/lib/axios'

const ChatSupport = ({ ChatSupport = {} }) => {
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const [loading, setLoading] = useState(false) // Loading state
    const [errors, setErrors] = useState({}) // Error state

    const [inputField, setInputField] = useState({
        whatsapp_num: ChatSupport.live_chat_whatsapp || '',
        whatsapp_chat: ChatSupport.whatsapp_chat || '1',
    })

    const inputsHandler = e => {
        setInputField({
            ...inputField,
            [e.target.name]: e.target.value,
        })
    }

    const allInfoSubmit = async e => {
        e.preventDefault()
        setLoading(true) // Start loading
        setErrors({}) // Reset previous errors

        // Validate WhatsApp number format
        const whatsappRegex = /^\+8801[3-9][0-9]{8}$/
        if (!whatsappRegex.test(inputField.whatsapp_num)) {
            setErrors({ whatsapp_num: 'Invalid WhatsApp number format!' })
            toast.error(
                'Invalid WhatsApp number format! Example: +8801*********',
                {
                    duration: 4000,
                    position: 'top-right',
                },
            )
            setLoading(false)
            return
        }

        try {
            const formData = new FormData()
            formData.append('live_chat_whatsapp', inputField.whatsapp_num)
            formData.append('whatsapp_chat', inputField.whatsapp_chat)

            const response = await axios.post(
                `${baseUri}/api/update-shop/${ChatSupport.id}`,
                formData,
            )

            if (response.data.status === 200) {
                toast.success('Chat Support Updated Successfully!', {
                    duration: 4000,
                    position: 'top-right',
                })
            } else if (response.data.status === 422 && response.data.errors) {
                setErrors(response.data.errors) // Store validation errors
            } else {
                toast.error('Failed to update Chat Support.', {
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
                            <h2>Chat Support</h2>
                        </div>
                        <div className="form-input-body">
                            <div className="free-domain-items">
                                <div className={`free-domain-item active`}>
                                    WhatsApp
                                </div>
                            </div>
                            <div className="free-domain-content-wrapper">
                                <div className="col-md-12">
                                    <div className="form-input-item">
                                        <label htmlFor="whatsapp_num">
                                            WhatsApp number (Ex: +8801*********)
                                        </label>
                                        <input
                                            type="text"
                                            name="whatsapp_num"
                                            id="whatsapp_num"
                                            placeholder="+8801*********"
                                            required
                                            value={inputField.whatsapp_num}
                                            onChange={inputsHandler}
                                        />
                                        {errors.whatsapp_num && (
                                            <p className="phone-number-text">
                                                {errors.whatsapp_num}
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {errors.form && (
                                <p className="phone-number-text">
                                    {errors.form}
                                </p>
                            )}

                            <button
                                type="submit"
                                className="custom-btn-alt"
                                disabled={loading}>
                                {loading
                                    ? 'Chat Updating...'
                                    : 'Update Chat Support Info'}
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default ChatSupport
