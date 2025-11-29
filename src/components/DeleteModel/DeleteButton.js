import { useDeletePopup } from './DeletePopupContext'
import { RiDeleteBin6Line } from 'react-icons/ri'

const DeleteButton = ({ onDelete }) => {
    const { showDeletePopup } = useDeletePopup()

    return (
        <button
            className="category-delete-btn"
            onClick={() =>
                showDeletePopup(
                    onDelete,
                    'Do you really want to delete this item?',
                )
            }>
            <RiDeleteBin6Line />
        </button>
    )
}

export default DeleteButton
