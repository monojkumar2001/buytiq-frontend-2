import useSWR from 'swr'
import { useState } from 'react'

import { FaUsers } from 'react-icons/fa6'
import DashboardLayout from '@/components/Layouts/DashboardLayout'
import { useAuth } from '@/hooks/auth'
import { useShop } from '@/hooks/ShopContext'
import Head from 'next/head'
import { TbMoodSad2 } from 'react-icons/tb'
import RequestWithdrawModel from '@/components/AllModel/RequestWithdrawModel'
import { FaMoneyBillWave } from 'react-icons/fa'

const fetcher = url => fetch(url).then(res => res.json())

const WithdrawPaymentPage = () => {
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const { user } = useAuth({ middleware: 'auth' })
    const { shop } = useShop()

    const [currentPage, setCurrentPage] = useState(1)
    const itemsPerPage = 10

    const withdrawals = [
        {
            id: 1,
            name: 'Monoj Kumar',
            method: 'bkash',
            amount: 1200,
            status: 'pending',
            created_at: '2025-05-15T12:34:56',
        },
        {
            id: 2,
            name: 'John Doe',
            method: 'nagad',
            amount: 800,
            status: 'approved',
            created_at: '2025-05-14T11:00:00',
        },
        // Add more dummy data as needed
    ]

    // Pagination calculations
    const totalPagesUsers = Math.ceil(withdrawals.length / itemsPerPage)
    const startIndexUsers = (currentPage - 1) * itemsPerPage
    const endIndexUsers = startIndexUsers + itemsPerPage
    const currentWithdrawals = withdrawals.slice(startIndexUsers, endIndexUsers)

    const handleUserPageChange = page => {
        setCurrentPage(page)
    }

    return (
        <>
            <Head>
                <title>Withdraw Your Earnings – BuyTiq Payment Dashboard</title>
                <meta
                    name="description"
                    content="Securely withdraw your affiliate or vendor earnings from BuyTiq. Fast, easy, and reliable payment methods available."
                />
                <meta
                    name="keywords"
                    content="BuyTiq withdraw, payment withdrawal, earn money, payout, affiliate payment, vendor earnings, withdraw funds"
                />

                <meta
                    property="og:title"
                    content="Withdraw Your Earnings – BuyTiq Payment Dashboard"
                />
                <meta
                    property="og:description"
                    content="Manage and withdraw your BuyTiq earnings effortlessly. Choose from multiple secure payment methods and get paid on time."
                />
                <meta
                    property="og:url"
                    content="https://www.buytiq.com/withdraw-payment"
                />
                <meta property="og:type" content="website" />
                <meta property="og:site_name" content="BuyTiq" />
                <meta property="og:image" content="/assets/img/meta/1.jpg" />
                <meta property="image" content="/assets/img/meta/1.jpg" />

                <link
                    rel="canonical"
                    href="https://www.buytiq.com/withdraw-payment"
                />
                <meta name="robots" content="index, follow" />
                <link rel="icon" type="image/png" href="/favicon.png" />
            </Head>

            <div className="dashboard-content-wrapper">
                <div className="d-flex align-items-center justify-content-between gap-3">
                    <div className="busines-name-welcome">
                        <div className="shop-details-title">
                            <h4>Withdraw Earnings</h4>
                        </div>
                    </div>
                    <RequestWithdrawModel />
                </div>

                <div className="row mt-4">
                    <div className="col-md-4 col-lg-3">
                        <div className="order-sale-item-con">
                            <div className="order-sale-item">
                                <p>Available Balance</p>
                                <h3>1500 BDT</h3>
                            </div>
                            <div className="order-sale-item">
                                <span>
                                    <FaMoneyBillWave />
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-4 col-lg-3">
                        <div className="order-sale-item-con">
                            <div className="order-sale-item">
                                <p>Minimum Withdraw</p>
                                <h3>500 BDT </h3>
                            </div>
                            <div className="order-sale-item">
                                <span>
                                    <FaUsers />
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-4 col-lg-3">
                        <div className="order-sale-item-con">
                            <div className="order-sale-item">
                                <p>Withdrawal Fee</p>
                                <h3>2% </h3>
                            </div>
                            <div className="order-sale-item">
                                <span>
                                    <FaUsers />
                                </span>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-4 col-lg-3">
                        <div className="order-sale-item-con">
                            <div className="order-sale-item">
                                <p>Total Sales</p>
                                <h3>00</h3>
                            </div>
                            <div className="order-sale-item">
                                <span>
                                    <FaUsers />
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="row mt-4">
                    <div className="col-md-12">
                        <div className="shop-product-stack-item">
                            <div className="shop-details-title ">
                                <h4>Withdrawal History</h4>
                            </div>
                            <div className="order-all-table mt-3">
                                <div className="table-responsive">
                                    <table className="table table-hover">
                                        <thead>
                                            <tr>
                                                <th>#</th>
                                                <th>Name</th>
                                                <th>Date</th>
                                                <th>Method</th>
                                                <th>Amount</th>
                                                <th>Status</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {currentWithdrawals.length > 0 ? (
                                                currentWithdrawals.map(
                                                    (withdrawal, index) => (
                                                        <tr key={withdrawal.id}>
                                                            <th>
                                                                {startIndexUsers +
                                                                    index +
                                                                    1}
                                                            </th>
                                                            <td>
                                                                {
                                                                    withdrawal.name
                                                                }
                                                            </td>
                                                            <td>
                                                                {new Date(
                                                                    withdrawal.created_at,
                                                                ).toLocaleDateString(
                                                                    'en-GB',
                                                                )}
                                                            </td>
                                                            <td>
                                                                {
                                                                    withdrawal.method
                                                                }
                                                            </td>
                                                            <td>
                                                                {
                                                                    withdrawal.amount
                                                                }{' '}
                                                                BDT
                                                            </td>
                                                            <td>
                                                                <span
                                                                    className={`custom-btn-alt ${
                                                                        withdrawal.status ===
                                                                        'pending'
                                                                            ? 'bg-warning'
                                                                            : 'bg-success'
                                                                    }`}>
                                                                    {
                                                                        withdrawal.status
                                                                    }
                                                                </span>
                                                            </td>
                                                        </tr>
                                                    ),
                                                )
                                            ) : (
                                                <tr>
                                                    <td colSpan="6">
                                                        <div className="search-product-item-list pt-0 text-center">
                                                            <h2>
                                                                <TbMoodSad2 />
                                                            </h2>
                                                            <div className="shop-details-title">
                                                                <h4 className="px-3">
                                                                    No data
                                                                    found
                                                                </h4>
                                                            </div>
                                                        </div>
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                            {totalPagesUsers > 1 && (
                                <div className="pagination-wrapper">
                                    <ul className="pagination">
                                        <li className="page-item">
                                            <button
                                                disabled={currentPage === 1}
                                                onClick={() =>
                                                    handleUserPageChange(
                                                        currentPage - 1,
                                                    )
                                                }
                                                className="page-link">
                                                Prev
                                            </button>
                                        </li>

                                        {[...Array(totalPagesUsers)].map(
                                            (_, index) => (
                                                <li
                                                    key={index + 1}
                                                    className={`page-item ${
                                                        currentPage ===
                                                        index + 1
                                                            ? 'active'
                                                            : ''
                                                    }`}>
                                                    <button
                                                        className="page-link"
                                                        onClick={() =>
                                                            handleUserPageChange(
                                                                index + 1,
                                                            )
                                                        }>
                                                        {index + 1}
                                                    </button>
                                                </li>
                                            ),
                                        )}

                                        <li className="page-item">
                                            <button
                                                disabled={
                                                    currentPage ===
                                                    totalPagesUsers
                                                }
                                                onClick={() =>
                                                    handleUserPageChange(
                                                        currentPage + 1,
                                                    )
                                                }
                                                className="page-link">
                                                Next
                                            </button>
                                        </li>
                                    </ul>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

WithdrawPaymentPage.layout = DashboardLayout

export default WithdrawPaymentPage
