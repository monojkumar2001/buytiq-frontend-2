import React from 'react'
import EditableText from '../EditableText'
import EditableImage from '../EditableImage'
import EditableLink from '../EditableLink'

const SimpleFooter = ({ data, onUpdate, isViewMode = false }) => {
    const defaultData = {
        logo: 'https://via.placeholder.com/150x50/6366f1/ffffff?text=Your+Logo',
        companyName: 'Your Company',
        description: 'We provide the best services for our customers with quality and reliability.',
        address: '123 Main Street, City, State 12345',
        phone: '+1 (555) 123-4567',
        email: 'info@example.com',
        copyright: '© 2024 Your Company. All rights reserved.',
        socialLinks: {
            facebook: 'https://facebook.com',
            twitter: 'https://twitter.com',
            instagram: 'https://instagram.com',
            linkedin: 'https://linkedin.com'
        },
        quickLinks: [
            { name: 'Home', link: '#' },
            { name: 'About', link: '#' },
            { name: 'Services', link: '#' },
            { name: 'Contact', link: '#' }
        ],
        color: '#6366f1'
    }

    const sectionData = { ...defaultData, ...data }

    const handleQuickLinkUpdate = (index, field, value) => {
        if (onUpdate) {
            const updatedLinks = [...sectionData.quickLinks]
            updatedLinks[index] = { ...updatedLinks[index], [field]: value }
            onUpdate({ quickLinks: updatedLinks })
        }
    }

    const handleSocialLinkUpdate = (field, value) => {
        if (onUpdate) {
            onUpdate({
                socialLinks: {
                    ...sectionData.socialLinks,
                    [field]: value
                }
            })
        }
    }

    return (
        <footer className="bg-gray-900 text-white py-12">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* Company Info */}
                    <div className="lg:col-span-2">
                        <div className="mb-6">
                            <EditableImage
                                src={sectionData.logo}
                                alt={sectionData.companyName}
                                className="h-12 w-auto mb-4"
                                onChange={(logo) => onUpdate && onUpdate({ logo })}
                                isViewMode={isViewMode}
                            />
                            <EditableText
                                tag="h3"
                                className="text-2xl font-bold mb-4"
                                value={sectionData.companyName}
                                onChange={(value) => onUpdate && onUpdate({ companyName: value })}
                                isViewMode={isViewMode}
                            />
                        </div>
                        
                        <EditableText
                            tag="p"
                            className="text-gray-300 mb-6 leading-relaxed max-w-md"
                            value={sectionData.description}
                            onChange={(value) => onUpdate && onUpdate({ description: value })}
                            isViewMode={isViewMode}
                        />

                        {/* Contact Info */}
                        <div className="space-y-2">
                            <div className="flex items-center">
                                <span className="mr-3">📍</span>
                                <EditableText
                                    tag="span"
                                    className="text-gray-300"
                                    value={sectionData.address}
                                    onChange={(value) => onUpdate && onUpdate({ address: value })}
                                    isViewMode={isViewMode}
                                />
                            </div>
                            <div className="flex items-center">
                                <span className="mr-3">📞</span>
                                <EditableText
                                    tag="span"
                                    className="text-gray-300"
                                    value={sectionData.phone}
                                    onChange={(value) => onUpdate && onUpdate({ phone: value })}
                                    isViewMode={isViewMode}
                                />
                            </div>
                            <div className="flex items-center">
                                <span className="mr-3">✉️</span>
                                <EditableText
                                    tag="span"
                                    className="text-gray-300"
                                    value={sectionData.email}
                                    onChange={(value) => onUpdate && onUpdate({ email: value })}
                                    isViewMode={isViewMode}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
                        <ul className="space-y-2">
                            {sectionData.quickLinks.map((link, index) => (
                                <li key={index}>
                                    <EditableLink
                                        text={link.name}
                                        className="text-gray-300 hover:text-white transition-colors duration-200"
                                        href={link.link}
                                        onTextChange={(text) => handleQuickLinkUpdate(index, 'name', text)}
                                        onHrefChange={(href) => handleQuickLinkUpdate(index, 'link', href)}
                                        isViewMode={isViewMode}
                                    />
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Social Links */}
                    <div>
                        <h4 className="text-lg font-semibold mb-4">Follow Us</h4>
                        <div className="flex space-x-4">
                            <EditableLink
                                text="Facebook"
                                className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors duration-200"
                                href={sectionData.socialLinks.facebook}
                                onHrefChange={(href) => handleSocialLinkUpdate('facebook', href)}
                                isViewMode={isViewMode}
                            />
                            <EditableLink
                                text="Twitter"
                                className="w-10 h-10 bg-blue-400 rounded-full flex items-center justify-center hover:bg-blue-500 transition-colors duration-200"
                                href={sectionData.socialLinks.twitter}
                                onHrefChange={(href) => handleSocialLinkUpdate('twitter', href)}
                                isViewMode={isViewMode}
                            />
                            <EditableLink
                                text="Instagram"
                                className="w-10 h-10 bg-pink-600 rounded-full flex items-center justify-center hover:bg-pink-700 transition-colors duration-200"
                                href={sectionData.socialLinks.instagram}
                                onHrefChange={(href) => handleSocialLinkUpdate('instagram', href)}
                                isViewMode={isViewMode}
                            />
                            <EditableLink
                                text="LinkedIn"
                                className="w-10 h-10 bg-blue-700 rounded-full flex items-center justify-center hover:bg-blue-800 transition-colors duration-200"
                                href={sectionData.socialLinks.linkedin}
                                onHrefChange={(href) => handleSocialLinkUpdate('linkedin', href)}
                                isViewMode={isViewMode}
                            />
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-gray-700 mt-8 pt-8">
                    <div className="flex flex-col md:flex-row justify-between items-center">
                        <EditableText
                            tag="p"
                            className="text-gray-400 text-sm"
                            value={sectionData.copyright}
                            onChange={(value) => onUpdate && onUpdate({ copyright: value })}
                            isViewMode={isViewMode}
                        />
                        <div className="mt-4 md:mt-0">
                            <span className="text-gray-400 text-sm">Made with ❤️ for you</span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default SimpleFooter

