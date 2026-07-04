import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { CartItem, Product } from '../../types/Product'

const loadCartFromSessionStorage = (): CartItem[] => {
    const savedCart = sessionStorage.getItem('cart')

    if (savedCart) {
        return JSON.parse(savedCart)
    }

    return []
}

const saveCartToSessionStorage = (cart: CartItem[]) => {
    sessionStorage.setItem('cart', JSON.stringify(cart))
}

const saveGuestCartIfLoggedOut = (cartItems: CartItem[]) => {
    const hasAuthUser = Boolean(sessionStorage.getItem('cartOwnerUid'))

    if (hasAuthUser) return

    if (cartItems.length > 0) {
        sessionStorage.setItem('guestCartPending', JSON.stringify(cartItems))
    } else {
        sessionStorage.removeItem('guestCartPending')
    }
}

const initialState: CartItem[] = loadCartFromSessionStorage()

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addToCart: (state, action: PayloadAction<Product>) => {
            const existingItem = state.find(
                (item) => item.id === action.payload.id
            )

            if (existingItem) {
                existingItem.quantity += 1
            } else {
                state.push({
                    ...action.payload,
                    quantity: 1,
                })
            }

            saveCartToSessionStorage(state)
            saveGuestCartIfLoggedOut(state)
        },

        removeFromCart: (state, action: PayloadAction<string>) => {
            const updatedCart = state.filter(
                (item) => item.id !== action.payload
            )

            saveCartToSessionStorage(updatedCart)
            saveGuestCartIfLoggedOut(updatedCart)

            return updatedCart
        },

        clearCart: () => {
            sessionStorage.removeItem('cart')
            sessionStorage.removeItem('guestCartPending')
            return []
        },

        updateQuantity: (
            state,
            action: PayloadAction<{ id: string; quantity: number}>
        ) => {
            const item = state.find(
                (item) => item.id === action.payload.id
            )

            if (item) {
                item.quantity = action.payload.quantity
            }

            saveCartToSessionStorage(state)
            saveGuestCartIfLoggedOut(state)
        },

        setCart: (_state, action: PayloadAction<CartItem[]>) => {
            saveCartToSessionStorage(action.payload)
            saveGuestCartIfLoggedOut(action.payload)
            return action.payload
        },
    },
})

export const {
    addToCart,
    removeFromCart,
    clearCart,
    updateQuantity,
    setCart,
} = cartSlice.actions

export default cartSlice.reducer