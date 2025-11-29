import React, { useState } from 'react'
import toast from 'react-hot-toast'
import LayoutModal from './LayoutModal'

const CustomDateRangeModal = ({ onApply }) => {
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [fromDate, setFromDate] = useState('')
    const [toDate, setToDate] = useState('')

    const openModal = () => {
        setIsModalOpen(true)
    }

    const closeModal = () => {
        setIsModalOpen(false)
    }
    const handleSubmit = e => {
        e.preventDefault()
        if (!fromDate || !toDate) {
            toast.error('Please select both dates')
            return
        }
        if (onApply) {
            onApply({ from_date: fromDate, to_date: toDate })
        }
        setIsModalOpen(false)
    }

    return (
        <>
            {/* <div onClick={openModal} className="custom-btn-alt create-category-btn">
        New Category
      </div> */}
            <div className="option" onClick={openModal}>
                Custom Date Range
            </div>
            <LayoutModal isOpen={isModalOpen} onClose={closeModal}>
                <div className="model-content-wrapper">
                    <form onSubmit={handleSubmit}>
                        <h1 className="model-item-title">Set Date Range</h1>
                        <div className="row">
                            <div className="col-md-6">
                                <div className="form-input-item">
                                    <label htmlFor="from_date">From Date</label>
                                    <input
                                        type="date"
                                        name="from_date"
                                        id="from_date"
                                        value={fromDate}
                                        onChange={e => setFromDate(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>
                            <div className="col-md-6">
                                <div className="form-input-item">
                                    <label htmlFor="to_date">To Date</label>
                                    <input
                                        type="date"
                                        name="to_date"
                                        id="to_date"
                                        value={toDate}
                                        onChange={e => setToDate(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="model-btn-items mt-2">
                            <button type="submit" className="custom-btn-alt">
                                Apply Date Range
                            </button>
                            <button
                                className="close-button"
                                onClick={closeModal}>
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            </LayoutModal>
        </>
    )
}

export default CustomDateRangeModal
