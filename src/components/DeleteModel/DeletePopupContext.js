import { createContext, useState, useContext } from 'react'

const DeletePopupContext = createContext()

export const DeletePopupProvider = ({ children }) => {
    const [isOpen, setIsOpen] = useState(false)
    const [message, setMessage] = useState('')
    const [onConfirm, setOnConfirm] = useState(() => () => {})

    const showDeletePopup = (
        confirmAction,
        msg = 'Are you sure you want to delete this?',
    ) => {
        setMessage(msg)
        setOnConfirm(() => () => {
            confirmAction()
            setIsOpen(false)
        })
        setIsOpen(true)
    }

    const onCancel = () => setIsOpen(false)

    return (
        <DeletePopupContext.Provider
            value={{ isOpen, message, onConfirm, onCancel, showDeletePopup }}>
            {children}
        </DeletePopupContext.Provider>
    )
}

export const useDeletePopup = () => useContext(DeletePopupContext)
