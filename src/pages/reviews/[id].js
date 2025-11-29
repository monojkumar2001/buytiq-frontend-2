import React, { useState } from 'react'
import DashboardLayout from '@/components/Layouts/DashboardLayout'
import { fetcher } from '@/lib/fetcher'
import useSWR, { mutate } from 'swr'
import { useRouter } from 'next/router'
import axios from 'axios'
import toast from 'react-hot-toast'
import Head from 'next/head'

function ShowReview() {
    const baseUri = process.env.NEXT_PUBLIC_BACKEND_URL
    const router = useRouter()
    const { id } = router.query

    // Fetch review Data
    const { data, error, isLoading } = useSWR(
        id ? `${baseUri}/api/show/review/${id}` : null,
        fetcher,
    )

    const [reply, setReply] = useState('')

    if (isLoading) return <div>Loading...</div>
    if (error) return <div>Error: {error.message}</div>
    if (!data || data.error) return <div>Review Not Found</div>

    const review = data.data

    // Handle Reply Submission
    const handleReplySubmit = async () => {
        if (!reply.trim()) {
            toast.error('Reply cannot be empty.')
            return
        }

        try {
            await axios.post(`${baseUri}/api/reviews/reply`, {
                product_id: review.product_id,
                shop_id: review.shop_id,
                parent_id: review.id,
                name: 'Admin',
                email: 'admin@example.com',
                review: reply,
            })

            toast.success('Reply added successfully!')
            setReply('')
            mutate(`${baseUri}/show/review/${id}`) // Refresh data
        } catch (error) {
            toast.error('Failed to add reply. Try again.')
        }
    }

    return (
        <>
            <Head>
                <title>
                    View Review - Customer Feedback for Your BuyTiq Product
                </title>
                <meta property="og:site_name" content="BuyTiq" />
                <meta
                    name="google-site-verification"
                    content="WjLWyjryf6y_7lzImaVsvu4CF7xc-qDidzIKD47dmVo"
                />
                <meta property="og:type" content="website" />
                <meta
                    property="og:url"
                    content={`https://www.buytiq.com/reviews/${id}`}
                />
                <link
                    rel="canonical"
                    href={`https://www.buytiq.com/reviews/${id}`}
                />
                <meta
                    name="description"
                    content="Read the details of a specific customer review for your product on BuyTiq. Analyze customer feedback to improve your product offerings and enhance customer satisfaction."
                />
                <meta
                    property="og:description"
                    content="Read the details of a specific customer review for your product on BuyTiq. Analyze customer feedback to improve your product offerings and enhance customer satisfaction."
                />
                <meta
                    property="og:title"
                    content=" View Review - Customer Feedback for Your BuyTiq Product"
                />
                <meta property="og:image" content="/assets/img/meta/1.jpg" />
                <meta property="image" content="/assets/img/meta/1.jpg" />
                <meta
                    name="keywords"
                    content="view review, single review, customer feedback, BuyTiq product review, product review details, customer opinion, product rating, eCommerce review, feedback analysis"
                />
                <meta name="robots" content="index, follow" />
                <link rel="icon" type="image/png" href="/favicon.png" />
            </Head>
            <div className="dashboard-content-wrapper">
                <div className="review-content-details">
                    <h2>Review Details</h2>
                    <div className="review-details">
                        <p>
                            <strong>Name:</strong> {review.name}
                        </p>
                        <p>
                            <strong>Email:</strong> {review.email}
                        </p>
                        <p>
                            <strong>Rating:</strong> {review.rating}
                        </p>
                        <p>
                            <strong>Message:</strong> {review.review}
                        </p>

                        {/* Replies Section */}
                        {review.replies && review.replies.length > 0 && (
                            <div className="review-replies">
                                <h3>Reply</h3>
                                {review.replies.map(reply => (
                                    <p key={reply.id}>
                                        <strong>Admin:</strong> {reply.review}
                                    </p>
                                ))}
                            </div>
                        )}

                        {/* Reply Input Box */}
                        <div className="reply-section">
                            <div className="form-input-item">
                                <textarea
                                    placeholder="Write your reply..."
                                    value={reply}
                                    onChange={e => setReply(e.target.value)}
                                    cols="30"
                                    rows="4"></textarea>
                            </div>
                            <div className="replay-btn-area">
                                <button
                                    className="custom-btn-alt"
                                    onClick={handleReplySubmit}>
                                    Submit Reply
                                </button>
                                <button
                                    className="custom-btn-alt back-review-btn"
                                    onClick={() => router.back()}>
                                    Back to Reviews
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

ShowReview.layout = DashboardLayout
export default ShowReview
