import { jsPDF } from 'jspdf'
import { PipelineContext } from './types'

// Impor base64 assets
import { BrotherBoldBase64 } from './assets/BrotherBoldFont'
import { CaslonBase64 } from './assets/CaslonFont'
import { LogoKaidsbookBase64 } from './assets/LogoKaidsbook'
import { TextoContraPortadaBase64 } from './assets/TextoContraPortada'
import { UltimaPaginaBase64 } from './assets/UltimaPagina'

const PAGE_WIDTH = 576
const PAGE_HEIGHT = 576

export class PdfAssembler {
    private registerFonts(doc: jsPDF) {
        doc.addFileToVFS('BrotherBold.ttf', BrotherBoldBase64)
        doc.addFont('BrotherBold.ttf', 'BrotherBold', 'normal')

        doc.addFileToVFS('Caslon.ttf', CaslonBase64)
        doc.addFont('Caslon.ttf', 'Caslon', 'normal')
    }

    private splitTextToFit(doc: jsPDF, text: string, maxWidth: number, fontSize: number, fontName: string): string[] {
        doc.setFont(fontName, 'normal')
        doc.setFontSize(fontSize)
        return doc.splitTextToSize(text, maxWidth)
    }

    private addFullBleedImage(doc: jsPDF, base64Image: string, width: number = PAGE_WIDTH, height: number = PAGE_HEIGHT) {
        if (!base64Image) return
        const imgData = base64Image.includes(',') ? base64Image : `data:image/jpeg;base64,${base64Image}`
        doc.addImage(imgData, 'JPEG', 0, 0, width, height)
    }

    public async generateBookPdf(context: PipelineContext): Promise<string> {
        if (!context.sceneImages || context.sceneImages.length === 0) {
            throw new Error('No scene images available in context')
        }
        if (!context.storyParagraphs || context.storyParagraphs.length === 0) {
            throw new Error('No story paragraphs available in context')
        }

        const doc = new jsPDF({
            orientation: 'p',
            unit: 'pt',
            format: [PAGE_WIDTH, PAGE_HEIGHT]
        })

        this.registerFonts(doc)

        const title = context.storyInputData?.titulo || context.formData.titulo
        const dedicatoria = context.storyInputData?.dedicatoria || context.formData.dedicatoria

        // ---------------------------------------------------------
        // Page 1: Wrap Cover (Double Width)
        // ---------------------------------------------------------
        const coverImg = context.coverImage || context.sceneImages[0].backgroundImage
        doc.deletePage(1)
        doc.addPage([PAGE_WIDTH * 2, PAGE_HEIGHT], 'p')
        this.addFullBleedImage(doc, coverImg, PAGE_WIDTH * 2, PAGE_HEIGHT)

        doc.setFont('BrotherBold', 'normal')
        doc.setFontSize(48)
        doc.setTextColor(255, 255, 255)
        doc.text(title.toUpperCase(), PAGE_WIDTH + 40, PAGE_HEIGHT - 60)
        doc.addImage(LogoKaidsbookBase64, 'PNG', (PAGE_WIDTH * 2) - 120, 40, 80, 80)

        // ---------------------------------------------------------
        // Page 2: Dedicatoria
        // ---------------------------------------------------------
        doc.addPage([PAGE_WIDTH, PAGE_HEIGHT], 'p')
        const dedBackground = context.sceneImages[0].backgroundImage
        this.addFullBleedImage(doc, dedBackground)

        doc.setFillColor(0, 0, 0)
        doc.setGState(new (doc.GState as any)({ opacity: 0.7 }))
        doc.rect(0, 0, PAGE_WIDTH, PAGE_HEIGHT, 'F')
        doc.setGState(new (doc.GState as any)({ opacity: 1.0 }))

        const dedLines = this.splitTextToFit(doc, dedicatoria, PAGE_WIDTH - 100, 18, 'Caslon')
        doc.setFont('Caslon', 'normal')
        doc.setFontSize(18)
        doc.setTextColor(255, 255, 255)
        const dedHeight = dedLines.length * 24
        const startY = (PAGE_HEIGHT - dedHeight) / 2
        doc.text(dedLines, PAGE_WIDTH / 2, startY, { align: 'center', lineHeightFactor: 1.5 })

        // ---------------------------------------------------------
        // Pages 3 to 26: Story
        // ---------------------------------------------------------
        for (let i = 0; i < 12; i++) {
            const scene = context.sceneImages[i]
            const paragraph = context.storyParagraphs[i]
            if (!scene || !paragraph) continue

            doc.addPage([PAGE_WIDTH, PAGE_HEIGHT], 'p')
            this.addFullBleedImage(doc, scene.mainImage)

            doc.addPage([PAGE_WIDTH, PAGE_HEIGHT], 'p')
            this.addFullBleedImage(doc, scene.backgroundImage)

            doc.setFillColor(0, 0, 0)
            doc.setGState(new (doc.GState as any)({ opacity: 0.5 }))
            doc.rect(40, PAGE_HEIGHT / 2 - 20, PAGE_WIDTH - 80, PAGE_HEIGHT / 2 - 40, 'F')
            doc.setGState(new (doc.GState as any)({ opacity: 1.0 }))

            const pLines = this.splitTextToFit(doc, paragraph.text, PAGE_WIDTH - 120, 18, 'Caslon')
            doc.setFont('Caslon', 'normal')
            doc.setFontSize(18)
            doc.setTextColor(255, 255, 255)
            doc.text(pLines, 60, PAGE_HEIGHT / 2 + 20, { align: 'left', lineHeightFactor: 1.4 })

            doc.addImage(LogoKaidsbookBase64, 'PNG', PAGE_WIDTH - 100, 30, 60, 60)

            doc.setFont('BrotherBold', 'normal')
            doc.setFontSize(16)
            doc.text((i * 2 + 3).toString(), PAGE_WIDTH - 50, PAGE_HEIGHT - 40)
        }

        // ---------------------------------------------------------
        // Page 27: Generic Closing Image
        // ---------------------------------------------------------
        doc.addPage([PAGE_WIDTH, PAGE_HEIGHT], 'p')
        this.addFullBleedImage(doc, UltimaPaginaBase64)

        // ---------------------------------------------------------
        // Page 28: Contraportada (Back Cover)
        // ---------------------------------------------------------
        doc.addPage([PAGE_WIDTH, PAGE_HEIGHT], 'p')
        doc.setFillColor(10, 15, 30)
        doc.rect(0, 0, PAGE_WIDTH, PAGE_HEIGHT, 'F')
        doc.addImage(TextoContraPortadaBase64, 'PNG', 40, 100, PAGE_WIDTH - 80, PAGE_HEIGHT - 200)

        return doc.output('datauristring')
    }
}

export const pdfAssembler = new PdfAssembler()
