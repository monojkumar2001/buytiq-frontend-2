// Landing Page Utility Functions
import { debounce } from 'lodash.debounce'

// Image optimization utilities
export const optimizeImage = (imageUrl, options = {}) => {
    const { width = 800, height = 600, quality = 80 } = options
    
    if (!imageUrl) return '/images/placeholder.jpg'
    
    // If it's a base64 image, return as is
    if (imageUrl.startsWith('data:')) return imageUrl
    
    // If it's a YouTube thumbnail, return as is
    if (imageUrl.includes('img.youtube.com')) return imageUrl
    
    // For other images, you can add optimization logic here
    // For now, return the original URL
    return imageUrl
}

// Form validation utilities
export const validateLandingPageForm = (formData) => {
    const errors = {}
    
    if (!formData.title?.trim()) {
        errors.title = 'Title is required'
    }
    
    if (formData.title && formData.title.length > 100) {
        errors.title = 'Title must be less than 100 characters'
    }
    
    if (formData.description && formData.description.length > 500) {
        errors.description = 'Description must be less than 500 characters'
    }
    
    return {
        isValid: Object.keys(errors).length === 0,
        errors
    }
}

// SEO utilities
export const generateSEOTitle = (productName, brandName = '') => {
    const baseTitle = `${productName} - Best Quality & Price`
    return brandName ? `${baseTitle} | ${brandName}` : baseTitle
}

export const generateSEODescription = (productName, keyFeatures = []) => {
    const features = keyFeatures.slice(0, 3).join(', ')
    return `Shop ${productName} online. ${features ? `Features: ${features}. ` : ''}Fast delivery, secure payment, 24/7 support.`
}

// Performance utilities
export const debouncedSave = debounce((saveFunction, data) => {
    saveFunction(data)
}, 1000)

export const lazyLoadImage = (imgRef, src) => {
    if (imgRef.current) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        imgRef.current.src = src
                        observer.unobserve(entry.target)
                    }
                })
            },
            { threshold: 0.1 }
        )
        observer.observe(imgRef.current)
    }
}

// Analytics utilities
export const trackLandingPageEvent = (eventName, eventData = {}) => {
    if (typeof window !== 'undefined' && window.gtag) {
        window.gtag('event', eventName, {
            event_category: 'Landing Page',
            ...eventData
        })
    }
}

export const trackSectionInteraction = (sectionType, action) => {
    trackLandingPageEvent('section_interaction', {
        section_type: sectionType,
        action: action
    })
}

// URL utilities
export const generateSlug = (title) => {
    return title
        .toLowerCase()
        .replace(/[^a-z0-9 -]/g, '')
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-')
        .trim('-')
}

export const isValidUrl = (string) => {
    try {
        new URL(string)
        return true
    } catch (_) {
        return false
    }
}

// YouTube utilities
export const extractYouTubeVideoId = (url) => {
    const regex = /(?:https?:\/\/)?(?:www\.)?youtube\.com\/(?:watch\?v=|embed\/|v\/|.+\?v=)([^&|\n]+)/
    const matches = url.match(regex)
    return matches ? matches[1] : null
}

export const getYouTubeThumbnail = (videoId, quality = 'hqdefault') => {
    return `https://img.youtube.com/vi/${videoId}/${quality}.jpg`
}

// Local storage utilities
export const saveToLocalStorage = (key, data) => {
    try {
        localStorage.setItem(key, JSON.stringify(data))
    } catch (error) {
        console.error('Error saving to localStorage:', error)
    }
}

export const loadFromLocalStorage = (key, defaultValue = null) => {
    try {
        const item = localStorage.getItem(key)
        return item ? JSON.parse(item) : defaultValue
    } catch (error) {
        console.error('Error loading from localStorage:', error)
        return defaultValue
    }
}

// Error handling utilities
export const handleApiError = (error, defaultMessage = 'Something went wrong') => {
    const message = error.response?.data?.message || error.message || defaultMessage
    console.error('API Error:', error)
    return message
}

// Responsive utilities
export const getResponsiveImageSizes = () => {
    return {
        mobile: { width: 400, height: 300 },
        tablet: { width: 600, height: 450 },
        desktop: { width: 800, height: 600 }
    }
}

// Color utilities
export const generateColorPalette = (baseColor) => {
    // Simple color palette generation
    const colors = {
        primary: baseColor,
        secondary: adjustColor(baseColor, 20),
        accent: adjustColor(baseColor, -20),
        light: adjustColor(baseColor, 40),
        dark: adjustColor(baseColor, -40)
    }
    return colors
}

const adjustColor = (color, amount) => {
    // Simple color adjustment - in a real app, you'd use a proper color library
    return color // Placeholder
}

// Export all utilities
export default {
    optimizeImage,
    validateLandingPageForm,
    generateSEOTitle,
    generateSEODescription,
    debouncedSave,
    lazyLoadImage,
    trackLandingPageEvent,
    trackSectionInteraction,
    generateSlug,
    isValidUrl,
    extractYouTubeVideoId,
    getYouTubeThumbnail,
    saveToLocalStorage,
    loadFromLocalStorage,
    handleApiError,
    getResponsiveImageSizes,
    generateColorPalette
}
