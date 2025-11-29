'use client'

import React from 'react'
import {
    Chart as ChartJS,
    LineElement,
    CategoryScale,
    LinearScale,
    PointElement,
    Tooltip,
    Legend,
} from 'chart.js'
import { Line } from 'react-chartjs-2'
import useSWR from 'swr'
import axios from 'axios'
import { subDays, format, isAfter } from 'date-fns'
import { useAuth } from '@/hooks/auth'
import { useShop } from '@/hooks/ShopContext'

ChartJS.register(
    LineElement,
    CategoryScale,
    LinearScale,
    PointElement,
    Tooltip,
    Legend,
)

const VisitorLineChart = () => {
    const { user } = useAuth({ middleware: 'auth' })
    const { shop } = useShop()

    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL

    const visitorUrl =
        user && shop
            ? `${baseUri}/api/visitor-chart-data?user_id=${user.id}&shop_id=${shop.id}`
            : null

    const orderUrl =
        user && shop
            ? `${baseUri}/api/order-chart-data?user_id=${user.id}&shop_id=${shop.id}`
            : null

    const fetcher = async url => {
        const res = await axios.get(url)
        return res.data.data
    }

    const { data: visitorData, error: visitorError } = useSWR(
        visitorUrl,
        fetcher,
        { revalidateOnFocus: false },
    )
    const { data: orderData, error: orderError } = useSWR(orderUrl, fetcher, {
        revalidateOnFocus: false,
    })

    const processDataByDay = (data = [], key = 'created_at') => {
        const today = new Date()
        const last15Days = subDays(today, 15)
        const countByDate = {}

        data.forEach(item => {
            const date = new Date(item[key])
            if (isAfter(date, last15Days)) {
                const dayKey = format(date, 'MM-dd')
                countByDate[dayKey] = (countByDate[dayKey] || 0) + 1
            }
        })

        const labels = []
        const counts = []

        for (let i = 15; i >= 0; i--) {
            const date = subDays(today, i)
            const dayKey = format(date, 'MM-dd')
            labels.push(dayKey)
            counts.push(countByDate[dayKey] || 0)
        }

        return { labels, counts }
    }

    const visitorProcessed = processDataByDay(visitorData || [])
    const orderProcessed = processDataByDay(orderData || [])

    const chartData = {
        labels: visitorProcessed.labels,
        datasets: [
            {
                label: 'Daily Visitors',
                data: visitorProcessed.counts,
                borderColor: '#7922e6',
                backgroundColor: 'rgba(121, 34, 230, 0.2)',
                tension: 0.4,
                fill: true,
            },
            {
                label: 'Daily Orders',
                data: orderProcessed.counts,
                borderColor: '#1abc9c',
                backgroundColor: 'rgba(26, 188, 156, 0.2)',
                tension: 0.4,
                fill: true,
            },
        ],
    }

    const options = {
        responsive: true,
        plugins: {
            legend: {
                display: true,
                position: 'top',
            },
        },
        scales: {
            y: {
                beginAtZero: true,
            },
        },
    }

    return (
        <div className="row mt-4">
            <div className="col-12">
                <div className="shop-product-stack-item shop-visitor-stack-item">
                    {visitorData && orderData ? (
                        <>
                            <h1 className="visitor-title">
                                Last 15-Day Visitors & Orders
                            </h1>
                            <div style={{ height: '300px' }}>
                                <Line
                                    data={chartData}
                                    options={{
                                        ...options,
                                        responsive: true,
                                        maintainAspectRatio: false,
                                    }}
                                />
                            </div>
                        </>
                    ) : (
                        <div
                            className="skeleton-loader"
                            style={{ height: '330px' }}></div>
                    )}
                    {(visitorError || orderError) && (
                        <p>Error loading chart data.</p>
                    )}
                </div>
            </div>
        </div>
    )
}

export default VisitorLineChart
