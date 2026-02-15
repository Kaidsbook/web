// ============================================================
// Kaidsbook - AI Configuration Manager
// Gestión de API keys en localStorage
// ============================================================

import { AIProviderConfig } from './types'

export type { AIProviderConfig }

const STORAGE_KEY = 'kaidsbook_ai_config'

const DEFAULT_CONFIG: AIProviderConfig = {
    provider: 'gemini',
    geminiApiKey: '',
    nanobananaApiKey: '',
}

export function getAIConfig(): AIProviderConfig {
    try {
        const stored = localStorage.getItem(STORAGE_KEY)
        if (stored) {
            return { ...DEFAULT_CONFIG, ...JSON.parse(stored) }
        }
    } catch (e) {
        console.warn('Error reading AI config from localStorage:', e)
    }
    return DEFAULT_CONFIG
}

export function saveAIConfig(config: AIProviderConfig): void {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(config))
    } catch (e) {
        console.warn('Error saving AI config to localStorage:', e)
    }
}

export function isConfigValid(config: AIProviderConfig): boolean {
    if (config.provider === 'gemini') {
        return !!config.geminiApiKey && config.geminiApiKey.length > 10
    }
    if (config.provider === 'nanobanana') {
        return !!config.nanobananaApiKey && config.nanobananaApiKey.length > 5
    }
    return false
}
