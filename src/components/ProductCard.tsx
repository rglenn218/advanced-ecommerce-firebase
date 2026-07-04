import { Button, Card, Form, InputGroup } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { FaHeart, FaRegHeart, FaPlus, FaTimes } from 'react-icons/fa'
import { useDispatch, useSelector } from 'react-redux'

import type { Product } from '../types/Product'
import type { RootState } from '../app/store'
import {
    addToCart,
    removeFromCart,
    updateQuantity,
} from '../features/cart/cartSlice'
import { formatPrice, capitalizeWords } from '../utils/formatters'
import { getFragranceNotes } from '../utils/productHelpers'

interface ProductCardProps {
    product: Product
    isFavorite?: boolean
    onToggleFavorite?: (productId: string) => void
}

function ProductCard({
    product,
    isFavorite = false,
    onToggleFavorite,
}: ProductCardProps) {
    const dispatch = useDispatch()

    const cartItem = useSelector((state: RootState) =>
        state.cart.find((item) => item.id === product.id)
    )

    const { topNote, heartNote, baseNote } = getFragranceNotes(product)

    return (
        <Card className="product-card h-100 border-0">
            {onToggleFavorite && (
                <button
                    type="button"
                    className="favorite-btn"
                    onClick={() => onToggleFavorite(product.id)}
                    aria-label="Toggle favorite"
                >
                    {isFavorite ? <FaHeart /> : <FaRegHeart />}
                </button>
            )}

            <div className="product-image-wrap">
                <img
                    src={product.graphic}
                    alt=""
                    className="product-card-graphic"
                />

                <Card.Img
                    variant="top"
                    src={product.image}
                    alt={product.name}
                    className="product-image"
                    onError={(e) => {
                        e.currentTarget.src =
                            'https://via.placeholder.com/400x400?text=Surf+Wax'
                    }}
                />
            </div>

            <Card.Body className="text-center">
                <div className="product-card-pill-row">
                    <span className="detail-pill category-pill">
                        {capitalizeWords(product.category)}
                    </span>
                </div>

                <Card.Title className="product-card-title">
                    {product.name}
                </Card.Title>

                <Card.Text className="product-price">
                    {formatPrice(product.price)}
                </Card.Text>

                <div className="product-pill-row product-card-notes">
                    <span className="detail-pill top-note-pill">
                        {topNote}
                    </span>

                    <span className="detail-pill heart-note-pill">
                        {heartNote}
                    </span>

                    <span className="detail-pill base-note-pill">
                        {baseNote}
                    </span>
                </div>

                <div className="product-card-actions">
                    <Link
                        to={`/products/${product.id}`}
                        className="hero-btn product-card-view-btn"
                    >
                        View Details
                    </Link>

                    {cartItem ? (
                        <div className="product-card-cart-row">
                            <InputGroup className="product-card-quantity">
                                <Button
                                    variant="outline-secondary"
                                    aria-label='Decrease quantity'
                                    onClick={() =>
                                        dispatch(
                                            updateQuantity({
                                                id: product.id,
                                                quantity: cartItem.quantity - 1,
                                            })
                                        )
                                    }
                                    disabled={cartItem.quantity === 1}
                                >
                                    -
                                </Button>

                                <Form.Control
                                    value={cartItem.quantity}
                                    readOnly
                                    className="text-center"
                                />

                                <Button
                                    variant="outline-secondary"
                                    aria-label='Increase quantity'
                                    onClick={() =>
                                        dispatch(
                                            updateQuantity({
                                                id: product.id,
                                                quantity: cartItem.quantity + 1,
                                            })
                                        )
                                    }
                                >
                                    +
                                </Button>
                            </InputGroup>

                            <Button
                                className="product-card-remove-btn"
                                onClick={() => dispatch(removeFromCart(product.id))}
                                aria-label="Remove from cart"
                            >
                                <FaTimes />
                            </Button>
                        </div>
                    ) : (
                        <Button
                            className="hero-btn product-card-add-btn"
                            onClick={() => dispatch(addToCart(product))}
                        >
                            <FaPlus /> Add to Cart
                        </Button>
                    )}
                </div>
            </Card.Body>
        </Card>
    )
}

export default ProductCard