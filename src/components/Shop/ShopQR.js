import QRCode from 'qrcode.react'
import React, { useRef } from 'react'
import toast from 'react-hot-toast'
import { IoDownloadOutline } from 'react-icons/io5'
import { FaRegCopy } from 'react-icons/fa'
import Link from 'next/link'
import { toPng } from 'html-to-image'
import download from 'downloadjs'
import { useShop } from '@/hooks/ShopContext'
const ShopQR = ({ shop_url }) => {
    const { shop } = useShop()
    const baseFontUri =
        typeof window !== 'undefined' ? window.location.origin : ''

    const shopLink = shop?.shop_domain
        ? `https://${shop.shop_domain}`
        : `${baseFontUri}/store/${shop?.shop_url}`

    const handleCopyClick = () => {
        const textArea = document.createElement('textarea')
        textArea.value = shopLink
        document.body.appendChild(textArea)
        textArea.select()
        try {
            document.execCommand('copy')
            toast.success('Link copied to clipboard!', {
                duration: 3000,
                position: 'top-right',
            })
        } catch (err) {
            console.error('Unable to copy text to clipboard.', err)
            toast.error('Failed to copy the link.', {
                duration: 4000,
                position: 'top-right',
            })
        } finally {
            document.body.removeChild(textArea)
        }
    }

    const qrRef = useRef(null)

    const handleDownload = () => {
        const element = qrRef.current
        if (!element) {
            console.error('QR Code element not found')
            return
        }

        toPng(element)
            .then(dataUrl => {
                download(dataUrl, 'shop-qr-code.png')
            })
            .catch(err => {
                console.error('Failed to download QR Code:', err)
            })
    }

    return (
        <div className="row mb-4">
            <div className="col-md-12">
                <div className="form-input-wrapper">
                    <div className="form-input-header">
                        <h2>Shop QR</h2>
                    </div>
                    <div className="form-input-body form-input-qr-code">
                        <div className="shop-qr-code">
                            <QRCode
                                value={shopLink}
                                className="shop-qr-code-size"
                                size={200}
                            />
                        </div>
                        <div
                            style={{
                                position: 'absolute',
                                left: '-9999px',
                            }}>
                            <div ref={qrRef}>
                                <QRCode value={shopLink} size={500} />
                            </div>
                        </div>
                        <p>Scan the QR code to visit your shop</p>
                        <div className="shop-copy-links">
                            <Link href={shopLink}>
                                <a target="_blank">{shopLink}</a>
                                {/* <a target="_blank">
                                    {shopLink.length > 30
                                        ? shopLink.slice(0, 30) + '...'
                                        : shopLink}
                                </a> */}
                            </Link>
                            <p onClick={handleCopyClick} className="copy-icon">
                                <FaRegCopy />
                            </p>
                        </div>
                        <button
                            type="button"
                            onClick={handleDownload}
                            className="custom-btn-alt w-100">
                            <span>
                                <IoDownloadOutline />
                            </span>{' '}
                            Download QR Code
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ShopQR
