import React, { useEffect, useState } from 'react'
import DashboardLayout from '@/components/Layouts/DashboardLayout'
import { LuImagePlus } from 'react-icons/lu'
import { useAuth } from '@/hooks/auth'
import axios from '@/lib/axios'
import Loading from '@/components/Popup/Loading'
import toast from 'react-hot-toast'
import Head from 'next/head'
const UserProfilePage = () => {
    const apiUrl = process.env.NEXT_PUBLIC_BACKEND_URL

    const { user, loading, error } = useAuth({ middleware: 'auth' })
    const [selectedFile, setSelectedFile] = useState(null)
    const [previewImage, setPreviewImage] = useState(null) // Add this line
    const [ipAddress, setIpAddress] = useState(null)
    const [userLocation, setUserLocation] = useState(null)

    useEffect(() => {
        // Get user's IP address
        fetch('https://api64.ipify.org?format=json')
            .then(response => response.json())
            .then(data => {
                setIpAddress(data.ip)

                // Get user's approximate location based on IP (using a free API)
                fetch(`https://ipapi.co/${data.ip}/json/`)
                    .then(response => response.json())
                    .then(locationData => {
                        setUserLocation({
                            city: locationData.city,
                            region: locationData.region,
                            country: locationData.country_name,
                            latitude: locationData.latitude,
                            longitude: locationData.longitude,
                        })
                    })
                    .catch(error => {
                        console.error('Error fetching location data:', error)
                    })
            })
            .catch(error => {
                console.error('Error fetching IP address:', error)
            })
    }, [])

    const [inputData, setInputData] = useState({
        name: '',
        address: '',
        phone: '',
        about: '',
    })

    useEffect(() => {
        if (user) {
            setInputData({
                name: user.name || '',
                address: user.address || '',
                phone: user.phone || '',
                about: user.about || '',
            })
        }
    }, [user])

    const handleFileChange = event => {
        const file = event.target.files[0]
        setSelectedFile(file)

        const imageUrl = URL.createObjectURL(file)
        setPreviewImage(imageUrl)
    }

    const handleUpload = () => {
        if (selectedFile) {
            console.log('Uploading file:', selectedFile)
        }
    }

    const inputsHandler = e => {
        e.persist()
        setInputData({
            ...inputData,
            [e.target.name]: e.target.value,
        })
    }

    const handleSubmit = async event => {
        event.preventDefault()

        const formData = new FormData()
        formData.append('name', inputData.name)
        formData.append('address', inputData.address)
        formData.append('phone', inputData.phone)
        formData.append('about', inputData.about)
        formData.append('city', userLocation.city)
        formData.append('Region', userLocation.region)
        formData.append('country', userLocation.country)
        formData.append('ip', ipAddress)

        if (selectedFile) {
            formData.append('image', selectedFile)
        }

        try {
            const response = await axios.post(
                `${apiUrl}/api/update/user/${user?.id}`,
                formData,
            )
            toast.success('Your Profile update successfully!', {
                duration: 4000,
                position: 'top-right',
            })
        } catch (error) {
            toast.error(
                'Maybe You did not fill all the required fields. Please check again and fill all the required fields (*).',
                {
                    duration: 4000,
                    position: 'top-right',
                },
            )
        } finally {
            setSelectedFile(null)
        }
    }

    if (loading) {
        return <h1 className="loading_data">Loading data</h1>
    }

    if (error) {
        console.error('Error fetching user data:', error)
        return <p>Error loading user data.</p>
    }

    if (!user) {
        return <Loading />
    }

    return (
        <>
            <Head>
                <title>
                    User Profile - View and Edit Your BuyTiq Account Information
                </title>
                <meta property="og:site_name" content="BuyTiq" />
                <meta
                    name="google-site-verification"
                    content="WjLWyjryf6y_7lzImaVsvu4CF7xc-qDidzIKD47dmVo"
                />
                <meta property="og:type" content="website" />
                <meta
                    property="og:url"
                    content="https://www.buytiq.com/profile"
                />
                <link rel="canonical" href="https://www.buytiq.com/profile" />
                <meta
                    name="description"
                    content="View and manage your BuyTiq account information. Edit personal details, update contact information, and customize your profile settings directly from your dashboard."
                />
                <meta
                    property="og:description"
                    content="View and manage your BuyTiq account information. Edit personal details, update contact information, and customize your profile settings directly from your dashboard."
                />
                <meta
                    property="og:title"
                    content=" User Profile - View and Edit Your BuyTiq Account Information"
                />
                <meta property="og:image" content="/assets/img/meta/1.jpg" />
                <meta property="image" content="/assets/img/meta/1.jpg" />
                <meta
                    name="keywords"
                    content="user profile, BuyTiq account, manage profile, update account info, profile settings, edit profile, account settings, BuyTiq user, update personal details"
                />
                <meta name="robots" content="index, follow" />
                <link rel="icon" type="image/png" href="/favicon.png" />
            </Head>
            <div className="dashboard-content-wrapper">
                <div className="row mx-auto w-100 d-flex align-items-center justify-content-center">
                    <div className="col-md-10">
                        <form onSubmit={handleSubmit}>
                            <div className="user-profile-wrapper">
                                <div className="upload-btn-wrapper-img upload-btn-wrapper">
                                    <h4>Profile Picture</h4>

                                    <div className="user-img-items mb-3">
                                        <img
                                            src={
                                                previewImage
                                                    ? previewImage
                                                    : user && user.image
                                                        ? `${apiUrl}/${user.image}`
                                                        : '/assets/images/dashboard/profile.jpg'
                                            }
                                            alt="Profile"
                                            style={{
                                                maxWidth: '100%',
                                                height: 'auto',
                                            }}
                                        />
                                    </div>

                                    <button
                                        className="upload-btn"
                                        onClick={handleUpload}>
                                        Upload Image
                                    </button>
                                    <input
                                        type="file"
                                        name="image"
                                        onChange={handleFileChange}
                                    />
                                </div>

                                <div className="user-profile-content-wrapper mt-3">
                                    <h3>Your Account</h3>
                                    <div className="form-input-item">
                                        <label htmlFor="name">Your Name</label>
                                        <input
                                            type="text"
                                            name="name"
                                            id="name"
                                            placeholder="Enter Your Name"
                                            onChange={inputsHandler}
                                            value={inputData.name}
                                            required
                                        />
                                    </div>
                                    <div className="form-input-item">
                                        <label htmlFor="email">
                                            Your Email
                                        </label>
                                        <input
                                            type="email"
                                            name="email"
                                            id="email"
                                            value={user && user.email}
                                            placeholder="Enter Your Email"
                                            disabled
                                        />
                                    </div>
                                    <div className="form-input-item">
                                        <label htmlFor="address">
                                            Your Address
                                        </label>
                                        <input
                                            type="text"
                                            name="address"
                                            id="address"
                                            onChange={inputsHandler}
                                            value={inputData.address}
                                            placeholder="Enter Your Address"
                                            required
                                        />
                                    </div>
                                    <div className="form-input-item">
                                        <label htmlFor="phone">
                                            Your Number
                                        </label>
                                        <input
                                            type="number"
                                            name="phone"
                                            id="phone"
                                            onChange={inputsHandler}
                                            value={inputData.phone}
                                            placeholder="Enter Your Number"
                                            required
                                        />
                                    </div>
                                    <div className="form-input-item">
                                        <label htmlFor="about">
                                            Your Details
                                        </label>
                                        <textarea
                                            name="about"
                                            id="about"
                                            onChange={inputsHandler}
                                            value={inputData.about}
                                            cols="30"
                                            rows="5"
                                            placeholder="Enter Your Details"></textarea>
                                    </div>

                                    <div className="mt-5">
                                        <button
                                            type="submit"
                                            className="custom-btn-alt w-100">
                                            Update Profile
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </>
    )
}

UserProfilePage.layout = DashboardLayout

export default UserProfilePage
