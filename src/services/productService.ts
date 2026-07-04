import {
    collection,
    deleteDoc,
    doc,
    getDoc,
    getDocs,
    query,
    setDoc,
    updateDoc,
    where,
} from 'firebase/firestore'

import { db } from '../firebase/firebase'
import type { Product } from '../types/Product'

const productsCollection = collection(db, 'products')

export const getProducts = async (): Promise<Product[]> => {
    const snapshot = await getDocs(productsCollection)

    return snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
    })) as Product[]
}

export const getCategories = async (): Promise<string[]> => {
    const snapshot = await getDocs(productsCollection)

    const categories = snapshot.docs.map(
        (doc) => doc.data().category as string
    )

    return [...new Set(categories)]
}

export const getProductsByCategory = async (
    category: string
): Promise<Product[]> => {
    const categoryQuery = query(
        productsCollection,
        where('category', '==', category)
    )

    const snapshot = await getDocs(categoryQuery)

    return snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
    })) as Product[]
}

export const getProductById = async (
    id: string
): Promise<Product | null> => {
    const productDoc = await getDoc(doc(db, 'products', id))

    if (!productDoc.exists()) {
        return null
    }

    return {
        id: productDoc.id,
        ...productDoc.data()
    } as Product
}

export type ProductFormData = Omit<Product, 'id'>

export const addProduct = async (
    product: Product
) : Promise<void> => {
    await setDoc(doc(db, 'products', product.id), product)
}

export const updateProduct = async (
    productId: string,
    productData: ProductFormData
): Promise<void> => {
    await updateDoc(doc(db, 'products', productId), productData)
}

export const deleteProduct = async (
    productId: string
): Promise<void> => {
    await deleteDoc(doc(db, 'products', productId))
}