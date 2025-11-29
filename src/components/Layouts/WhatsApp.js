import { FaWhatsapp } from 'react-icons/fa'

function WhatsApp() {
    const phoneNumber = '8801744220807'

    return (
        <div>
            <div className="right-social-whatsapp">
                <a
                    href={`https://wa.me/${phoneNumber}`}
                    className="social_link"
                    target="_blank"
                    rel="noopener noreferrer">
                    <FaWhatsapp />
                </a>
            </div>
        </div>
    )
}

export default WhatsApp
