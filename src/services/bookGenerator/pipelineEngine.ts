// ============================================================
// Kaidsbook - Pipeline Engine
// Orquestador central del pipeline de generación de libros.
// Ejecuta nodos en orden topológico siguiendo las conexiones
// del grafo, propagando datos entre ellos.
// ============================================================

import { Edge, Node } from '@xyflow/react'
import {
    BookInput,
    PipelineContext,
    PipelineState,
    NodeExecutionState,
    NodeExecutionStatus,
    CharacterSheet,
    SceneImageSet,
    StoryParagraph,
    CharacterPrompts,
    AIProviderConfig,
    Protagonist,
    Pet,
} from './types'
import { generateCharacterPrompts } from './characterEngine'
import { generateStory } from './storyEngine'
import {
    generateAllSceneImages,
    generateCoverImage,
    generateClosingImage,
} from './imageEngine'
import { getAIConfig, isConfigValid } from './aiConfig'
import { getDemoBook } from './demoService'

// ---- Event Types ----

export type PipelineEventType =
    | 'node-start'
    | 'node-progress'
    | 'node-done'
    | 'node-error'
    | 'pipeline-start'
    | 'pipeline-done'
    | 'pipeline-error'

export interface PipelineEvent {
    type: PipelineEventType
    nodeId?: string
    progress?: string
    data?: unknown
    error?: string
}

export type PipelineListener = (event: PipelineEvent) => void

// ---- Node Execution Order ----

/** Canonical order in which nodes should execute */
const NODE_EXECUTION_ORDER = [
    'jsonInput',     // Nodo 1: Data Splitter
    'character',     // Nodo 3: Character Creator
    'story',         // Nodo 2: Story Engine
    'imageGen',      // Nodo 4: Scene Image Generator
    'bookPreview',   // Nodo 5: Book Assembler
    'printApi',      // Nodo 6: Print API
] as const

// ---- Pipeline Engine Class ----

export class PipelineEngine {
    private state: PipelineState
    private listeners: PipelineListener[] = []

    constructor(formData: BookInput) {
        this.state = {
            nodes: {},
            context: { formData },
            isRunning: false,
            currentNodeId: null,
        }
    }

    // ---- Public API ----

    /** Subscribe to pipeline events */
    on(listener: PipelineListener): () => void {
        this.listeners.push(listener)
        return () => {
            this.listeners = this.listeners.filter((l) => l !== listener)
        }
    }

    /** Get current pipeline state */
    getState(): PipelineState {
        return { ...this.state }
    }

    /** Get current pipeline context */
    getContext(): PipelineContext {
        return { ...this.state.context }
    }

    /** Get execution state for a specific node */
    getNodeState(nodeId: string): NodeExecutionState | undefined {
        return this.state.nodes[nodeId]
    }

    /** Execute a single node by its ID */
    async executeNode(nodeId: string, nodeType: string): Promise<void> {
        this.setNodeStatus(nodeId, 'running')
        this.emit({ type: 'node-start', nodeId })

        try {
            await this.runNodeLogic(nodeId, nodeType)
            this.setNodeStatus(nodeId, 'done')
            this.emit({ type: 'node-done', nodeId, data: this.state.context })
        } catch (error) {
            const errorMsg = error instanceof Error ? error.message : String(error)
            this.setNodeStatus(nodeId, 'error', errorMsg)
            this.emit({ type: 'node-error', nodeId, error: errorMsg })
            throw error
        }
    }

