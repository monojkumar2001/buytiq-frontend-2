import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import DashboardLayout from '@/components/Layouts/DashboardLayout'
import { IoMdAdd } from 'react-icons/io'
import { useShop } from '@/hooks/ShopContext'
import dynamic from 'next/dynamic'
import 'react-quill/dist/quill.snow.css'
import { useAuth } from '@/hooks/auth'
import axios from '@/lib/axios'
import { useRouter } from 'next/router'
import Head from 'next/head'
import Select from 'react-select'
import useSWR from 'swr'
import BlogImage from '@/components/Blog/BlogImage'
import { LuImagePlus } from 'react-icons/lu'
import { IoCloseSharp } from 'react-icons/io5'
const ReactQuill = dynamic(() => import('react-quill'), { ssr: false })

const fetcher = url => fetch(url).then(res => res.json())
const CreateBlogPage = () => {
    const { shop } = useShop()
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const { user } = useAuth({ middleware: 'auth' })
    const router = useRouter()
    const [preview, setPreview] = useState('')
    const [isBlogStatus, setIsBlogStatus] = useState(true)
    const [errors, setErrors] = useState({})
    const [loading, setLoading] = useState(false)
    const [selectedFile, setSelectedFile] = useState(null)
    const [progress, setProgress] = useState(0)
    // State for variants
    const modules = {
        toolbar: [
            [{ header: '1' }, { header: '2' }, { font: [] }],
            [{ list: 'ordered' }, { list: 'bullet' }],
            [{ align: [] }],
            ['bold', 'italic', 'underline'],
            ['link', 'image', 'video'],
            [{ color: [] }, { background: [] }],
            ['blockquote', 'code-block'],
        ],
    }
    const inputsHandler = e => {
        setInputField(prev => ({
            ...prev,
            [e.target.name]: e.target.value,
        }))
    }
    const handleImageChange = e => {
        const file = e.target.files[0]
        if (file) {
            setSelectedFile(file)
            setPreview(URL.createObjectURL(file))
            setErrors(prev => ({ ...prev, image: null }))
        }
    }

    const handleSelectChange = selectedOption => {
        setInputField(prev => ({
            ...prev,
            category_id: selectedOption ? selectedOption.value : '',
        }))
    }

    const handleEditorChange = value => {
        setInputField(prev => ({
            ...prev,
            description: value,
        }))
    }
    const { data: categoryData } = useSWR(
        () => (user?.id ? `${baseUri}/api/all-categories/${user.id}` : null),
        fetcher,
    )
    const categoryOptions = categoryData?.categories?.map(category => ({
        value: category.id,
        label: category.name,
    }))

    const onCategoryChange = selectedOption => {
        handleSelectChange(selectedOption)
    }
    // State for all form fields
    const [inputField, setInputField] = useState({
        user_id: user?.id || '',
        shop_id: shop?.id || '',
        meta_title: '',
        meta_keywords: '',
        meta_description: '',
        category_id: '',
        title: '',
        description: '',
        status: isBlogStatus,
    })

    useEffect(() => {
        setInputField(prev => ({
            ...prev,
            user_id: user?.id || '',
            shop_id: shop?.id || '',
            status: isBlogStatus,
        }))
    }, [user, shop, isBlogStatus])
    const handleProductStatus = () => {
        setIsBlogStatus(prevStatus => !prevStatus)
    }
    const allInfoSubmit = async e => {
        e.preventDefault()
        setErrors({})
        setLoading(true)
        setProgress(0)

        const requiredFields = [
            'user_id',
            'shop_id',
            'title',
            'category_id',
            'description',
        ]

        for (const field of requiredFields) {
            if (!inputField[field]) {
                toast.error(`Please fill the ${field} field.`, {
                    duration: 4000,
                    position: 'top-right',
                })
                setLoading(false)
                return
            }
        }

        const formData = new FormData()
        for (const key in inputField) {
            formData.append(key, inputField[key] || '')
        }

        if (selectedFile) {
            formData.append('image', selectedFile)
        }
        axios
            .post(`${baseUri}/api/blog-create`, formData, {
                headers: { 'Content-Type': 'multipart/form-data' },
                onUploadProgress: progressEvent => {
                    const percentCompleted = Math.round(
                        (progressEvent.loaded * 100) / progressEvent.total,
                    )
                    setProgress(percentCompleted)
                },
            })
            .then(res => {
                setLoading(false)
                setProgress(0)
                if (res.data && res.data.status === 200) {
                    toast.success('Blog added successfully!', {
                        duration: 4000,
                        position: 'top-right',
                    })
                    router.push('/blog')
                } else if (
                    res.data &&
                    res.data.status === 422 &&
                    res.data.errors
                ) {
                    toast.error('Please fix the validation errors.', {
                        duration: 4000,
                        position: 'top-right',
                    })
                } else {
                    toast.error('Failed to add the Blog.', {
                        duration: 4000,
                        position: 'top-right',
                    })
                }
            })
            .catch(err => {
                setLoading(false)
                setProgress(0)
                console.log(err.response?.data)
                toast.error('Failed to add the Blog.', {
                    duration: 4000,
                    position: 'top-right',
                })
            })
    }

    if (!shop || !user) return <p>Loading...</p>

    return (
        <>
            <Head>
                <title>
                    Create a Blog Post – Share Your Insights on BuyTiq
                </title>
                <meta
                    name="description"
                    content="Create a new blog post for your BuyTiq store. Share product updates, eCommerce tips, or brand stories to engage your audience and boost your online visibility."
                />
                <meta
                    name="keywords"
                    content="create blog, write blog post, BuyTiq blog, eCommerce blogging, online store blog, content marketing, blog editor, digital content creation"
                />

                <meta
                    property="og:title"
                    content="Create a Blog Post – Share Your Insights on BuyTiq"
                />
                <meta
                    property="og:description"
                    content="Start writing engaging blog posts for your BuyTiq store. Connect with customers and boost your content strategy."
                />
                <meta
                    property="og:url"
                    content="https://www.buytiq.com/blog/create"
                />
                <meta property="og:type" content="website" />
                <meta property="og:site_name" content="BuyTiq" />
                <meta property="og:image" content="/assets/img/meta/1.jpg" />
                <meta property="image" content="/assets/img/meta/1.jpg" />

                <link
                    rel="canonical"
                    href="https://www.buytiq.com/blog/create"
                />
                <meta name="robots" content="index, follow" />
                <link rel="icon" type="image/png" href="/favicon.png" />
            </Head>

            <div className="dashboard-content-wrapper">
                <form onSubmit={allInfoSubmit}>
                    <h2 className="dasbhoard-header-title pb-3">
                        Add New Blog
                    </h2>
                    <div className="row new-product-reverce-mobile">
                        <div className="col-md-8">
                            <div className="form-input-wrapper">
                                <div className="form-input-header d-flex align-items-center justify-content-between gap-3">
                                    <h2>New Blog </h2>
                                </div>
                                <div className="form-input-body">
                                    <div className="row">
                                        <div className="col-md-12">
                                            <div className="form-input-item">
                                                <label htmlFor="title">
                                                    Title{' '}
                                                    <span className="text-danger">
                                                        *
                                                    </span>
                                                </label>
                                                <input
                                                    type="text"
                                                    name="title"
                                                    id="title"
                                                    placeholder="Blog Title"
                                                    value={inputField.title}
                                                    onChange={inputsHandler}
                                                />
                                                {errors.title && (
                                                    <p className="phone-number-text">
                                                        {errors.title}
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                        <div className="col-md-12">
                                            <div className="form-input-item">
                                                <label htmlFor="">
                                                    Category{' '}
                                                    <span className="text-danger">
                                                        *
                                                    </span>
                                                </label>
                                                <Select
                                                    classNamePrefix="custom-select"
                                                    options={categoryOptions}
                                                    placeholder="Select Category"
                                                    isClearable={true}
                                                    required
                                                    value={categoryOptions?.find(
                                                        option =>
                                                            option.value ==
                                                            inputField.category_id,
                                                    )}
                                                    onChange={onCategoryChange}
                                                />
                                                {errors.category_id && (
                                                    <p className="phone-number-text">
                                                        {errors.category_id}
                                                    </p>
                                                )}
                                            </div>
                                        </div>

                                        <div className="col-md-12">
                                            <div className="form-input-item">
                                                <label htmlFor="description">
                                                    Description{' '}
                                                    <span className="text-danger">
                                                        *
                                                    </span>
                                                </label>
                                                <ReactQuill
                                                    name="description"
                                                    id="description"
                                                    value={
                                                        inputField.description
                                                    }
                                                    onChange={
                                                        handleEditorChange
                                                    }
                                                    modules={modules}
                                                />
                                                {errors.description && (
                                                    <p className="phone-number-text">
                                                        {errors.description}
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                        <div className="col-md-12">
                                            <div className="form-input-item">
                                                <label htmlFor="meta_title">
                                                    Meta Title{' '}
                                                </label>
                                                <input
                                                    type="text"
                                                    name="meta_title"
                                                    id="meta_title"
                                                    placeholder="Meta Title"
                                                    value={
                                                        inputField.meta_title
                                                    }
                                                    onChange={inputsHandler}
                                                />
                                                {errors.meta_title && (
                                                    <p className="phone-number-text">
                                                        {errors.meta_title}
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                        <div className="col-md-12">
                                            <div className="form-input-item">
                                                <label htmlFor="meta_keywords">
                                                    Meta Keyword
                                                </label>
                                                <input
                                                    type="text"
                                                    name="meta_keywords"
                                                    id="meta_keywords"
                                                    placeholder="Meta Title"
                                                    value={
                                                        inputField.meta_keywords
                                                    }
                                                    onChange={inputsHandler}
                                                />
                                            </div>
                                        </div>

                                        <div className="col-md-12">
                                            <div className="form-input-item">
                                                <label htmlFor="meta_description">
                                                    Meta Description{' '}
                                                </label>
                                                <textarea
                                                    type="text"
                                                    name="meta_description"
                                                    id="meta_description"
                                                    placeholder="Meta Description"
                                                    cols="30"
                                                    value={
                                                        inputField.meta_description
                                                    }
                                                    onChange={inputsHandler}
                                                    rows="4"></textarea>

                                                {errors.meta_description && (
                                                    <p className="phone-number-text">
                                                        {
                                                            errors.meta_description
                                                        }
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-md-12">
                                        <div className="d-flex align-items-center justify-content-between">
                                            <h3 className="product_shop_title pb-0">
                                                Blog Status
                                            </h3>
                                            <div className="d-flex align-items-center gap-2">
                                                <span className="status-label">
                                                    {isBlogStatus
                                                        ? '[Active]'
                                                        : '[Inactive]'}
                                                </span>
                                                <label>
                                                    <input
                                                        type="checkbox"
                                                        className="toggle-checkbox"
                                                        checked={isBlogStatus}
                                                        onChange={
                                                            handleProductStatus
                                                        }
                                                    />
                                                    <span className="toggle"></span>
                                                </label>
                                            </div>
                                        </div>
                                    </div>
                                    {user?.status == 2 ? (
                                        ''
                                    ) : (
                                        <button
                                            type="submit"
                                            className="custom-btn-alt mt-4 "
                                            disabled={loading}>
                                            <span>
                                                <IoMdAdd />
                                            </span>
                                            {loading
                                                ? ` Creating Blog... ${progress}%`
                                                : ' Add Blog'}
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                        {/* <BlogImage images={images} setImages={setImages} /> */}
                        <div className="col-md-4 new-product-reverce">
                            <div className="form-input-wrapper h-auto">
                                <div className="form-input-header">
                                    <h2>Blog Images</h2>
                                </div>
                                <div className="form-input-body">
                                    <div className="row">
                                        <div className="col-md-12">
                                            <div className="form-input-item mt-4">
                                                <div className="product-upload-img">
                                                    <div className="upload-btn-wrapper">
                                                        <button className="upload-btn">
                                                            <span>
                                                                <LuImagePlus />
                                                            </span>
                                                            Upload Image
                                                        </button>
                                                        <input
                                                            type="file"
                                                            name="image"
                                                            accept="image/png, image/jpg, image/jpeg, image/svg+xml, image/webp"
                                                            onChange={
                                                                handleImageChange
                                                            }
                                                        />
                                                    </div>

                                                    {preview && (
                                                        <div className="uploaded-image-container">
                                                            <div className="uploaded-image-container-img">
                                                                <img
                                                                    src={
                                                                        preview
                                                                    }
                                                                    alt="Selected Product"
                                                                />
                                                            </div>
                                                            <button
                                                                onClick={() =>
                                                                    setPreview(
                                                                        '',
                                                                    )
                                                                }
                                                                className="uploaded-image-remove">
                                                                <IoCloseSharp />
                                                            </button>
                                                        </div>
                                                    )}
                                                </div>
                                                {errors.image && (
                                                    <small className="text-danger text-start">
                                                        {errors.image[0]}
                                                    </small>
                                                )}
                                                <small>
                                                    N.B: Recommended Image size
                                                    is 1200 x 700 pixels.
                                                </small>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </>
    )
}

CreateBlogPage.layout = DashboardLayout
export default CreateBlogPage
