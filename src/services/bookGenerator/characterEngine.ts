// ============================================================
// Kaidsbook - Character Engine
// Genera prompts de personaje para consistencia visual
// ============================================================

import { BookInput, CharacterPrompts, StoryParagraph } from './types'

/**
 * Genera el prompt maestro de personaje basado en los datos del input.
 * Estilo visual Pixar con consistencia extrema.
 */
export function generateCharacterPrompts(input: BookInput): CharacterPrompts {
    const p = input.protagonista
    const genderWord = p.genero === 'Masculino' ? 'boy' : p.genero === 'Femenino' ? 'girl' : 'child'
    const hairDesc = p.cabello.toLowerCase()
    const eyeDesc = p.ojos.toLowerCase()

    // Kaidsbook master prompt — estilo Pixar, 8K, cinematográfico
    const masterPrompt = `Cute ${p.edad} year old ${genderWord} named ${p.nombre}, ${hairDesc} hair, ${eyeDesc} eyes, ${p.etnia} ethnicity. Pixar animation style, warm and familiar. Extremely detailed, intricate, high quality. 8K resolution. Octane render quality, trending on ArtStation. Cinematic artistic photography feel. Soft, natural, volumetric, cinematic lighting. Vivid colors, cheerful and magical atmosphere`

    const petDescriptions = input.mascotas.map((m) => {
        const details = [m.tipo, m.raza, m.color].filter(Boolean).join(', ')
        return `${m.nombre} the ${details}`
    }).join(' and ')

    const masterWithPets = petDescriptions
        ? `${masterPrompt}, accompanied by ${petDescriptions}`
        : masterPrompt

    // Reference prompts for character sheet — each from a different angle
    const referencePrompts = {
        frontal: `${masterWithPets}, front view, close-up portrait, looking at camera, friendly smile, studio lighting, character reference sheet, clean background, Pixar 3D render, 8K quality`,
        perfil: `${masterWithPets}, three-quarter profile view, dynamic angle, dramatic cinematic lighting, Pixar 3D render, 8K quality, ArtStation trending`,
        accion: `${masterWithPets}, running and jumping with joy, dynamic action pose, motion blur background, outdoor magical scene, Pixar 3D render, cinematic lighting`,
        sorpresa: `${masterWithPets}, surprised expression, wide eyes, open mouth, magical sparkles and particles around, wonder and amazement, Pixar 3D render, volumetric lighting`,
        espaldas: `${masterWithPets}, back view, looking at a vast magical landscape, sunset golden hour lighting, epic composition, sense of adventure, Pixar 3D render`,
    }

    return { masterPrompt: masterWithPets, referencePrompts }
}

/**
 * Genera un prompt de escena para una ilustración basada en un párrafo
 */
export function generateScenePrompt(
    masterPrompt: string,
    paragraph: StoryParagraph,
    input: BookInput
): string {
    return `${masterPrompt}, scene illustration for a children's book, ${paragraph.text.slice(0, 100)}..., 3D Pixar Disney animation style, vibrant colors, cinematic lighting, warm atmosphere, magical elements, high quality children's book illustration, square format, no text in image`
}

/**
 * Genera el prompt para la imagen de portada
 */
export function generateCoverPrompt(masterPrompt: string, title: string): string {
    return `${masterPrompt}, heroic pose, magical adventure scene, title "${title}" theme, epic wide-angle shot, 3D Pixar Disney animation style, vibrant saturated colors, magical particles and sparkles, dramatic cinematic lighting, children's book cover illustration, vertical format, no text in image`
}

/**
 * Genera el prompt para la imagen de cierre
 */
export function generateClosingPrompt(): string {
    return `A magical open book floating in the air with golden light, sparkles and magical particles emanating from its pages, warm cozy atmosphere, 3D Pixar animation style, soft volumetric lighting, dreamy magical scene, children's book illustration, no text in image`
}
