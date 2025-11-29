import React, { useState, useEffect } from 'react'
import DashboardLayout from '@/components/Layouts/DashboardLayout'
import { useRouter } from 'next/router'
import { Table } from 'react-bootstrap'
import { useShop } from '@/hooks/ShopContext'
import Select from 'react-select'
import axios from 'axios'
import SkeletonLoader from '@/components/SkeletonLoader' // Import SkeletonLoader
import toast from 'react-hot-toast'
import Head from 'next/head'
import { useAuth } from '@/hooks/auth'

import Pathao from '@/components/Courier/Pathao'
import OrderReportModel from '@/components/AllModel/OrderReportModel'
const options = [
    { value: 'pending', label: 'Pending' },
    { value: 'processing', label: 'Processing' },
    { value: 'shipped', label: 'Shipped' },
    { value: 'delivered', label: 'Delivered' },
    { value: 'canceled', label: 'Canceled' },
]

const courier = [
    { value: '0', label: 'Select Courier' },
    { value: '1', label: 'Pathao' },
    { value: '2', label: 'SteadFast' },
]

const OrderDetailsPage = () => {
    const router = useRouter()
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const { shop } = useShop()
    const { user } = useAuth({ middleware: 'auth' })

    const [isModalOpen, setIsModalOpen] = useState(false)
    const openModal = () => setIsModalOpen(true)
    const closeModal = () => setIsModalOpen(false)

    const [selectedOption, setSelectedOption] = useState(null)
    const [selectedCourier, setSelectedCourier] = useState()
    const [orderData, setOrderData] = useState(null)
    const [error, setError] = useState(null)
    const routeOrderId = router.query.id
    const [loading, setLoading] = useState(false)

    const [selectedCityId, setSelectedCityId] = useState(null)
    const [selectedZoneId, setSelectedZoneId] = useState(null)
    const [selectedAreaId, setSelectedAreaId] = useState(null)
    const [inputField, setInputField] = useState({
        item_description: 'Handle with care this product.',
        item_weight: '0.5',
        special_instruction: 'Please deliver this product on time. ',
    })

    const inputsHandler = e => {
        setInputField(prev => ({
            ...prev,
            [e.target.name]: e.target.value,
        }))
    }

    const handleCityChange = cityId => {
        setSelectedCityId(cityId)
    }

    const handleZoneChange = zoneId => {
        setSelectedZoneId(zoneId)
    }

    const handleAreaChange = areaId => {
        setSelectedAreaId(areaId)
    }

    useEffect(() => {
        const fetchOrderData = async () => {
            try {
                const response = await axios.get(
                    `${baseUri}/api/order/${routeOrderId}`,
                )
                setOrderData(response.data)
                setSelectedOption(
                    options.find(
                        option =>
                            option.value === response.data.order.order_status,
                    ),
                )
            } catch (err) {
                setError(err)
                console.error('Error loading order details:', err)
            }
        }

        if (routeOrderId) {
            fetchOrderData()
        }
    }, [routeOrderId])

    if (error) return <div>Error loading order details: {error.message}</div>

    // Show skeleton loader while the orderData is loading
    if (!orderData) return <SkeletonLoader />

    const { order, order_items } = orderData

    const totalPrice = parseFloat(order.total_price) || 0

    const discount = parseFloat(order?.discount_price || 0)
    const afterDiscount = totalPrice - discount

    const vatTax = shop?.vat_tax ? parseFloat(shop?.vat_tax) : 0
    const vatAmount = (afterDiscount * vatTax) / 100

    const deliveryCharge = parseFloat(order.delivery_charge || 0)

    const grandTotal = afterDiscount + vatAmount + deliveryCharge

    const advancePayment = parseFloat(order.pay_amount || 0)
    const totalDue = grandTotal - advancePayment

    const SelectInputsHandler = (e, fieldName) => {
        if (fieldName === 'order_status') {
            setSelectedOption(e)
        }
    }

    const SelectCourierHandler = (e, fieldName) => {
        setSelectedCourier(e)
    }

    const submitOrderStatus = async () => {
        setLoading(true) // Set loading to true when the request starts

        try {
            // Fixing the axios.post data structure by passing all fields in one object
            const response = await axios.post(
                `${baseUri}/api/order/${order.id}/status`,
                {
                    city_id: selectedCityId,
                    zone_id: selectedZoneId,
                    area_id: selectedAreaId,
                    order_status: selectedOption?.value,
                    item_type: 2, // 2 for percel item type 3 for fregile item type 4 for Book item type
                    total_price: totalPrice,
                    item_description: inputField.item_description,
                    special_instruction: inputField.special_instruction,
                    item_weight: inputField.item_weight,
                    courier_type: selectedCourier?.value ?? 0,
                },
            )

            if (response.status === 200) {
                toast.success('Order status updated successfully.', {
                    duration: 4000,
                    position: 'top-right',
                })
                router.push('/order')
            }
        } catch (error) {
            toast.error('Failed to update order status.', {
                duration: 4000,
                position: 'top-right',
            })
        } finally {
            setLoading(false) // Set loading to false after the request finishes
        }
    }

    const generateInvoice = async routeOrderId => {
        try {
            const response = await axios.get(
                `${baseUri}/api/order/${routeOrderId}/invoice`,
                {
                    responseType: 'blob',
                },
            )
            console.log('response', response)

            const blob = new Blob([response.data], { type: 'application/pdf' })
            const link = document.createElement('a')
            link.href = URL.createObjectURL(blob)
            link.download = `invoice_${routeOrderId}.pdf`
            link.click()
        } catch (error) {
            console.error('Error generating invoice:', error)
        }
    }
    return (
        <>
            <Head>
                <title>
                    View Order Details - Manage and Process Orders on BuyTiq
                </title>
                <meta property="og:site_name" content="BuyTiq" />
                <meta
                    name="google-site-verification"
                    content="WjLWyjryf6y_7lzImaVsvu4CF7xc-qDidzIKD47dmVo"
                />
                <meta property="og:type" content="website" />
                <meta
                    property="og:url"
                    content="https://www.buytiq.com/order"
                />
                <link rel="canonical" href="https://www.buytiq.com/order" />
                <meta
                    name="description"
                    content="View detailed information about a specific order on BuyTiq. Track the order status, customer details, and payment information, and manage the fulfillment process seamlessly."
                />
                <meta
                    property="og:description"
                    content="View detailed information about a specific order on BuyTiq. Track the order status, customer details, and payment information, and manage the fulfillment process seamlessly."
                />
                <meta
                    property="og:title"
                    content=" View Order Details - Manage and Process Orders on BuyTiq"
                />
                <meta property="og:image" content="/assets/img/meta/1.jpg" />
                <meta property="image" content="/assets/img/meta/1.jpg" />
                <meta
                    name="keywords"
                    content="view order, single order details, order management, BuyTiq order, order tracking, customer order details, process order, eCommerce order view, track orders, order fulfillment"
                />
                <meta name="robots" content="index, follow" />
                <link rel="icon" type="image/png" href="/favicon.png" />
            </Head>
            <div className="dashboard-content-wrapper">
                <form action="">
                    {order?.order_type == 0 ? (
                        ''
                    ) : (
                        <>
                            <div className="category-header d-flex align-items-center justify-content-between gap-3">
                                <h3 className="dashboard-header-title">
                                    Order Details
                                </h3>
                            </div>
                            <div className="order-status-wrapper">
                                <div className="order-detail-wrap">
                                    <p>
                                        ORDER ID: #<span>{order.order_id}</span>
                                    </p>
                                    <p>
                                        Checkout Date:{' '}
                                        <span>
                                            {order?.created_at
                                                ? new Date(
                                                      order.created_at,
                                                  ).toLocaleDateString('en-GB')
                                                : ''}
                                        </span>
                                    </p>

                                    <p>
                                        Pay amount:{' '}
                                        <span>
                                            {shop?.country == 1 ? '৳' : '$'}{' '}
                                            {order?.pay_amount}
                                        </span>
                                    </p>
                                    <p>
                                        Payment Type:{' '}
                                        <span>
                                            {order.order_type == 0
                                                ? 'Cash On Delivery'
                                                : order.order_type == 1
                                                ? 'Advance Delivery Charge'
                                                : order.order_type == 2
                                                ? 'Advance Full Payment'
                                                : order.order_type == 3
                                                ? 'Percentage'
                                                : ''}
                                        </span>
                                    </p>
                                </div>
                                <div className="order-detail-wrap">
                                    <div className="order-detail-content">
                                        <div className="order-payment-method">
                                            {order?.payment_method ==
                                            'BKash' ? (
                                                <img
                                                    src="/assets/dynamic-images/bkash.png"
                                                    alt=""
                                                />
                                            ) : order?.payment_method ==
                                              'Nagad' ? (
                                                <img
                                                    src="/assets/dynamic-images/nagad.png"
                                                    alt=""
                                                />
                                            ) : order?.payment_method ==
                                              'Rocket' ? (
                                                <img
                                                    src="/assets/dynamic-images/rocket.png"
                                                    alt=""
                                                />
                                            ) : (
                                                <img
                                                    src="/assets/dynamic-images/other.png"
                                                    alt=""
                                                />
                                            )}
                                        </div>
                                        <div>
                                            <p>
                                                Payment Method:
                                                <span>
                                                    {order?.payment_method}
                                                </span>
                                            </p>
                                            <p>
                                                Payment No:
                                                <span>
                                                    {order?.payment_number}
                                                </span>
                                            </p>
                                            <p>
                                                Transaction Id:{' '}
                                                <span>
                                                    {
                                                        order?.payment_transation_id
                                                    }
                                                </span>
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </>
                    )}

                    <div className="form-input-wrapper mt-4">
                        <div className="form-input-header">
                            <h2>Order Information</h2>
                        </div>
                        <div className="form-input-body">
                            <div className="row">
                                <div className="order-all-table order-single-table">
                                    <Table responsive>
                                        <thead>
                                            <tr>
                                                <th>#</th>
                                                <th>SL</th>
                                                <th>Image</th>
                                                <th>Name</th>
                                                <th>Size</th>
                                                <th>Color</th>
                                                <th>Quantity</th>
                                                <th>Price</th>
                                                <th>Total Price</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {order_items.map((item, index) => (
                                                <tr key={item.id}>
                                                    <td>{index + 1}</td>
                                                    <td>
                                                        {item?.product_code}
                                                    </td>
                                                    <td>
                                                        {item.product_details
                                                            .images ? (
                                                            <img
                                                                src={`${baseUri}/${item.product_details.images[0].image_path}`}
                                                                alt={
                                                                    item
                                                                        .product_details
                                                                        ?.name
                                                                }
                                                                width="50"
                                                            />
                                                        ) : (
                                                            <span>
                                                                No image
                                                                available
                                                            </span>
                                                        )}
                                                    </td>
                                                    <td>{item.product_name}</td>
                                                    <td>{item.size}</td>
                                                    <td>{item.color}</td>
                                                    <td>{item.quantity}</td>
                                                    <td>
                                                        {shop?.country == 1
                                                            ? '৳'
                                                            : '$'}{' '}
                                                        {parseFloat(
                                                            item.price,
                                                        ).toFixed(2)}
                                                    </td>
                                                    <td>
                                                        {shop?.country == 1
                                                            ? '৳'
                                                            : '$'}{' '}
                                                        {(
                                                            parseFloat(
                                                                item.price,
                                                            ) *
                                                            parseFloat(
                                                                item.quantity,
                                                            )
                                                        ).toFixed(2)}
                                                    </td>
                                                </tr>
                                            ))}
                                            <tr>
                                                <td colSpan={6}></td>
                                                <td>Sub Total</td>
                                                <td>
                                                    {shop?.country == 1
                                                        ? '৳'
                                                        : '$'}{' '}
                                                    {totalPrice.toFixed(2)}
                                                </td>
                                            </tr>

                                            <tr>
                                                <td colSpan={6}></td>
                                                <td>Discount</td>
                                                <td>
                                                    {shop?.country == 1
                                                        ? '৳'
                                                        : '$'}{' '}
                                                    {discount.toFixed(2)}
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colSpan={6}></td>
                                                <td>
                                                    Sub Total (After Discount)
                                                </td>
                                                <td>
                                                    {shop?.country == 1
                                                        ? '৳'
                                                        : '$'}{' '}
                                                    {afterDiscount.toFixed(2)}
                                                </td>
                                            </tr>
                                            <tr>
                                                <td colSpan={6}></td>
                                                <td>Delivery Charge</td>
                                                <td>
                                                    {shop?.country == 1
                                                        ? '৳'
                                                        : '$'}{' '}
                                                    {deliveryCharge.toFixed(2)}
                                                </td>
                                            </tr>

                                            <tr>
                                                <td colSpan={6}></td>
                                                <td>Vat/Tax ({vatTax}%)</td>
                                                <td>
                                                    {shop?.country == 1
                                                        ? '৳'
                                                        : '$'}{' '}
                                                    {vatAmount.toFixed(2)}
                                                </td>
                                            </tr>

                                            {order?.order_type != 0 && (
                                                <tr>
                                                    <td colSpan={6}></td>
                                                    <td>Already Paid</td>
                                                    <td>
                                                        {shop?.country == 1
                                                            ? '৳'
                                                            : '$'}{' '}
                                                        {advancePayment.toFixed(
                                                            2,
                                                        )}
                                                    </td>
                                                </tr>
                                            )}

                                            <tr>
                                                <td colSpan={6}></td>
                                                <td>
                                                    <b>Total Due</b>
                                                </td>
                                                <td>
                                                    {shop?.country == 1
                                                        ? '৳'
                                                        : '$'}{' '}
                                                    {totalDue.toFixed(2)}
                                                </td>
                                            </tr>
                                        </tbody>
                                    </Table>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Customer Information */}
                    <div className="form-input-wrapper mt-4">
                        <div className="form-input-header">
                            <h2>
                                Customer Information ({orderData?.total_reports}
                                )
                            </h2>

                            <div className="customer-rating">
                                {orderData?.average_rating ? (
                                    <>
                                        {/* <span>
                                            <b>Customer Rating:</b>{' '}

                                        </span> */}
                                        <div className="star-rating mb-0 ">
                                            {[1, 2, 3, 4, 5].map(star => (
                                                <span
                                                    key={star}
                                                    className={
                                                        star <=
                                                        orderData?.average_rating
                                                            ? 'filled-star'
                                                            : 'empty-star'
                                                    }
                                                    style={{
                                                        color:
                                                            star <=
                                                            orderData?.average_rating
                                                                ? '#ffcc00'
                                                                : '#ddd',
                                                    }}>
                                                    ★
                                                </span>
                                            ))}
                                        </div>
                                    </>
                                ) : (
                                    ''
                                )}
                            </div>
                        </div>
                        <div className="form-input-body">
                            <div className="row">
                                <div className="col-md-4">
                                    <div className="form-input-item">
                                        <label htmlFor="name">Name</label>
                                        <input
                                            type="text"
                                            name="name"
                                            id="name"
                                            value={order?.name}
                                            disabled
                                        />
                                    </div>
                                </div>
                                <div className="col-md-4">
                                    <div className="form-input-item">
                                        <label htmlFor="email">Email</label>
                                        <input
                                            type="email"
                                            name="email"
                                            id="email"
                                            value={order?.email}
                                            disabled
                                        />
                                    </div>
                                </div>
                                <div className="col-md-4">
                                    <div className="form-input-item">
                                        <label htmlFor="phone">Phone</label>
                                        <input
                                            type="number"
                                            name="phone"
                                            id="phone"
                                            value={order?.phone}
                                            disabled
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="row">
                                <div className="col-md-4">
                                    <div className="form-input-item">
                                        <label htmlFor="division">
                                            Division
                                        </label>
                                        <input
                                            type="text"
                                            name="division"
                                            id="division"
                                            value={order?.division}
                                            disabled
                                        />
                                    </div>
                                </div>
                                <div className="col-md-4">
                                    <div className="form-input-item">
                                        <label htmlFor="district">
                                            District
                                        </label>
                                        <input
                                            type="text"
                                            name="district"
                                            id="district"
                                            value={order?.district}
                                            disabled
                                        />
                                    </div>
                                </div>
                                <div className="col-md-4">
                                    <div className="form-input-item">
                                        <label htmlFor="upazila">Upazila</label>
                                        <input
                                            type="text"
                                            name="upazila"
                                            id="upazila"
                                            value={order?.upazila}
                                            disabled
                                        />
                                    </div>
                                </div>

                                <div className="col-md-4">
                                    <div className="form-input-item">
                                        <label htmlFor="address">Address</label>
                                        <input
                                            type="text"
                                            name="address"
                                            id="address"
                                            value={order?.address}
                                            disabled
                                        />
                                    </div>
                                </div>
                                <div className="col-md-4">
                                    <div className="form-input-item">
                                        <label htmlFor="order_status">
                                            Order Status
                                        </label>
                                        <Select
                                            classNamePrefix="custom-select"
                                            name="order_status"
                                            value={
                                                options.find(
                                                    option =>
                                                        option.value ==
                                                        selectedOption?.value,
                                                ) || null
                                            }
                                            onChange={e =>
                                                SelectInputsHandler(
                                                    e,
                                                    'order_status',
                                                )
                                            }
                                            options={options}
                                            isClearable={true}
                                            required
                                        />
                                    </div>
                                </div>

                                {selectedOption?.value === 'shipped' && (
                                    <div className="col-md-4">
                                        <div className="form-input-item">
                                            <label htmlFor="select_courier">
                                                Select Courier
                                            </label>
                                            <Select
                                                classNamePrefix="custom-select"
                                                name="select_courier"
                                                value={
                                                    courier.find(
                                                        option =>
                                                            option.value ==
                                                            selectedCourier?.value,
                                                    ) || null
                                                }
                                                onChange={e =>
                                                    SelectCourierHandler(
                                                        e,
                                                        'select_courier',
                                                    )
                                                }
                                                options={courier}
                                                isClearable={true}
                                                required
                                            />
                                        </div>
                                    </div>
                                )}
                                {selectedOption?.value === 'shipped' && (
                                    <>
                                        {selectedCourier?.value == 0 ||
                                        selectedCourier?.value == null ? (
                                            ''
                                        ) : (
                                            <div className="row">
                                                {selectedCourier?.value == 1 &&
                                                selectedOption?.value ==
                                                    'shipped' ? (
                                                    <Pathao
                                                        userId={user?.id}
                                                        baseUri={baseUri}
                                                        onCityChange={
                                                            handleCityChange
                                                        }
                                                        onZoneChange={
                                                            handleZoneChange
                                                        }
                                                        onAreaChange={
                                                            handleAreaChange
                                                        }
                                                    />
                                                ) : (
                                                    ''
                                                )}

                                                <div
                                                    className={
                                                        selectedCourier?.value ==
                                                            1 &&
                                                        selectedOption?.value ==
                                                            'shipped'
                                                            ? 'col-md-3'
                                                            : 'col-md-12'
                                                    }>
                                                    <div className="form-input-item">
                                                        <label htmlFor="item_weight">
                                                            Percel Weight{' '}
                                                            <span className="text-danger">
                                                                *
                                                            </span>
                                                        </label>
                                                        <input
                                                            type="number"
                                                            name="item_weight"
                                                            id="item_weight"
                                                            onChange={
                                                                inputsHandler
                                                            }
                                                            value={
                                                                inputField.item_weight
                                                            }
                                                            placeholder="Add percel weight"
                                                            required
                                                        />
                                                    </div>
                                                </div>
                                                <div className="col-md-6">
                                                    <div className="form-input-item">
                                                        <label htmlFor="special_instruction">
                                                            Special Instruction{' '}
                                                            <span className="text-danger">
                                                                *
                                                            </span>
                                                        </label>
                                                        <textarea
                                                            name="special_instruction"
                                                            id="special_instruction"
                                                            onChange={
                                                                inputsHandler
                                                            }
                                                            value={
                                                                inputField.special_instruction
                                                            }
                                                            placeholder="Special Instruction"
                                                            required></textarea>
                                                    </div>
                                                </div>
                                                <div className="col-md-6">
                                                    <div className="form-input-item">
                                                        <label htmlFor="item_description">
                                                            Say Something Your
                                                            Product Alerting
                                                            Delivery Mean{' '}
                                                            <span className="text-danger">
                                                                *
                                                            </span>
                                                        </label>
                                                        <textarea
                                                            name="item_description"
                                                            id="item_description"
                                                            onChange={
                                                                inputsHandler
                                                            }
                                                            value={
                                                                inputField.item_description
                                                            }
                                                            placeholder="Say Something Your Product Alerting Delivery Mean"
                                                            required></textarea>
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="order-update-all-btn d-flex align-items-center gap-3 justify-content-end mb-3">
                        <button
                            type="button"
                            className="custom-btn-alt"
                            onClick={submitOrderStatus}
                            disabled={loading}>
                            {loading ? <span>Loading...</span> : 'Save Order'}
                        </button>

                        <button
                            type="button"
                            className="custom-btn-alt custom-btn-alt-secondary"
                            onClick={() => generateInvoice(routeOrderId)}>
                            Invoice Download
                        </button>
                        <button
                            type="button"
                            className="custom-btn-alt"
                            onClick={openModal}>
                            Order Report
                        </button>
                    </div>
                </form>
            </div>
            <OrderReportModel
                isModalOpen={isModalOpen}
                closeModal={closeModal}
                orderData={order}
            />
        </>
    )
}

OrderDetailsPage.layout = DashboardLayout

export default OrderDetailsPage
