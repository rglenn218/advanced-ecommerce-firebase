import { useState } from 'react'
import { Button, Col, Form, Modal, Row } from 'react-bootstrap'

import { states } from '../data/states'
import { updateUserProfile } from '../services/userService'
import type { Address, UserProfile } from '../types/User'

interface EditProfileModalProps {
    show: boolean
    onHide: () => void
    user: UserProfile
    onProfileUpdate: (updatedUser: UserProfile) => void
}

function EditProfileModal({
    show,
    onHide,
    user,
    onProfileUpdate,
}: EditProfileModalProps) {
    const [firstName, setFirstName] = useState(user.name.firstName)
    const [lastName, setLastName] = useState(user.name.lastName)
    const [address1, setAddress1] = useState(user.shippingAddress.address1)
    const [address2, setAddress2] = useState(user.shippingAddress.address2 ?? '')
    const [city, setCity] = useState(user.shippingAddress.city)
    const [state, setState] = useState(user.shippingAddress.state)
    const [zip, setZip] = useState(user.shippingAddress.zip)

    const handleSubmit = async (e: React.SyntheticEvent) => {
        e.preventDefault()

        const updatedShippingAddress: Address = {
            address1,
            address2,
            city,
            state,
            zip,
        }

        const updatedUser: UserProfile = {
            ...user,
            name: {
                firstName,
                lastName,
            },
            shippingAddress: updatedShippingAddress,
        }

        await updateUserProfile(user.uid, {
            name: updatedUser.name,
            shippingAddress: updatedShippingAddress,
        })

        onProfileUpdate(updatedUser)
        onHide()
    }

    return (
        <Modal show={show} centered size="lg" onHide={onHide}>
            <Modal.Body className="edit-profile-modal">
                <button
                    type="button"
                    className="modal-close-btn"
                    onClick={onHide}
                    aria-label="Close"
                >
                    ×
                </button>

                <div className="edit-profile-header">
                    <p className="eyebrow">Account Settings</p>
                    <h2>Edit your profile.</h2>
                    <p>
                        Update your shipping details so your next Surf Wax haul
                        knows exactly where to land.
                    </p>
                </div>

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

                    <div className="edit-profile-divider">
                        <p className="eyebrow">Shipping Address</p>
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
                        <Form.Label>Apt/Unit/Suite</Form.Label>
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

                    <div className="edit-profile-actions">
                        <Button
                            type="button"
                            className="profile-cancel-btn"
                            onClick={onHide}
                        >
                            Cancel
                        </Button>

                        <Button type="submit" className="hero-btn">
                            Save Changes
                        </Button>
                    </div>
                </Form>
            </Modal.Body>
        </Modal>
    )
}

export default EditProfileModal