import React, { useEffect, useState } from 'react'
import Select from 'react-select'
import dynamic from 'next/dynamic'
import { IoMdAdd } from 'react-icons/io'
import { fetcher } from '@/lib/fetcher'
import useSWR from 'swr'
import { useAuth } from '@/hooks/auth'
import { useShop } from '@/hooks/ShopContext'
import { IoClose } from 'react-icons/io5'
import SelectSubCategory from '@/components/AllModel/SelectSubCategory'
import 'react-quill/dist/quill.snow.css'

const ReactQuill = dynamic(() => import('react-quill'), { ssr: false })

function ProductInfo({
    inputField,
    setInputField,
    inputsHandler,
    handleSelectChange,
    handleSelectBrandChange,
    handleEditorChange,
    productColor,
    setProductColor,
    productSize,
    setProductSize,
    errors, // Added errors prop
}) {
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const { user } = useAuth({ middleware: 'auth' })
    const { shop } = useShop()

    // Fetch categories
    const { data: categoryData } = useSWR(
        () => (user?.id ? `${baseUri}/api/all-categories/${user.id}` : null),
        fetcher,
    )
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
    const categoryOptions = categoryData?.categories?.map(category => ({
        value: category.id,
        label: category.name,
    }))

    const brandOptions = categoryData?.brands?.map(brand => ({
        value: brand.id,
        label: brand.name,
    }))

    const onCategoryChange = selectedOption => {
        handleSelectChange(selectedOption)
    }

    const onBrandChange = selectedOption => {
        handleSelectBrandChange(selectedOption)
    }

    // Fetch color data
    const { data: colorData } = useSWR(
        () => (shop?.id ? `${baseUri}/api/color/shop/${shop.id}` : null),
        fetcher,
    )

    const colorOptions = colorData?.colors?.map(color => ({
        value: color.id,
        label: color.color,
    }))

    // Fetch size data
    const { data: sizeData } = useSWR(
        () => (shop?.id ? `${baseUri}/api/size/shop/${shop.id}` : null),
        fetcher,
    )

    const sizeOptions = sizeData?.sizes?.map(size => ({
        value: size.id,
        label: size.size,
    }))

    // Handle Color Selection
    const handleAddButtonClickColor = () => {
        setProductColor([
            ...productColor,
            { color: null, price: '0', quantity: '0' },
        ])
    }

    const handleRemoveButtonClickColor = index => {
        const newColors = [...productColor]
        newColors.splice(index, 1)
        setProductColor(newColors)
    }

    // Handle Size Selection
    const handleAddButtonClickSize = () => {
        setProductSize([
            ...productSize,
            { size: null, price: '0', quantity: '0' },
        ])
    }

    const handleRemoveButtonClickSize = index => {
        const newSizes = [...productSize]
        newSizes.splice(index, 1)
        setProductSize(newSizes)
    }

    return (
        <div>
            {/* Product Name Input */}

            {/* Category Selection */}
            <div className="row">
                <div className="col-md-12">
                    <div className="form-input-item">
                        <label htmlFor="name">
                            Product Title <span className="text-danger">*</span>
                        </label>
                        <input
                            type="text"
                            name="name"
                            id="name"
                            placeholder="Product Title"
                            value={inputField.name}
                            required
                            onChange={inputsHandler}
                        />
                        {errors.name && (
                            <p className="phone-number-text">{errors.name}</p>
                        )}
                    </div>
                </div>

                <div className="col-md-6">
                    <div className="form-input-item">
                        <label htmlFor="">
                            Category <span className="text-danger">*</span>
                        </label>
                        <Select
                            classNamePrefix="custom-select"
                            options={categoryOptions}
                            placeholder="Select Category"
                            isClearable={true}
                            required
                            value={categoryOptions?.find(
                                option =>
                                    option.value == inputField.category_id,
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
                <div className="col-md-6">
                    <div className="form-input-item">
                        <label htmlFor="">Sub-Category</label>
                        <SelectSubCategory
                            selectedCategoryId={inputField.category_id}
                            selectedSubCategoryId={inputField.sub_category_id}
                            onSubCategoryChange={subCategoryId => {
                                inputsHandler({
                                    target: {
                                        name: 'sub_category_id',
                                        value: subCategoryId,
                                    },
                                })
                            }}
                            placeholder="Select Sub-Category"
                            className="form-control"
                        />
                        {errors.sub_category_id && (
                            <p className="phone-number-text">
                                {errors.sub_category_id}
                            </p>
                        )}
                    </div>
                </div>
            </div>

            <div className="row">
                <div className="col-md-6">
                    <div className="form-input-item">
                        <label htmlFor="product_code">Product Code</label>
                        <input
                            type="text"
                            name="product_code"
                            id="product_code"
                            placeholder="Product Code"
                            value={inputField.product_code}
                            onChange={inputsHandler}
                        />
                        {errors.product_code && (
                            <p className="phone-number-text">
                                {errors.product_code}
                            </p>
                        )}
                    </div>
                </div>
                <div className="col-md-6">
                    <div className="form-input-item">
                        <label htmlFor="">
                            Brand
                            {/* <span class="text-danger">*</span> */}
                        </label>
                        <Select
                            classNamePrefix="custom-select"
                            options={brandOptions}
                            placeholder="Select Brand"
                            isClearable={true}
                            value={brandOptions?.find(
                                option => option.value === inputField.brand_id,
                            )}
                            onChange={onBrandChange}
                        />
                        {errors.brand_id && (
                            <p className="phone-number-text">
                                {errors.brand_id}
                            </p>
                        )}
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="form-input-item">
                        <label htmlFor="sold_count">Initial Sold Count</label>
                        <input
                            type="number"
                            name="sold_count"
                            id="sold_count"
                            placeholder="Initial Sold Count"
                            value={inputField.sold_count}
                            onChange={inputsHandler}
                        />
                    </div>
                </div>

                {/* Price & Quantity Inputs */}
                <div className="col-md-4">
                    <div className="form-input-item">
                        <label htmlFor="current_price">
                            Sell/Current Price{' '}
                            <span className="text-danger">*</span>
                        </label>
                        <input
                            type="number"
                            name="current_price"
                            id="current_price"
                            required
                            placeholder="Sell/Current Price"
                            value={inputField.current_price}
                            onChange={inputsHandler}
                        />
                        {errors.current_price && (
                            <p className="phone-number-text">
                                {errors.current_price}
                            </p>
                        )}
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="form-input-item">
                        <label htmlFor="old_price">Regular/Old Price</label>
                        <input
                            type="number"
                            name="old_price"
                            id="old_price"
                            placeholder="Regular/Old Price"
                            value={inputField.old_price}
                            onChange={inputsHandler}
                        />
                    </div>
                </div>
            </div>

            <div className="row">
                <div className="col-md-4">
                    <div className="form-input-item">
                        <label htmlFor="buy_price">
                            Buying Price (Optional)
                        </label>
                        <input
                            type="number"
                            name="buy_price"
                            id="buy_price"
                            placeholder="Buying Price (Optional)"
                            value={inputField.buy_price}
                            onChange={inputsHandler}
                        />
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="form-input-item">
                        <label htmlFor="quantity">
                            Quantity (Stock){' '}
                            <span className="text-danger">*</span>
                        </label>
                        <input
                            type="number"
                            name="quantity"
                            id="quantity"
                            placeholder="Quantity (Stock)"
                            value={inputField.quantity}
                            onChange={inputsHandler}
                        />
                        {errors.quantity && (
                            <p className="phone-number-text">
                                {errors.quantity}
                            </p>
                        )}
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="form-input-item">
                        <label htmlFor="warranty">Warranty</label>
                        <input
                            type="text"
                            name="warranty"
                            id="warranty"
                            placeholder="Warranty"
                            value={inputField.warranty}
                            onChange={inputsHandler}
                        />
                    </div>
                </div>
            </div>

            {/* Color Selection */}
            <div className="row">
                <div className="form-input-item">
                    <label htmlFor="color">Select Color and Price</label>
                    {productColor.map((item, index) => (
                        <div className="delivery-charge-list" key={index}>
                            <div className="w-100">
                                <label htmlFor="color">Color</label>
                                <Select
                                    classNamePrefix="custom-select"
                                    options={colorOptions}
                                    placeholder="Select Color"
                                    isClearable={true}
                                    value={colorOptions?.find(
                                        option => option.value === item.color,
                                    )}
                                    onChange={selectedOption => {
                                        const newProductColors = [
                                            ...productColor,
                                        ]
                                        newProductColors[
                                            index
                                        ].color = selectedOption
                                            ? selectedOption.value
                                            : null // ✅ Fix null value
                                        setProductColor(newProductColors)
                                    }}
                                />
                            </div>
                            {/* <label htmlFor="quantity">Quantity</label>

                            <input
                                type="number"
                                placeholder="quantity"
                                name='quantity'
                                value={item.quantity}
                                min={0}
                                onChange={e => {
                                    const newProductColors = [...productColor]
                                    newProductColors[index].quantity =
                                        e.target.value
                                    setProductColor(newProductColors)
                                }}
                            /> */}
                            <div>
                                <label htmlFor="price">Price</label>
                                <input
                                    type="number"
                                    placeholder="Price"
                                    name="price"
                                    min={0}
                                    value={item.price}
                                    onChange={e => {
                                        const newProductColors = [
                                            ...productColor,
                                        ]
                                        newProductColors[index].price =
                                            e.target.value
                                        setProductColor(newProductColors)
                                    }}
                                />
                            </div>

                            <div>
                                <button
                                    type="button"
                                    className="delivery-remove-btn"
                                    onClick={() =>
                                        handleRemoveButtonClickColor(index)
                                    }>
                                    <IoClose />
                                </button>
                            </div>
                        </div>
                    ))}
                    <button
                        type="button"
                        className="custom-btn-alt delivery-charge-list-btn"
                        onClick={handleAddButtonClickColor}>
                        <IoMdAdd /> Add Color
                    </button>
                </div>
            </div>

            {/* Size Selection */}
            <div className="form-input-item">
                <label htmlFor="size">Select Size and Price</label>
                {productSize.map((item, index) => (
                    <div className="delivery-charge-list" key={index}>
                        <div className="w-100">
                            <label htmlFor="size"> Size</label>
                            <Select
                                classNamePrefix="custom-select"
                                options={sizeOptions}
                                name="size"
                                placeholder="Select Size"
                                isClearable={true}
                                value={sizeOptions?.find(
                                    option => option.value === item.size,
                                )}
                                onChange={selectedOption => {
                                    const newProductSizes = [...productSize]
                                    newProductSizes[index].size = selectedOption
                                        ? selectedOption.value
                                        : null // ✅ Fix null value
                                    setProductSize(newProductSizes)
                                }}
                            />
                        </div>
                        {/* <label htmlFor="quantity">Quantity</label>

                        <input
                            type="number"
                            placeholder="quantity"
                            min={0}
                            name="quantity"
                            value={item.quantity}
                            onChange={e => {
                                const newProductSizes = [...productSize]
                                newProductSizes[index].quantity = e.target.value
                                setProductSize(newProductSizes)
                            }}
                        /> */}

                        <div>
                            <label htmlFor="price">Price</label>
                            <input
                                type="number"
                                placeholder="Price"
                                name="price"
                                value={item.price}
                                onChange={e => {
                                    const newProductSizes = [...productSize]
                                    newProductSizes[index].price =
                                        e.target.value
                                    setProductSize(newProductSizes)
                                }}
                            />
                        </div>

                        <div>
                            <button
                                type="button"
                                className="delivery-remove-btn"
                                onClick={() =>
                                    handleRemoveButtonClickSize(index)
                                }>
                                <IoClose />
                            </button>
                        </div>
                    </div>
                ))}
                <button
                    type="button"
                    className="custom-btn-alt delivery-charge-list-btn"
                    onClick={handleAddButtonClickSize}>
                    <IoMdAdd /> Add Size
                </button>
            </div>

            {/* Description */}
            <div className="form-input-item">
                <label htmlFor="description">
                    Description <span className="text-danger">*</span>
                </label>
                <ReactQuill
                    name="description"
                    id="description"
                    value={inputField.description}
                    onChange={handleEditorChange}
                    modules={modules}
                />
                {errors.description && (
                    <p className="phone-number-text">{errors.description}</p>
                )}
            </div>
        </div>
    )
}

export default ProductInfo
