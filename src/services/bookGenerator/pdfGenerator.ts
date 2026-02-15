// ============================================================
// Kaidsbook - PDF Generator
// Maquetación del libro en PDF usando jsPDF
// ============================================================

import jsPDF from 'jspdf'
import { BookInput, GeneratedBook, StoryParagraph, GeneratedScene } from './types'
import { SupportedLanguage } from './types'

// Tamaño A5 en mm
const PAGE_W = 148
const PAGE_H = 210
const MARGIN = 15
const CONTENT_W = PAGE_W - 2 * MARGIN
const CONTENT_H = PAGE_H - 2 * MARGIN

// Colores de la marca
const BRAND_PURPLE = '#6B21A8'
const BRAND_GOLD = '#D4A843'
const SOFT_BG = '#FFF8F0'
const TEXT_DARK = '#2E0935'
const TEXT_LIGHT = '#666666'

// Textos de cierre por idioma
const CLOSING_TEXT: Record<SupportedLanguage, string> = {
    ES: 'EN TUS MANOS TIENES UN LIBRO ÚNICO, TEJIDO CON AMOR Y MAGIA ESPECIALMENTE PARA TI. CADA PÁGINA HA SIDO CREADA CON CARIÑO, PARA QUE ESTE CUENTO SEA TAN ESPECIAL Y ÚNICO COMO TÚ.',
    CA: "A LES TEVES MANS TENS UN LLIBRE ÚNIC, TEIXIT AMB AMOR I MÀGIA ESPECIALMENT PER A TU. CADA PÀGINA HA ESTAT CREADA AMB ESTIMA, PERQUÈ AQUEST CONTE SIGUI TAN ESPECIAL I ÚNIC COM TU.",
    EN: 'IN YOUR HANDS YOU HOLD A UNIQUE BOOK, WOVEN WITH LOVE AND MAGIC ESPECIALLY FOR YOU. EVERY PAGE HAS BEEN CREATED WITH CARE, SO THAT THIS STORY IS AS SPECIAL AND UNIQUE AS YOU ARE.',
}

const MANIFESTO = `En un rincón mágico donde los sueños cobran vida, nace Kaidsbook. 
Creamos cuentos únicos donde cada niño es el protagonista de su propia aventura. 
Porque cada niño merece verse reflejado en las páginas de un libro mágico.`

/**
 * Registra la fuente Quicksand en jsPDF (usa fallback Helvetica)
 */
function setFont(doc: jsPDF, style: 'normal' | 'bold' = 'normal', size = 12): void {
    doc.setFont('helvetica', style)
    doc.setFontSize(size)
}

/**
 * Escribe texto centrado con word wrap
 */
function writeWrappedText(
    doc: jsPDF,
    text: string,
    x: number,
    y: number,
    maxWidth: number,
    lineHeight: number
): number {
    const lines = doc.splitTextToSize(text, maxWidth)
    for (let i = 0; i < lines.length; i++) {
        doc.text(lines[i], x, y + i * lineHeight, { align: 'center' })
    }
    return y + lines.length * lineHeight
}

/**
 * Dibuja el fondo de una página de texto
 */
function drawTextPageBackground(doc: jsPDF): void {
    doc.setFillColor(SOFT_BG)
    doc.rect(0, 0, PAGE_W, PAGE_H, 'F')

    // Borde decorativo sutil
    doc.setDrawColor(BRAND_GOLD)
    doc.setLineWidth(0.3)
    doc.rect(8, 8, PAGE_W - 16, PAGE_H - 16)
}

/**
 * Añade número de página
 */
function addPageNumber(doc: jsPDF, pageNum: number): void {
    setFont(doc, 'normal', 9)
    doc.setTextColor(TEXT_LIGHT)
    doc.text(String(pageNum), PAGE_W / 2, PAGE_H - 10, { align: 'center' })
}

/**
 * Añade encabezado con el nombre del niño
 */
function addHeader(doc: jsPDF, name: string): void {
    setFont(doc, 'normal', 8)
    doc.setTextColor(BRAND_PURPLE)
    doc.text(name.toUpperCase(), PAGE_W / 2, 15, { align: 'center' })
}

