import { Container } from 'react-bootstrap'
import { Link } from 'react-router-dom'

import { useAuth } from '../hooks/useAuth'

function Footer() {
    const { currentUser } = useAuth()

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

                            <Link to="/admin">
                                Admin Dashboard
                            </Link>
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