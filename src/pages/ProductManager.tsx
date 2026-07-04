import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { Button, Col, Container, Row, Spinner } from 'react-bootstrap'

import { getProducts, addProduct, updateProduct, deleteProduct } from '../services/productService'
import ProductManagerCard from '../components/ProductManagerCard'
import ProductFormModal from '../modals/ProductFormModal'
import DeleteProductModal from '../modals/DeleteProductModal'
import type { Product } from '../types/Product'

function ProductManager() {
    const [showAddModal, setShowAddModal] = useState(false)
    const [productToEdit, setProductToEdit] = useState<Product | null>(null)
    const [productToDelete, setProductToDelete] = useState<Product | null>(null)

    const {
        data: products = [],
        isLoading,
        refetch,
    } = useQuery({
        queryKey: ['products'],
        queryFn: getProducts,
    })

    const handleAddProduct = async (product: Product) => {
    await addProduct(product)
    await refetch()
    setShowAddModal(false)
}

const handleEditProduct = async (product: Product) => {
    await updateProduct(product.id, {
        name: product.name,
        category: product.category,
        price: product.price,
        description: product.description,
        notes: product.notes,
        image: product.image,
        graphic: product.graphic,
        burnTime: product.burnTime,
        weight: product.weight,
    })

    await refetch()
    setProductToEdit(null)
}

const handleDeleteProduct = async () => {
    if (!productToDelete) return

    await deleteProduct(productToDelete.id)
    await refetch()
    setProductToDelete(null)
}

    if (isLoading) {
        return (
            <Container className='text-center py-5'>
                <Spinner animation='border' />
            </Container>
        )
    }

    return (
        <main className='product-manager-page'>
            <Container>
                <div className='product-manager-topbar'>
                    <div className='product-manager-header'>
                        <p className='eyebrow'>Admin Dashboard</p>
                        <h1>Manage Your Products</h1>

                        <p>
                            Add, edit and delete Surf Wax candles from your
                            Firestore product collection.
                        </p>
                    </div>

                    <Button
                        className='hero-btn product-manager-add-btn'
                        onClick={() => setShowAddModal(true)}
                    >
                        Add Product
                    </Button>
                </div>

                <Row className='g-4 justify-content-center'>
                    {products.map((product) => (
                        <Col xs={6} md={6} lg={4} xl={3} key={product.id}>
                            <ProductManagerCard
                                product={product}
                                onEdit={setProductToEdit}
                                onDelete={setProductToDelete}
                            />
                        </Col> 
                    ))}
                </Row>
            </Container>

            {showAddModal && (
                <ProductFormModal
                    show={showAddModal}
                    onHide={() => setShowAddModal(false)}
                    onSubmit={handleAddProduct}
                />
            )}

            {productToEdit && (
                <ProductFormModal 
                    show={!!productToEdit}
                    onHide={() => setProductToEdit(null)}
                    onSubmit={handleEditProduct}
                    productToEdit={productToEdit}
                />
            )}

            {productToDelete && (
                <DeleteProductModal 
                    show={!!productToDelete}
                    product={productToDelete}
                    onHide={() => setProductToDelete(null)}
                    onDelete={handleDeleteProduct}
                />
            )}
        </main>
    )
}

export default ProductManager