    /** Execute the full pipeline — all nodes in sequence */
    async executeFullPipeline(nodes: Node[], edges: Edge[]): Promise<PipelineContext> {
        this.state.isRunning = true
        this.state.startedAt = new Date().toISOString()
        this.emit({ type: 'pipeline-start' })

        try {
            // Determine execution order from graph topology
            const executionOrder = this.resolveExecutionOrder(nodes, edges)

            for (const node of executionOrder) {
                this.state.currentNodeId = node.id
                await this.executeNode(node.id, node.type || '')
            }

            this.state.isRunning = false
            this.state.currentNodeId = null
            this.state.completedAt = new Date().toISOString()
            this.emit({ type: 'pipeline-done', data: this.state.context })

            return this.state.context
        } catch (error) {
            this.state.isRunning = false
            this.state.currentNodeId = null
            const errorMsg = error instanceof Error ? error.message : String(error)
            this.emit({ type: 'pipeline-error', error: errorMsg })
            throw error
        }
    }

    /** Update pipeline context externally (e.g. when user edits a node) */
    updateContext(partial: Partial<PipelineContext>): void {
        this.state.context = { ...this.state.context, ...partial }
    }

    // ---- Private Methods ----

    private emit(event: PipelineEvent): void {
        this.listeners.forEach((listener) => listener(event))
    }

    private setNodeStatus(nodeId: string, status: NodeExecutionStatus, error?: string): void {
        const existing = this.state.nodes[nodeId] || { nodeId, status: 'idle' }
        this.state.nodes[nodeId] = {
            ...existing,
            nodeId,
            status,
            error,
            ...(status === 'running' ? { startedAt: new Date().toISOString() } : {}),
            ...(status === 'done' || status === 'error' ? { completedAt: new Date().toISOString() } : {}),
        }
    }

    private setNodeProgress(nodeId: string, progress: string): void {
        if (this.state.nodes[nodeId]) {
            this.state.nodes[nodeId].progress = progress
        }
        this.emit({ type: 'node-progress', nodeId, progress })
    }

    /** Resolve execution order from graph topology using simple topological sort */
    private resolveExecutionOrder(nodes: Node[], edges: Edge[]): Node[] {
        // Build adjacency map
        const inDegree = new Map<string, number>()
        const adj = new Map<string, string[]>()
        const nodeMap = new Map<string, Node>()

        for (const node of nodes) {
            inDegree.set(node.id, 0)
            adj.set(node.id, [])
            nodeMap.set(node.id, node)
        }

        for (const edge of edges) {
            const targets = adj.get(edge.source)
            if (targets) targets.push(edge.target)
            inDegree.set(edge.target, (inDegree.get(edge.target) || 0) + 1)
        }

        // Kahn's algorithm
        const queue: string[] = []
        inDegree.forEach((deg, id) => {
            if (deg === 0) queue.push(id)
        })

        const sorted: Node[] = []
        while (queue.length > 0) {
            const id = queue.shift()!
            const node = nodeMap.get(id)
            if (node) sorted.push(node)

            for (const neighbor of adj.get(id) || []) {
                const newDeg = (inDegree.get(neighbor) || 1) - 1
                inDegree.set(neighbor, newDeg)
                if (newDeg === 0) queue.push(neighbor)
            }
        }

        return sorted
    }

    /** Execute the logic for a specific node type */
    private async runNodeLogic(nodeId: string, nodeType: string): Promise<void> {
        const ctx = this.state.context

        switch (nodeType) {
            case 'jsonInput':
                return this.executeDataSplitter(nodeId, ctx)
            case 'character':
                return this.executeCharacterCreator(nodeId, ctx)
            case 'story':
                return this.executeStoryEngine(nodeId, ctx)
            case 'imageGen':
                return this.executeImageGenerator(nodeId, ctx)
            case 'bookPreview':
                return this.executeBookAssembler(nodeId, ctx)
            case 'printApi':
                return this.executePrintApi(nodeId, ctx)
            default:
                console.warn(`Unknown node type: ${nodeType}`)
        }
    }

    // ---- Node Executors ----

