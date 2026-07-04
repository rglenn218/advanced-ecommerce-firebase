import { useQuery } from '@tanstack/react-query'
import { Navigate, useParams } from 'react-router-dom'
import { Alert, Col, Container, Row, Spinner } from 'react-bootstrap'

import { useAuth } from '../hooks/useAuth'
import { getOrderById } from '../services/orderService'
import OrderReceiptCard from '../components/OrderReceiptCard'
import ProductCard from '../components/ProductCard'
import { useFavorites } from '../hooks/useFavorites'

function OrderDetails() {
    const { id } = useParams()
    const { currentUser } = useAuth()
    const { isFavorite, toggleFavorite, canFavorite } = useFavorites()

    const {
        data: order,
        isLoading,
        error,
    } = useQuery({
        queryKey: ['order', id],
        queryFn: () => getOrderById(id ?? ''),
        enabled: !!id,
    })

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
                    Unable to load this order.
                </Alert>
            </Container>
        )
    }

    if (!order) {
        return (
            <Container className="py-5">
                <Alert variant="warning">
                    Order not found.
                </Alert>
            </Container>
        )
    }

    if (currentUser && order.userId !== currentUser.uid) {
        return <Navigate to="/orders" replace />
    }

    return (
        <main className="order-details-page">
            <section className="order-details-header">
                <Container>
                    <p className="eyebrow">{order.confirmationNumber}</p>

                    <h1>Review Your Order</h1>

                    <p>
                        Take a look at your receipt, revisit your lineup, and
                        re-up on your favorite products whenever you're ready.
                    </p>
                </Container>
            </section>

            <section className="order-details-split-full">
                <Container fluid className="px-0">
                    <Row className="g-0">
                        <Col
                            lg={6}
                            className="d-none d-lg-block order-details-image"
                        />

                        <Col lg={6} className="order-details-receipt-column">
                            <div className="order-details-receipt-wrap">
                                <OrderReceiptCard order={order} disableLink />
                            </div>
                        </Col>
                    </Row>
                </Container>
            </section>

            <section className="order-products-section">
                <Container>
                    <div className="section-header">
                        <p className="eyebrow">Reorder Your Lineup</p>

                        <h2>Ready for another burn session?</h2>
                    </div>

                    <Row className="g-3 g-md-4">
                        {order.items.map((product) => (
                            <Col xs={6} md={6} lg={4} key={product.id}>
                                <ProductCard
                                    product={product}
                                    isFavorite={isFavorite(product.id)}
                                    onToggleFavorite={
                                        canFavorite ? toggleFavorite : undefined
                                    }
                                />
                            </Col>
                        ))}
                    </Row>
                </Container>
            </section>
        </main>
    )
}

export default OrderDetails