import React, { useState, useEffect } from 'react'
import DashboardLayout from '@/components/Layouts/DashboardLayout'
import { FaMoneyBillWave } from 'react-icons/fa'
import { MdDateRange } from 'react-icons/md'
import { FiUsers } from 'react-icons/fi'
import CustomDateRangeModal from '@/components/AllModel/CustomDateRangeModal'
import OrderChart from '@/components/Reports/OrderChart'
import Link from 'next/link'
import Head from 'next/head'
import { useAuth } from '@/hooks/auth'
import { useShop } from '@/hooks/ShopContext'

const ReportsPage = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedOption, setSelectedOption] = useState('This Month');
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL;
    const [filter, setFilter] = useState('month');
    const { user } = useAuth({ middleware: 'auth' })
    const { shop } = useShop()
    const [shopId, setShopId] = useState(null);
    const [chartTotals, setChartTotals] = useState(null);
    const [dateRange, setDateRange] = useState(null);

    useEffect(() => {
        if (shop?.id) setShopId(shop.id)
    }, [shop])

    const handleDropdownToggle = () => {
        setIsOpen(!isOpen);
    };

    const handleOptionSelect = option => {
        setSelectedOption(option);
        setIsOpen(false);

        
        if (option === 'This Week') {
            setFilter('week');
            setDateRange(null)
        } else if (option === 'Last 15 Days') {
            setFilter('15_days');
            setDateRange(null)
        } else if (option === 'Last Month') {
            setFilter('last_month');
            setDateRange(null)
        } else if (option === 'This Month') {
            setFilter('month');
            setDateRange(null)
        }
    };

    const handleApplyCustomRange = ({ from_date, to_date }) => {
        setSelectedOption('Custom Range')
        setFilter('custom')
        setDateRange({ from_date, to_date })
        setIsOpen(false)
    }

    const [chartData, setChartData] = useState(null)

    useEffect(() => {
        const fetchChart = async () => {
            if (!shopId) return
            const params = new URLSearchParams({ filter_by: filter, shop_id: shopId })
            if (filter === 'custom' && dateRange) {
                params.append('from_date', dateRange.from_date)
                params.append('to_date', dateRange.to_date)
            }
            const res = await fetch(`${baseUri}/api/orders/chart?${params.toString()}`)
            const data = await res.json()
            setChartData(data)
            setChartTotals(data?.totals || null)
        }
        fetchChart()
    }, [filter, shopId, dateRange])

    const LowStockSection = () => {
        const [lowStock, setLowStock] = useState([])
        useEffect(() => {
            const load = async () => {
                if (!shop?.id || !user?.id) return
                const res = await fetch(`${baseUri}/api/dashboard-data/${shop.id}/${user.id}`)
                const data = await res.json()
                setLowStock(data?.low_stock || [])
            }
            load()
        }, [shop, user])

        return (
            <div className="shop-product-stack-item">
                <div className="shop-details-title">
                    <h4>Low Stock Products</h4>
                </div>
                <div className="table-container shop-product-table table-responsive">
                    <table className="table table-hover">
                        <thead>
                            <tr>
                                <th scope="col">#</th>
                                <th scope="col">Name</th>
                                <th scope="col">Price</th>
                                <th scope="col">Quantity</th>
                            </tr>
                        </thead>
                        <tbody>
                            {lowStock.length > 0 ? (
                                lowStock.map((product, index) => (
                                    <tr key={product.id}>
                                        <th scope="row">{index + 1}</th>
                                        <td>{product.name}</td>
                                        <td>{product.current_price}</td>
                                        <td className="text-danger">{product.quantity}</td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="4">No low stock products found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        )
    }

    const [lists, setLists] = useState({ most_sold_items: [], most_canceled_products: [], today_sales_products: [], new_products: [] })
    useEffect(() => {
        const fetchLists = async () => {
            if (!shopId) return
            const params = new URLSearchParams({ filter_by: filter, shop_id: shopId })
            if (filter === 'custom' && dateRange) {
                params.append('from_date', dateRange.from_date)
                params.append('to_date', dateRange.to_date)
            }
            const res = await fetch(`${baseUri}/api/reports/lists?${params.toString()}`)
            const data = await res.json()
            setLists({
                most_sold_items: data?.most_sold_items || [],
                most_canceled_products: data?.most_canceled_products || [],
                today_sales_products: data?.today_sales_products || [],
                new_products: data?.new_products || [],
            })
        }
        fetchLists()
    }, [filter, shopId, dateRange])

    const renderSimpleTable = (title, rows, cols) => (
        <div className="shop-product-stack-item">
            <div className="shop-details-title">
                <h4>{title}</h4>
            </div>
            <div className="table-container shop-product-table table-responsive">
                <table className="table table-hover">
                    <thead>
                        <tr>
                            {cols.map(col => (
                                <th key={col.key} scope="col">{col.label}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {rows.length > 0 ? (
                            rows.map((row, idx) => (
                                <tr key={idx}>
                                    {cols.map(col => (
                                        <td key={col.key}>{row[col.key]}</td>
                                    ))}
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={cols.length}>No data available</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    )

    return ( 

        <>
        
        <Head>
                <title>Reports - Order Report</title>
            </Head>
            <div className="dashboard-content-wrapper">
                <div className="reports-header d-flex align-items-center justify-content-between gap-3 mb-4">
                    <h3 className="dasbhoard-header-title">Order Report</h3>
                    <div className="custom-dropdown">
                        <div
                            className="dropdown-header"
                            onClick={handleDropdownToggle}>
                            {selectedOption || 'Filter Report'}
                        </div>

                        {isOpen && (
                            <div className="dropdown-options">
                                <div
                                    className="option"
                                    onClick={() => handleOptionSelect('This Week')}>
                                    This Week
                                </div>
                                <div
                                    className="option"
                                    onClick={() => handleOptionSelect('Last 15 Days')}>
                                    Last 15 Days
                                </div>
                                <div
                                    className="option"
                                    onClick={() => handleOptionSelect('This Month')}>
                                    This Month
                                </div>
                                <div
                                    className="option"
                                    onClick={() => handleOptionSelect('Last Month')}>
                                    Last Month
                                </div>
                                <CustomDateRangeModal onApply={handleApplyCustomRange} />
                            </div>
                        )}
                    </div>
                </div>
                <div className="row">
                    <div className="col-md-6 col-lg-3 ">
                        <div className="order-sale-item-con">
                            <div className="order-sale-item">
                                <p>Total Sales Amount</p>
                                <h3>{chartTotals ? chartTotals.total_sales_amount : 0}</h3>
                            </div>
                            <div className="order-sale-item">
                                <span>
                                    <FaMoneyBillWave />
                                </span>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-6 col-lg-3 ">
                        <div className="order-sale-item-con">
                            <div className="order-sale-item">
                                <p>Total Sales</p>
                                <h3>{chartTotals ? chartTotals.total_orders : 0}</h3>
                                {chartTotals && (
                                    <small>{chartTotals.start_date} - {chartTotals.end_date}</small>
                                )}
                            </div>
                            <div className="order-sale-item">
                                <span>
                                    <MdDateRange />
                                </span>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-6 col-lg-3 ">
                        <div className="order-sale-item-con">
                            <div className="order-sale-item">
                                <p>Total Item Sales</p>
                                <h3>{chartTotals ? chartTotals.total_revenue : 0}</h3>
                            </div>
                            <div className="order-sale-item">
                                <span>
                                    <FiUsers />
                                </span>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-6 col-lg-3 ">
                        <div className="order-sale-item-con">
                            <div className="order-sale-item">
                                <p>Filter</p>
                                <h3>{selectedOption}</h3>
                            </div>
                            <div className="order-sale-item">
                                <span>
                                    <MdDateRange />
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="row mt-4">
                    <div className="col-md-12">
                        <OrderChart filter={filter} baseUri={baseUri} shopId={shopId} dateRange={dateRange} />
                    </div>
                </div>

                <div className="row mt-4">
                    <div className="col-md-6">
                        <LowStockSection />
                    </div>
                    <div className="col-md-6">
                        {renderSimpleTable('Most Sold Items', lists.most_sold_items.map((i, idx) => ({ index: idx + 1, name: i.name, qty: i.qty })), [
                            { key: 'index', label: '#' },
                            { key: 'name', label: 'Name' },
                            { key: 'qty', label: 'Quantity' },
                        ])}
                    </div>
                </div>

                <div className="row mt-4">
                    <div className="col-md-6">
                        {renderSimpleTable('Most Canceled Products', lists.most_canceled_products.map((i, idx) => ({ index: idx + 1, name: i.name, qty: i.qty })), [
                            { key: 'index', label: '#' },
                            { key: 'name', label: 'Name' },
                            { key: 'qty', label: 'Quantity' },
                        ])}
                    </div>
                    <div className="col-md-6">
                        {renderSimpleTable("Today's Sales Products", lists.today_sales_products.map((i, idx) => ({ index: idx + 1, name: i.name, qty: i.qty })), [
                            { key: 'index', label: '#' },
                            { key: 'name', label: 'Name' },
                            { key: 'qty', label: 'Quantity' },
                        ])}
                    </div>
                </div>

                <div className="row mt-4">
                    <div className="col-md-12">
                        {renderSimpleTable('New Products', lists.new_products.map((p, idx) => ({ index: idx + 1, name: p.name, price: p.current_price, qty: p.quantity })), [
                            { key: 'index', label: '#' },
                            { key: 'name', label: 'Name' },
                            { key: 'price', label: 'Price' },
                            { key: 'qty', label: 'Quantity' },
                        ])}
                    </div>
                </div>
            </div>
            
            </>
    )
}
ReportsPage.layout = DashboardLayout

export default ReportsPage