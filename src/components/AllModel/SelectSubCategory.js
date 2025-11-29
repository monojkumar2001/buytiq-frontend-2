import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { useAuth } from '@/hooks/auth'

const SelectSubCategory = ({
    selectedCategoryId,
    selectedSubCategoryId,
    onSubCategoryChange,
    placeholder = "Select Sub-Category",
    className = "form-control"
}) => {
    const [subCategories, setSubCategories] = useState([])
    const [loading, setLoading] = useState(false)
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const { user } = useAuth({ middleware: 'auth' })

    useEffect(() => {
        const fetchSubCategories = async () => {
            if (!selectedCategoryId || !user?.id) {
                setSubCategories([])
                return
            }

            setLoading(true)
            try {
                const token = localStorage.getItem('token')
                const response = await axios.get(
                    `${baseUri}/api/sub-categories/category/${selectedCategoryId}`,
                    {
                        headers: {
                            'Authorization': `Bearer ${token}`,
                        }
                    }
                )

                if (response.data.success) {
                    setSubCategories(response.data.data)
                } else {
                    setSubCategories([])
                }
            } catch (error) {
                console.error('Error fetching sub-categories:', error)
                setSubCategories([])
            } finally {
                setLoading(false)
            }
        }

        fetchSubCategories()
    }, [selectedCategoryId, user?.id])

    const handleSubCategoryChange = (e) => {
        const subCategoryId = e.target.value
        onSubCategoryChange(subCategoryId)
    }

    return (
        <select
            className={className}
            value={selectedSubCategoryId || ''}
            onChange={handleSubCategoryChange}
            disabled={!selectedCategoryId || loading}
        >
            <option value="">
                {!selectedCategoryId
                    ? "Please select a category first"
                    : loading
                        ? "Loading sub-categories..."
                        : placeholder
                }
            </option>
            {subCategories.map(subCategory => (
                <option key={subCategory.id} value={subCategory.id}>
                    {subCategory.name}
                </option>
            ))}
        </select>
    )
}

export default SelectSubCategory