// ============================================================
// PÁGINAS DEL LIBRO
// ============================================================

/**
 * Página 1: Portada
 */
function renderCover(doc: jsPDF, input: BookInput, coverImage: string): void {
    // Fondo
    doc.setFillColor('#1a0a2e')
    doc.rect(0, 0, PAGE_W, PAGE_H, 'F')

    // Imagen de portada
    try {
        doc.addImage(coverImage, 'PNG', 10, 20, PAGE_W - 20, PAGE_W - 20, undefined, 'FAST')
    } catch (e) {
        // Si la imagen falla, poner fondo decorativo
        doc.setFillColor(BRAND_PURPLE)
        doc.roundedRect(10, 20, PAGE_W - 20, PAGE_W - 20, 10, 10, 'F')
    }

    // Título
    setFont(doc, 'bold', 22)
    doc.setTextColor('#FFFFFF')
    writeWrappedText(doc, input.titulo, PAGE_W / 2, PAGE_H - 55, CONTENT_W, 9)

    // Logo KAIDSBOOK
    setFont(doc, 'bold', 14)
    doc.setTextColor(BRAND_GOLD)
    doc.text('KAIDS BOOK', PAGE_W / 2, PAGE_H - 20, { align: 'center' })
}

/**
 * Página 2: Dedicatoria
 */
function renderDedication(doc: jsPDF, input: BookInput): void {
    doc.addPage()
    drawTextPageBackground(doc)

    // Nombre del niño
    setFont(doc, 'bold', 28)
    doc.setTextColor(BRAND_PURPLE)
    doc.text(input.protagonista.nombre.toUpperCase(), PAGE_W / 2, 55, { align: 'center' })

    // Línea decorativa
    doc.setDrawColor(BRAND_GOLD)
    doc.setLineWidth(0.5)
    doc.line(PAGE_W / 2 - 30, 62, PAGE_W / 2 + 30, 62)

    // Dedicatoria
    setFont(doc, 'normal', 13)
    doc.setTextColor(TEXT_DARK)
    writeWrappedText(doc, `"${input.dedicatoria}"`, PAGE_W / 2, 85, CONTENT_W - 10, 7)

    addPageNumber(doc, 1)
}

/**
 * Página de texto (izquierda)
 */
function renderTextPage(doc: jsPDF, paragraph: StoryParagraph, name: string, pageNum: number): void {
    doc.addPage()
    drawTextPageBackground(doc)
    addHeader(doc, name)

    // Texto del párrafo centrado verticalmente
    setFont(doc, 'normal', 13)
    doc.setTextColor(TEXT_DARK)
    const lines = doc.splitTextToSize(paragraph.text, CONTENT_W - 10)
    const totalHeight = lines.length * 7
    const startY = (PAGE_H - totalHeight) / 2

    for (let i = 0; i < lines.length; i++) {
        doc.text(lines[i], PAGE_W / 2, startY + i * 7, { align: 'center' })
    }

    addPageNumber(doc, pageNum)
}

/**
 * Página de ilustración (derecha)
 */
function renderImagePage(doc: jsPDF, scene: GeneratedScene): void {
    doc.addPage()

    // Fondo blanco
    doc.setFillColor('#FFFFFF')
    doc.rect(0, 0, PAGE_W, PAGE_H, 'F')

    // Imagen a sangre completa (full bleed) con pequeño margen
    try {
        const imgMargin = 5
        doc.addImage(
            scene.imageBase64,
            'PNG',
            imgMargin,
            imgMargin,
            PAGE_W - 2 * imgMargin,
            PAGE_H - 2 * imgMargin,
            undefined,
            'FAST'
        )
    } catch (e) {
        // Placeholder si la imagen falla
        doc.setFillColor('#F3E8FF')
        doc.rect(5, 5, PAGE_W - 10, PAGE_H - 10, 'F')
        setFont(doc, 'normal', 16)
        doc.setTextColor(BRAND_PURPLE)
        doc.text('🎨', PAGE_W / 2, PAGE_H / 2, { align: 'center' })
    }
}

