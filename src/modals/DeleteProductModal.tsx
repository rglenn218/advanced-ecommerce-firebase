import { Button, Modal } from 'react-bootstrap'
import type { Product } from '../types/Product'

interface DeleteProductModalProps {
    show: boolean
    product: Product
    onHide: () => void
    onDelete: () => Promise<void>
}

function DeleteProductModal({
    show,
    product,
    onHide,
    onDelete,
}: DeleteProductModalProps) {
    return (
        <Modal
            show={show}
            centered
            onHide={onHide}
            dialogClassName='delete-product-dialog'
        >
            <Modal.Body className='delete-product-modal'>
                <button
                    type='button'
                    className='modal-close-btn'
                    onClick={onHide}
                    aria-label='Close'
                >
                    ×
                </button>

                <img
                    src={product.image}
                    alt={product.name}
                    className='delete-product-image'
                />

                <p className='eyebrow'>Delete Product</p>

                <h2>Delete {product.name}</h2>

                <p className='delete-copy'>
                    This will permanently remove this candle from your
                    Firestore product collection.
                </p>

                <p className='delete-warning'>
                    This action cannot be undone.
                </p>

                <div className='delete-profile-actions'>
                    <Button
                        type='button'
                        className='profile-cancel-btn'
                        onClick={onHide}
                    >
                        Cancel
                    </Button>

                    <Button 
                        type='button'
                        className='delete-account-btn'
                        onClick={onDelete}
                    >
                        Confirm
                    </Button>
                </div>
            </Modal.Body>
        </Modal>
    )
}

export default DeleteProductModal