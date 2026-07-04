import {
    doc,
    setDoc,
    getDoc,
    updateDoc,
    deleteDoc,
} from 'firebase/firestore'

import { auth, db } from '../firebase/firebase'
import type { UserProfile } from '../types/User'
import { deleteUser } from 'firebase/auth'

export const createUserProfile = async (
    userProfile: UserProfile
): Promise<void> => {
    await setDoc(doc(db, 'users', userProfile.uid), userProfile)
}

export const getUserProfile = async (
    uid: string
): Promise<UserProfile | null> => {
    const userDoc = await getDoc(doc(db, 'users', uid))

    if(!userDoc.exists()) {
        return null
    }

    return userDoc.data() as UserProfile
}

export const updateUserProfile = async (
    uid: string,
    updatedData: Partial<UserProfile>
): Promise<void> => {
    await updateDoc(doc(db, 'users', uid), updatedData)
}

export const deleteUserProfile = async (uid: string): Promise<void> => {
    await deleteDoc(doc(db, 'users', uid))
}

export const deleteCurrentAuthUser = async (): Promise<void> => {
    if (!auth.currentUser) {
        throw new Error('No authenticated user found.')
    }

    await deleteUser(auth.currentUser)
}

export const updateUserFavorites = async (
    uid: string,
    favorites: string[]
): Promise<void> => {
    await updateDoc(doc(db, 'users', uid), { 
        favorites,
    })
}