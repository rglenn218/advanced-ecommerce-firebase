import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Alert, Button, Col, Container, Form, Row } from 'react-bootstrap'

import { loginUser } from '../services/authService'

function Login() {
    const navigate = useNavigate()

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault() 
        setError('')
        setLoading(true)

        try {
            await loginUser(email, password)
            navigate('/cart')
        } catch {
            setError('Unable to login. Please check your email and password.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <section className="auth-split-page">
            <Container fluid className="px-0">
                <Row className="g-0 min-vh-100">
                    <Col lg={6} className="auth-form-column">
                        <div className="auth-form-wrap login-form-wrap">
                            <p className="eyebrow">Welcome Back</p>

                            <h1>Log In</h1>

                            <p className="auth-copy">
                                Sign in to access your cart, order history,
                                and your Surf Wax profile.
                            </p>

                            {error && (
                                <Alert variant="danger">
                                    {error}
                                </Alert>
                            )}

                            <Form onSubmit={handleSubmit}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Email</Form.Label>
                                    <Form.Control
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                    />
                                </Form.Group>

                                <Form.Group className="mb-4">
                                    <Form.Label>Password</Form.Label>
                                    <Form.Control
                                        type="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                    />
                                </Form.Group>

                                <Button
                                    type="submit"
                                    className="hero-btn w-100"
                                    disabled={loading}
                                >
                                    {loading ? 'Logging in...' : 'Log In'}
                                </Button>
                            </Form>

                            <p className="auth-switch">
                                New to Surf Wax?{' '}
                                <Link to="/register">
                                    Register
                                </Link>
                            </p>
                        </div>
                    </Col>

                    <Col 
                        xs={0}
                        lg={6} 
                        className="d-none d-lg-block auth-image-column login-auth-image" 
                    />
                </Row>
            </Container>
        </section>
    )
}

export default Login