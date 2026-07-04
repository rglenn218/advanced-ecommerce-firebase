import { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { Container, Row, Col, Spinner, Alert } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import TestimonialSlider from '../components/TestimonialSlider'
import { useFavorites } from '../hooks/useFavorites'


import {
    getProducts,
    getCategories,
    getProductsByCategory,
} from '../services/productService'

import CategoryDropdown from '../components/CategoryDropdown'
import ProductCard from '../components/ProductCard'

function Home() {
    const [selectedCategory, setSelectedCategory] = useState('all')

    const { isFavorite, toggleFavorite, canFavorite } = useFavorites()

    const location = useLocation()

    useEffect(() => {
        const params = new URLSearchParams(location.search)

        if (params.get('scrollTo') === 'shop') {
            setTimeout(() => {
                document.getElementById('shop')?.scrollIntoView({
                    behavior: 'smooth',
                })
            }, 100)
        }
    }, [location.search])

    const { data: categories } = useQuery({
        queryKey: ['categories'],
        queryFn: getCategories,
        staleTime: 0,
        refetchOnMount: 'always',
    })

    const {
        data: products,
        isLoading,
        isFetching,
        error,
    } = useQuery ({
        queryKey: ['products', selectedCategory],
        queryFn: () =>
            selectedCategory === 'all'
                ? getProducts()
                : getProductsByCategory(selectedCategory),
            placeholderData: (previousData) => previousData,
        staleTime: 0,
        refetchOnMount: 'always',
    })

    if (isLoading &&!products) {
        return (
            <Container className='text-center py-5'>
                <Spinner animation='border' />
            </Container>
        )
    }

    if (error) {
        return (
            <Container className='py-5'>
                <Alert variant='danger'>
                    Unable to load products.
                </Alert>
            </Container>
        )
    }

    return (
        <>
            <section className='hero-shell'>
                <div className='hero-panel'>
                    <Container>
                        <Row className='align-items-center g-5'>
                            <Col lg={6} className='hero-copy-col'>
                                <p className='eyebrow'>Surf Wax Candle Co.</p>

                                <h1 className='hero-title'>
                                    Stay salty. Burn slow.
                                </h1>

                                <p className='hero-copy'>
                                    Coastal candles inspired by warm sand, salty air, 
                                    and an endless summer vacation.
                                </p>

                                <a href='#shop' className='hero-btn'>
                                    Shop the Lineup
                                </a>
                            </Col>

                            <Col lg={6}>
                                <img
                                    src='/images/hero-candle.png'
                                    alt="Surf Wax Candle Co. Candle"
                                    className='hero-product-img'
                                />
                            </Col>
                        </Row>
                    </Container>
                </div>
                
            </section>

            <section className='testimonial-section'>
                <Container>
                    <p className='eyebrow text-center'>The Stoke Report</p>

                    <h2 className='text-center'>See what the Waxheads have to say...</h2>

                    <TestimonialSlider />
                </Container>
            </section>

            <Container id='shop' className='shop-section'>
                <div className='shop-header'>
                    <p className='eyebrow'>Pick a Vibe</p>

                    <h2>
                        Candles for every coastline...
                    </h2>

                    <p>
                        Filter the lineup by scent family to discover your signature burn.
                    </p>
                </div>

                <CategoryDropdown
                    categories={categories ?? []}
                    selectedCategory={selectedCategory}
                    onCategoryChange={setSelectedCategory}
                />

                <div className='product-grid-wrap'>
                    {isFetching && (
                        <p className='text-center small mt-3'>
                            <Spinner animation='border' size='sm' /> 
                            Loading products...
                        </p>
                    )}

                    <Row className='g-3 g-md-4 mt-3'>
                            {products?.map((product) => (
                                <Col
                                    key={product.id}
                                    xs={6}
                                    md={6}
                                    lg={4}
                                >
                                    <ProductCard 
                                        product={product}
                                        isFavorite={isFavorite(product.id)}
                                        onToggleFavorite={canFavorite ? toggleFavorite : undefined}
                                     />
                                </Col>
                            ))}
                        </Row>
                    </div>
                </Container>

            <section className='feature-section'>
                <Container>

                    <div className='section-header'>
                        <p className="eyebrow">
                            Behind the Brand
                        </p>
                        <h2>
                            Find out what sets us apart.
                        </h2>
                    </div>

                    <Row className='g-4'>
                        <Col xs={6} lg={3}>
                            <div className='feature-card'>
                                <img src="images/features/wax.jpg" alt='' />
                                <h3>Made with a Virgin Cocosoy Wax Blend</h3>
                                <p>for a smooth, clean burn with a creamy coastal finish</p>
                            </div>
                        </Col>

                        <Col xs={6} lg={3}>
                            <div className='feature-card'>
                                <img src="/images/features/oils.jpg" alt='' />
                                <h3>Infused with Premium Fragrance Oils</h3>
                                <p>built to fill your space without overwhelming</p>
                            </div>
                        </Col>

                        <Col xs={6} lg={3}>
                            <div className='feature-card'>
                                <img src='/images/features/wick.jpg' alt='' />
                                <h3>Enhanced by Crackling Wooden Wicks</h3>
                                <p>to provide all the ambience of a beach bonfire</p>
                            </div>
                        </Col>

                        <Col xs={6} lg={3}>
                            <div className='feature-card'>
                                <img src='/images/features/glass.jpg' alt='' />
                                <h3>Poured in 100% Post-Consumer Recycled Glass Containers</h3>
                                <p>designed for multi-purpose use long after your final burn</p>
                            </div>
                        </Col>
                    </Row>
                </Container>
            </section>

            <section className='account-cta-hero'>
                <Container className="account-cta-container">
                    <div className='account-cta-content'>
                        <p className='eyebrow'>Join the Tribe</p>

                        <h2>
                            We're Happy You Stopped By
                        </h2>

                        <p className='account-cta-copy'>
                            Create an account to become a Waxhead and access 
                            the best of what Surf Wax Candle Co. has to offer.
                        </p>

                        <Link to='/register' className='hero-btn'>
                            Create Account
                        </Link>
                    </div>
                </Container>
            </section>
        </>
    )
}

export default Home