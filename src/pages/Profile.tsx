import { useEffect, useMemo, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import {
    Col,
    Container,
    Dropdown,
    Row,
    Spinner,
} from 'react-bootstrap'
import { Link, useNavigate } from 'react-router-dom'
import { FirebaseError } from 'firebase/app'
import { useDispatch } from 'react-redux'

import ProductCard from '../components/ProductCard'
import OrderReceiptCard from '../components/OrderReceiptCard'
import EditProfileModal from '../modals/EditProfileModal'
import DeleteProfileModal from '../modals/DeleteProfileModal'

import { useAuth } from '../hooks/useAuth'
import { useFavorites } from '../hooks/useFavorites'

import {
    deleteCurrentAuthUser,
    deleteUserProfile,
    getUserProfile,
} from '../services/userService'
import { getUserOrders } from '../services/orderService'
import { getProducts } from '../services/productService'
import { deleteUserCart } from '../services/cartService'

import { clearCart } from '../features/cart/cartSlice'
import { capitalizeWords, toDate } from '../utils/formatters'

import type { UserProfile } from '../types/User'

function Profile() {
    const { currentUser } = useAuth()
    const navigate = useNavigate()
    const dispatch = useDispatch()

    const [user, setUser] = useState<UserProfile | null>(null)
    const [showEditModal, setShowEditModal] = useState(false)
    const [showDeleteModal, setShowDeleteModal] = useState(false)
    const [deleteError, setDeleteError] = useState('')

    const { favorites, isFavorite, toggleFavorite } = useFavorites()

    const { data: orders = [] } = useQuery({
        queryKey: ['orders', currentUser?.uid],
        queryFn: () => getUserOrders(currentUser!.uid),
        enabled: !!currentUser,
    })

    const { data: products = [] } = useQuery({
        queryKey: ['products'],
        queryFn: getProducts,
    })

    useEffect(() => {
        const loadProfile = async () => {
            if (!currentUser) return

            const profile = await getUserProfile(currentUser.uid)
            setUser(profile)
        }

        loadProfile()
    }, [currentUser])

    const recentOrders = orders.slice(0, 3)

    const favoriteProducts = products.filter((product) =>
        favorites.includes(product.id)
    )

    const reUpProducts = useMemo(() => {
        const ninetyDaysAgo = new Date()
        ninetyDaysAgo.setDate(ninetyDaysAgo.getDate() - 90)

        const orderedProductIds = new Set<string>()

        orders.forEach((order) => {
            const createdAt = toDate(order.createdAt)

            if (createdAt >= ninetyDaysAgo) {
                order.items.forEach((item) => {
                    orderedProductIds.add(item.id)
                })
            }
        })

        return products.filter((product) => orderedProductIds.has(product.id))
    }, [orders, products])

    const handleDeleteAccount = async () => {
        if (!currentUser) return

        setDeleteError('')

        try {
            await deleteUserProfile(currentUser.uid)
            await deleteCurrentAuthUser()
            await deleteUserCart(currentUser.uid)

            dispatch(clearCart())
            sessionStorage.clear()

            navigate('/')
        } catch (error) {
            if (
                error instanceof FirebaseError &&
                error.code === 'auth/requires-recent-login'
            ) {
                setDeleteError(
                    'For security, please log out and log back in before deleting your account.'
                )
            } else {
                setDeleteError('Unable to delete account. Please try again.')
            }
        }
    }

    if (!user) {
        return (
            <Container className="text-center py-5">
                <Spinner animation="border" />
            </Container>
        )
    }

    return (
        <main className="profile-page">
            <Container>
                <section className="profile-header">
                    <div>
                        <p className="eyebrow">Welcome Back</p>

                        <h1>
                            {capitalizeWords(user.name.firstName)}'s Profile
                        </h1>
                    </div>

                    <Dropdown align="end">
                        <Dropdown.Toggle className="profile-settings-btn">
                            ⚙
                        </Dropdown.Toggle>

                        <Dropdown.Menu>
                            <Dropdown.Item onClick={() => setShowEditModal(true)}>
                                Edit Profile
                            </Dropdown.Item>

                            <Dropdown.Divider />

                            <Dropdown.Item
                                className="text-danger"
                                onClick={() => setShowDeleteModal(true)}
                            >
                                Delete Account
                            </Dropdown.Item>
                        </Dropdown.Menu>
                    </Dropdown>
                </section>

                <section className="profile-section">
                    <div className="profile-section-heading">
                        <div>
                            <p className="eyebrow">Recent Orders</p>
                            <h2>Your latest hauls.</h2>
                        </div>

                        <Link to="/orders" className="profile-view-all">
                            View All →
                        </Link>
                    </div>

                    {recentOrders.length > 0 ? (
                        <Row className="g-4 justify-content-center">
                            {recentOrders.map((order) => (
                                <Col xs={6} md={4} key={order.id}>
                                    <OrderReceiptCard order={order} compact />
                                </Col>
                            ))}
                        </Row>
                    ) : (
                        <p>No orders yet.</p>
                    )}
                </section>

                <section className="profile-section">
                    <div className="profile-section-heading">
                        <div>
                            <p className="eyebrow">Favorites</p>
                            <h2>Your saved scents.</h2>
                        </div>
                    </div>

                    {favoriteProducts.length > 0 ? (
                        <Row className="g-3 g-md-4">
                            {favoriteProducts.map((product) => (
                                <Col xs={6} md={6} lg={4} key={product.id}>
                                    <ProductCard
                                        product={product}
                                        isFavorite={isFavorite(product.id)}
                                        onToggleFavorite={toggleFavorite}
                                    />
                                </Col>
                            ))}
                        </Row>
                    ) : (
                        <p>No favorites yet. Tap a heart to save a candle here.</p>
                    )}
                </section>

                <section className="profile-section">
                    <div className="profile-section-heading">
                        <div>
                            <p className="eyebrow">Time to Re-Up</p>
                            <h2>Burned through these lately?</h2>
                        </div>
                    </div>

                    {reUpProducts.length > 0 ? (
                        <Row className="g-3 g-md-4">
                            {reUpProducts.map((product) => (
                                <Col xs={6} md={6} lg={4} key={product.id}>
                                    <ProductCard
                                        product={product}
                                        isFavorite={isFavorite(product.id)}
                                        onToggleFavorite={toggleFavorite}
                                    />
                                </Col>
                            ))}
                        </Row>
                    ) : (
                        <p>Your re-up shelf will appear once you place an order.</p>
                    )}
                </section>
            </Container>

            {showEditModal && (
                <EditProfileModal
                    show={showEditModal}
                    onHide={() => setShowEditModal(false)}
                    user={user}
                    onProfileUpdate={setUser}
                />
            )}

            {showDeleteModal && (
                <DeleteProfileModal
                    show={showDeleteModal}
                    onHide={() => {
                        setDeleteError('')
                        setShowDeleteModal(false)
                    }}
                    onDelete={handleDeleteAccount}
                    error={deleteError}
                />
            )}
        </main>
    )
}

export default Profile