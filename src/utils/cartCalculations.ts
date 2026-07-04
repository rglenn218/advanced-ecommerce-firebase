import type { CartItem } from '../types/Product'

export const SHIPPING_RATE = 9.95
export const FREE_SHIPPING_THRESHOLD = 100
export const DISCOUNT_THRESHOLD = 3
export const DISCOUNT_RATE = 0.2

export const calculateSubtotal = (cartItems: CartItem[]) => {
    return cartItems.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    )
}

export const calculateTotalItems = (cartItems: CartItem[]) => {
    return cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    )
}

export const calculateDiscount = (cartItems: CartItem[]) => {
    const totalItems = calculateTotalItems(cartItems)
    const subtotal = calculateSubtotal(cartItems)

    return totalItems >= DISCOUNT_THRESHOLD
        ? subtotal * DISCOUNT_RATE
        : 0
}

export const calculateShipping = (subtotalAfterDiscount: number) => {
    return subtotalAfterDiscount >= FREE_SHIPPING_THRESHOLD
        ? 0
        : SHIPPING_RATE
}

export const calculateOrderTotal = (cartItems: CartItem[]) => {
    const subtotal = calculateSubtotal(cartItems)
    const discount = calculateDiscount(cartItems)
    const subtotalAfterDiscount = subtotal - discount
    const shipping = calculateShipping(subtotalAfterDiscount)

    return subtotalAfterDiscount + shipping
}