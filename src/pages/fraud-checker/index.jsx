import React, { useState } from 'react'
import Head from 'next/head'
import {
    FaPowerOff,
    FaCheck,
    FaWhatsapp,
    FaSpinner,
    FaExclamationTriangle,
} from 'react-icons/fa'
import DashboardLayout from '@/components/Layouts/DashboardLayout'
import { useAuth } from '@/hooks/auth'
import { useShop } from '@/hooks/ShopContext'
import { apiService } from '../../../services/realApiService'
function FraudChecker() {
    const { user } = useAuth({ middleware: 'auth' })
    const [phoneNumber, setPhoneNumber] = useState('')
    const [customerData, setCustomerData] = useState(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)
    const [hasSearched, setHasSearched] = useState(false)

    // Calculate totals only if customerData exists
    const totalOrders =
        customerData?.couriers?.reduce(
            (sum, courier) => sum + courier.totalOrders,
            0,
        ) || 0
    const totalComplete =
        customerData?.couriers?.reduce(
            (sum, courier) => sum + courier.completeOrders,
            0,
        ) || 0
    const totalCancelled =
        customerData?.couriers?.reduce(
            (sum, courier) => sum + courier.cancelledOrders,
            0,
        ) || 0
    const overallSuccessRate =
        totalOrders > 0 ? Math.round((totalComplete / totalOrders) * 100) : 0
    const cancelRate =
        totalOrders > 0 ? Math.round((totalCancelled / totalOrders) * 100) : 0

    const handleSubmit = async () => {
        if (!phoneNumber.trim()) {
            setError('Please enter a phone number')
            return
        }

        setLoading(true)
        setError(null)
        setHasSearched(true)

        try {
            const response = await apiService.checkCustomerFraudZachaikori(
                phoneNumber,
            )

            // Transform Zachaikori API response to match our UI structure
            const transformedData = transformZachaikoriResponse(
                response,
                phoneNumber,
            )
            setCustomerData(transformedData)
        } catch (err) {
            setError(err.message || 'Failed to fetch customer data')
            setCustomerData(null)
        } finally {
            setLoading(false)
        }
    }

    // Transform Zachaikori API response to match our UI structure
    const transformZachaikoriResponse = (apiResponse, phoneNumber) => {
        // Default structure if API response is not as expected
        const defaultData = {
            phone: phoneNumber,
            successRate: 0,
            status: 'unknown',
            couriers: [],
        }

        // Check if API response has the expected structure
        if (
            !apiResponse ||
            typeof apiResponse !== 'object' ||
            !apiResponse.data
        ) {
            return defaultData
        }

        const data = apiResponse.data

        // Calculate overall success rate
        const totalOrders =
            (data.pathao?.total || 0) +
            (data.redx?.total || 0) +
            (data.steadfast?.total || 0) +
            (data.paperfly?.total || 0)
        const totalSuccess =
            (data.pathao?.success || 0) +
            (data.redx?.success || 0) +
            (data.steadfast?.success || 0) +
            (data.paperfly?.success || 0)
        const overallSuccessRate =
            totalOrders > 0 ? Math.round((totalSuccess / totalOrders) * 100) : 0

        // Transform based on actual Zachaikori API response structure
        const transformedData = {
            phone: phoneNumber,
            successRate: overallSuccessRate,
            status: determineStatus(overallSuccessRate),
            couriers: transformCouriers(data),
        }

        return transformedData
    }

    // Determine customer status based on success rate
    const determineStatus = successRate => {
        if (successRate >= 80) {
            return 'safe'
        } else if (successRate >= 60) {
            return 'warning'
        } else {
            return 'risky'
        }
    }

    // Transform courier data from API response
    const transformCouriers = data => {
        // Transform based on actual Zachaikori API response structure
        const couriers = []

        // Pathao data
        if (data.pathao) {
            couriers.push({
                name: 'Pathao',
                logo: 'P',
                totalOrders: parseInt(data.pathao.total) || 0,
                completeOrders: parseInt(data.pathao.success) || 0,
                cancelledOrders: parseInt(data.pathao.cancel) || 0,
                successRate: parseInt(data.pathao.rate) || 0,
                status: data.pathao.customer_rating || 'Unknown',
            })
        }

        // RedX data
        if (data.redx) {
            couriers.push({
                name: 'RedX',
                logo: 'REDX',
                totalOrders: parseInt(data.redx.total) || 0,
                completeOrders: parseInt(data.redx.success) || 0,
                cancelledOrders: parseInt(data.redx.cancel) || 0,
                successRate: parseInt(data.redx.rate) || 0,
                status: data.redx.customer_rating || 'Unknown',
            })
        }

        // SteadFast data
        if (data.steadfast) {
            couriers.push({
                name: 'SteadFast',
                logo: 'SteadFast Courier',
                totalOrders: parseInt(data.steadfast.total) || 0,
                completeOrders: parseInt(data.steadfast.success) || 0,
                cancelledOrders: parseInt(data.steadfast.cancel) || 0,
                successRate: parseInt(data.steadfast.rate) || 0,
                status: data.steadfast.customer_rating || 'Unknown',
            })
        }

        // PaperFly data
        if (data.paperfly) {
            couriers.push({
                name: 'PaperFly',
                logo: 'পেপারফ্লাই',
                totalOrders: parseInt(data.paperfly.total) || 0,
                completeOrders: parseInt(data.paperfly.success) || 0,
                cancelledOrders: parseInt(data.paperfly.cancel) || 0,
                successRate: parseInt(data.paperfly.rate) || 0,
                status: data.paperfly.customer_rating || 'Unknown',
            })
        }

        return couriers
    }

    const DonutChart = ({ percentage, size = 60, strokeWidth = 8 }) => {
        const radius = (size - strokeWidth) / 2
        const circumference = radius * 2 * Math.PI
        const strokeDasharray = circumference
        const strokeDashoffset =
            circumference - (percentage / 100) * circumference

        return (
            <div
                className="donut-fraud-chart"
                style={{ width: size, height: size }}>
                <svg width={size} height={size} className="donut-chart-svg">
                    <circle
                        cx={size / 2}
                        cy={size / 2}
                        r={radius}
                        fill="none"
                        stroke="#e5e7eb"
                        strokeWidth={strokeWidth}
                    />
                    <circle
                        cx={size / 2}
                        cy={size / 2}
                        r={radius}
                        fill="none"
                        stroke={percentage > 0 ? '#7922e6' : '#9ca3af'}
                        strokeWidth={strokeWidth}
                        strokeDasharray={strokeDasharray}
                        strokeDashoffset={strokeDashoffset}
                        strokeLinecap="round"
                        transform={`rotate(-90 ${size / 2} ${size / 2})`}
                    />
                </svg>
                <div className="donut-chart-text">
                    <span className="text-lg font-bold">{percentage}%</span>
                </div>
            </div>
        )
    }

    const getCourierLogo = courier => {
        switch (courier.name) {
            case 'Pathao':
                return (
                    <div className="courier-logo-container">
                        <img
                            src="/assets/img/courier/pathao.jpg"
                            alt="Pathao"
                            className="courier-logo-img"
                        />
                    </div>
                )
            case 'RedX':
                return (
                    <div className="courier-logo-container">
                        <img
                            src="/assets/img/courier/redx.png"
                            alt="RedX"
                            className="courier-logo-img"
                        />
                    </div>
                )
            case 'SteadFast':
                return (
                    <div className="courier-logo-container">
                        <img
                            src="/assets/img/courier/steadfast.png"
                            alt="SteadFast"
                            className="courier-logo-img"
                        />
                    </div>
                )
            case 'PaperFly':
                return (
                    <div className="courier-logo-container">
                        <img
                            src="/assets/img/courier/paperfly.png"
                            alt="PaperFly"
                            className="courier-logo-img"
                        />
                    </div>
                )
            default:
                return (
                    <div className="courier-logo-container">
                        <div className="default-logo">
                            <span>{courier.name}</span>
                        </div>
                    </div>
                )
        }
    }

    return (
        <>
            <Head>
                <title>Fraud Checker</title>
                <meta property="og:site_name" content="BuyTiq" />
                <meta
                    name="google-site-verification"
                    content="WjLWyjryf6y_7lzImaVsvu4CF7xc-qDidzIKD47dmVo"
                />
                <meta property="og:type" content="website" />
                <meta
                    property="og:url"
                    content="https://www.buytiq.com/fraud-checker"
                />
                <link
                    rel="canonical"
                    href="https://www.buytiq.com/fraud-checker"
                />
                <meta
                    name="description"
                    content="View and manage all your store orders on BuyTiq. Track order status, process payments, and fulfill customer requests to keep your eCommerce store running smoothly."
                />
                <meta
                    property="og:description"
                    content="View and manage all your store orders on BuyTiq. Track order status, process payments, and fulfill customer requests to keep your eCommerce store running smoothly."
                />
                <meta property="og:title" content="   Fraud Checker  " />
                <meta property="og:image" content="/assets/img/meta/1.jpg" />
                <meta property="image" content="/assets/img/meta/1.jpg" />
                <meta
                    name="keywords"
                    content="manage orders, BuyTiq orders, order tracking, eCommerce order management, process orders, online store orders, order status, track eCommerce orders, order fulfillment"
                />
                <meta name="robots" content="index, follow" />
                <link rel="icon" type="image/png" href="/favicon.png" />
            </Head>
            <div className="dashboard-content-wrapper">
                <div className="fraud-checker-page">
                    {/* Search Section */}
                    <div className="search-fraud-section form-input-wrapper">
                        <div className="search-fraud-wrapper">
                            <h1>
                                BuyTiq Fraud Customer Checker — Verify Order
                            </h1>
                            <div className="search-fraud-container">
                                <input
                                    type="text"
                                    value={phoneNumber}
                                    onChange={e =>
                                        setPhoneNumber(e.target.value)
                                    }
                                    className="phone-input"
                                    placeholder="Enter phone number"
                                />
                                <button
                                    onClick={handleSubmit}
                                    className="submit-fraud-btn"
                                    disabled={loading}>
                                    {loading ? (
                                        <>
                                            <FaSpinner className="spinner" />
                                            Checking...
                                        </>
                                    ) : (
                                        'Submit'
                                    )}
                                </button>
                            </div>
                            {error && (
                                <div className="error-fraud-message">
                                    <FaExclamationTriangle className="error-fraud-icon" />
                                    <span>{error}</span>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Error Message */}

                    {/* Main Content */}
                    {hasSearched && !loading && (
                        <div className="main-fraud-content">
                            {/* Left Panel - Customer Success Rate */}
                            <div className="left-panel">
                                <div className="panel-header">
                                    <h3>Overall Success Rate</h3>
                                </div>
                                {customerData ? (
                                    <div className="customer-fraud-info">
                                        <div className="customer-fraud-phone">
                                            # {customerData.phone}
                                        </div>
                                        <div className="success-fraud-chart">
                                            <DonutChart
                                                percentage={
                                                    customerData.successRate
                                                }
                                                size={120}
                                                strokeWidth={12}
                                            />
                                        </div>
                                        <div className="status-fraud-info">
                                            <FaCheck className="status-fraud-icon" />
                                            <span className="status-fraud-text">
                                                {customerData.status === 'safe'
                                                    ? 'Safe - Risk Free'
                                                    : customerData.status ===
                                                        'warning'
                                                        ? 'Warning - Take Caution'
                                                        : 'Risky - Be Careful Before Taking Orders'}
                                            </span>
                                        </div>
                                        <div className="fraud-description">
                                            {customerData.status === 'safe'
                                                ? 'This customer has a safe success rate. You can take orders confidently.'
                                                : customerData.status ===
                                                    'warning'
                                                    ? 'This customer may have some issues. Take orders with caution.'
                                                    : 'This customer has high risk. Verify thoroughly before taking orders.'}
                                        </div>
                                    </div>
                                ) : (
                                    <div className="fraud-no-data">
                                        <p>No data found</p>
                                    </div>
                                )}
                            </div>

                            {/* Right Panel - Courier Performance Table */}
                            <div className="right-panel">
                                <div className="order-all-table">
                                    <div className="table-responsive">
                                        <h4 className="table-fraud-title">
                                            Fraud Check Number Result
                                        </h4>
                                        {customerData?.couriers ? (
                                            <table className="table stripe table-hover table-responsive">
                                                <thead>
                                                    <tr>
                                                        <th>Courier</th>
                                                        <th>Total Orders</th>
                                                        <th>Complete Orders</th>
                                                        <th>
                                                            Cancelled Orders
                                                        </th>
                                                        <th>Success Rate</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {customerData.couriers.map(
                                                        (courier, index) => (
                                                            <tr key={index}>
                                                                <td>
                                                                    <div className="courier-cell">
                                                                        {getCourierLogo(
                                                                            courier,
                                                                        )}
                                                                        <span className="courier-name">
                                                                            {
                                                                                courier.name
                                                                            }
                                                                        </span>
                                                                    </div>
                                                                </td>
                                                                <td>
                                                                    {
                                                                        courier.totalOrders
                                                                    }
                                                                </td>
                                                                <td>
                                                                    {
                                                                        courier.completeOrders
                                                                    }
                                                                </td>
                                                                <td>
                                                                    {
                                                                        courier.cancelledOrders
                                                                    }
                                                                </td>
                                                                <td>
                                                                    <div className="success-rate-cell">
                                                                        <DonutChart
                                                                            percentage={
                                                                                courier.successRate
                                                                            }
                                                                            size={
                                                                                50
                                                                            }
                                                                            strokeWidth={
                                                                                6
                                                                            }
                                                                        />
                                                                        <span className="statuss-label">
                                                                            {
                                                                                courier.status
                                                                            }
                                                                        </span>
                                                                    </div>
                                                                </td>
                                                            </tr>
                                                        ),
                                                    )}
                                                    <tr className="total-row">
                                                        <td>
                                                            <strong>
                                                                Total
                                                            </strong>
                                                        </td>
                                                        <td>
                                                            <strong>
                                                                {totalOrders}
                                                            </strong>
                                                        </td>
                                                        <td>
                                                            <strong>
                                                                {totalComplete}
                                                            </strong>
                                                        </td>
                                                        <td>
                                                            <strong>
                                                                {totalCancelled}
                                                            </strong>
                                                        </td>
                                                        <td>
                                                            <div className="success-rate-cell">
                                                                <DonutChart
                                                                    percentage={
                                                                        overallSuccessRate
                                                                    }
                                                                    size={50}
                                                                    strokeWidth={
                                                                        6
                                                                    }
                                                                />
                                                            </div>
                                                        </td>
                                                    </tr>
                                                </tbody>
                                            </table>
                                        ) : (
                                            <div className="fraud-no-data">
                                                <p>No courier data found</p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Bottom Section */}
                    {hasSearched && !loading && customerData && (
                        <div className="bottom-section">
                            <div className="progress-bars">
                                <div className="progress-item">
                                    <span className="progress-label">
                                        Total Success Rate: {overallSuccessRate}
                                        %
                                    </span>
                                    <div className="progresss-bar">
                                        <div
                                            className="progress-fill success"
                                            style={{
                                                width: `${overallSuccessRate}%`,
                                            }}></div>
                                    </div>
                                </div>
                                <div className="progress-item">
                                    <span className="progress-label">
                                        Total Cancel Rate:{' '}
                                        {cancelRate.toFixed(2)}%
                                    </span>
                                    <div className="progresss-bar">
                                        <div
                                            className="progress-fill cancel"
                                            style={{
                                                width: `${cancelRate}%`,
                                            }}></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </>
    )
}

FraudChecker.layout = DashboardLayout

export default FraudChecker
