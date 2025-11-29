import React, { useState, useEffect } from 'react'
import DashboardLayout from '@/components/Layouts/DashboardLayout'
import { useAuth } from '@/hooks/auth'
import toast from 'react-hot-toast'
import { fetcher } from '@/lib/fetcher'
import useSWR from 'swr'
import { useRouter } from 'next/router'
import axios from 'axios'
import Head from 'next/head'

function CourierCreate() {
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const { user, isLoading: userLoading } = useAuth({ middleware: 'auth' })
    const router = useRouter()
    const { data, error: businessError } = useSWR(
        `${baseUri}/api/courier`,
        fetcher,
    )

    const [inputField, setInputField] = useState({
        courier_id: '1',
        store_id: '',
        client_id: '',
        client_secret: '',
        username: '',
        password: '',
        grant_type: 'password',
    })

    // To track if form is valid
    const [isFormValid, setIsFormValid] = useState(false)

    // Check if all required fields are filled
    useEffect(() => {
        let isValid = false

        if (inputField.courier_id === 1) {
            const {
                store_id,
                client_id,
                client_secret,
                username,
                password,
                spacial_instruction,
            } = inputField
            isValid =
                store_id &&
                client_id &&
                client_secret &&
                username &&
                password &&
                spacial_instruction
        } else if (inputField.courier_id === 2) {
            const { client_id, client_secret } = inputField
            isValid = client_id && client_secret
        }

        setIsFormValid(isValid)
    }, [
        inputField.courier_id,
        inputField.store_id,
        inputField.client_id,
        inputField.client_secret,
        inputField.username,
        inputField.password,
        inputField.spacial_instruction,
    ])

    const inputsHandler = e => {
        e.persist()
        setInputField({
            ...inputField,
            [e.target.name]: e.target.value,
        })
    }

    const allInfoSubmit = e => {
        e.preventDefault()

        const data = {
            courier_name: inputField.courier_id == 1 ? 'Pathao' : 'SteadFast',
            base_url: inputField.base_url,
            grant_type: inputField.grant_type,
            courier_id: inputField.courier_id,
            store_id: inputField.store_id,
            client_id: inputField.client_id,
            client_secret: inputField.client_secret,
            username: inputField.username,
            password: inputField.password,
            user_id: user?.id,

            client_id: inputField.client_id,
            client_secret: inputField.client_secret,
        }

        axios
            .post(`${baseUri}/api/courier-store`, data, {
                headers: {
                    'Content-Type': 'application/json',
                },
            })
            .then(res => {
                if (res.data.status === 200) {
                    toast.success('Shop Created Successfully!', {
                        duration: 4000,
                        position: 'top-right',
                    })
                    router.push('/settings/courier')
                } else if (res.data.status === 422 && res.data.errors) {
                    const fieldErrors = res.data.errors
                    setErrors(fieldErrors)
                } else {
                    toast.error('Failed to submit the form.', {
                        duration: 4000,
                        position: 'top-right',
                    })
                }
            })
            .catch(error => {
                console.error('An error occurred:', error)
                toast.error('Failed to submit the form.', {
                    duration: 4000,
                    position: 'top-right',
                })
            })
    }

    return (
        <>
            <Head>
                <title>
                    Add New Courier - Integrate Your Preferred Delivery Partner
                    | BuyTiq
                </title>

                <meta
                    name="description"
                    content="Add a new courier service to your BuyTiq store. Set custom delivery rates, service areas, and courier details to streamline your shipping operations."
                />

                <meta
                    name="keywords"
                    content="add courier, custom delivery partner, BuyTiq courier integration, new courier setup, shipping provider, logistics partner, eCommerce delivery, courier management"
                />

                <meta
                    property="og:title"
                    content="Add New Courier - Integrate Your Preferred Delivery Partner | BuyTiq"
                />
                <meta
                    property="og:description"
                    content="Easily integrate your preferred courier with BuyTiq. Define rates, areas, and logistics info for seamless delivery management."
                />
                <meta
                    property="og:url"
                    content="https://www.buytiq.com/settings/courier/create"
                />
                <meta property="og:type" content="website" />
                <meta property="og:site_name" content="BuyTiq" />
                <meta property="og:image" content="/assets/img/meta/1.jpg" />
                <meta property="image" content="/assets/img/meta/1.jpg" />

                <link
                    rel="canonical"
                    href="https://www.buytiq.com/settings/courier/create"
                />
                <meta name="robots" content="index, follow" />
                <link rel="icon" type="image/png" href="/favicon.png" />
            </Head>

            <div className="dashboard-content-wrapper">
                <div className="create-shop-wrapper">
                    <h2 className="dasbhoard-header-title ">
                        Add Your Courier
                    </h2>
                    <div className="row">
                        <div className="col-md-12">
                            <div className="row">
                                <div className="col-md-12">
                                    <form onSubmit={allInfoSubmit}>
                                        <div className="form-input-wrapper">
                                            <div className="courier-wrapper-header">
                                                <div className="row">
                                                    {data &&
                                                        data.map(
                                                            (
                                                                courier,
                                                                index,
                                                            ) => (
                                                                <div
                                                                    className="col-md-6 col-6"
                                                                    key={index}>
                                                                    <div className="form-input-item">
                                                                        <label
                                                                            htmlFor={`courier_id${index}`}
                                                                            className={`courier-label ${
                                                                                inputField.courier_id ===
                                                                                courier.id
                                                                                    ? 'active'
                                                                                    : ''
                                                                            } `}
                                                                            onClick={() =>
                                                                                setInputField(
                                                                                    {
                                                                                        ...inputField,
                                                                                        courier_id:
                                                                                            courier.id,
                                                                                    },
                                                                                )
                                                                            }>
                                                                            <img
                                                                                src={`${baseUri}/${courier.image}`}
                                                                                alt="image not found"
                                                                                width={
                                                                                    100
                                                                                }
                                                                            />
                                                                        </label>
                                                                        <input
                                                                            type="radio"
                                                                            name="courier_id"
                                                                            id={`courier_id${index}`}
                                                                            value={
                                                                                courier.id
                                                                            }
                                                                            style={{
                                                                                display:
                                                                                    'none',
                                                                            }}
                                                                            checked={
                                                                                inputField.courier_id ===
                                                                                courier.id
                                                                            }
                                                                            readOnly
                                                                        />
                                                                    </div>
                                                                </div>
                                                            ),
                                                        )}
                                                </div>
                                            </div>

                                            {inputField.courier_id == 1 ? (
                                                <>
                                                    <div className="form-input-header">
                                                        <h2>
                                                            Setup Your Pathao
                                                        </h2>
                                                    </div>
                                                    <div className="form-input-body">
                                                        <div className="row">
                                                            <div className="col-md-6">
                                                                <div className="form-input-item">
                                                                    <label htmlFor="store_id">
                                                                        Store ID{' '}
                                                                        <span className="text-danger">
                                                                            *
                                                                        </span>
                                                                    </label>
                                                                    <input
                                                                        type="text"
                                                                        name="store_id"
                                                                        id="store_id"
                                                                        onChange={
                                                                            inputsHandler
                                                                        }
                                                                        value={
                                                                            inputField.store_id
                                                                        }
                                                                        placeholder="Enter Your Store ID"
                                                                        required
                                                                    />
                                                                </div>
                                                            </div>
                                                            <div className="col-md-6">
                                                                <div className="form-input-item">
                                                                    <label htmlFor="client_id">
                                                                        Client
                                                                        ID{' '}
                                                                        <span className="text-danger">
                                                                            *
                                                                        </span>
                                                                    </label>
                                                                    <input
                                                                        type="text"
                                                                        name="client_id"
                                                                        id="client_id"
                                                                        placeholder="Enter Your Client ID"
                                                                        onChange={
                                                                            inputsHandler
                                                                        }
                                                                        required
                                                                    />
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="row">
                                                            <div className="col-md-6">
                                                                <div className="form-input-item">
                                                                    <label htmlFor="client_secret">
                                                                        Client
                                                                        Secret{' '}
                                                                        <span className="text-danger">
                                                                            *
                                                                        </span>
                                                                    </label>
                                                                    <input
                                                                        type="text"
                                                                        placeholder="Enter your Client Secret"
                                                                        name="client_secret"
                                                                        onChange={
                                                                            inputsHandler
                                                                        }
                                                                        required
                                                                    />
                                                                </div>
                                                            </div>
                                                            <div className="col-md-6">
                                                                <div className="form-input-item">
                                                                    <label htmlFor="username">
                                                                        Username{' '}
                                                                        <span className="text-danger">
                                                                            *
                                                                        </span>
                                                                    </label>
                                                                    <input
                                                                        type="text"
                                                                        placeholder="Username/Email"
                                                                        id="username"
                                                                        name="username"
                                                                        onChange={
                                                                            inputsHandler
                                                                        }
                                                                        required
                                                                    />
                                                                </div>
                                                            </div>
                                                            <div className="col-md-6">
                                                                <div className="form-input-item">
                                                                    <label htmlFor="password">
                                                                        Password{' '}
                                                                        <span className="text-danger">
                                                                            *
                                                                        </span>
                                                                    </label>
                                                                    <input
                                                                        type="text"
                                                                        placeholder="Password"
                                                                        id="password"
                                                                        name="password"
                                                                        onChange={
                                                                            inputsHandler
                                                                        }
                                                                        required
                                                                    />
                                                                </div>
                                                            </div>
                                                            <div className="col-md-6">
                                                                <div className="form-input-item">
                                                                    <label htmlFor="spacial_instruction">
                                                                        Spacial
                                                                        Instruction{' '}
                                                                        <span className="text-danger">
                                                                            *
                                                                        </span>
                                                                    </label>
                                                                    <input
                                                                        type="text"
                                                                        placeholder="Spacial Instruction"
                                                                        id="spacial_instruction"
                                                                        name="spacial_instruction"
                                                                        onChange={
                                                                            inputsHandler
                                                                        }
                                                                        required
                                                                    />
                                                                </div>
                                                            </div>
                                                        </div>

                                                        <div className="d-flex align-items-center justify-content-center">
                                                            <button
                                                                type="submit"
                                                                className="custom-btn-alt mt-2"
                                                                disabled={
                                                                    !isFormValid
                                                                } // Disable button if form is invalid
                                                            >
                                                                Create Courier
                                                            </button>
                                                        </div>
                                                    </div>
                                                </>
                                            ) : (
                                                ''
                                            )}

                                            {inputField.courier_id == 2 ? (
                                                <>
                                                    <div className="form-input-header">
                                                        <h2>
                                                            Setup Your SteadFast
                                                        </h2>
                                                    </div>
                                                    <div className="form-input-body">
                                                        <div className="row">
                                                            <div className="col-md-6">
                                                                <div className="form-input-item">
                                                                    <label htmlFor="client_id">
                                                                        Api Key{' '}
                                                                        <span className="text-danger">
                                                                            *
                                                                        </span>
                                                                    </label>
                                                                    <input
                                                                        type="text"
                                                                        name="client_id"
                                                                        id="client_id"
                                                                        onChange={
                                                                            inputsHandler
                                                                        }
                                                                        value={
                                                                            inputField.client_id
                                                                        }
                                                                        placeholder="Enter Your Api Key"
                                                                        required
                                                                    />
                                                                </div>
                                                            </div>
                                                            <div className="col-md-6">
                                                                <div className="form-input-item">
                                                                    <label htmlFor="client_secret">
                                                                        Secret
                                                                        Key{' '}
                                                                        <span className="text-danger">
                                                                            *
                                                                        </span>
                                                                    </label>
                                                                    <input
                                                                        type="text"
                                                                        name="client_secret"
                                                                        id="client_secret"
                                                                        placeholder="Enter Your Secret Key"
                                                                        onChange={
                                                                            inputsHandler
                                                                        }
                                                                        required
                                                                    />
                                                                </div>
                                                            </div>
                                                        </div>

                                                        <div className="d-flex align-items-center justify-content-center">
                                                            <button
                                                                type="submit"
                                                                className="custom-btn-alt mt-2"
                                                                disabled={
                                                                    !isFormValid
                                                                } // Disable button if form is invalid
                                                            >
                                                                Create Courier
                                                            </button>
                                                        </div>
                                                    </div>
                                                </>
                                            ) : (
                                                ''
                                            )}
                                        </div>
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

CourierCreate.layout = DashboardLayout

export default CourierCreate
