import React, { useState } from 'react'
import Select from 'react-select'
import dynamic from 'next/dynamic'
import { IoMdAdd } from 'react-icons/io'
import { fetcher } from '@/lib/fetcher'
import useSWR from 'swr'
import { useAuth } from '@/hooks/auth'
import { useShop } from '@/hooks/ShopContext'
import { IoClose } from 'react-icons/io5'
import SelectSubCategory from '@/components/AllModel/SelectSubCategory'

const ReactQuill = dynamic(() => import('react-quill'), { ssr: false })

const ProductInfo = ({
    inputField,
    inputsHandler,
    handleSelectChange,
    handleSelectBrand,
    handleEditorChange,
    productColor,
    setProductColor,
    productSize,
    setProductSize,
}) => {
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const { user } = useAuth({ middleware: 'auth' })
    const { shop } = useShop()

    // Fetch categories
    const { data: categoryData, error: CategoryError } = useSWR(
        () => (user?.id ? `${baseUri}/api/all-categories/${user.id}` : null),
        fetcher,
    )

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

    const onBrandChange = selectedBrandOption => {
        handleSelectBrand(selectedBrandOption)
    }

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

    // Fetch colors
    const { data: colorData, error: colorError } = useSWR(
        () => (shop?.id ? `${baseUri}/api/color/shop/${shop.id}` : null),
        fetcher,
    )

    const colorOptions = colorData?.colors?.map(color => ({
        value: color.id,
        label: color.color,
    }))

    // Fetch sizes
    const { data: sizeData, error: sizeError } = useSWR(
        () => (shop?.id ? `${baseUri}/api/size/shop/${shop.id}` : null),
        fetcher,
    )

    const sizeOptions = sizeData?.sizes?.map(size => ({
        value: size.id,
        label: size.size,
    }))

    const isLoading = !colorData || !sizeData

    const handleAddColor = () => {
        setProductColor([
            ...productColor,
            { color: '', price: '0', quantity: '0' },
        ])
    }

    const handleRemoveColor = index => {
        const newColors = [...productColor]
        newColors.splice(index, 1)
        setProductColor(newColors)
    }

    const handleAddSize = () => {
        setProductSize([
            ...productSize,
            { size: '', price: '0', quantity: '0' },
        ])
    }

    const handleRemoveSize = index => {
        const newSizes = [...productSize]
        newSizes.splice(index, 1)
        setProductSize(newSizes)
    }

    if (CategoryError || colorError || sizeError) {
        return <div>Error loading data!</div>
    }

    if (isLoading) {
        return <div>Loading...</div>
    }

    return (
        <div>
            {/* Product Name */}

            <div className="row">
                <div className="col-md-12">
                    <div className="form-input-item">
                        <label htmlFor="name">
                            Product Name <span class="text-danger">*</span>
                        </label>
                        <input
                            type="text"
                            name="name"
                            id="name"
                            placeholder="Product Name"
                            value={inputField.name}
                            onChange={inputsHandler}
                        />
                    </div>
                </div>

                {/* Category */}
                <div className="col-md-6">
                    <div className="form-input-item">
                        <label htmlFor="category">
                            Category <span class="text-danger">*</span>
                        </label>
                        <Select
                            classNamePrefix="custom-select"
                            options={categoryOptions}
                            placeholder="Select Category"
                            isClearable
                            value={categoryOptions?.find(
                                option =>
                                    option.value === inputField.category_id,
                            )}
                            onChange={onCategoryChange}
                        />
                    </div>
                </div>
                <div className="col-md-6">
                    <div className="form-input-item">
                        <label htmlFor="sub_category">Sub-Category</label>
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
                    </div>
                </div>
                <div className="col-md-6">
                    <div className="form-input-item">
                        <label htmlFor="category">
                            Brand
                            {/* <span class="text-danger">*</span> */}
                        </label>
                        <Select
                            classNamePrefix="custom-select"
                            options={brandOptions}
                            placeholder="Select Brand"
                            isClearable
                            value={brandOptions?.find(
                                option => option.value === inputField.brand_id,
                            )}
                            onChange={onBrandChange}
                        />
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

                {/* Current and Old Prices */}

                <div className="col-md-4">
                    <div className="form-input-item">
                        <label htmlFor="current_price">
                            Sell/Current Price{' '}
                            <span class="text-danger">*</span>
                        </label>
                        <input
                            type="text"
                            name="current_price"
                            id="current_price"
                            placeholder="Sell/Current Price"
                            value={inputField.current_price}
                            onChange={inputsHandler}
                        />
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
                            Quantity (Stock) <span class="text-danger">*</span>
                        </label>
                        <input
                            type="number"
                            name="quantity"
                            id="quantity"
                            placeholder="Quantity (Stock)"
                            value={inputField.quantity}
                            onChange={inputsHandler}
                        />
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

            {/* Color */}
            <div className="form-input-item">
                <label htmlFor="color">Select Color and Price</label>
                {productColor.map((item, index) => (
                    <div key={index} className="delivery-charge-list">
                        <div className="w-100">
                            <label htmlFor="color"> Color</label>
                            <Select
                                classNamePrefix="custom-select"
                                aria-label="Select Color"
                                options={colorOptions}
                                placeholder="Select Color"
                                isClearable={true}
                                value={colorOptions?.find(
                                    option => option.value == item.color,
                                )}
                                onChange={selectedOption => {
                                    const updatedColors = [...productColor]
                                    updatedColors[index].color = selectedOption
                                        ? selectedOption.value
                                        : ''
                                    setProductColor(updatedColors)
                                }}
                            />
                        </div>
                        {/* <label htmlFor="quantity">Quantity</label>
                        <input
                            type="number"
                            placeholder="Quantity"
                            name='quantity'
                            value={item.quantity}
                            min={0}
                            onChange={e => {
                                const updatedColors = [...productColor]
                                updatedColors[index].quantity = e.target.value
                                setProductColor(updatedColors)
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
                                    const updatedColors = [...productColor]
                                    updatedColors[index].price = e.target.value
                                    setProductColor(updatedColors)
                                }}
                            />
                        </div>

                        <div>
                            <button
                                type="button"
                                className="delivery-remove-btn"
                                onClick={() => handleRemoveColor(index)}>
                                <IoClose />
                            </button>
                        </div>
                    </div>
                ))}
                <button
                    type="button"
                    className="custom-btn-alt delivery-charge-list-btn"
                    onClick={handleAddColor}>
                    <IoMdAdd /> Add Color
                </button>
            </div>

            {/* Size */}
            <div className="form-input-item">
                <label htmlFor="size">Select Size and Price</label>
                {productSize.map((item, index) => (
                    <div key={index} className="delivery-charge-list">
                        <div className="w-100">
                            <label htmlFor="size">Size</label>
                            <Select
                                classNamePrefix="custom-select"
                                aria-label="Select Size"
                                options={sizeOptions}
                                placeholder="Select Size"
                                isClearable={true}
                                value={sizeOptions?.find(
                                    option => option.value == item.size,
                                )}
                                onChange={selectedBrandOption => {
                                    const updatedSizes = [...productSize]
                                    updatedSizes[
                                        index
                                    ].size = selectedBrandOption
                                        ? selectedBrandOption.value
                                        : ''
                                    setProductSize(updatedSizes)
                                }}
                            />
                        </div>
                        {/* <label htmlFor="quantity">Quantity</label>
                        <input
                            type="number"
                            name="quantity"
                            placeholder="Quantity"
                            min={0}
                            value={item.quantity}
                            onChange={e => {
                                const updatedSizes = [...productSize]
                                updatedSizes[index].quantity = e.target.value
                                setProductSize(updatedSizes)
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
                                    const updatedSizes = [...productSize]
                                    updatedSizes[index].price = e.target.value
                                    setProductSize(updatedSizes)
                                }}
                            />
                        </div>

                        <div>
                            <button
                                type="button"
                                className="delivery-remove-btn"
                                onClick={() => handleRemoveSize(index)}>
                                <IoClose />
                            </button>
                        </div>
                    </div>
                ))}
                <button
                    type="button"
                    className="custom-btn-alt delivery-charge-list-btn"
                    onClick={handleAddSize}>
                    <IoMdAdd /> Add Size
                </button>
            </div>

            {/* Description */}
            <div className="form-input-item">
                <label htmlFor="description">
                    Description <span class="text-danger">*</span>
                </label>
                <ReactQuill
                    name="description"
                    id="description"
                    value={inputField.description}
                    onChange={handleEditorChange}
                    modules={modules}
                />
            </div>
        </div>
    )
}

export default ProductInfo
