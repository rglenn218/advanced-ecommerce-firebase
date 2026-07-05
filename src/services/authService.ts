import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    deleteUser,
} from 'firebase/auth'

import { auth } from '../firebase/firebase'
import { createUserProfile, deleteUserProfile } from './userService'
import type { UserProfile } from '../types/User'

export const registerUser = async (
    email: string,
    password: string,
    userData: Omit<UserProfile, 'uid' | 'email' | 'createdAt' | 'favorites' | 'isAdmin'>
) => {
    const userCredential = await createUserWithEmailAndPassword(
        auth, 
        email, 
        password
    )

    const userProfile: UserProfile = {
        uid: userCredential.user.uid,
        email: userCredential.user.email ?? email,
        name: userData.name,
        shippingAddress: userData.shippingAddress,
        favorites: [],
        isAdmin: false,
        createdAt: new Date()
    }

    await createUserProfile(userProfile)

    return userCredential.user
}

export const loginUser = async (
    email: string,
    password: string
) => {
    const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
    )

    return userCredential.user
}

export const logoutUser = async () => {
    await signOut(auth)
    sessionStorage.removeItem('cart')
    sessionStorage.removeItem('cartOwnerUid')
}

export const deleteCurrentUser = async () => {
    const currentUser = auth.currentUser

    if(!currentUser) {
        throw new Error('No authenticated user found.')
    }

    await deleteUserProfile(currentUser.uid)
    await deleteUser(currentUser)
}