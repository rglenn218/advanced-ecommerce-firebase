import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
    Alert,
    Button,
    Col,
    Container,
    Form,
    Image,
    InputGroup,
    Modal,
    Row,
} from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'

import type { RootState } from '../app/store'
import type { Address, UserProfile } from '../types/User'
import type { Order } from '../types/Order'
import { states } from '../data/states'
import { useAuth } from '../hooks/useAuth'
import { loginUser } from '../services/authService'
import { getUserProfile, updateUserProfile } from '../services/userService'
import { createOrder } from '../services/orderService'
import { clearCart, removeFromCart, updateQuantity } from '../features/cart/cartSlice'
import { formatPrice } from '../utils/formatters'
import { calculateOrderTotal } from '../utils/cartCalculations'

const emptyAddress: Address = {
    address1: '',
    address2: '',
    city: '',
    state: '',
    zip: '',
}

function Checkout() {
    const dispatch = useDispatch()
    const { currentUser } = useAuth()
    const cartItems = useSelector((state: RootState) => state.cart)

    const [userProfile, setUserProfile]= useState<UserProfile | null>(null)
    const [loginEmail, setLoginEmail] = useState('')
    const [loginPassword, setLoginPassword] = useState('')
    const [loginError, setLoginError] = useState('')

    const [useSavedShipping, setUseSavedShipping] = useState(true)
    const [sameAsShipping, setSameAsShipping] = useState(true)
    const [saveBilling, setSaveBilling] = useState(false)

    const [shippingAddress, setShippingAddress] = useState<Address>(emptyAddress)
    const [billingAddress, setBillingAddress] = useState<Address>(emptyAddress)
    const [paymentMethod, setPaymentMethod] = useState('')
    const [formError, setFormError] = useState('')
    const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null)

    const orderTotal = calculateOrderTotal(cartItems)

    useEffect(() => {
        const loadProfile = async () => {
            if (!currentUser) return

            const profile = await getUserProfile(currentUser.uid)

            if (profile) {
                setUserProfile(profile)
                setShippingAddress(profile.shippingAddress)

                if (profile.billingAddress) {
                    setBillingAddress(profile.billingAddress)
                }
            }
        }

        loadProfile()
    }, [currentUser])

    const handleAddressChange = (
        type: 'shipping' | 'billing',
        field: keyof Address,
        value: string
    ) => {
        const updater = type === 'shipping' ? setShippingAddress : setBillingAddress

        updater((prev) => ({
            ...prev,
            [field]: value,
        }))
    }

    const handleLogin = async (e: React.SyntheticEvent) => {
        e.preventDefault()
        setLoginError('')

        try {
            await loginUser(loginEmail, loginPassword)
        } catch {
            setLoginError('Unable to sign in. Please check your credentials.')
        }
    }

    const validateAddress = (address: Address) => {
        return (
            address.address1 &&
            address.city &&
            address.state &&
            address.zip
        )
    }

    const handlePlaceOrder = async (e: React.SyntheticEvent) => {
        e.preventDefault()
        setFormError('')

        if (!currentUser) return

        const finalShippingAddress = useSavedShipping && userProfile
            ? userProfile.shippingAddress
            : shippingAddress
        
        const finalBillingAddress = sameAsShipping
            ? finalShippingAddress
            : billingAddress
        
            if (!validateAddress(finalShippingAddress)) {
                setFormError('Please provide a valid shipping address.')
                return
            }

            if (!validateAddress(finalBillingAddress)) {
                setFormError('Please provide a valid billing address.')
                return
            }

            if (paymentMethod !== 'vibes') {
                setFormError('Please select a payment method.')
                return
            }

            try {
                if (saveBilling) {
                    await updateUserProfile(currentUser.uid, {
                        billingAddress: finalBillingAddress
                    })
                }

                const order = await createOrder({
                    userId: currentUser.uid,
                    items: cartItems,
                    shippingAddress: finalShippingAddress,
                    billingAddress: finalBillingAddress,
                    paymentMethod: 'vibes',
                    total: orderTotal
                })

                dispatch(clearCart())
                setConfirmedOrder(order)
            } catch {
                setFormError('Unable to place your order. Please try again.')
            }
    }

    const renderAddressForm = (type: 'shipping' | 'billing', address: Address) => (
        <>
            <Form.Group className='mb-3'>
                <Form.Label>Street Address</Form.Label>
                <Form.Control
                    value={address.address1}
                    onChange={(e) => handleAddressChange(type, 'address1', e.target.value)}
                    required
                />
            </Form.Group>
            <Form.Group className='mb-3'>
                <Form.Label>Apt/Unit/Suite (Optional)</Form.Label>
                <Form.Control
                    value={address.address2}
                    onChange={(e) => handleAddressChange(type, 'address2', e.target.value)}
                />
            </Form.Group>

            <Row>
                <Col md={5}>
                    <Form.Group className='mb-3'>
                        <Form.Label>City</Form.Label>
                        <Form.Control
                            value={address.city}
                            onChange={(e) => handleAddressChange(type, 'city', e.target.value)}
                            required
                        />
                    </Form.Group>
                </Col>

                <Col md={4}>
                    <Form.Group className='mb-3'>
                        <Form.Label>State</Form.Label>
                        <Form.Select
                            value={address.state}
                            onChange={(e) => handleAddressChange(type, 'state', e.target.value)}
                            required
                        >
                            <option value="">Select State</option>
                            {states.map((stateName) => (
                                <option key={stateName} value={stateName}>
                                    {stateName}
                                </option>
                            ))}
                        </Form.Select>
                    </Form.Group>
                </Col>

                <Col md={3}>
                    <Form.Group className='mb-3'>
                        <Form.Label>Zip Code</Form.Label>
                        <Form.Control
                            value={address.zip}
                            onChange={(e) => handleAddressChange(type, 'zip', e.target.value)}
                            required
                        />
                    </Form.Group>
                </Col>
            </Row>
        </>
    )

    if (confirmedOrder) {
        return (
            <section className='checkout-receipt-page'>
                <Container fluid className='px-0'>
                    <Row className='g-0 min-vh-100'>
                        <Col lg={6} className='checkout-receipt-column'>
                            <div className='checkout-receipt'>
                                <p className='eyebrow'>Order Confirmed</p>
                                <h1>Your order is confirmed!</h1>
                                <p className='receipt-number'>
                                    Confirmation {confirmedOrder.confirmationNumber}
                                </p>

                                <div className='receipt-list'>
                                    {confirmedOrder.items.map((item) => (
                                        <div key={item.id} className='receipt-row'>
                                            <span>
                                                {item.name} x {item.quantity}
                                            </span>
                                            <strong>
                                                {formatPrice(item.price * item.quantity)}
                                            </strong>
                                        </div>
                                    ))}
                                </div>

                                <div className='receipt-total'>
                                    <span>Order Total</span>
                                    <strong>{formatPrice(confirmedOrder.total)}</strong>
                                </div>

                                <Link to='/' className='hero-btn'>
                                    Back to Home
                                </Link>
                            </div>
                        </Col>

                        <Col
                            lg={6}
                            className='d-none d-lg-block checkout-receipt-image'
                        />
                    </Row>
                </Container>
            </section>
        )
    }

    return (
        <main className='checkout-page'>
            <Modal show={!currentUser} centered backdrop="static" keyboard={false}>
                <Modal.Body className='checkout-login-modal'>
                    <p className='eyebrow'>Sign In Required</p>
                    <h2>Almost there...</h2>

                    <p>
                        Sign in to finish your checkout and save your order to your profile.
                    </p>

                    {loginError && <Alert variant='danger'>{loginError}</Alert>}

                    <Form onSubmit={handleLogin}>
                        <Form.Group className='mb-3'>
                            <Form.Label>Email</Form.Label>
                            <Form.Control
                                type='email'
                                value={loginEmail}
                                onChange={(e) => setLoginEmail(e.target.value)}
                                required
                            />
                        </Form.Group>

                        <Form.Group className='mb-4'>
                            <Form.Label>Password</Form.Label>
                            <Form.Control
                                type='password'
                                value={loginPassword}
                                onChange={(e) => setLoginPassword(e.target.value)}
                                required
                            />
                        </Form.Group>

                        <Button type='submit' className='hero-btn w-100'>
                            Sign In
                        </Button>
                    </Form>

                    <p className='checkout-register-link'>
                        No account? <Link to='/register'>Create one!</Link>
                    </p>
                </Modal.Body>
            </Modal>

            <Container>
                <div className='checkout-header'>
                    <p className='eyebrow'>Checkout</p>
                    <h1>Final stretch...</h1>
                    <p>
                        Confirm your addresses, select a payment vibes, and we'll get your 
                        Surf Wax lineup ready.
                    </p>
                </div>

                {cartItems.length === 0 ? (
                    <div className='empty-cart-panel'>
                        <h1>Your cart is empty.</h1>
                        <Link to='/?scrollTo=shop' className='hero-btn'>
                            Shop Now
                        </Link>
                    </div>
                ) : (
                    <Form onSubmit={handlePlaceOrder}>
                        <Row className='g-5'>
                            <Col lg={5}>
                                <div className='checkout-review-wrap'>
                                    <img
                                        src='/images/thumbtack.png'
                                        alt=''
                                        className='checkout-thumbtack'
                                    />
                                    
                                    <aside className='checkout-review'>
                                        <p className='eyebrow'>Review Your Order</p>

                                        {cartItems.map((item) => (
                                            <div key={item.id} className='checkout-mini-card'>
                                                <Image
                                                    src={item.image}
                                                    alt={item.name}
                                                    className='checkout-mini-image'
                                                />

                                                <div>
                                                    <h3>{item.name}</h3>
                                                    <p>{formatPrice(item.price)}</p>
                                                </div>
                                                <div className='checkout-mini-actions'>
                                                    <InputGroup className='checkout-mini-quantity'>
                                                        <Button
                                                            variant='outline-secondary'
                                                            onClick={() =>
                                                                dispatch(updateQuantity({
                                                                    id: item.id,
                                                                    quantity: item.quantity - 1,
                                                                }))
                                                            }
                                                            disabled={item.quantity === 1}
                                                        >
                                                            -
                                                        </Button>

                                                        <Form.Control
                                                            value={item.quantity}
                                                            readOnly
                                                            className='text-center'
                                                        />
                                                        
                                                        <Button
                                                            variant='outline-secondary'
                                                            onClick={() =>
                                                                dispatch(updateQuantity({
                                                                    id: item.id,
                                                                    quantity: item.quantity + 1,
                                                                }))
                                                            }
                                                        >
                                                            +
                                                        </Button>
                                                    </InputGroup>

                                                    <Button
                                                        className='mini-remove-btn'
                                                        onClick={() => dispatch(removeFromCart(item.id))}
                                                    >
                                                        ×
                                                    </Button>
                                                </div>
                                            </div>
                                        ))}

                                        <div className='checkout-total'>
                                            <span>Total</span>
                                            <strong>{formatPrice(orderTotal)}</strong>
                                        </div>
                                    </aside>
                                </div>
                            </Col>

                            <Col lg={7}>
                                <div className='checkout-panel'>
                                    <h2>Shipping Address</h2>

                                    <Form.Check
                                        type='checkbox'
                                        label="Use saved shipping address?"
                                        checked={useSavedShipping}
                                        onChange={(e) => setUseSavedShipping(e.target.checked)}
                                        disabled={!userProfile}
                                        className='mb-3'
                                    />

                                    {useSavedShipping && userProfile ? (
                                        <div className='readonly-address'>
                                            <p>{userProfile.shippingAddress.address1}</p>
                                            {userProfile.shippingAddress.address2 && (
                                                <p>{userProfile.shippingAddress.address2}</p>
                                            )}
                                            <p>
                                                {userProfile.shippingAddress.city},{' '}
                                                {userProfile.shippingAddress.state},{' '}
                                                {userProfile.shippingAddress.zip}
                                            </p>
                                        </div>
                                    ): (
                                        renderAddressForm('shipping', shippingAddress)
                                    )}
                                </div>

                                <div className='checkout-panel'>
                                    <h2>Billing Address</h2>

                                    <Form.Check
                                        type='checkbox'
                                        label="Same as shipping address"
                                        checked={sameAsShipping}
                                        onChange={(e) => setSameAsShipping(e.target.checked)}
                                        className='mb-3'
                                    />

                                    {!sameAsShipping && (
                                        <>
                                            {renderAddressForm('billing', billingAddress)}

                                            <Form.Check
                                                type='checkbox'
                                                label='Save billing address?'
                                                checked={saveBilling}
                                                onChange={(e) => setSaveBilling(e.target.checked)}
                                                className='mb-3'
                                            />
                                        </>
                                    )}
                                </div>

                                <div className='checkout-panel'>
                                    <h2>Payment Method</h2>

                                    <Form.Select
                                        value={paymentMethod}
                                        onChange={(e) => setPaymentMethod(e.target.value)}
                                        required
                                    >
                                        <option value=''>Select Payment Method</option>
                                        <option value="vibes">Vibes</option>
                                    </Form.Select>
                                </div>

                                {formError && (
                                    <Alert variant='danger'>
                                        {formError}
                                    </Alert>
                                )}
                                <Button type='submit' className='hero-btn w-100'>
                                    Place Order
                                </Button>
                            </Col>
                        </Row>
                    </Form>
                )}
            </Container>
        </main>
    )
}

export default Checkout