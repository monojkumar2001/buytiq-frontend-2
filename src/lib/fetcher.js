export const fetcher = async (...args) => {
    const res = await fetch(...args)
    if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`)
    }
    const data = await res.json()
    return data
}

// Authenticated fetcher for API calls that require authentication
export const authenticatedFetcher = async (url) => {
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null

    if (!token) {
        throw new Error('No authentication token found')
    }

    const res = await fetch(url, {
        headers: {
            'Authorization': `Bearer ${token}`,
            'X-Requested-With': 'XMLHttpRequest',
        },
        credentials: 'include',
    })

    if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`)
    }

    const data = await res.json()
    return data
}