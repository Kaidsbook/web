import React, { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { GeneratedBook, PipelineContext, SceneImageSet } from '../../../services/bookGenerator/types'
import { PdfAssembler } from '../../../services/bookGenerator/pdfAssembler'
import logoImg from '../../../assets/LOGO_KAIDSBOOK.png'

interface BookReaderProps {
    book: GeneratedBook
    onClose: () => void
}

/*
 * BookReader – Lector de libro cuadrado con diseño real
 * 
 * Layout por página:
 *  - Portada: imagen de portada full-bleed + título centrado + logo
 *  - Dedicatoria: imagen oscurecida + texto centrado
 *  - Páginas de historia: imagen full-bleed + texto superpuesto con fondo semi-transparente
 *  - Cierre: imagen + botón DESCARGAR PDF
 */
const BookReader: React.FC<BookReaderProps> = ({ book, onClose }) => {
    const [currentPage, setCurrentPage] = useState(0)
    const [isGeneratingPdf, setIsGeneratingPdf] = useState(false)
    const [pdfUrl, setPdfUrl] = useState<string | null>(null)

    // Pages: 0=Cover, 1=Dedication, 2..N+1=Story (12 pages), N+2=Closing
    const totalPages = book.story.length + 3 // cover + dedication + 12 story + closing

    const goNext = () => {
        if (currentPage < totalPages - 1) setCurrentPage(c => c + 1)
    }

    const goPrev = () => {
        if (currentPage > 0) setCurrentPage(c => c - 1)
    }

    // Generate & download PDF
    const handleGeneratePdf = useCallback(async () => {
        setIsGeneratingPdf(true)
        try {
            const assembler = new PdfAssembler()
            const sceneImages: SceneImageSet[] = book.scenes.map((s) => ({
                paragraphIndex: s.paragraphIndex,
                backgroundImage: s.imageBase64,
                mainImage: s.imageBase64,
                backgroundPrompt: s.prompt,
                mainPrompt: s.prompt,
            }))

            const ctx: PipelineContext = {
                formData: book.input,
                storyInputData: {
                    titulo: book.input.titulo,
                    dedicatoria: book.input.dedicatoria,
                    idioma: book.input.idioma,
                    personajes: [book.input.protagonista.nombre, ...book.input.mascotas.map(m => m.nombre)],
                    edadProtagonista: book.input.protagonista.edad,
                },
                storyParagraphs: book.story,
                sceneImages,
                coverImage: book.coverImage,
                closingImage: book.closingImage,
            }

            const pdfDataUri = await assembler.generateBookPdf(ctx)
            setPdfUrl(pdfDataUri)

            const link = document.createElement('a')
            link.href = pdfDataUri
            link.download = `${book.input.titulo.replace(/\s+/g, '_')}_Kaidsbook.pdf`
            document.body.appendChild(link)
            link.click()
            document.body.removeChild(link)
        } catch (error) {
            console.error('Error generating PDF:', error)
            alert('Error generando el PDF: ' + (error as Error).message)
        } finally {
            setIsGeneratingPdf(false)
        }
    }, [book])

    // ───────── RENDER PAGES ─────────

    const renderContent = () => {
        // ═══════════════════════════════════
        // PAGE 0: PORTADA (Cover)
        // ═══════════════════════════════════
        if (currentPage === 0) {
            return (
                <div style={squarePage}>
                    {/* Full-bleed cover image */}
                    <img
                        src={book.coverImage}
                        alt="Portada"
                        style={{ ...fullBleedImg }}
                    />
                    {/* Gradient overlay */}
                    <div style={{
                        position: 'absolute', inset: 0,
                        background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 50%, rgba(0,0,0,0.3) 100%)',
                    }} />
                    {/* Logo top */}
                    <img
                        src={logoImg}
                        alt="Kaidsbook"
                        style={{
                            position: 'absolute', top: '5%', left: '50%', transform: 'translateX(-50%)',
                            height: '10%', objectFit: 'contain',
                            filter: 'drop-shadow(0 2px 10px rgba(0,0,0,0.5))',
                        }}
                    />
                    {/* Title + dedication at bottom */}
                    <div style={{
                        position: 'absolute', bottom: '8%', left: 0, right: 0,
                        textAlign: 'center', padding: '0 10%',
                    }}>
                        <h1 style={{
                            fontFamily: "'BrotherBold', sans-serif",
                            fontSize: 'clamp(1.5rem, 4vw, 3rem)',
                            color: '#fff',
                            textShadow: '0 3px 15px rgba(0,0,0,0.6)',
                            margin: 0,
                            lineHeight: 1.2,
                        }}>
                            {book.input.titulo}
                        </h1>
                    </div>
                </div>
            )
        }

        // ═══════════════════════════════════
        // PAGE 1: DEDICATORIA
        // ═══════════════════════════════════
        if (currentPage === 1) {
            const firstScene = book.scenes[0]
            return (
                <div style={squarePage}>
                    {/* Background image darkened */}
                    <img
                        src={firstScene?.imageBase64 || book.coverImage}
                        alt="Fondo dedicatoria"
                        style={fullBleedImg}
                    />
                    <div style={{
                        position: 'absolute', inset: 0,
                        background: 'rgba(0,0,0,0.65)',
                    }} />
                    {/* Dedication text */}
                    <div style={{
                        position: 'absolute', inset: 0,
                        display: 'flex', flexDirection: 'column',
                        alignItems: 'center', justifyContent: 'center',
                        padding: '15%',
                    }}>
                        <p style={{
                            fontFamily: "'LibreCaslon', 'Georgia', serif",
                            fontSize: 'clamp(1rem, 2.5vw, 1.6rem)',
                            color: '#f0e6d2',
                            textAlign: 'center',
                            lineHeight: 1.9,
                            fontStyle: 'italic',
                            textShadow: '0 2px 8px rgba(0,0,0,0.4)',
                        }}>
                            "{book.input.dedicatoria}"
                        </p>
                        <div style={{
                            width: '60px', height: '2px',
                            background: 'rgba(212, 168, 67, 0.6)',
                            margin: '20px auto 0',
                        }} />
                    </div>
                </div>
            )
        }

        // ═══════════════════════════════════
        // LAST PAGE: CIERRE + PDF DOWNLOAD
        // ═══════════════════════════════════
        if (currentPage === totalPages - 1) {
            return (
                <div style={squarePage}>
                    <img
                        src={book.closingImage}
                        alt="Cierre"
                        style={fullBleedImg}
                    />
                    <div style={{
                        position: 'absolute', inset: 0,
                        background: 'rgba(0,0,0,0.6)',
                        display: 'flex', flexDirection: 'column',
                        alignItems: 'center', justifyContent: 'center',
                        gap: '16px', padding: '10%',
                    }}>
                        {/* Logo */}
                        <img
                            src={logoImg}
                            alt="Kaidsbook"
                            style={{ height: '12%', objectFit: 'contain', marginBottom: '10px' }}
                        />
                        <h2 style={{
                            fontFamily: "'BrotherBold', sans-serif",
                            fontSize: 'clamp(1.5rem, 3vw, 2.5rem)',
                            color: '#d4a843',
                            margin: 0,
                        }}>
                            Fin
                        </h2>
                        <p style={{
                            fontFamily: "'LibreCaslon', 'Georgia', serif",
                            fontSize: 'clamp(0.8rem, 1.5vw, 1rem)',
                            color: 'rgba(255,255,255,0.7)',
                            textAlign: 'center',
                            lineHeight: 1.6,
                            maxWidth: '80%',
                        }}>
                            En tus manos tienes un libro único, creado especialmente para ti.
                        </p>

                        {/* PDF Download Button */}
                        <button
                            onClick={handleGeneratePdf}
                            disabled={isGeneratingPdf}
                            style={{
                                marginTop: '16px',
                                padding: '14px 40px',
                                fontSize: 'clamp(0.8rem, 1.5vw, 1rem)',
                                fontWeight: 'bold',
                                fontFamily: "'BrotherBold', sans-serif",
                                letterSpacing: '1px',
                                color: '#fff',
                                background: 'linear-gradient(135deg, #8B5EF9 0%, #ff3296 100%)',
                                border: 'none',
                                borderRadius: '16px',
                                cursor: isGeneratingPdf ? 'wait' : 'pointer',
                                boxShadow: '0 8px 30px rgba(139, 94, 249, 0.5)',
                                transition: 'all 0.3s ease',
                                opacity: isGeneratingPdf ? 0.6 : 1,
                            }}
                        >
                            {isGeneratingPdf ? '⏳ Generando PDF...' : '📥 DESCARGAR LIBRO PDF'}
                        </button>

                        {pdfUrl && (
                            <a
                                href={pdfUrl}
                                download={`${book.input.titulo.replace(/\s+/g, '_')}_Kaidsbook.pdf`}
                                style={{ color: '#c4a0ff', textDecoration: 'underline', fontSize: '0.85rem' }}
                            >
                                Descargar otra vez
                            </a>
                        )}

                        <button
                            onClick={onClose}
                            style={{
                                marginTop: '8px',
                                padding: '10px 28px',
                                fontFamily: "'LibreCaslon', 'Georgia', serif",
                                fontSize: '0.9rem',
                                cursor: 'pointer',
                                background: 'rgba(255,255,255,0.08)',
                                border: '1px solid rgba(255,255,255,0.2)',
                                borderRadius: '12px',
                                color: '#fff',
                                backdropFilter: 'blur(4px)',
                                transition: 'all 0.2s ease',
                            }}
                        >
                            Cerrar Libro
                        </button>
                    </div>
                </div>
            )
        }

        // ═══════════════════════════════════
        // STORY PAGES (2..N+1)
        // ═══════════════════════════════════
        const storyIndex = currentPage - 2 // offset by cover + dedication
        const paragraph = book.story[storyIndex]
        const scene = book.scenes.find(s => s.paragraphIndex === paragraph.index)
        const pageNumber = currentPage - 1 // visual page number

        return (
            <div style={squarePage}>
                {/* Full-bleed background image */}
                <img
                    src={scene?.imageBase64 || book.coverImage}
                    alt={`Escena ${storyIndex + 1}`}
                    style={fullBleedImg}
                />

                {/* Text overlay panel at bottom */}
                <div style={{
                    position: 'absolute',
                    bottom: 0, left: 0, right: 0,
                    background: 'linear-gradient(to top, rgba(10, 5, 25, 0.92) 0%, rgba(10, 5, 25, 0.75) 70%, transparent 100%)',
                    padding: '8% 8% 6%',
                    display: 'flex', flexDirection: 'column',
                }}>
                    <p style={{
                        fontFamily: "'LibreCaslon', 'Georgia', serif",
                        fontSize: 'clamp(0.85rem, 2vw, 1.25rem)',
                        color: '#f0e6d2',
                        lineHeight: 1.8,
                        textAlign: 'justify',
                        textShadow: '0 1px 4px rgba(0,0,0,0.3)',
                        margin: 0,
                    }}>
                        {paragraph.text}
                    </p>
                </div>

                {/* Logo watermark top-left */}
                <img
                    src={logoImg}
                    alt=""
                    style={{
                        position: 'absolute',
                        top: '3%', left: '4%',
                        height: '5%',
                        objectFit: 'contain',
                        opacity: 0.5,
                        filter: 'drop-shadow(0 1px 3px rgba(0,0,0,0.5))',
                    }}
                />

                {/* Page number bottom-right */}
                <span style={{
                    position: 'absolute',
                    bottom: '2.5%', right: '4%',
                    fontFamily: "'BrotherBold', sans-serif",
                    fontSize: 'clamp(0.7rem, 1.2vw, 0.9rem)',
                    color: 'rgba(255,255,255,0.4)',
                    letterSpacing: '1px',
                }}>
                    {pageNumber}
                </span>
            </div>
        )
    }

    // ───────── MAIN LAYOUT ─────────

    return (
        <div style={{
            position: 'fixed',
            top: 0, left: 0,
            width: '100vw', height: '100vh',
            background: '#080412',
            zIndex: 10000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
        }}>
            {/* Close button */}
            <button
                onClick={onClose}
                style={{
                    position: 'absolute',
                    top: 16, right: 16,
                    background: 'rgba(255,255,255,0.1)',
                    border: '2px solid rgba(255,255,255,0.2)',
                    color: '#fff',
                    fontSize: '1.2rem',
                    cursor: 'pointer',
                    zIndex: 10001,
                    width: '44px', height: '44px',
                    borderRadius: '50%',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    backdropFilter: 'blur(10px)',
                    transition: 'all 0.2s ease',
                }}
                onMouseEnter={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,50,100,0.5)'
                }}
                onMouseLeave={(e) => {
                    (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.1)'
                }}
            >
                ✕
            </button>

            {/* Page indicator */}
            <div style={{
                position: 'absolute',
                top: 20, left: '50%', transform: 'translateX(-50%)',
                fontFamily: "'BrotherBold', sans-serif",
                fontSize: '0.75rem',
                color: 'rgba(255,255,255,0.3)',
                letterSpacing: '3px',
                textTransform: 'uppercase',
            }}>
                {currentPage + 1} / {totalPages}
            </div>

            {/* Left Arrow */}
            {currentPage > 0 && (
                <button onClick={goPrev} style={arrowStyle}>
                    ◀
                </button>
            )}

            {/* Book Container — square aspect ratio */}
            <div style={{
                width: 'min(85vh, 85vw)',
                height: 'min(85vh, 85vw)',
                borderRadius: '4px',
                overflow: 'hidden',
                boxShadow: '0 0 80px rgba(139, 94, 249, 0.15), 0 20px 60px rgba(0,0,0,0.5)',
                border: '1px solid rgba(255,255,255,0.05)',
            }}>
                <AnimatePresence mode='wait'>
                    <motion.div
                        key={currentPage}
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -30 }}
                        transition={{ duration: 0.35, ease: 'easeOut' }}
                        style={{ width: '100%', height: '100%' }}
                    >
                        {renderContent()}
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Right Arrow */}
            {currentPage < totalPages - 1 && (
                <button onClick={goNext} style={{ ...arrowStyle, left: 'auto', right: '20px' }}>
                    ▶
                </button>
            )}

            {/* Progress bar */}
            <div style={{
                position: 'absolute',
                bottom: 16, left: '50%', transform: 'translateX(-50%)',
                width: 'min(60vh, 60vw)',
                height: '3px',
                background: 'rgba(255,255,255,0.08)',
                borderRadius: '2px',
                overflow: 'hidden',
            }}>
                <div style={{
                    width: `${((currentPage + 1) / totalPages) * 100}%`,
                    height: '100%',
                    background: 'linear-gradient(90deg, #8B5EF9, #d4a843)',
                    borderRadius: '2px',
                    transition: 'width 0.3s ease',
                }} />
            </div>
        </div>
    )
}

// ───────── SHARED STYLES ─────────

const squarePage: React.CSSProperties = {
    width: '100%',
    height: '100%',
    position: 'relative',
    overflow: 'hidden',
    background: '#0a0519',
}

const fullBleedImg: React.CSSProperties = {
    position: 'absolute',
    inset: 0,
    width: '100%',
    height: '100%',
    objectFit: 'cover',
}

const arrowStyle: React.CSSProperties = {
    position: 'absolute',
    left: '20px',
    top: '50%',
    transform: 'translateY(-50%)',
    background: 'rgba(255,255,255,0.08)',
    border: '1px solid rgba(255,255,255,0.15)',
    color: '#fff',
    fontSize: '1.5rem',
    width: '52px',
    height: '52px',
    borderRadius: '50%',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backdropFilter: 'blur(10px)',
    transition: 'all 0.2s ease',
    zIndex: 10,
}

export default BookReader