    /** Nodo 1: Data Splitter — parse form data and split into story + character streams */
    private async executeDataSplitter(nodeId: string, ctx: PipelineContext): Promise<void> {
        this.setNodeProgress(nodeId, 'Parseando datos del formulario...')
        const input = ctx.formData

        // Extract story-relevant data
        const personajes = [input.protagonista.nombre]
        input.mascotas.forEach((m) => personajes.push(m.nombre))

        ctx.storyInputData = {
            titulo: input.titulo,
            dedicatoria: input.dedicatoria,
            idioma: input.idioma,
            personajes,
            edadProtagonista: input.protagonista.edad,
        }

        // Extract character-relevant data
        ctx.characterInputData = {
            protagonista: input.protagonista,
            mascotas: input.mascotas,
        }

        this.setNodeProgress(nodeId, '✅ Datos separados para Historia y Personajes')
    }

    /** Nodo 2: Story Engine — generate 12 paragraphs */
    private async executeStoryEngine(nodeId: string, ctx: PipelineContext): Promise<void> {
        this.setNodeProgress(nodeId, 'Generando historia de 12 párrafos...')

        const aiConfig = getAIConfig()

        if (isConfigValid(aiConfig) && aiConfig.geminiApiKey) {
            // Real AI generation
            const paragraphs = await generateStory(
                ctx.formData,
                aiConfig.geminiApiKey,
                (msg) => this.setNodeProgress(nodeId, msg)
            )
            ctx.storyParagraphs = paragraphs
        } else {
            // Demo fallback
            this.setNodeProgress(nodeId, 'Sin API key — usando historia de demostración...')
            await sleep(1000)
            const demo = getDemoBook()
            ctx.storyParagraphs = demo.story
        }

        this.setNodeProgress(nodeId, `✅ ${ctx.storyParagraphs?.length || 0} párrafos generados`)
    }

    /** Nodo 3: Character Creator — generate character reference sheets */
    private async executeCharacterCreator(nodeId: string, ctx: PipelineContext): Promise<void> {
        this.setNodeProgress(nodeId, 'Creando fichas de personajes...')

        // Generate text prompts for character consistency
        const prompts = generateCharacterPrompts(ctx.formData)
        ctx.characterPrompts = prompts

        // Build character sheets
        const sheets: CharacterSheet[] = []
        const p = ctx.formData.protagonista

        sheets.push({
            name: p.nombre,
            type: 'protagonista',
            physicalDescription: `${p.nombre}, ${p.edad} años, cabello ${p.cabello}, ojos ${p.ojos}, ${p.etnia}, ${p.genero}`,
            referenceImages: [], // Will be populated by image gen
            persistentPrompt: prompts.masterPrompt,
        })

        ctx.formData.mascotas.forEach((pet) => {
            const details = [pet.tipo, pet.raza, pet.color].filter(Boolean).join(', ')
            sheets.push({
                name: pet.nombre,
                type: 'mascota',
                physicalDescription: `${pet.nombre}: ${details}`,
                referenceImages: [],
                persistentPrompt: `${pet.nombre} the ${details}, Pixar animation style, consistent appearance`,
            })
        })

        ctx.characterSheets = sheets

        // Generate reference images if AI is available
        const aiConfig = getAIConfig()
        if (isConfigValid(aiConfig)) {
            this.setNodeProgress(nodeId, 'Generando imágenes de referencia de personajes...')
            try {
                const coverImg = await generateCoverImage(
                    aiConfig, prompts.masterPrompt, ctx.formData.titulo,
                    (msg) => this.setNodeProgress(nodeId, msg)
                )
                ctx.coverImage = coverImg
                // Store reference image in character sheet
                if (sheets[0]) {
                    sheets[0].referenceImages.push(coverImg)
                }
            } catch (err) {
                console.warn('Could not generate character reference images:', err)
            }
        } else {
            // Demo fallback
            this.setNodeProgress(nodeId, 'Sin API key — usando personajes de demostración...')
            await sleep(800)
            const demo = getDemoBook()
            ctx.coverImage = demo.coverImage
        }

        this.setNodeProgress(nodeId, `✅ ${sheets.length} fichas de personaje creadas`)
    }