/**
 * Página de cierre emocional
 */
function renderClosingPage(doc: jsPDF, idioma: SupportedLanguage, closingImage: string): void {
    doc.addPage()
    drawTextPageBackground(doc)

    // Texto de cierre
    setFont(doc, 'bold', 11)
    doc.setTextColor(BRAND_PURPLE)
    const closingLines = doc.splitTextToSize(CLOSING_TEXT[idioma], CONTENT_W - 10)
    const startY = 50
    for (let i = 0; i < closingLines.length; i++) {
        doc.text(closingLines[i], PAGE_W / 2, startY + i * 7, { align: 'center' })
    }

    // Imagen del libro mágico
    doc.addPage()
    doc.setFillColor('#FFFFFF')
    doc.rect(0, 0, PAGE_W, PAGE_H, 'F')
    try {
        doc.addImage(closingImage, 'PNG', 10, 20, PAGE_W - 20, PAGE_H - 50, undefined, 'FAST')
    } catch (e) {
        doc.setFillColor('#F3E8FF')
        doc.roundedRect(10, 20, PAGE_W - 20, PAGE_H - 50, 10, 10, 'F')
    }
}

/**
 * Contraportada
 */
function renderBackCover(doc: jsPDF): void {
    doc.addPage()
    doc.setFillColor('#1a0a2e')
    doc.rect(0, 0, PAGE_W, PAGE_H, 'F')

    // Logo
    setFont(doc, 'bold', 20)
    doc.setTextColor(BRAND_GOLD)
    doc.text('KAIDS BOOK', PAGE_W / 2, 60, { align: 'center' })

    // Línea decorativa
    doc.setDrawColor(BRAND_GOLD)
    doc.setLineWidth(0.3)
    doc.line(PAGE_W / 2 - 25, 67, PAGE_W / 2 + 25, 67)

    // Manifiesto
    setFont(doc, 'normal', 10)
    doc.setTextColor('#CCCCCC')
    writeWrappedText(doc, MANIFESTO, PAGE_W / 2, 85, CONTENT_W - 20, 6)

    // Web
    setFont(doc, 'bold', 11)
    doc.setTextColor(BRAND_GOLD)
    doc.text('www.kaidsbook.com', PAGE_W / 2, PAGE_H - 35, { align: 'center' })

    // Hecho con amor
    setFont(doc, 'normal', 8)
    doc.setTextColor('#888888')
    doc.text('Hecho con ❤️ y un poco de magia ✨', PAGE_W / 2, PAGE_H - 20, { align: 'center' })
}

// ============================================================
// FUNCIÓN PRINCIPAL
// ============================================================

/**
 * Genera el PDF completo del libro
 */
export function generateBookPDF(book: GeneratedBook): jsPDF {
    const doc = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: [PAGE_W, PAGE_H],
    })

    const { input, story, scenes, coverImage, closingImage } = book

    // 1. Portada
    renderCover(doc, input, coverImage)

    // 2. Dedicatoria
    renderDedication(doc, input)

    // 3. Historia (12 bloques: texto + imagen)
    let pageNum = 2
    for (let i = 0; i < story.length; i++) {
        const paragraph = story[i]
        const scene = scenes.find((s) => s.paragraphIndex === paragraph.index)

        // Página izquierda: texto
        renderTextPage(doc, paragraph, input.protagonista.nombre, pageNum)
        pageNum++

        // Página derecha: ilustración
        if (scene) {
            renderImagePage(doc, scene)
        }
        pageNum++
    }

    // 4. Cierre emocional
    renderClosingPage(doc, input.idioma, closingImage)

    // 5. Contraportada
    renderBackCover(doc)

    return doc
}

/**
 * Descarga el PDF generado
 */
export function downloadBookPDF(book: GeneratedBook): void {
    const doc = generateBookPDF(book)
    const filename = `Kaidsbook_${book.input.protagonista.nombre}_${Date.now()}.pdf`
    doc.save(filename)
}
