import { doc, getDoc, setDoc, deleteDoc } from 'firebase/firestore'

import { db } from '../firebase/firebase'
import type { CartItem } from '../types/Product'

export const getUserCart = async (uid: string): Promise<CartItem[]> => {
    const cartDoc = await getDoc(doc(db, 'userCarts', uid))

    if (!cartDoc.exists()) {
        return[]
    }

    return cartDoc.data().items as CartItem[]
}

export const saveUserCart = async (
    uid: string,
    items: CartItem[]
): Promise<void> => {
    await setDoc(doc(db, 'userCarts', uid), {
        items,
        updatedAt: new Date()
    })
}

export const deleteUserCart = async (uid: string): Promise<void> => {
    await deleteDoc(doc(db, 'userCarts', uid))
}