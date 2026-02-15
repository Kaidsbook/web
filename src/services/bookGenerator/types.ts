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
