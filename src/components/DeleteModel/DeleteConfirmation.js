import { useDeletePopup } from './DeletePopupContext'
import Modal from './Modal' // Custom modal

const DeleteConfirmation = () => {
    const { isOpen, message, onConfirm, onCancel } = useDeletePopup()

    return (
        <Modal open={isOpen} onClose={onCancel} title="Confirm Delete" className="delete-confirmation-modal">
            <p className="text-center mb-3">
                {message || 'Are you sure you want to delete this?'}
            </p>
            <div className="model-btn-items">
                <button className="close-button" onClick={onCancel}>
                    No
                </button>
                <button className="category-delete-btn" onClick={onConfirm}>
                    {/* <RiDeleteBin6Line /> */}
                    Yes
                </button>
            </div>
        </Modal>
    )
}

export default DeleteConfirmation
