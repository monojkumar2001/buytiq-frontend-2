import React, { useState, useEffect } from 'react'
import { IoCloseSharp } from 'react-icons/io5'
import LayoutModal from '../AllModel/LayoutModal'
import useSWR from 'swr'
import toast from 'react-hot-toast'
import { fetcher } from '@/lib/fetcher'
import { RiCheckboxCircleLine } from 'react-icons/ri'

const SelectCategory = ({ user, shop, baseUri }) => {
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [selectedCategories, setSelectedCategories] = useState([])
    const [searchQuery, setSearchQuery] = useState('')
    const [isSaving, setIsSaving] = useState(false)
    const openModal = () => setIsModalOpen(true)
    const closeModal = () => setIsModalOpen(false)
    const { data: categories, error } = useSWR(
        user ? `${baseUri}/api/categories?user_id=${user?.id}` : null,
        fetcher,
    )
    const {
        data: selectedData,
        error: selectedError,
        mutate: refreshSelectedCategories,
    } = useSWR(
        user && shop
            ? `${baseUri}/api/get-top-categories?user_id=${user.id}&shop_id=${shop.id}`
            : null,
        fetcher,
    )

    useEffect(() => {
        if (
            selectedData?.categories &&
            Array.isArray(selectedData.categories)
        ) {
            setSelectedCategories(selectedData.categories)
        }
    }, [selectedData])

    if (error) {
        toast.error('Failed to load categories!')
    }

    const toggleCategory = category => {
        if (selectedCategories.some(cat => cat.id === category.id)) {
            setSelectedCategories(
                selectedCategories.filter(cat => cat.id !== category.id),
            )
        } else {
            setSelectedCategories([...selectedCategories, category])
        }
    }

    const categoryList = categories?.categories || []
    const filteredCategories = Array.isArray(categoryList)
        ? categoryList.filter(category =>
              category.name.toLowerCase().includes(searchQuery.toLowerCase()),
          )
        : []
    const handleSaveCategories = async () => {
        if (selectedCategories.length < 2) {
            toast.error('Please select at least 2 categories!', {
                position: 'top-right',
                autoClose: 4000,
            })
            return
        }

        setIsSaving(true)

        try {
            const response = await fetch(
                `${baseUri}/api/store-top-categories`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        user_id: user?.id,
                        shop_id: shop?.id,
                        categories: selectedCategories.map(cat => cat.id),
                    }),
                },
            )
            const result = await response.json()
            if (response.ok) {
                toast.success('Categories saved successfully!', {
                    position: 'top-right',
                    autoClose: 4000,
                })
                refreshSelectedCategories()
                closeModal()
            } else {
                toast.error(result.message || 'Failed to save categories.')
            }
        } catch (error) {
            toast.error('Something went wrong. Please try again.')
        } finally {
            setIsSaving(false)
        }
    }
    const handleRemoveCategory = async categoryId => {
        setSelectedCategories(
            selectedCategories.filter(cat => cat.id !== categoryId),
        )

        try {
            const response = await fetch(
                `${baseUri}/api/delete-top-category/${categoryId}`,
                {
                    method: 'DELETE',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({
                        user_id: user?.id,
                        shop_id: shop?.id,
                    }),
                },
            )

            const result = await response.json()

            if (response.ok) {
                toast.success('Category removed successfully!', {
                    duration: 4000,
                    position: 'top-right',
                })
                refreshSelectedCategories() // Refresh selected categories
            } else {
                toast.error(result.message || 'Failed to remove category.', {
                    duration: 4000,
                    position: 'top-right',
                })
            }
        } catch (error) {
            toast.error('Something went wrong. Please try again.', {
                duration: 4000,
                position: 'top-right',
            })
        }
    }

    return (
        <>
            <div className="custom-element-item">
                <div className="custom-element-header">
                    <div className="custom-element-title">
                        <h3>Add Categories</h3>
                        <p>
                            Select at least 8 categories (more is better) for
                            better visual impact.
                        </p>
                    </div>
                    <button className="custom-btn-alt" onClick={openModal}>
                        <span>Select Categories</span>
                    </button>
                </div>

                {/* Selected Categories Display */}
                <div className="custom-element-content">
                    {selectedData === undefined ? ( // Loading state
                        <p>Loading selected categories...</p>
                    ) : selectedCategories.length === 0 ? (
                        <p>*** No items selected ***</p>
                    ) : (
                        <div className="selected-categories">
                            {selectedCategories.map(cat => (
                                <div key={cat.id} className="selected-category">
                                    {/* <img src={cat.image} alt={cat.name} /> */}
                                    {cat.image ? (
                                        <img
                                            src={`${baseUri}/category_images/${cat.image}`}
                                            alt={cat.name}
                                        />
                                    ) : (
                                        <div className="skeleton-image"></div>
                                    )}
                                    <span className="dynamic-product-title">
                                        {cat.name}
                                    </span>
                                    <button
                                        onClick={() =>
                                            handleRemoveCategory(cat.id)
                                        }
                                        className="uploaded-image-remove ploaded-cat-remove">
                                        <IoCloseSharp />
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Modal for selecting categories */}
                <LayoutModal isOpen={isModalOpen} onClose={closeModal}>
                    <div className="custom-content-wrapper">
                        <form onSubmit={e => e.preventDefault()}>
                            <h4 className="custom-theme-title">
                                Select Categories
                            </h4>

                            {/* Search Input */}
                            <div className="form-input-item mt-3">
                                <input
                                    type="text"
                                    placeholder="Search Categories"
                                    value={searchQuery}
                                    onChange={e =>
                                        setSearchQuery(e.target.value)
                                    }
                                />
                            </div>

                            {categories ? (
                                <>
                                    <p>
                                        Showing results:{' '}
                                        {filteredCategories.length}/
                                        {categoryList.length}
                                    </p>

                                    {/* Category Selection */}
                                    <div className="categories-select-items">
                                        {filteredCategories.map(category => (
                                            <div
                                                key={category.id}
                                                className={`category-select-item ${
                                                    selectedCategories.some(
                                                        cat =>
                                                            cat.id ===
                                                            category.id,
                                                    )
                                                        ? 'selected'
                                                        : ''
                                                }`}
                                                onClick={() =>
                                                    toggleCategory(category)
                                                }>
                                                <div className="checkbox-select-icon">
                                                    {selectedCategories.some(
                                                        cat =>
                                                            cat.id ===
                                                            category.id,
                                                    ) && (
                                                        <RiCheckboxCircleLine />
                                                    )}
                                                </div>
                                                <img
                                                    src={category.image}
                                                    alt={category.name}
                                                />
                                                <h4>{category.name}</h4>
                                            </div>
                                        ))}
                                    </div>
                                </>
                            ) : (
                                <p>Loading categories...</p>
                            )}

                            {/* Modal Buttons */}
                            <div className="model-btn-items">
                                <button
                                    className="custom-btn-alt"
                                    type="button"
                                    onClick={handleSaveCategories}
                                    disabled={isSaving}>
                                    {isSaving ? 'Saving...' : 'Save & Close'}
                                </button>
                                <button
                                    type="button"
                                    className="close-button"
                                    onClick={closeModal}>
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                </LayoutModal>
            </div>
        </>
    )
}

export default SelectCategory
