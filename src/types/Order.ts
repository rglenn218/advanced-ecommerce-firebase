import type { Timestamp } from 'firebase/firestore'
import type { CartItem } from './Product'
import type { Address } from './User'

export interface Order {
    id?: string
    userId: string
    confirmationNumber: string
    items: CartItem[]
    shippingAddress: Address
    billingAddress: Address
    paymentMethod: 'vibes'
    total: number
    createdAt: Date | Timestamp
}