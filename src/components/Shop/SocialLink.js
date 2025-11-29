import React, { useState } from 'react'
import toast from 'react-hot-toast'
import { useAuth } from '@/hooks/auth'
import axios from '@/lib/axios'
function SocialLink({ socialLink = {} }) {
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const [loading, setLoading] = useState(false) // Loading state

    const [inputField, setInputField] = useState({
        facebook: socialLink.facebook || '',
        instagram: socialLink.instagram || '',
        linkedin: socialLink.linkedin || '',
        youtube: socialLink.youtube || '',
        tiktok: socialLink.tiktok || '',
        telegram: socialLink.telegram || '',
        discord: socialLink.discord || '',
        whatsapp: socialLink.whatsapp || '',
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

        try {
            const formData = new FormData()
            formData.append('facebook', inputField.facebook || '')
            formData.append('instagram', inputField.instagram || '')
            formData.append('linkedin', inputField.linkedin || '')
            formData.append('youtube', inputField.youtube || '')
            formData.append('tiktok', inputField.tiktok || '')
            formData.append('telegram', inputField.telegram || '')
            formData.append('discord', inputField.discord || '')
            formData.append('whatsapp', inputField.whatsapp || '')

            const response = await axios.post(
                `${baseUri}/api/update-shop/${socialLink.id}`,
                formData,
            )

            if (response.data.status === 200) {
                toast.success('Social Media Links Updated Successfully!', {
                    duration: 4000,
                    position: 'top-right',
                })
            } else {
                toast.error('Failed to submit the form.', {
                    duration: 4000,
                    position: 'top-right',
                })
            }
        } catch (error) {
            console.error('An error occurred:', error)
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
                            <h2>Social Links</h2>
                        </div>
                        <div className="form-input-body">
                            <div className="row">
                                <div className="col-md-12">
                                    <div className="form-input-item">
                                        <label htmlFor="facebook">
                                            Facebook
                                        </label>
                                        <input
                                            type="text"
                                            name="facebook"
                                            id="facebook"
                                            placeholder="https://www.facebook.com/myshop"
                                            value={inputField.facebook}
                                            onChange={inputsHandler}
                                        />
                                    </div>
                                </div>
                                <div className="col-md-12">
                                    <div className="form-input-item">
                                        <label htmlFor="instagram">
                                            Instagram
                                        </label>
                                        <input
                                            type="text"
                                            name="instagram"
                                            id="instagram"
                                            placeholder="https://www.instagram.com/myshop"
                                            value={inputField.instagram}
                                            onChange={inputsHandler}
                                        />
                                    </div>
                                </div>
                                <div className="col-md-12">
                                    <div className="form-input-item">
                                        <label htmlFor="linkedin">
                                            Linkedin
                                        </label>
                                        <input
                                            type="text"
                                            name="linkedin"
                                            id="linkedin"
                                            placeholder="https://www.linkedin.com/myshop"
                                            value={inputField.linkedin}
                                            onChange={inputsHandler}
                                        />
                                    </div>
                                </div>
                                <div className="col-md-12">
                                    <div className="form-input-item">
                                        <label htmlFor="instagram">
                                            Youtube
                                        </label>
                                        <input
                                            type="text"
                                            name="youtube"
                                            id="youtube"
                                            placeholder="https://www.youtube.com/myshop"
                                            value={inputField.youtube}
                                            onChange={inputsHandler}
                                        />
                                    </div>
                                </div>
                                <div className="col-md-12">
                                    <div className="form-input-item">
                                        <label htmlFor="tiktok">Tiktok</label>
                                        <input
                                            type="text"
                                            name="tiktok"
                                            id="tiktok"
                                            placeholder="https://www.tiktok.com/myshop"
                                            value={inputField.tiktok}
                                            onChange={inputsHandler}
                                        />
                                    </div>
                                </div>
                                <div className="col-md-12">
                                    <div className="form-input-item">
                                        <label htmlFor="Discord">Discord</label>
                                        <input
                                            type="text"
                                            name="discord"
                                            id="discord"
                                            placeholder="https://www.discord.com/myshop"
                                            value={inputField.discord}
                                            onChange={inputsHandler}
                                        />
                                    </div>
                                </div>
                                <div className="col-md-12">
                                    <div className="form-input-item">
                                        <label htmlFor="telegram">
                                            Telegram
                                        </label>
                                        <input
                                            type="text"
                                            name="telegram"
                                            id="telegram"
                                            placeholder="https://www.telegram.com/myshop"
                                            value={inputField.telegram}
                                            onChange={inputsHandler}
                                        />
                                    </div>
                                </div>
                                <div className="col-md-12">
                                    <div className="form-input-item">
                                        <label htmlFor="whatsapp">
                                            WhatsApp
                                        </label>
                                        <input
                                            type="text"
                                            name="whatsapp"
                                            id="whatsapp"
                                            placeholder="https://www.whatsapp.com/myshop"
                                            value={inputField.whatsapp}
                                            onChange={inputsHandler}
                                        />
                                    </div>
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="custom-btn-alt"
                                disabled={loading}>
                                {loading
                                    ? 'Social Link Updating...'
                                    : ' Update Social Links'}
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default SocialLink
