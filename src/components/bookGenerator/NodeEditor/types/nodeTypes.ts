// ============================================================
// Kaidsbook - Node Editor Types & Theme Constants
// Tipos compartidos y tokens de diseño para el editor de nodos
// ============================================================

import { EditableNodeConfig } from '../Nodes/EditableNodeBase'
import { NodeExecutionStatus } from '../../../../services/bookGenerator/types'

// ---- Node Data Interfaces ----

/** Datos del nodo JSONInput (entrada de datos maestros) */
export interface JSONInputNodeData {
    json: {
        protagonista?: { nombre: string }
        mascotas?: Array<{ nombre: string; tipo: string; raza?: string; color?: string }>
        [key: string]: unknown
    }
    label?: string
    // Execution state
    executionStatus?: NodeExecutionStatus
    executionProgress?: string
    onExecute?: () => void
}

/** Datos del nodo Character (personaje protagonista o mascota) */
export interface CharacterNodeData {
    icon?: string
    title?: string
    name?: string
    model?: string
    prompt?: string
    detail?: string
    type?: string
    age?: number
    ethnicity?: string
    onChange?: (prompt: string) => void
    onConfigChange?: (config: EditableNodeConfig) => void
    // Execution state
    executionStatus?: NodeExecutionStatus
    executionProgress?: string
    onExecute?: () => void
}

/** Datos del nodo ImageGen (generación de variaciones) */
export interface ImageGenNodeData {
    icon?: string
    title?: string
    model?: string
    prompt?: string
    detail?: string
    images?: string[]
    onRegenerate?: () => void
    onConfigChange?: (config: EditableNodeConfig) => void
    // Execution state
    executionStatus?: NodeExecutionStatus
    executionProgress?: string
    onExecute?: () => void
}

/** Datos del nodo Story (motor de historia) */
export interface StoryNodeData {
    icon?: string
    title?: string
    model?: string
    prompt?: string
    detail?: string
    onChange?: (prompt: string) => void
    onConfigChange?: (config: EditableNodeConfig) => void
    // Execution state
    executionStatus?: NodeExecutionStatus
    executionProgress?: string
    generatedText?: string
    onExecute?: () => void
}

/** Datos de la maqueta del libro */
export interface BookPreviewNodeData {
    icon?: string
    title?: string
    model?: string
    prompt?: string
    detail?: string
    pdfBase64?: string // Added to receive the actual PDF from the pipeline
    onConfigChange?: (config: EditableNodeConfig) => void
    // Execution state
    executionStatus?: NodeExecutionStatus
    executionProgress?: string
    onExecute?: () => void
}

/** Datos de configuración de tema (tipografías, logo, marca) */
export interface ThemeSettingsNodeData {
    icon?: string
    title?: string
    model?: string
    prompt?: string
    detail?: string
    onConfigChange?: (config: EditableNodeConfig) => void
    // Execution state
    executionStatus?: NodeExecutionStatus
    executionProgress?: string
    onExecute?: () => void
}

/** Datos del nodo Print API (envío a imprenta) */
export interface PrintNodeData {
    icon?: string
    title?: string
    detail?: string
    pdfReady?: boolean
    printStatus?: 'idle' | 'sending' | 'sent' | 'production' | 'shipped' | 'error'
    trackingInfo?: string
    onConfigChange?: (config: EditableNodeConfig) => void
    // Execution state
    executionStatus?: NodeExecutionStatus
    executionProgress?: string
    onExecute?: () => void
}

// ---- Theme Tokens ----

/** Paleta de colores del editor de nodos */
export const NODE_COLORS = {
    /** Nodo JSONInput — morado profundo */
    jsonInput: {
        bg: 'rgba(15, 5, 32, 0.9)',
        border: 'rgba(139, 94, 249, 0.5)',
        accent: '#8B5EF9',
        label: '#c4a0ff',
        handleBorder: '#0f0520',
    },
    /** Nodo Character — dorado oscuro */
    character: {
        bg: 'rgba(26, 10, 46, 0.95)',
        border: 'rgba(212, 168, 67, 0.4)',
        accent: '#d4a843',
        handleIn: '#8B5EF9',
        handleOut: '#57ff14',
        handleBorder: '#1a0a2e',
    },
    /** Nodo ImageGen — verde neón */
    imageGen: {
        bg: 'rgba(20, 30, 20, 0.95)',
        border: 'rgba(57, 255, 20, 0.4)',
        accent: '#39ff14',
        handleIn: '#57ff14',
        handleOut: '#c4a0ff',
        handleBorder: '#141e14',
        glow: 'rgba(57, 255, 20, 0.15)',
    },
    /** Nodo Story — naranja cálido */
    story: {
        bg: 'rgba(45, 27, 78, 0.95)',
        border: 'rgba(230, 126, 34, 0.4)',
        accent: '#e67e22',
        handleIn: '#e67e22',
        handleOut: '#57ff14',
        handleBorder: '#2d1b4e',
    },
    /** Nodo BookPreview — magenta */
    bookPreview: {
        bg: 'rgba(40, 10, 40, 0.95)',
        border: 'rgba(255, 50, 150, 0.4)',
        accent: '#ff3296',
        handleIn: '#e67e22',
        handleOut: '#ff3296',
        handleBorder: '#280a28',
        glow: 'rgba(255, 50, 150, 0.15)',
    },
    /** Nodo ThemeSettings — Cian */
    themeSettings: {
        bg: 'rgba(10, 30, 40, 0.95)',
        border: 'rgba(0, 255, 255, 0.4)',
        accent: '#00ffff',
        handleIn: '#00ffff',
        handleOut: '#00ffff',
        handleBorder: '#0a1e28',
        glow: 'rgba(0, 255, 255, 0.15)',
    },
    /** Botón de regeneración */
    regenerate: {
        gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
        hover: '#10b981',
    },
} as const

// ---- Layout Constants ----

/** Dimensiones para los estados colapsado/expandido */
export const NODE_DIMENSIONS = {
    collapsed: {
        borderRadius: '14px',
        padding: 3,
        minWidth: '200px',
        maxWidth: '220px',
    },
    expanded: {
        borderRadius: '24px',
        padding: 5,
        minWidth: '300px',
    },
} as const

/** Configuración de handles de conexión */
export const HANDLE_STYLE = {
    size: 16,
    borderWidth: 3,
} as const

/** Transición estándar para nodos */
export const NODE_TRANSITION = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
