import { useEffect, useState, type ReactNode } from "react"
import { Alert, Button, Container, Spinner } from 'react-bootstrap'
import { Link, Navigate } from 'react-router-dom'

import { useAuth } from '../hooks/useAuth'
import { getUserProfile } from "../services/userService"

interface AdminRouteProps {
    children: ReactNode
}

function AdminRoute({ children }: AdminRouteProps) {
    const { currentUser, loading: authLoading } = useAuth()
    const [isAdmin, setIsAdmin] = useState(false)
    const [checkingAdmin, setCheckingAdmin] = useState(true)

    useEffect(() => {
        const checkAdminStatus = async () => {
            if (!currentUser) {
                setCheckingAdmin(false)
                return
            }
            
            const userProfile = await getUserProfile(currentUser.uid)

            setIsAdmin(Boolean(userProfile?.isAdmin))
            setCheckingAdmin(false)
        }

        checkAdminStatus()
    }, [currentUser])

    if (authLoading || checkingAdmin) {
        return (
            <div className="d-flex justify-content-center align-items-center min-vh-100">
                <Spinner animation="border" role="status">
                    <span className="visually-hidden">Loading...</span>
                </Spinner>
            </div>
        )
    }

    if (!currentUser) {
        return <Navigate to="/login" replace />
    }

    if (!isAdmin) {
        return (
            <main className="cart-page">
                <Container className="py-5">
                    <Alert variant="warning" className="text-center">
                        <h1>Sorry, you don&apos;t have access to this page.</h1>
                        <p>
                            This area is reserved for Surf Wax Candle Co. administrators.
                        </p>

                        <Link to="/" className="text-decoration-none">
                            <Button className="hero-btn">
                                Return Home
                            </Button>
                        </Link>
                    </Alert>
                </Container>
            </main>
        )
    }

    return <>{children}</>
}

export default AdminRoute