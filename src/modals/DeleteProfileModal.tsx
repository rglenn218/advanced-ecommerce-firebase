import { Alert, Button, Modal } from 'react-bootstrap'

interface DeleteProfileModalProps {
    show: boolean
    onHide: () => void
    onDelete: () => Promise<void>
    error?: string
}

function DeleteProfileModal({
    show,
    onHide,
    onDelete,
    error = '',
}: DeleteProfileModalProps) {
    return (
        <Modal
            show={show}
            centered
            onHide={onHide}
            dialogClassName="delete-profile-dialog"
        >
            <Modal.Body className="delete-profile-modal">
                <button
                    type="button"
                    className="modal-close-btn"
                    onClick={onHide}
                    aria-label="Close"
                >
                    ×
                </button>

                <img
                    src="/images/logo/surf-wax-logo.svg"
                    alt="Surf Wax Candle Co."
                    className="delete-modal-logo"
                />

                <p className="eyebrow">Account Deletion</p>

                <h2>Delete your account?</h2>

                <p className="delete-copy">
                    This will permanently remove your profile, favorites,
                    saved addresses, and order history.
                </p>

                <p className="delete-warning">
                    This action cannot be undone.
                </p>

                {error && (
                    <Alert variant="danger">
                        {error}
                    </Alert>
                )}

                <div className="delete-profile-actions">
                    <Button
                        type="button"
                        className="profile-cancel-btn"
                        onClick={onHide}
                    >
                        Cancel
                    </Button>

                    <Button
                        type="button"
                        className="delete-account-btn"
                        onClick={onDelete}
                    >
                        Confirm Delete
                    </Button>
                </div>
            </Modal.Body>
        </Modal>
    )
}

export default DeleteProfileModal