import React from 'react'

const SubCategoryLoader = () => {
    return (
        <div className="sub-category-item-card">
            <div className="sub-category-item-left">
                <div className="sub-category-img">
                    <div className="skeleton-image"></div>
                </div>
                <div className="skeleton-text skeleton-title"></div>
                <div className="skeleton-text skeleton-subtitle"></div>
                <div className="skeleton-text skeleton-subtitle"></div>
                <div className="skeleton-text skeleton-subtitle"></div>
            </div>
            <div className="sub-category-item-right">
                <div className="skeleton-button"></div>
                <div className="skeleton-button"></div>
            </div>
        </div>
    )
}

export default SubCategoryLoader
