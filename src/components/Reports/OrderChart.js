// components/Reports/OrderChart.js
import React, { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
const Line = dynamic(() => import('react-chartjs-2').then(mod => mod.Line), { ssr: false });
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';

// Chart.js রেজিস্ট্রেশন
ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
);

// shopId প্রপস হিসেবে গ্রহণ করা হচ্ছে
const OrderChart = ({ filter, baseUri, shopId, dateRange }) => {
    const [chartData, setChartData] = useState({ labels: [], datasets: [] });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
    }, []);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            setError(null);
            try {
                // shopId চেক করা হচ্ছে
                if (!shopId) {
                    setError("Shop ID is missing. Cannot fetch chart data.");
                    setLoading(false);
                    return;
                }

                // API URL এ shop_id ক্যোয়ারি প্যারামিটার হিসেবে যুক্ত করা হয়েছে
                const params = new URLSearchParams({ filter_by: filter, shop_id: shopId });
                if (filter === 'custom' && dateRange) {
                    params.append('from_date', dateRange.from_date);
                    params.append('to_date', dateRange.to_date);
                }
                const response = await fetch(`${baseUri}/api/orders/chart?${params.toString()}`);

                if (!response.ok) {
                    const errorText = await response.text(); // এরর মেসেজ পেতে চেষ্টা করুন
                    throw new Error(`HTTP error! status: ${response.status} - ${errorText}`);
                }
                const data = await response.json();
                // Ensure only labels and datasets are passed to Chart.js
                const safeData = {
                    labels: Array.isArray(data.labels) ? data.labels : [],
                    datasets: Array.isArray(data.datasets) ? data.datasets : [],
                };
                setChartData(safeData);
                if (process.env.NODE_ENV !== 'production') {
                    console.log('OrderChart fetched data:', data);
                }
            } catch (err) {
                console.error("Failed to fetch chart data:", err);
                setError(`Failed to load chart data: ${err.message}. Please try again later.`);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [filter, baseUri, shopId, dateRange]); // filter, baseUri এবং shopId পরিবর্তন হলে ডেটা রি-ফেচ হবে

    if (loading) {
        return <p>Loading chart data...</p>;
    }

    if (error) {
        return <p className="text-red-500">Error: {error}</p>;
    }

    const options = {
        responsive: true,
        plugins: {
            legend: { position: 'top' },
            title: {
                display: true,
                text: `Order Summary (${filter.replace('_', ' ').toUpperCase()}) for Shop ID: ${shopId}`, // টাইটেলে শপ আইডি যোগ করা হলো
            },
        },
        scales: {
            y: {
                beginAtZero: true,
            },
        },
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4">Order Analytics</h2>
        {chartData.labels.length > 0 ? (
            isClient ? (
                <div style={{ height: 280 }}>
                    <Line options={{ ...options, maintainAspectRatio: false }} data={chartData} />
                </div>
            ) : (
                null
            )
        ) : (
            <p>No data available for the selected period for Shop ID: {shopId}.</p>
        )}
        </div>
    );
};

export default OrderChart;