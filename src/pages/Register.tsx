import { useState, type SyntheticEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Alert, Button, Col, Container, Form, Row } from 'react-bootstrap'

import { FirebaseError } from 'firebase/app'

import { registerUser } from '../services/authService'
import { states } from '../data/states'

function Register() {
    const navigate = useNavigate()

    const [firstName, setFirstName] = useState('')
    const [lastName, setLastName] = useState('')
    const [address1, setAddress1] = useState('')
    const [address2, setAddress2] = useState('')
    const [city, setCity] = useState('')
    const [state, setState] = useState('')
    const [zip, setZip] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const passwordsMatch = () => {
        return password === confirmPassword
    }

    const handleSubmit = async (e: SyntheticEvent<HTMLFormElement>) => {
        e.preventDefault()
        setError('')
        setLoading(true)

        if (!passwordsMatch()) {
            setError('Passwords do not match.')
            setLoading(false)
            return
        }

        try {
            await registerUser(email, password, {
                name: {
                    firstName,
                    lastName,
                },
                shippingAddress: {
                    address1,
                    address2,
                    city,
                    state,
                    zip
                },
            })

            navigate('/cart')
        } catch (error) {
            if (
                error instanceof FirebaseError &&
                error.code === 'auth/email-already-in-use'
            ) {
                setError('email-already-exists')
            } else {
                setError('Unable to create your account. Please try again.')
            }
        } finally {
            setLoading(false)
        }
    }

    return (
        <section className="auth-split-page">
            <Container fluid className="px-0">
                <Row className="g-0 min-vh-100">
                    <Col 
                        xs={0}
                        lg={6} 
                        className="d-none d-lg-block auth-image-column register-auth-image" 
                    />

                    <Col lg={6} className="auth-form-column">
                        <div className="auth-form-wrap register-form-wrap">
                            <p className="eyebrow">Glad You're Here</p>

                            <h1>Create Account</h1>

                            <p className="auth-copy">
                                Become a Waxhead to save your details, place orders,
                                and keep track of your Surf Wax favorites.
                            </p>

                            {error && (
                                <Alert variant='danger'>
                                    {error === 'email-already-exists' ? (
                                        <>
                                            An account with this email address already exists.{' '}
                                            <Link to="/login">Sign in here.</Link>
                                        </>
                                    ) : (
                                        error
                                    )}
                                </Alert>
                            )}

                            <Form onSubmit={handleSubmit}>
                                <Row>
                                    <Col md={6}>
                                        <Form.Group className="mb-3">
                                            <Form.Label>First Name</Form.Label>
                                            <Form.Control
                                                value={firstName}
                                                onChange={(e) => setFirstName(e.target.value)}
                                                required
                                            />
                                        </Form.Group>
                                    </Col>

                                    <Col md={6}>
                                        <Form.Group className="mb-3">
                                            <Form.Label>Last Name</Form.Label>
                                            <Form.Control
                                                value={lastName}
                                                onChange={(e) => setLastName(e.target.value)}
                                                required
                                            />
                                        </Form.Group>
                                    </Col>
                                </Row>

                                <Form.Group className="mb-3">
                                    <Form.Label>Email</Form.Label>
                                    <Form.Control
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                    />
                                </Form.Group>

                                <Row>
                                    <Col md={6}>
                                        <Form.Group className="mb-4">
                                            <Form.Label>Password</Form.Label>
                                            <Form.Control
                                                type="password"
                                                value={password}
                                                onChange={(e) => setPassword(e.target.value)}
                                                required
                                            />
                                        </Form.Group>
                                    </Col>

                                    <Col md={6}>
                                        <Form.Group className="mb-4">
                                            <Form.Label>Confirm Password</Form.Label>
                                            <Form.Control
                                                type="password"
                                                value={confirmPassword}
                                                onChange={(e) => setConfirmPassword(e.target.value)}
                                                required
                                            />
                                        </Form.Group>
                                    </Col>
                                </Row>

                                <div className="auth-form-divider">
                                    <p className="eyebrow">Shipping Details</p>
                                    <h2>Where should we send your gear?</h2>
                                </div>

                                <Form.Group className="mb-3">
                                    <Form.Label>Street Address</Form.Label>
                                    <Form.Control
                                        value={address1}
                                        onChange={(e) => setAddress1(e.target.value)}
                                        required
                                    />
                                </Form.Group>

                                <Form.Group className="mb-3">
                                    <Form.Label>Apt/Unit/Suite (Optional)</Form.Label>
                                    <Form.Control
                                        value={address2}
                                        onChange={(e) => setAddress2(e.target.value)}
                                    />
                                </Form.Group>

                                <Row>
                                    <Col md={5}>
                                        <Form.Group className="mb-3">
                                            <Form.Label>City</Form.Label>
                                            <Form.Control
                                                value={city}
                                                onChange={(e) => setCity(e.target.value)}
                                                required
                                            />
                                        </Form.Group>
                                    </Col>

                                    <Col md={4}>
                                        <Form.Group className="mb-3">
                                            <Form.Label>State</Form.Label>
                                            <Form.Select
                                                value={state}
                                                onChange={(e) => setState(e.target.value)}
                                                required
                                            >
                                                <option value="">Select State</option>

                                                {states.map((stateName) => (
                                                    <option key={stateName} value={stateName}>
                                                        {stateName}
                                                    </option>
                                                ))}
                                            </Form.Select>
                                        </Form.Group>
                                    </Col>

                                    <Col md={3}>
                                        <Form.Group className="mb-3">
                                            <Form.Label>Zip Code</Form.Label>
                                            <Form.Control
                                                value={zip}
                                                onChange={(e) => setZip(e.target.value)}
                                                required
                                            />
                                        </Form.Group>
                                    </Col>
                                </Row>

                                <Button
                                    type="submit"
                                    className="hero-btn w-100"
                                    disabled={loading}
                                >
                                    {loading ? 'Creating Account...' : 'Create Account'}
                                </Button>
                            </Form>

                            <p className="auth-switch">
                                Already joined the club?{' '}
                                <Link to="/login">
                                    Log in
                                </Link>
                            </p>
                        </div>
                    </Col>
                </Row>
            </Container>
        </section>
    )
}

export default Register