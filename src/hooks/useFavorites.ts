import { useEffect, useState } from 'react'

import { useAuth } from './useAuth'
import { getUserProfile, updateUserFavorites } from '../services/userService'

export function useFavorites() {
    const { currentUser } = useAuth()
    const [favorites, setFavorites] = useState<string[]>([])

    useEffect(() => {
        const loadFavorites = async () => {
            if (!currentUser) {
                setFavorites([])
                return
            }

            const profile = await getUserProfile(currentUser.uid)
            setFavorites(profile?.favorites ?? [])
        }

        loadFavorites()
    }, [currentUser])

    const isFavorite = (productId: string) => {
        return favorites.includes(productId)
    }

    const toggleFavorite = async (productId: string) => {
        if (!currentUser) return

        const updatedFavorites = favorites.includes(productId)
            ? favorites.filter((id) => id !== productId)
            : [...favorites, productId]

        await updateUserFavorites(currentUser.uid, updatedFavorites)
        setFavorites(updatedFavorites)
    }

    return {
        favorites,
        isFavorite,
        toggleFavorite,
        canFavorite: !!currentUser,
    }
}