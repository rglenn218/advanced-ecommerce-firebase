import { Button, Card } from 'react-bootstrap'
import { formatPrice, capitalizeWords } from '../utils/formatters'
import type { Product } from '../types/Product'

interface ProductManagerCardProps {
    product: Product
    onEdit: (product: Product) => void
    onDelete: (product: Product) => void
}

function ProductManagerCard({
    product,
    onEdit,
    onDelete,
}: ProductManagerCardProps) {
    return (
        <Card className='product-manager-card h-100 border-0'>
            <div className='product-manager-image-wrap'>
                <img
                    src={product.image}
                    alt={product.name}
                    className='product-manager-image'
                />
            </div>

            <Card.Body>
                <p className='eyebrow'>
                    {capitalizeWords(product.category)}
                </p>

                <h3>{product.name}</h3>

                <p className='product-manager-price'>
                    {formatPrice(product.price)}
                </p>

                <div className='product-manager-actions'>
                    <Button 
                        className='profile-cancel-btn'
                        onClick={() => onEdit(product)}
                    >
                        Edit
                    </Button>

                    <Button
                        className='delete-account-btn'
                        onClick={() => onDelete(product)}
                    >
                        Delete
                    </Button>
                </div>
            </Card.Body>
        </Card>
    )
}

export default ProductManagerCard