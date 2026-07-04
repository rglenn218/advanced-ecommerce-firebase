import type { Product } from '../types/Product'

export const getFragranceNotes = (product: Product) => {
    return {
        topNote: product.notes[0] ?? '',
        heartNote: product.notes[1] ?? '',
        baseNote: product.notes[2] ?? '',
    }
}