import { useDeletePopup } from './DeletePopupContext'
import { RiDeleteBin6Line } from 'react-icons/ri'

const SubCategoryDeleteButton = ({ onDelete }) => {
    const { showDeletePopup } = useDeletePopup()

    return (
        <button
            className="sub-category-delete-btn"
            onClick={() =>
                showDeletePopup(
                    onDelete,
                    'Do you really want to delete this sub-category?',
                )
            }>
            <RiDeleteBin6Line />
        </button>
    )
}

export default SubCategoryDeleteButton
