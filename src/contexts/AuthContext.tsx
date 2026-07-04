import {
    useEffect,
    useState,
    type ReactNode,
} from 'react'

import {
    onAuthStateChanged,
    type User,
} from 'firebase/auth'

import { auth } from '../firebase/firebase'
import { AuthContext } from './authContextObject'

interface AuthProviderProps {
    children: ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
    const [currentUser, setCurrentUser] = useState<User | null>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            setCurrentUser(user)
            setLoading(false)
        })

        return unsubscribe
    }, [])

    return (
        <AuthContext.Provider value={{ currentUser, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    )
}
