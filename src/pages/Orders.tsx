import { Container, Row, Col } from 'react-bootstrap'
import { useQuery } from '@tanstack/react-query'

import { Link } from 'react-router-dom'

import { useAuth } from '../hooks/useAuth'
import { getUserOrders } from '../services/orderService'

import OrderReceiptCard from '../components/OrderReceiptCard'

function Orders() {
    const { currentUser } = useAuth()

    const {
        data: orders = [],
        isLoading,
    } = useQuery({
        queryKey: ['orders', currentUser?.uid],
        queryFn: () => getUserOrders(currentUser!.uid),
        enabled: !! currentUser,
    })

    if (isLoading) {
        return null
    }

    return (
        <main className='orders-page'>

            <Container>

                <section className='orders-header'>

                    <p className='eyebrow'>
                        Order History
                    </p>

                    <h1>
                        Your Orders
                    </h1>

                    <p className='orders-copy'>
                        Every receipt tells a story. Click on any order
                        below to view your purchased products, shipping details,
                        and payment information.
                    </p>

                </section>

                <Row className='g-5 justify-content-center'>

                    {orders.map((order) => (

                        <Col
                            xs={6}
                            lg={4}
                            key={order.id}
                        >
                            <OrderReceiptCard
                                order={order}
                                compact
                            />

                        </Col>

                    ))}

                </Row>

                <section className='orders-footer'>

                    <p className='eyebrow'>
                        Burn It Down
                    </p>

                    <h2>
                        Ready to Stock Up?
                    </h2>

                    <p>
                        Whether you're chasing sunrise sessions, salt air, or the
                        perfect point break, we've got another candle waiting for you.
                    </p>

                    <div className="orders-footer-btn">
                        <Link
                            to="/?scrollTo=shop"
                            className="hero-btn"
                        >
                            Shop Collection
                        </Link>
                    </div>

                </section>

            </Container>

        </main>
    )
}

export default Orders 