import { Spinner } from 'react-bootstrap'
import { useAuth } from '../hooks/useAuth'
import { Navigate } from 'react-router-dom'

interface ProtectedRouteProps {
    children: React.ReactNode
}

function ProtectedRoute({ children }: ProtectedRouteProps) {
    const { currentUser, loading } = useAuth()

    if (loading) {
        return (
            <div className="d-flex justify-content-center align-items-center min-vh-100">
                <Spinner animation="border" role="status">
                    <span className="visually-hidden">Loading...</span>
                </Spinner>
            </div>
        )
    }

    // Redirect unauthenticated users to login
    if (!currentUser) {
        return <Navigate to="/login" replace />
    }

    return <>{children}</>
}

export default ProtectedRoute