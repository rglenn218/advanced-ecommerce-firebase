import type { CartItem } from "../types/Product";

export const mergeCarts = (
    guestCart: CartItem[],
    userCart: CartItem[]
): CartItem[] => {
    const mergedCart = new Map<string, CartItem>()

    userCart.forEach((item) => {
        mergedCart.set(item.id, item)
    })

    guestCart.forEach((item) => {
        const existingItem = mergedCart.get(item.id)

        if (existingItem) {
            mergedCart.set(item.id, {
                ...existingItem,
                quantity: existingItem.quantity + item.quantity,
            })
        } else {
            mergedCart.set(item.id, item)
        }
    })

    return Array.from(mergedCart.values())
}