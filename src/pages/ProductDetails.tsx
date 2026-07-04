import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Link, useParams } from 'react-router-dom'
import {
    Alert,
    Button,
    Col,
    Container,
    Form,
    InputGroup,
    Row,
    Spinner,
} from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import { FaHeart, FaRegHeart, FaTimes } from 'react-icons/fa'

import {
    getProductById,
    getProductsByCategory,
} from '../services/productService'
import { formatPrice, capitalizeWords } from '../utils/formatters'
import { getFragranceNotes } from '../utils/productHelpers'
import { addToCart, updateQuantity, removeFromCart } from '../features/cart/cartSlice'
import { useFavorites } from '../hooks/useFavorites'
import type { RootState } from '../app/store'
import type { Product } from '../types/Product'
import ProductCard from '../components/ProductCard'

function ProductDetails() {
    const { id } = useParams()
    const dispatch = useDispatch()

    const [activeView, setActiveView] = useState<'details' | 'care'>('details')

    const cartItems = useSelector((state: RootState) => state.cart)
    const { isFavorite, toggleFavorite, canFavorite } = useFavorites()

    const {
        data: product,
        isLoading,
        error,
    } = useQuery({
        queryKey: ['product', id],
        queryFn: () => getProductById(id ?? ''),
        enabled: !!id,
    })

    const { data: relatedProducts } = useQuery({
        queryKey: ['related-products', product?.category, product?.id],
        queryFn: () => getProductsByCategory(product?.category ?? ''),
        enabled: !!product?.category,
    })

    const getCartItem = (productId: string) => {
        return cartItems.find((item) => item.id === productId)
    }

    const renderCartButton = (item: Product, fullWidth = false) => {
        const existingCartItem = getCartItem(item.id)

        if (existingCartItem) {
            return (
                <div className="detail-cart-actions">
                    <InputGroup
                        className={
                            fullWidth
                                ? 'related-quantity'
                                : 'detail-quantity'
                        }
                    >
                        <Button
                            variant="outline-secondary"
                            onClick={() =>
                                dispatch(
                                    updateQuantity({
                                        id: item.id,
                                        quantity: existingCartItem.quantity - 1,
                                    })
                                )
                            }
                            disabled={existingCartItem.quantity === 1}
                        >
                            -
                        </Button>

                        <Form.Control
                            value={existingCartItem.quantity}
                            readOnly
                            className="text-center"
                        />

                        <Button
                            variant="outline-secondary"
                            onClick={() =>
                                dispatch(
                                    updateQuantity({
                                        id: item.id,
                                        quantity: existingCartItem.quantity + 1,
                                    })
                                )
                            }
                        >
                            +
                        </Button>
                    </InputGroup>

                    <Button
                        className="product-detail-remove-btn"
                        onClick={() => dispatch(removeFromCart(item.id))}
                        aria-label="Remove from cart"
                    >
                        <FaTimes />
                    </Button>
                </div>
            )
        }

        return (
            <Button
                className={
                    fullWidth
                        ? 'hero-btn w-100'
                        : 'hero-btn product-detail-add-btn'
                }
                onClick={() => dispatch(addToCart(item))}
            >
                Add to Cart
            </Button>
        )
    }

    if (isLoading) {
        return (
            <Container className="text-center py-5">
                <Spinner animation="border" />
            </Container>
        )
    }

    if (error) {
        return (
            <Container className="py-5">
                <Alert variant="danger">
                    Unable to load product details.
                </Alert>
            </Container>
        )
    }

    if (!product) {
        return (
            <Container className="py-5">
                <Alert variant="warning">
                    Product not found.
                </Alert>
            </Container>
        )
    }

    const { topNote, heartNote, baseNote } = getFragranceNotes(product)

    const recommendedProducts =
        relatedProducts
            ?.filter((item) => item.id !== product.id)
            .slice(0, 2) ?? []

    return (
        <main className="product-details-page">
            <Container>
                <Link to="/?scrollTo=shop" className="product-back-link">
                    ← Back to Shop
                </Link>

                <Row className="align-items-center g-5">
                    <Col lg={6}>
                        <div className="product-detail-image-wrap">
                            <img
                                src={product.graphic}
                                alt=""
                                className="product-detail-graphic"
                            />

                            <img
                                src={product.image}
                                alt={product.name}
                                className="product-detail-image"
                            />
                        </div>
                    </Col>

                    <Col lg={6}>
                        <div className="product-detail-copy">
                            <div className="product-pill-row">
                                <span className="detail-pill category-pill">
                                    {capitalizeWords(product.category)}
                                </span>
                            </div>

                            <div className="product-title-row">
                                <h1>{product.name}</h1>

                                {canFavorite && (
                                    <button
                                        type="button"
                                        className="favorite-detail-btn"
                                        onClick={() => toggleFavorite(product.id)}
                                        aria-label="Toggle favorite"
                                    >
                                        {isFavorite(product.id) ? (
                                            <FaHeart />
                                        ) : (
                                            <FaRegHeart />
                                        )}
                                    </button>
                                )}
                            </div>

                            <p className="product-detail-price">
                                {formatPrice(product.price)}
                            </p>

                            <p className="product-detail-description">
                                {product.description}
                            </p>

                            <div className="product-pill-row fragrance-pill-row">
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

                            <div className="product-view-toggle">
                                <Button
                                    className={
                                        activeView === 'details'
                                            ? 'view-toggle-btn active'
                                            : 'view-toggle-btn'
                                    }
                                    onClick={() => setActiveView('details')}
                                >
                                    Details
                                </Button>

                                <Button
                                    className={
                                        activeView === 'care'
                                            ? 'view-toggle-btn active'
                                            : 'view-toggle-btn'
                                    }
                                    onClick={() => setActiveView('care')}
                                >
                                    Burn Care
                                </Button>
                            </div>

                            <div className="conditional-product-panel">
                                {activeView === 'details' ? (
                                    <div className="product-specs">
                                        <div>
                                            <span>Burn Time</span>
                                            <strong>{product.burnTime}</strong>
                                        </div>

                                        <div>
                                            <span>Size</span>
                                            <strong>{product.weight}</strong>
                                        </div>

                                        <div>
                                            <span>Wax Blend</span>
                                            <strong>Virgin coco soy</strong>
                                        </div>

                                        <div>
                                            <span>Wick</span>
                                            <strong>Crackling wooden wick</strong>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="burn-care-panel">
                                        <p>
                                            Trim your wooden wick to 1/4 inch before
                                            each burn. Let the wax melt fully to the
                                            edges on your first burn to prevent
                                            tunneling.
                                        </p>

                                        <p>
                                            Burn for no more than four hours at a time
                                            and never leave your candle unattended. Let
                                            the vessel cool before handling.
                                        </p>
                                    </div>
                                )}
                            </div>

                            <div className="product-detail-cart-wrap">
                                {renderCartButton(product)}
                            </div>
                        </div>
                    </Col>
                </Row>

                {recommendedProducts.length > 0 && (
                    <section className="related-products-section">
                        <div className="section-header">
                            <p className="eyebrow">Related Products</p>
                            <h2>More of that {product.category} vibe:</h2>
                        </div>

                        <Row className="g-3 g-md-4 justify-content-center">
                            {recommendedProducts.map((item) => (
                                <Col key={item.id} xs={6} md={6} lg={4}>
                                    <ProductCard
                                        product={item}
                                        isFavorite={isFavorite(item.id)}
                                        onToggleFavorite={
                                            canFavorite ? toggleFavorite : undefined
                                        }
                                    />
                                </Col>
                            ))}
                        </Row>
                    </section>
                )}
            </Container>
        </main>
    )
}

export default ProductDetails