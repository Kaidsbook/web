import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { GeneratedBook } from '../../../services/bookGenerator/types' // Ajustar ruta según estructura
// @ts-ignore
import { ChevronRight, ChevronLeft, X } from 'lucide-react' // Asumimos lucide o similar, o usamos SVG inline

interface BookReaderProps {
    book: GeneratedBook
    onClose: () => void
}

const BookReader: React.FC<BookReaderProps> = ({ book, onClose }) => {
    const [currentPage, setCurrentPage] = useState(0)
    // Pages: 0=Cover, 1..N=Story, N+1=Closing
    const totalPages = book.story.length + 2

    const goNext = () => {
        if (currentPage < totalPages - 1) setCurrentPage(c => c + 1)
    }

    const goPrev = () => {
        if (currentPage > 0) setCurrentPage(c => c - 1)
    }

    // Renderizado de contenido según página
    const renderContent = () => {
        // PORTADA
        if (currentPage === 0) {
            return (
                <div style={{ ...pageStyle, background: '#1a0a2e', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
                    <motion.img
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        src={book.coverImage}
                        style={{ width: '80%', maxHeight: '60vh', objectFit: 'contain', borderRadius: '12px', boxShadow: '0 20px 50px rgba(0,0,0,0.5)' }}
                    />
                    <h1 style={{ marginTop: '30px', fontFamily: '"Quicksand", sans-serif', color: '#d4a843', fontSize: '3rem' }}>{book.input.titulo}</h1>
                    <p style={{ color: '#aaa' }}>{book.input.dedicatoria}</p>
                </div>
            )
        }

        // CIERRE
        if (currentPage === totalPages - 1) {
            return (
                <div style={{ ...pageStyle, background: '#1a0a2e', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                    <motion.img
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        src={book.closingImage}
                        style={{ width: '100%', maxHeight: '50vh', objectFit: 'contain', marginBottom: '20px' }}
                    />
                    <h2 style={{ color: '#fff', fontSize: '2rem' }}>Fin</h2>
                    <button onClick={onClose} style={{ marginTop: '20px', padding: '10px 20px', fontSize: '1.2rem', cursor: 'pointer' }}>Cerrar Libro</button>
                </div>
            )
        }

        // HISTORIA (Index 1..12 -> Story Index 0..11)
        const storyIndex = currentPage - 1
        const paragraph = book.story[storyIndex]
        const scene = book.scenes.find(s => s.paragraphIndex === paragraph.index)

        return (
            <div style={{ ...pageStyle, display: 'flex', width: '100%', height: '100%' }}>
                {/* Texto Izquierda */}
                <div style={{ flex: 1, padding: '60px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#fdf6e3', color: '#1a0a2e' }}>
                    <p style={{ fontFamily: '"Quicksand", sans-serif', fontSize: '1.5rem', lineHeight: '1.8', textAlign: 'justify' }}>
                        {paragraph.text}
                    </p>
                    <div style={{ position: 'absolute', bottom: '20px', left: '60px', fontSize: '0.8rem', opacity: 0.5 }}>
                        Página {currentPage}
                    </div>
                </div>

                {/* Imagen Derecha */}
                <div style={{ flex: 1, background: '#111', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                    {scene?.imageBase64 ? (
                        <img src={scene.imageBase64} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    ) : (
                        <div style={{ color: '#555' }}>[Imagen pendiente de generar]</div>
                    )}
                </div>
            </div>
        )
    }

    return (
        <div style={{
            position: 'fixed',
            top: 0,
            left: 0,
            width: '100vw',
            height: '100vh',
            background: 'rgba(0,0,0,0.95)',
            zIndex: 10000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
        }}>
            <button
                onClick={onClose}
                style={{ position: 'absolute', top: 20, right: 20, background: 'none', border: 'none', color: '#fff', fontSize: '2rem', cursor: 'pointer' }}
            >
                ✕
            </button>

            {/* Flecha Izquierda */}
            {currentPage > 0 && (
                <button
                    onClick={goPrev}
                    style={arrowStyle}
                >
                    ◀
                </button>
            )}

            {/* Contenedor Libro */}
            <div style={{ width: '90vw', height: '85vh', background: '#fff', borderRadius: '4px', overflow: 'hidden', boxShadow: '0 0 100px rgba(255, 255, 255, 0.1)' }}>
                <AnimatePresence mode='wait'>
                    <motion.div
                        key={currentPage}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.3 }}
                        style={{ width: '100%', height: '100%' }}
                    >
                        {renderContent()}
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Flecha Derecha */}
            {currentPage < totalPages - 1 && (
                <button
                    onClick={goNext}
                    style={{ ...arrowStyle, left: 'auto', right: '20px' }}
                >
                    ▶
                </button>
            )}
        </div>
    )
}

const pageStyle: React.CSSProperties = {
    width: '100%',
    height: '100%',
    overflow: 'hidden'
}

const arrowStyle: React.CSSProperties = {
    position: 'absolute',
    left: '20px',
    top: '50%',
    transform: 'translateY(-50%)',
    background: 'rgba(255,255,255,0.1)',
    border: 'none',
    color: '#fff',
    fontSize: '2rem',
    width: '60px',
    height: '60px',
    borderRadius: '50%',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'background 0.3s'
}

export default BookReader
