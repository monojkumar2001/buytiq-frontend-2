import React from 'react'
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
} from 'recharts'
const SalesChart = ({ data }) => {
    const chartData =
        data?.monthly_sales && Object.keys(data.monthly_sales).length > 0
            ? Object.entries(data.monthly_sales).map(([month, sales]) => ({
                  month,
                  sales,
              }))
            : [
                  { month: 'Jan', sales: 80 },
                  { month: 'Feb', sales: 90 },
                  { month: 'Mar', sales: 70 },
                  { month: 'Apr', sales: 85 },
                  { month: 'May', sales: 110 },
                  { month: 'Jun', sales: 95 },
                  { month: 'Jul', sales: 75 },
                  { month: 'Aug', sales: 90 },
                  { month: 'Sep', sales: 100 },
                  { month: 'Oct', sales: 85 },
                  { month: 'Nov', sales: 55 },
                  { month: 'Dec', sales: 105 },
              ]
    return (
        <>
            <div className="shop-product-stack-item shop-product-chart-item">
                <div className="shop-details-title">
                    <h4 className=" px-3">Sales Chart</h4>
                </div>
                {chartData.length > 0 ? (
                    <ResponsiveContainer width="100%" height={200}>
                        <LineChart data={chartData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="month" />
                            <YAxis />
                            <Tooltip />
                            <Line
                                type="monotone"
                                dataKey="sales"
                                stroke="#8884d8"
                            />
                        </LineChart>
                    </ResponsiveContainer>
                ) : (
                    <div className="search-product-item-list pt-0">
                        <h2>
                            <TbMoodSad2 />
                        </h2>
                        <div className="shop-details-title">
                            <h4 className=" px-3">No Sales Found</h4>
                        </div>
                    </div>
                )}
            </div>
        </>
    )
}

export default SalesChart
