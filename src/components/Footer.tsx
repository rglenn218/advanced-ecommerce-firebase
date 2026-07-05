import { useEffect, useState } from 'react'
import { Container } from 'react-bootstrap'
import { Link } from 'react-router-dom'

import { useAuth } from '../hooks/useAuth'
import { getUserProfile } from '../services/userService'

function Footer() {
    const { currentUser } = useAuth()
    const [isAdmin, setIsAdmin] = useState(false)

    useEffect(() => {
        const checkAdminStatus = async () => {
            if (!currentUser) {
                setIsAdmin(false)
                return
            }

            const userProfile = await getUserProfile(currentUser.uid)
            setIsAdmin(Boolean(userProfile?.isAdmin))
        }

        checkAdminStatus()
    }, [currentUser])

    return (
        <footer className="site-footer mt-0">
            <Container>
                <nav className="footer-links">
                    <Link to="/">Home</Link>

                    <Link to="/cart">Cart</Link>

                    {!currentUser && (
                        <>
                            <Link to="/login">Login</Link>

                            <Link to="/register">Register</Link>
                        </>
                    )}

                    {currentUser && (
                        <>
                            <Link to="/profile">Profile</Link>

                            {isAdmin && (
                                <Link to="/admin">
                                    Admin Dashboard
                                </Link>
                            )}
                        </>
                    )}
                </nav>

                <div className="footer-divider" />

                <p className="footer-author">
                    Designed &amp; developed by{' '}
                    <a
                        href="https://github.com/rglenn218"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Rachel Glenn
                    </a>
                </p>
            </Container>
        </footer>
    )
}

export default Footer