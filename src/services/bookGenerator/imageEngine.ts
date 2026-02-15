// ============================================================
// Kaidsbook - Image Engine
// Genera ilustraciones usando Gemini API (Image Generation)
// ============================================================

import { GoogleGenerativeAI } from '@google/generative-ai'
import { AIProviderConfig, GeneratedScene, StoryParagraph } from './types'
import { generateScenePrompt, generateCoverPrompt, generateClosingPrompt } from './characterEngine'
import { BookInput } from './types'

/**
 * Genera una imagen usando Gemini (Imagen 3 vía Gemini API)
 */
async function generateImageWithGemini(
    apiKey: string,
    prompt: string
): Promise<string> {
    const genAI = new GoogleGenerativeAI(apiKey)

    // Usar el modelo Gemini 2.5 Flash con responseModalities para imagen
    const model = genAI.getGenerativeModel({
        model: 'gemini-1.5-flash',
        // @ts-ignore
        generationConfig: {
            responseModalities: ['TEXT', 'IMAGE'],
        } as any,
    })

    const result = await model.generateContent(
        `Generate a high-quality children's book illustration: ${prompt}. Style: 3D Pixar/Disney animation, vibrant colors, cinematic lighting, warm atmosphere. Do NOT include any text or letters in the image.`
    )

    const response = result.response
    const candidates = response.candidates

    if (candidates && candidates.length > 0) {
        const parts = candidates[0].content?.parts
        if (parts) {
            for (const part of parts) {
                // @ts-ignore - inlineData puede existir en parts de imagen
                if (part.inlineData) {
                    // @ts-ignore
                    return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`
                }
            }
        }
    }

    throw new Error('No se recibió imagen de Gemini')
}

/**
 * Genera una imagen usando NanoBanana API
 */
async function generateImageWithNanoBanana(
    apiKey: string,
    prompt: string
): Promise<string> {
    const response = await fetch('https://api.nanobananaapi.ai/v1/generate', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
            prompt: `High-quality children's book illustration: ${prompt}. Style: 3D Pixar/Disney animation, vibrant colors, cinematic lighting, warm atmosphere. No text in image.`,
            model: 'nano-banana',
            width: 1024,
            height: 1024,
        }),
    })

    if (!response.ok) {
        throw new Error(`NanoBanana API error: ${response.status} ${response.statusText}`)
    }

    const data = await response.json()
    if (data.image) {
        return `data:image/png;base64,${data.image}`
    }
    if (data.url) {
        return data.url
    }
    throw new Error('No se recibió imagen de NanoBanana')
}

/**
 * Genera una imagen con el proveedor configurado
 */
async function generateImage(
    config: AIProviderConfig,
    prompt: string
): Promise<string> {
    if (config.provider === 'nanobanana' && config.nanobananaApiKey) {
        return generateImageWithNanoBanana(config.nanobananaApiKey, prompt)
    }
    if (config.geminiApiKey) {
        return generateImageWithGemini(config.geminiApiKey, prompt)
    }
    throw new Error('No hay API key configurada para generación de imágenes')
}

/**
 * Genera la imagen de portada
 */
export async function generateCoverImage(
    config: AIProviderConfig,
    masterPrompt: string,
    title: string,
    onProgress?: (msg: string) => void
): Promise<string> {
    onProgress?.('Generando portada...')
    const prompt = generateCoverPrompt(masterPrompt, title)
    return generateImage(config, prompt)
}

/**
 * Genera la imagen de cierre
 */
export async function generateClosingImage(
    config: AIProviderConfig,
    onProgress?: (msg: string) => void
): Promise<string> {
    onProgress?.('Generando imagen de cierre...')
    const prompt = generateClosingPrompt()
    return generateImage(config, prompt)
}

/**
 * Genera todas las ilustraciones de la historia (12 escenas)
 */
export async function generateAllSceneImages(
    config: AIProviderConfig,
    masterPrompt: string,
    story: StoryParagraph[],
    input: BookInput,
    onProgress?: (current: number, total: number, msg: string) => void
): Promise<GeneratedScene[]> {
    const scenes: GeneratedScene[] = []
    const total = story.length

    for (let i = 0; i < story.length; i++) {
        const paragraph = story[i]
        onProgress?.(i + 1, total, `Generando ilustración ${i + 1} de ${total}...`)

        const scenePrompt = generateScenePrompt(masterPrompt, paragraph, input)

        try {
            const imageBase64 = await generateImage(config, scenePrompt)
            scenes.push({
                paragraphIndex: paragraph.index,
                imageBase64,
                prompt: scenePrompt,
            })
        } catch (error) {
            console.error(`Error generando imagen para párrafo ${paragraph.index}:`, error)
            // Generar un placeholder en caso de error
            scenes.push({
                paragraphIndex: paragraph.index,
                imageBase64: createPlaceholderImage(i + 1),
                prompt: scenePrompt,
            })
        }

        // Pequeña pausa entre requests para no sobrecargar la API
        if (i < story.length - 1) {
            await new Promise((resolve) => setTimeout(resolve, 1000))
        }
    }

    return scenes
}

/**
 * Crea una imagen placeholder SVG codificada en base64
 */
function createPlaceholderImage(sceneNumber: number): string {
    const colors = [
        '#FFB3BA', '#BAFFC9', '#BAE1FF', '#FFFFBA', '#E8BAFF',
        '#FFD4BA', '#BAFFED', '#D4BAFF', '#FFDDC1', '#C1FFD7',
        '#C1E1FF', '#FFE8C1',
    ]
    const color = colors[(sceneNumber - 1) % colors.length]

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024">
    <defs>
      <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" style="stop-color:${color};stop-opacity:1" />
        <stop offset="100%" style="stop-color:#ffffff;stop-opacity:0.7" />
      </linearGradient>
    </defs>
    <rect width="1024" height="1024" fill="url(#bg)" rx="20"/>
    <text x="512" y="420" text-anchor="middle" font-family="Arial" font-size="120" fill="#666">🎨</text>
    <text x="512" y="560" text-anchor="middle" font-family="Arial" font-size="48" fill="#555">Escena ${sceneNumber}</text>
    <text x="512" y="620" text-anchor="middle" font-family="Arial" font-size="24" fill="#888">Ilustración pendiente de generar</text>
  </svg>`

    return `data:image/svg+xml;base64,${btoa(unescape(encodeURIComponent(svg)))}`
}
