import React, { useState, useEffect } from 'react'
import axios from '@/lib/axios'
import { toast } from 'react-hot-toast'
import { IoClose } from 'react-icons/io5'
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd'
import { MdDragIndicator } from 'react-icons/md'

const AdditionalSetting = ({
    setting = {},
    customThemeActive,
    onClose,
    handleLeftBannerToggle,
}) => {
    const [settings, setSettings] = useState({
        slider: setting.slider || false,
        top_category: setting.top_category || false,
        today_sell: setting.today_sell || false,
        new_arrival: setting.new_arrival || false,
        new_arrival_banner: setting.new_arrival_banner || false,
        top_selling: setting.top_selling || false,
        offer_product: setting.offer_product || false,
        hot_deal: setting.hot_deal || false,
        flash_deal: setting.flash_deal || false,
        top_rated: setting.top_rated || false,
        customer_benefit: setting.customer_benefit || false,
    })

    // Section order state
    const [sectionOrder, setSectionOrder] = useState([
        'slider',
        'top_category',
        'today_sell',
        'new_arrival',
        'new_arrival_banner',
        'top_selling',
        'offer_product',
        'hot_deal',
        'flash_deal',
        'top_rated',
        'customer_benefit',
    ])

    const [loading, setLoading] = useState(false) // Loading state

    // ✅ Update state when `setting` prop changes
    useEffect(() => {
        setSettings({
            slider: setting.slider || false,
            top_category: setting.top_category || false,
            today_sell: setting.today_sell || false,
            new_arrival: setting.new_arrival || false,
            new_arrival_banner: setting.new_arrival_banner || false,
            top_selling: setting.top_selling || false,
            offer_product: setting.offer_product || false,
            hot_deal: setting.hot_deal || false,
            flash_deal: setting.flash_deal || false,
            top_rated: setting.top_rated || false,
            customer_benefit: setting.customer_benefit || false,
        })

        // Load section order from setting
        if (setting.section_order) {
            try {
                const order = typeof setting.section_order === 'string' 
                    ? JSON.parse(setting.section_order) 
                    : setting.section_order
                setSectionOrder(order)
            } catch (e) {
                console.error('Error parsing section_order:', e)
            }
        }
    }, [setting])

    const handleToggle = key => {
        setSettings(prev => ({ ...prev, [key]: !prev[key] }))
        handleLeftBannerToggle(key, !settings[key])
    }

    // Handle drag end
    const handleDragEnd = (result) => {
        if (!result.destination) return

        const items = Array.from(sectionOrder)
        const [reorderedItem] = items.splice(result.source.index, 1)
        items.splice(result.destination.index, 0, reorderedItem)

        setSectionOrder(items)
    }

    const handleSubmit = async e => {
        e.preventDefault()
        setLoading(true) // Start loading

        try {
            const res = await axios.post(`/api/update-shop/${setting.id}`, {
                ...settings, // Send settings as the request body
                template_type: customThemeActive, // Include template_type correctly
                section_order: JSON.stringify(sectionOrder), // Save section order
            })

            if (res.data.status === 200) {
                toast.success('Permission Updated Successfully!', {
                    duration: 3000,
                    position: 'top-right',
                })
            } else {
                toast.error('Failed to update settings.', {
                    duration: 4000,
                    position: 'top-right',
                })
            }
        } catch (error) {
            console.error('Something went wrong:', error)
            toast.error('Something went wrong!', {
                duration: 4000,
                position: 'top-right',
            })
        } finally {
            setLoading(false) // Stop loading
        }
    }

    // Get section label
    const getSectionLabel = (key) => {
        const labels = {
            slider: 'Banner Slider',
            top_category: 'Top Category',
            today_sell: "Today's Sell",
            new_arrival: 'New Arrivals',
            new_arrival_banner: 'New Arrival Banner',
            top_selling: 'Top Selling Products',
            offer_product: 'Offer Products',
            hot_deal: 'Hot Deals',
            flash_deal: 'Flash Deals',
            top_rated: 'Top Rated Products',
            customer_benefit: 'Customer Benefits',
        }
        return labels[key] || key.replace(/_/g, ' ').toUpperCase()
    }

    return (
        <div className="row">
            <div className="col-md-12">
                <form onSubmit={handleSubmit}>
                    <div className="form-input-wrapper custom-theme-item-wrapper">
                        <div className="form-input-header custom-theme-item-header">
                            <h2>Permission Custom Theme </h2>
                            <button
                                type="button"
                                className="delivery-remove-btn custom-theme-remove-btn"
                                onClick={onClose}>
                                <IoClose />
                            </button>
                        </div>
                        <div className="form-input-body">
                            <div className="drag-info-message mb-3">
                                <p style={{fontSize: '13px', color: '#666', marginBottom: '8px'}}>
                                    <strong>💡 Tip:</strong> Drag sections to reorder them on your homepage
                                </p>
                            </div>
                            
                            <DragDropContext onDragEnd={handleDragEnd}>
                                <Droppable droppableId="sections">
                                    {(provided) => (
                                        <div
                                            {...provided.droppableProps}
                                            ref={provided.innerRef}>
                                            {sectionOrder.map((key, index) => (
                                                <Draggable
                                                    key={key}
                                                    draggableId={key}
                                                    index={index}>
                                                    {(provided, snapshot) => (
                                                        <div
                                                            ref={provided.innerRef}
                                                            {...provided.draggableProps}
                                                            className={`custom-theme-permission-item ${snapshot.isDragging ? 'dragging' : ''}`}
                                                            style={{
                                                                ...provided.draggableProps.style,
                                                                marginBottom: '8px',
                                                            }}>
                                                            <div className="d-flex align-items-center gap-2">
                                                                <div
                                                                    {...provided.dragHandleProps}
                                                                    className="drag-handle"
                                                                    style={{
                                                                        cursor: 'grab',
                                                                        color: '#999',
                                                                        fontSize: '20px',
                                                                    }}>
                                                                    <MdDragIndicator />
                                                                </div>
                                                                <label className="permission-item-text">
                                                                    {getSectionLabel(key)}
                                                                </label>
                                                            </div>
                                                            <label className="d-flex align-items-center gap-2">
                                                                <input
                                                                    type="checkbox"
                                                                    className="toggle-checkbox"
                                                                    checked={settings[key]}
                                                                    onChange={() => handleToggle(key)}
                                                                />
                                                                <span className="toggle"></span>
                                                                <span className="status-label">
                                                                    {settings[key] ? '[Yes]' : '[No]'}
                                                                </span>
                                                            </label>
                                                        </div>
                                                    )}
                                                </Draggable>
                                            ))}
                                            {provided.placeholder}
                                        </div>
                                    )}
                                </Droppable>
                            </DragDropContext>

                            <button
                                type="submit"
                                className="custom-btn-alt mt-3 w-100"
                                disabled={loading}>
                                {loading ? 'Updating...' : 'Update Setting'}
                            </button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default AdditionalSetting