    /** Nodo 4: Image Generator — generate 2 images per paragraph (24 total) */
    private async executeImageGenerator(nodeId: string, ctx: PipelineContext): Promise<void> {
        if (!ctx.storyParagraphs || !ctx.characterPrompts) {
            throw new Error('Se necesita la historia y los personajes antes de generar imágenes')
        }

        const aiConfig = getAIConfig()

        if (isConfigValid(aiConfig)) {
            this.setNodeProgress(nodeId, 'Generando 24 ilustraciones...')

            // Generate scene images (main images)
            const scenes = await generateAllSceneImages(
                aiConfig,
                ctx.characterPrompts.masterPrompt,
                ctx.storyParagraphs,
                ctx.formData,
                (current, total, msg) => {
                    this.setNodeProgress(nodeId, `🖼️ Ilustración ${current}/${total}...`)
                }
            )

            // Map to SceneImageSet (for now, using same image as bg and main)
            // TODO: Generate second variant for background
            ctx.sceneImages = scenes.map((scene) => ({
                paragraphIndex: scene.paragraphIndex,
                backgroundImage: scene.imageBase64, // Use same for now
                mainImage: scene.imageBase64,
                backgroundPrompt: scene.prompt,
                mainPrompt: scene.prompt,
            }))

            // Generate closing image
            try {
                const closingImg = await generateClosingImage(
                    aiConfig,
                    (msg) => this.setNodeProgress(nodeId, msg)
                )
                ctx.closingImage = closingImg
            } catch {
                ctx.closingImage = ctx.coverImage || ''
            }
        } else {
            // Demo fallback
            this.setNodeProgress(nodeId, 'Sin API key — usando imágenes de demostración...')
            await sleep(1500)
            const demo = getDemoBook()
            ctx.sceneImages = demo.scenes.map((scene) => ({
                paragraphIndex: scene.paragraphIndex,
                backgroundImage: scene.imageBase64,
                mainImage: scene.imageBase64,
                backgroundPrompt: scene.prompt,
                mainPrompt: scene.prompt,
            }))
            ctx.closingImage = demo.closingImage
        }

        this.setNodeProgress(nodeId, `✅ ${ctx.sceneImages?.length || 0} sets de imágenes generados`)
    }

    /** Nodo 5: Book Assembler — assemble final PDF */
    private async executeBookAssembler(nodeId: string, ctx: PipelineContext): Promise<void> {
        this.setNodeProgress(nodeId, 'Ensamblando libro PDF de 28 páginas...')
        await sleep(500)

        if (!ctx.storyParagraphs || ctx.storyParagraphs.length === 0) {
            throw new Error('No hay historia generada')
        }
        if (!ctx.sceneImages || ctx.sceneImages.length === 0) {
            throw new Error('No hay imágenes generadas')
        }

        try {
            const { pdfAssembler } = await import('./pdfAssembler')
            const pdfBase64 = await pdfAssembler.generateBookPdf(ctx)
            ctx.assembledPdfBase64 = pdfBase64
            this.setNodeProgress(nodeId, '✅ Libro PDF ensamblado correctamente')
        } catch (error) {
            console.error('Error assembling PDF', error)
            throw new Error('Error ensamblando el PDF: ' + (error as Error).message)
        }
    }

    /** Nodo 6: Print API — placeholder */
    private async executePrintApi(nodeId: string, ctx: PipelineContext): Promise<void> {
        this.setNodeProgress(nodeId, '🖨️ Conectando con imprenta...')
        await sleep(500)
        this.setNodeProgress(nodeId, '⏳ Pendiente — API de imprenta no configurada')
    }
}

// ---- Helpers ----

function sleep(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms))
}

/** Create a PipelineEngine instance from BookInput */
export function createPipeline(formData: BookInput): PipelineEngine {
    return new PipelineEngine(formData)
}
