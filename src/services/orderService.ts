import {
    collection,
    doc,
    getDoc,
    getDocs,
    query,
    where,
    runTransaction,
    setDoc,
    Timestamp
} from 'firebase/firestore'

import { db } from '../firebase/firebase'
import type { Order } from '../types/Order'
import { toDate } from '../utils/formatters'

const STARTING_ORDER_NUMBER = 102628

export const createOrder = async (
    orderData: Omit<Order, 'id' | 'confirmationNumber' | 'createdAt'>
): Promise<Order> => {
    const counterRef = doc(db, 'metadata', 'orderCounter')

    const nextOrderNumber = await runTransaction(db, async (transaction) => {
        const counterDoc = await transaction.get(counterRef)

        const currentNumber = counterDoc.exists()
            ? counterDoc.data().lastNumber
            : STARTING_ORDER_NUMBER - 1
        
        const nextNumber = currentNumber + 1

        transaction.set(counterRef, { lastNumber: nextNumber })

        return nextNumber
    })

    const confirmationNumber = `#SW${nextOrderNumber}`

    const orderRef = doc(collection(db, 'orders'))

    const order: Order = {
        id: orderRef.id,
        confirmationNumber,
        createdAt: new Date(),
        ...orderData,
    }

    await setDoc(orderRef, order)

    return order
}

export const getUserOrders = async (uid: string): Promise<Order[]> => {
    const ordersQuery = query(
        collection(db, 'orders'),
        where('userId', '==', uid)
    )

    const snapshot = await getDocs(ordersQuery)

    const orders = snapshot.docs.map((doc) => {
        const data = doc.data() as Omit<Order, 'id'> & {
            createdAt: Date | Timestamp
        }

        return {
            id: doc.id,
            ...data,
            createdAt:
                data.createdAt instanceof Timestamp
                    ? data.createdAt.toDate()
                    : data.createdAt,
        }
    }) as Order[]

    return orders.sort((a, b) => {
        return (
            toDate(b.createdAt).getTime() -
            toDate(a.createdAt).getTime()
        )
    })
}

export const getOrderById = async (
    orderId: string
): Promise<Order | null> => {
    const orderDoc = await getDoc(doc(db, 'orders', orderId))

    if (!orderDoc.exists()) {
        return null
    }

    return {
        id: orderDoc.id,
        ...orderDoc.data(),
    } as Order
}