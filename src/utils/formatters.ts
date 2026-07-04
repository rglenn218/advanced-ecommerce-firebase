import type { Timestamp } from 'firebase/firestore'

// Capitalizes the first letter in each word
export const capitalizeWords = (text: string): string => {
    return text 
        .split(' ')
        .map(
            (word) =>
                word.charAt(0).toUpperCase() +
                word.slice(1).toLowerCase()
        )
        .join(' ')
}

// Formats each price to two decimal places
export const formatPrice = (price: number): string => {
    return `$${price.toFixed(2)}`
}

export const toDate = (
    value: Date | Timestamp
): Date => {
    return value instanceof Date ? value : value.toDate()
}

export const formatProductId = (name: string): string => {
    return name
        .trim()
        .toLowerCase()
        .replace(/&/g, 'and')
        .replace(/'/g, '')
        .replace(/[^a-z0-9\s-]/g, '')
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-')
}