import React from 'react';
import Skeleton from 'react-loading-skeleton'; // Using the react-loading-skeleton library
import 'react-loading-skeleton/dist/skeleton.css'; // Importing the default skeleton CSS

const SkeletonLoader = ({ count = 1, height = 20, width = 100 }) => {
    return (
        <>
            {/* Displaying the specified number of skeleton loaders */}
            {[...Array(count)].map((_, index) => (
                <div key={index} >
                    <div className="category-item-card">
                        {/* Left Section */}
                        <div className="category-item-left">
                            <div className="category-img">
                                <Skeleton width={50} height={50} circle />
                            </div>
                            <Skeleton width={120} />

                            <Skeleton width={150} />

                        </div>
                        {/* Right Section */}
                        <div className="category-item-right">
                            <Skeleton width={30} height={30} circle /> <Skeleton width={30} height={30} circle />
                        </div>
                    </div>
                </div>
            ))}
        </>
    );
};

export default SkeletonLoader;
