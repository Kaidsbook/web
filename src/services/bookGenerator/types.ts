// ============================================================
// Kaidsbook - Book Generator Types
// ============================================================

export interface Protagonist {
    nombre: string
    edad: number
    cabello: string
    ojos: string
    genero: 'Masculino' | 'Femenino' | 'No binario'
    etnia: string
    foto_referencia?: string
}

export interface Pet {
    nombre: string
    tipo: 'Perro' | 'Gato' | 'Pájaro' | 'Otro'
    raza?: string
    color?: string
}

export type SupportedLanguage = 'ES' | 'CA' | 'EN'

export interface BookInput {
    paymentID?: string
    titulo: string
    dedicatoria: string
    idioma: SupportedLanguage
    protagonista: Protagonist
    mascotas: Pet[]
}

export interface StoryParagraph {
    index: number
    text: string
    scenePrompt: string
}

export interface CharacterPrompts {
    masterPrompt: string
    referencePrompts: {
        frontal: string
        perfil: string
        accion: string
        sorpresa: string
        espaldas: string
    }
}

export interface GeneratedScene {
    paragraphIndex: number
    imageBase64: string
    prompt: string
}

export interface GeneratedBook {
    input: BookInput
    characterPrompts: CharacterPrompts
    story: StoryParagraph[]
    scenes: GeneratedScene[]
    coverImage: string
    closingImage: string
    generatedAt: string
    jsonOutput: string
}

export interface AIProviderConfig {
    provider: 'gemini' | 'nanobanana'
    geminiApiKey?: string
    nanobananaApiKey?: string
}

export type GenerationStep =
    | 'idle'
    | 'character'
    | 'story'
    | 'illustrations'
    | 'layout'
    | 'done'
    | 'error'

export interface GenerationProgress {
    step: GenerationStep
    currentImage: number
    totalImages: number
    message: string
}

// ============================================================
// Pipeline Engine Types
// ============================================================

/** Reference sheet for a character — stores all info needed for visual consistency */
export interface CharacterSheet {
    name: string
    type: 'protagonista' | 'mascota'
    physicalDescription: string
    referenceImages: string[] // base64 encoded
    persistentPrompt: string  // reusable prompt fragment for this character
}

/** Dual image set for a single paragraph */
export interface SceneImageSet {
    paragraphIndex: number
    backgroundImage: string   // softer composition, behind text
    mainImage: string         // main illustration, right page
    backgroundPrompt: string
    mainPrompt: string
}

/** Execution status for a single node */
export type NodeExecutionStatus = 'idle' | 'running' | 'done' | 'error'

/** Full execution state for a single node */
export interface NodeExecutionState {
    nodeId: string
    status: NodeExecutionStatus
    progress?: string
    output?: unknown
    error?: string
    startedAt?: string
    completedAt?: string
}

/** Data context shared across the pipeline during execution */
export interface PipelineContext {
    formData: BookInput
    // After Data Splitter
    storyInputData?: {
        titulo: string
        dedicatoria: string
        idioma: SupportedLanguage
        personajes: string[]   // names only, for narrative
        edadProtagonista: number
    }
    characterInputData?: {
        protagonista: Protagonist
        mascotas: Pet[]
    }
    // After Story Engine
    storyParagraphs?: StoryParagraph[]
    // After Character Creator
    characterSheets?: CharacterSheet[]
    characterPrompts?: CharacterPrompts
    // After Image Generator
    sceneImages?: SceneImageSet[]
    coverImage?: string
    closingImage?: string
    // After Book Assembler
    assembledPdfBase64?: string
}

/** Global pipeline state */
export interface PipelineState {
    nodes: Record<string, NodeExecutionState>
    context: PipelineContext
    isRunning: boolean
    currentNodeId: string | null
    startedAt?: string
    completedAt?: string
}
