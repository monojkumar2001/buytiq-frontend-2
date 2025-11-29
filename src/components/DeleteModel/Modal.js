const Modal = ({ open, onClose, title, children }) => {
    if (!open) return null

    return (
        <div className="model-overlay model-delete">
            <div className="model">
                <div className="model-content-wrapper  model-delete-content-wrapper">
                    <h2 className="delete-text-item text-center font-bold mb-2">
                        {title}
                    </h2>
                    <div>{children}</div>
                    {/* <div className="mt-4 flex justify-end gap-2">
                    <button
                        className="px-4 py-2 bg-gray-300 rounded"
                        onClick={onClose}>
                        Cancel
                    </button>
                </div> */}
                </div>
            </div>
        </div>
    )
}

export default Modal
