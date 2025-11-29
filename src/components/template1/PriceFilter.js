import React, { useEffect, useState } from 'react'
import { Range } from 'react-range'
import { IoIosArrowUp } from 'react-icons/io'

function PriceFilter({ collapsed, toggleCollapse, values, setValues, topPrice }) {
    const [localValues, setLocalValues] = useState(values)

    // Keep local slider state in sync with external values
    useEffect(() => {
        setLocalValues(values)
    }, [values])

    // Adjust local max when topPrice decreases or when current max is unset
    useEffect(() => {
        if (!topPrice && topPrice !== 0) return
        const currentMin = Number(localValues?.[0] ?? 0)
        const currentMax = Number(localValues?.[1] ?? 0)
        const newTop = Number(topPrice)
        if (currentMax === 0 || currentMax > newTop) {
            const clampedMin = Math.min(currentMin, newTop)
            setLocalValues([clampedMin, newTop])
        }
    }, [topPrice])

    // Ensure min <= max inside local state
    useEffect(() => {
        if (localValues[0] > localValues[1]) {
            setLocalValues([localValues[1], localValues[0]])
        }
    }, [localValues])

    // Set the max bounds
    const maxPrice = Math.max(Number(topPrice || 0), Number(localValues?.[1] || 0)) || 0
    const step = maxPrice > 10000 ? 100 : maxPrice > 2000 ? 50 : 10

    return (
        <div className="widget widget-collapsible">
            <div
                className="widget-title"
                onClick={() => toggleCollapse('price')}
                style={{ cursor: 'pointer' }}>
                <button>Price</button>
                <span
                    className={`arrow-icon ${collapsed.price ? 'rotated' : ''}`}>
                    <IoIosArrowUp />
                </span>
            </div>
            {collapsed.price && (
                <div className="widget-body">
                    <p className="price-text">
                        Price Range:{' '}
                        <span className="price-min">৳ {values[0]}</span> -{' '}
                        <span className="price-max">৳ {maxPrice}</span>
                    </p>
                    <div className="range-container">
                        <Range
                            step={step}
                            min={0}
                            max={maxPrice}
                            values={localValues}
                            onChange={setLocalValues}
                            onFinalChange={setValues}
                            renderTrack={({ props, children }) => (
                                <div {...props} className="range-track">
                                    <div
                                        className="range-active"
                                        style={{
                                            left: `${(localValues[0] / maxPrice) * 100}%`,
                                            right: `${100 - (localValues[1] / maxPrice) * 100}%`,
                                        }}
                                    />
                                    {children}
                                </div>
                            )}
                            renderThumb={({ props }) => (
                                <div {...props} className="range-thumb" />
                            )}
                        />
                    </div>
                    <div className="range-labels">
                        <span>৳ {localValues[0]}</span>
                        <span>৳ {localValues[1]}</span>
                    </div>
                </div>
            )}
        </div>
    )
}

export default PriceFilter
