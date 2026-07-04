import { Link } from 'react-router-dom'
import {
    Alert,
    Button,
    Col,
    Container,
    Form,
    Image,
    InputGroup,
    Row,
} from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'

import type { RootState } from '../app/store'
import {
    removeFromCart,
    updateQuantity,
} from '../features/cart/cartSlice'
import { formatPrice } from '../utils/formatters'
import {
    calculateDiscount,
    calculateOrderTotal,
    calculateShipping,
    calculateSubtotal,
    calculateTotalItems,
    DISCOUNT_THRESHOLD,
    FREE_SHIPPING_THRESHOLD,
} from '../utils/cartCalculations'

function Cart() {
    const dispatch = useDispatch()
    const cartItems = useSelector((state: RootState) => state.cart)

    const subtotal = calculateSubtotal(cartItems)
    const discount = calculateDiscount(cartItems)
    const subtotalAfterDiscount = subtotal - discount
    const shipping = calculateShipping(subtotalAfterDiscount)
    const orderTotal = calculateOrderTotal(cartItems)
    const totalItems = calculateTotalItems(cartItems)

    const discountApplied = discount > 0
    const freeShipping = shipping === 0

    if (cartItems.length === 0) {
        return (
            <main className='cart-page'>
                <Container>
                    <div className='empty-cart-panel'>
                        <p className='eyebrow'>Cart Empty</p>
                        <h1>Beach bummer...</h1>
                        <p>Your cart is empty! No worries, find your next favorite burn and add it to your cart.</p>

                        <Link to="/?scrollTo=shop" className='hero-btn'>
                            Shop Now
                        </Link>
                    </div>
                </Container>
            </main>
        )
    }

    return (
        <main className='cart-page'>
            <Container>
                <div className='cart-header'>
                    <p className='eyebrow'>Your Cart</p>
                    <h1>Review your lineup</h1>
                    <p>
                        Adjust quantities, check your savings, and bring ready to bring the coast home.
                    </p>
                </div>

                <div className='shipping-progress-panel'>
                    <div className='shipping-progress-copy'>
                        {freeShipping ? (
                            <p>Far out! You got free shipping!</p>
                        ) : (
                            <p>
                                Almost there!{' '}
                                {formatPrice(FREE_SHIPPING_THRESHOLD - subtotalAfterDiscount)}{' '}
                                to free shipping!
                            </p>
                        )}
                    </div>

                    <div className='shipping-progress-track'>
                        <div
                            className='shipping-progress-fill'
                            style={{
                                width: `${Math.min(
                                    (subtotalAfterDiscount / FREE_SHIPPING_THRESHOLD) * 100,
                                    100
                                )}%`,
                            }}
                        />
                    </div>
                </div>

                <Row className='g-5'>
                    <Col lg={8}>
                        <div className='cart-items-list'>
                            {cartItems.map((item) => (
                                <div key={item.id} className='cart-line-item'>
                                    <div className='cart-item-image-wrap'>
                                        <Image
                                            src={item.image}
                                            alt={item.name}
                                            className='cart-item-image'
                                        />
                                    </div>

                                    <div className='cart-item-info'>
                                        <p className='eyebrow'>{item.category}</p>
                                        <h2>{item.name}</h2>

                                        <p className='cart-item-price'>
                                            {formatPrice(item.price)}
                                        </p>

                                        <div className='cart-item-actions'>
                                            <InputGroup className='cart-quantity'>
                                                <Button
                                                    variant='outline-secondary'
                                                    aria-label='Decrease quantity'
                                                    onClick={() =>
                                                        dispatch(
                                                            updateQuantity({
                                                                id: item.id,
                                                                quantity: item.quantity - 1,
                                                            })
                                                        )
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
                                                    aria-label='Increase quantity'
                                                    onClick={() =>
                                                        dispatch(
                                                            updateQuantity({
                                                                id: item.id,
                                                                quantity: item.quantity + 1,
                                                            })
                                                        )
                                                    }
                                                >
                                                    +
                                                </Button>
                                            </InputGroup>

                                            <Button 
                                                className='cart-remove-btn'
                                                onClick={() =>
                                                    dispatch(removeFromCart(item.id))
                                                }
                                            >
                                                Remove
                                            </Button>
                                        </div>
                                    </div>

                                    <div className='cart-item-total'>
                                        <span>Item Total</span>
                                        <strong>
                                            {formatPrice(item.price * item.quantity)}
                                        </strong>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </Col>

                    <Col lg={4}>
                            <aside className='cart-summary'>
                                <p className='eyebrow'>Order Summary</p>

                                <div className='summary-row'>
                                    <span>Total Items</span>
                                    <strong>{totalItems}</strong>
                                </div>

                                <div className='summary-row'>
                                    <span>Subtotal</span>
                                    <strong>{formatPrice(subtotal)}</strong>
                                </div>

                                <div className='summary-row discount-row'>
                                    <span>
                                        Summer Sale
                                        <small>20% off {DISCOUNT_THRESHOLD}+ candles</small>
                                    </span>

                                    <strong>
                                        {discountApplied
                                            ? `-${formatPrice(discount)}`
                                            : '$0.00'}
                                    </strong>
                                </div>

                                {discountApplied && (
                                    <Alert variant='success' className='cart-promo-alert'>
                                        Summer Sale applied. You saved {formatPrice(discount)}!
                                    </Alert>
                                )}

                                <div className='summary-row'>
                                    <span>
                                        Shipping
                                        <small>
                                            Free over {formatPrice(FREE_SHIPPING_THRESHOLD)}
                                        </small>
                                    </span>

                                    <strong>
                                        {freeShipping ? 'FREE' : formatPrice(shipping)}
                                    </strong>
                                </div>

                                {freeShipping && (
                                    <Alert variant='info' className='cart-promo-alert'>
                                        Free shipping unlocked.
                                    </Alert>
                                )}

                                <div className='summary-total'>
                                    <span>Order Total</span>
                                    <strong>{formatPrice(orderTotal)}</strong>
                                </div>

                                <Link
                                    to="/checkout"
                                    className='hero-btn w-100 text-center'
                                >
                                    Proceed to Checkout
                                </Link>
                            </aside>
                    </Col>
                </Row>
            </Container>
        </main>
    )
}

export default Cart