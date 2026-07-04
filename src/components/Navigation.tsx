import { Link } from 'react-router-dom'
import { Button, Container } from 'react-bootstrap'
import { FaHome, FaShoppingCart, FaSignOutAlt, FaUserCircle } from 'react-icons/fa'

import { useAuth } from '../hooks/useAuth'
import { logoutUser } from '../services/authService'
import { getUserProfile } from '../services/userService'
import { clearCart } from '../features/cart/cartSlice'
import { capitalizeWords } from '../utils/formatters'
import { useSelector } from 'react-redux'
import type { RootState } from '../app/store'

import { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import type { UserProfile } from '../types/User'

function Navigation() {
    const { currentUser } = useAuth()
    const dispatch = useDispatch()
    const [userProfile, setUserProfile] = useState<UserProfile | null>(null)

    useEffect(() => {
        const loadProfile = async () => {
            if (!currentUser) {
                setUserProfile(null)
                return
            }

            const profile = await getUserProfile(currentUser.uid)
            setUserProfile(profile)
        }

        loadProfile()
    }, [currentUser])

    const cartItems = useSelector(
    (state: RootState) => state.cart
)

    const handleLogout = async () => {
        await logoutUser()
        dispatch(clearCart())
        setUserProfile(null)
    }

    const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
)

    return (
        <nav className="site-navbar">
            <Container fluid className="navbar-inner">
                <div className="navbar-side navbar-left">
                    {currentUser ? (
                        <>
                            <Link to="/profile" className="nav-icon-link">
                                <FaUserCircle />
                            </Link>

                            <span className="nav-hello">
                                Hello,{' '}
                                {userProfile
                                    ? capitalizeWords(userProfile.name.firstName)
                                    : 'Waxhead'}
                            </span>

                            <Button
                                type="button"
                                className="nav-icon-btn"
                                onClick={handleLogout}
                            >
                                <FaSignOutAlt />
                            </Button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="nav-auth-link">
                                Login
                            </Link>

                            <Link to="/register" className="nav-auth-link">
                                Register
                            </Link>
                        </>
                    )}
                </div>

                <Link to="/" className="navbar-brand-logo">
                    <img
                        src="/images/logo/surf-wax-text-logo.png"
                        alt="Surf Wax Candle Co."
                    />
                </Link>

                <div className="navbar-side navbar-right">
                    <Link to="/" className="nav-icon-link">
                        <FaHome />
                    </Link>

                <Link to="/cart" className="nav-icon-link cart-link">
                    <FaShoppingCart />

                    {cartCount > 0 && (
                        <span className="cart-badge">
                            {cartCount}
                        </span>
                    )}
                </Link>
                </div>
            </Container>
        </nav>
    )
}

export default Navigation