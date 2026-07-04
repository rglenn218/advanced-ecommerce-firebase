import { useEffect, useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux'

import type { RootState } from '../app/store'
import { setCart } from '../features/cart/cartSlice'
import { getUserCart, saveUserCart } from '../services/cartService'
import { mergeCarts } from '../utils/cartHelpers'
import { useAuth } from './useAuth'
import type { CartItem } from '../types/Product'

const CART_OWNER_KEY = 'cartOwnerUid'
const GUEST_CART_KEY = 'guestCartPending'

function getPendingGuestCart(): CartItem[] {
    try {
        return JSON.parse(sessionStorage.getItem(GUEST_CART_KEY) ?? '[]')
    } catch {
        return []
    }
}

export function useCartSync() {
    const dispatch = useDispatch()
    const cartItems = useSelector((state: RootState) => state.cart)
    const { currentUser } = useAuth()

    const hasSyncedCart = useRef(false)
    const skipNextSave = useRef(false)

    useEffect(() => {
        const syncCartOnLogin = async () => {
            if (!currentUser || hasSyncedCart.current) return

            const savedUserCart = await getUserCart(currentUser.uid)
            const pendingGuestCart = getPendingGuestCart()

            const finalCart =
                pendingGuestCart.length > 0
                    ? mergeCarts(pendingGuestCart, savedUserCart)
                    : savedUserCart

            await saveUserCart(currentUser.uid, finalCart)

            sessionStorage.removeItem(GUEST_CART_KEY)
            sessionStorage.setItem(CART_OWNER_KEY, currentUser.uid)

            skipNextSave.current = true
            dispatch(setCart(finalCart))

            hasSyncedCart.current = true
        }

        syncCartOnLogin()
    }, [currentUser, dispatch])

    useEffect(() => {
        if (!currentUser) {
            hasSyncedCart.current = false
            skipNextSave.current = false
            return
        }

        if (!hasSyncedCart.current) return

        if (skipNextSave.current) {
            skipNextSave.current = false
            return
        }

        saveUserCart(currentUser.uid, cartItems).catch((error) => {
            console.error('Failed to save user cart:', error)
        })
    }, [currentUser, cartItems])
}