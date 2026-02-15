import React from 'react'
import './SettingsModal.css'

interface SettingsModalProps {
    isOpen: boolean
    onClose: () => void
    children: React.ReactNode
}

const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose, children }) => {
    if (!isOpen) return null

    return (
        <div className="bg-modal-overlay" onClick={onClose}>
            <div className="bg-modal" onClick={(e) => e.stopPropagation()}>
                <div className="bg-modal-header">
                    <span className="bg-modal-title">⚙️ Configuración</span>
                    <button className="bg-modal-close" onClick={onClose}>
                        ✕
                    </button>
                </div>
                <div className="bg-modal-content">
                    {children}
                </div>
            </div>
        </div>
    )
}

export default SettingsModal
