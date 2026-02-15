// ============================================================
// Kaidsbook - Character Engine
// Genera prompts de personaje para consistencia visual
// ============================================================

import { BookInput, CharacterPrompts, StoryParagraph } from './types'

/**
 * Genera el prompt maestro de personaje basado en los datos del input
 */
export function generateCharacterPrompts(input: BookInput): CharacterPrompts {
    const p = input.protagonista
    const genderWord = p.genero === 'Masculino' ? 'boy' : p.genero === 'Femenino' ? 'girl' : 'child'
    const hairDesc = p.cabello.toLowerCase()
    const eyeDesc = p.ojos.toLowerCase()

    const masterPrompt = `Cute ${p.edad} year old ${genderWord}, ${p.nombre}, ${hairDesc} hair, ${eyeDesc} eyes, ${p.etnia} ethnicity, wearing colorful adventure clothes, 3D render style, Pixar animation style, volumetric lighting, soft shadows, 8k quality, detailed facial features, warm friendly expression`

    const petDescriptions = input.mascotas.map((m) => {
        const details = [m.tipo, m.raza, m.color].filter(Boolean).join(', ')
        return `${m.nombre} the ${details}`
    }).join(' and ')

    const masterWithPets = petDescriptions
        ? `${masterPrompt}, accompanied by ${petDescriptions}`
        : masterPrompt

    const referencePrompts = {
        frontal: `${masterWithPets}, front view, close-up portrait, looking at camera, smiling, studio lighting`,
        perfil: `${masterWithPets}, side profile view, three-quarter angle, dramatic lighting`,
        accion: `${masterWithPets}, running and jumping with joy, dynamic pose, motion blur background, outdoor scene`,
        sorpresa: `${masterWithPets}, surprised expression, wide eyes, open mouth, magical sparkles around`,
        espaldas: `${masterWithPets}, back view, looking at a magical landscape, sunset lighting, adventurous mood`,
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
