import { useState } from "react";
import { Button, Col, Form, Modal, Row } from 'react-bootstrap'

import type { Product } from '../types/Product'
import { formatProductId } from "../utils/formatters";

interface ProductFormModalProps {
    show: boolean
    onHide: () => void
    onSubmit: (product: Product) => Promise<void>
    productToEdit?: Product | null
}

function ProductFormModal({
    show,
    onHide,
    onSubmit,
    productToEdit = null,
}: ProductFormModalProps) {
    const isEditMode = Boolean(productToEdit)

    const [name, setName] = useState(productToEdit?.name ?? '')
    const [category, setCategory] = useState(productToEdit?.category ?? '')
    const [price, setPrice] = useState(productToEdit?.price.toString() ?? '')
    const [description, setDescription] = useState(productToEdit?.description ?? '')
    const [topNote, setTopNote] = useState(productToEdit?.notes[0] ?? '')
    const [heartNote, setHeartNote] = useState(productToEdit?.notes[1] ?? '')
    const [baseNote, setBaseNote] = useState(productToEdit?.notes[2] ?? '')
    const [image, setImage] = useState(productToEdit?.image ?? '')
    const [graphic, setGraphic] = useState(productToEdit?.graphic ?? '')
    const [burnTime, setBurnTime] = useState(productToEdit?.burnTime ?? '')
    const [weight, setWeight] = useState(productToEdit?.weight ?? '')
    const [loading, setLoading] = useState(false)
    
    const productId = isEditMode
        ? productToEdit!.id
        : formatProductId(name)

    const handleSubmit = async (e: React.SyntheticEvent) => {
        e.preventDefault()
        setLoading(true)

        const product: Product = {
            id: productId,
            name,
            category,
            price: Number(price),
            description,
            notes: [topNote, heartNote, baseNote],
            image,
            graphic,
            burnTime,
            weight,
        }
        await onSubmit(product)
        
        setLoading(false)
        onHide()
    }

    return (
        <Modal
            show={show}
            centered
            size="lg"
            onHide={onHide}
            dialogClassName="product-form-dialog"
        >
            <Modal.Body className="product-form-modal">
                <button
                    type="button"
                    className="modal-close-btn"
                    onClick={onHide}
                    aria-label="Close"
                >
                    ×
                </button>

                <div className="product-form-header">
                    <p className="eyebrow">
                        {isEditMode ? 'Edit Candle' : 'New Candle'}
                    </p>

                    <h2>
                        {isEditMode ? 'Update product.' : 'Add product.'}
                    </h2>

                    <p>
                        Manage the Surf Wax candle lineup with Firestore-backed
                        product data.
                    </p>
                </div>

                <Form onSubmit={handleSubmit}>
                    <Row>
                        <Col md={8}>
                            <Form.Group className="mb-3">
                                <Form.Label>Product Name</Form.Label>
                                <Form.Control
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required
                                />
                            </Form.Group>
                        </Col>

                        <Col md={4}>
                            <Form.Group className="mb-3">
                                <Form.Label>Price</Form.Label>
                                <Form.Control
                                    type="number"
                                    step="0.01"
                                    min="0"
                                    value={price}
                                    onChange={(e) => setPrice(e.target.value)}
                                    required
                                />
                            </Form.Group>
                        </Col>
                    </Row>

                    <Form.Group className="mb-3">
                        <Form.Label>Product ID</Form.Label>
                        <Form.Control value={productId} readOnly />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Category</Form.Label>
                        <Form.Control
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            required
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Description</Form.Label>
                        <Form.Control
                            as="textarea"
                            rows={4}
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            required
                        />
                    </Form.Group>

                    <div className="product-form-divider">
                        <p className="eyebrow">Fragrance Notes</p>
                    </div>

                    <Row>
                        <Col md={4}>
                            <Form.Group className="mb-3">
                                <Form.Label>Top Note</Form.Label>
                                <Form.Control
                                    value={topNote}
                                    onChange={(e) => setTopNote(e.target.value)}
                                    required
                                />
                            </Form.Group>
                        </Col>

                        <Col md={4}>
                            <Form.Group className="mb-3">
                                <Form.Label>Heart Note</Form.Label>
                                <Form.Control
                                    value={heartNote}
                                    onChange={(e) => setHeartNote(e.target.value)}
                                    required
                                />
                            </Form.Group>
                        </Col>

                        <Col md={4}>
                            <Form.Group className="mb-3">
                                <Form.Label>Base Note</Form.Label>
                                <Form.Control
                                    value={baseNote}
                                    onChange={(e) => setBaseNote(e.target.value)}
                                    required
                                />
                            </Form.Group>
                        </Col>
                    </Row>

                    <div className="product-form-divider">
                        <p className="eyebrow">Assets</p>
                    </div>

                    <Form.Group className="mb-3">
                        <Form.Label>Image Path</Form.Label>
                        <Form.Control
                            value={image}
                            onChange={(e) => setImage(e.target.value)}
                            placeholder="ex: /images/products/example.png"
                            required
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Graphic Path</Form.Label>
                        <Form.Control
                            value={graphic}
                            onChange={(e) => setGraphic(e.target.value)}
                            placeholder="ex: /images/graphics/example.png"
                            required
                        />
                    </Form.Group>

                    <Row>
                        <Col md={6}>
                            <Form.Group className="mb-3">
                                <Form.Label>Burn Time</Form.Label>
                                <Form.Control
                                    value={burnTime}
                                    onChange={(e) => setBurnTime(e.target.value)}
                                    placeholder="ex: 65 hours"
                                    required
                                />
                            </Form.Group>
                        </Col>

                        <Col md={6}>
                            <Form.Group className="mb-3">
                                <Form.Label>Weight</Form.Label>
                                <Form.Control
                                    value={weight}
                                    onChange={(e) => setWeight(e.target.value)}
                                    placeholder="ex: 12 oz"
                                    required
                                />
                            </Form.Group>
                        </Col>
                    </Row>

                    <div className="edit-profile-actions">
                        <Button
                            type="button"
                            className="profile-cancel-btn"
                            onClick={onHide}
                        >
                            Cancel
                        </Button>

                        <Button
                            type="submit"
                            className="hero-btn"
                            disabled={loading}
                        >
                            {loading
                                ? 'Saving...'
                                : isEditMode
                                    ? 'Save Changes'
                                    : 'Add Product'}
                        </Button>
                    </div>
                </Form>
            </Modal.Body>
        </Modal>
    )
}

export default ProductFormModal