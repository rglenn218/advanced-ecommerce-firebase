import { Link } from 'react-router-dom'

import { formatPrice, toDate } from '../utils/formatters'
import type { Order } from '../types/Order'

interface OrderReceiptCardProps {
    order: Order
    compact?: boolean
    disableLink?: boolean
}

function OrderReceiptCard({
    order,
    compact = false,
    disableLink = false,
}: OrderReceiptCardProps) {
    const createdAt = toDate(order.createdAt)

    const itemCount = order.items.reduce(
        (total, item) => total + item.quantity,
        0
    )

    const cardContent = (
        <>
            <img src="/images/thumbtack.png" alt="" className="order-thumbtack" />

            <img
                src="/images/logo/surf-wax-logo.svg"
                alt="Surf Wax Candle Co."
                className="order-receipt-logo"
            />

            <p className="order-receipt-number">{order.confirmationNumber}</p>

            <h3>{createdAt.toLocaleDateString()}</h3>

            <div className="order-receipt-divider" />

            <p className="order-receipt-meta">
                {itemCount} {itemCount === 1 ? 'Product' : 'Products'}
            </p>

            {!compact && (
                <div className="order-receipt-items">
                    {order.items.map((item) => (
                        <p key={item.id}>
                            {item.name} × {item.quantity}
                        </p>
                    ))}
                </div>
            )}

            <div className="order-receipt-divider" />

            <div className="order-receipt-total">
                <span>Total</span>
                <strong>{formatPrice(order.total)}</strong>
            </div>

            {!disableLink && (
                <span className="order-receipt-link">View Order →</span>
            )}
        </>
    )

    if (disableLink) {
        return (
            <div
                className={
                    compact
                        ? 'order-receipt-card order-receipt-card-compact'
                        : 'order-receipt-card'
                }
            >
                {cardContent}
            </div>
        )
    }

    return (
        <Link
            to={`/orders/${order.id}`}
            className={
                compact
                    ? 'order-receipt-card order-receipt-card-compact'
                    : 'order-receipt-card'
            }
        >
            {cardContent}
        </Link>
    )
}

export default OrderReceiptCard