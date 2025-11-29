import Skeleton from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css'

const SkeletonLoader = ({ count, height }) => {
    return (
        <div className="skeleton-container">
            {[...Array(count)].map((_, index) => (
                <div className="product-shop-item-card" key={index}>
                    <div className="product-img">
                        <Skeleton height={height} />
                    </div>
                    <div className="product-shop-content">
                        <Skeleton width={150} />
                        <Skeleton width={100} />
                        <Skeleton width={120} />
                        <div className="product-shops-btn d-flex align-items-center gap-2 justify-content-between">
                            <Skeleton width={30} height={30} circle />
                            <Skeleton width={30} height={30} circle />
                            <Skeleton width={30} height={30} circle />
                        </div>
                    </div>
                </div>
            ))}
        </div>
    )
}

export default SkeletonLoader;
