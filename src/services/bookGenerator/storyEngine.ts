// ============================================================
// Kaidsbook - Story Engine
// Genera la historia de 12 párrafos usando Gemini AI
// ============================================================

import { GoogleGenerativeAI } from '@google/generative-ai'
import { BookInput, StoryParagraph, SupportedLanguage } from './types'

const LANGUAGE_NAMES: Record<SupportedLanguage, string> = {
    ES: 'Español',
    CA: 'Catalán',
    EN: 'English',
}

function buildStoryPrompt(input: BookInput): string {
    const lang = LANGUAGE_NAMES[input.idioma]
    const p = input.protagonista
    const genderWord = p.genero === 'Masculino' ? 'niño' : p.genero === 'Femenino' ? 'niña' : 'niñe'

    const petsDescription = input.mascotas
        .map((m) => {
            const details = [m.raza, m.color].filter(Boolean).join(', ')
            return `- ${m.nombre}: un/a ${m.tipo.toLowerCase()}${details ? ` (${details})` : ''}`
        })
        .join('\n')

    return `Eres un escritor profesional de cuentos infantiles ilustrados de altísima calidad.

ESTILO CREATIVO:
- Inspírate en el espíritu imaginativo y artístico de ilustradores como Pablo Bernasconi.
- Tu tono debe ser divertido, claro, poético y adecuado para niños.
- Cada historia debe transmitir una enseñanza o moraleja adaptada a la edad del protagonista.
- La narrativa debe ser fluida: cada párrafo conecta naturalmente con el siguiente.

INSTRUCCIONES ESTRICTAS:
1. Escribe una historia infantil COMPLETA en ${lang}.
2. La historia debe tener EXACTAMENTE 12 párrafos numerados.
3. CADA párrafo debe tener aproximadamente 50 palabras (entre 45 y 55).
4. El título de la historia es: "${input.titulo}"
5. Tono: Fantástico, mágico, inspirador, adaptado para un ${genderWord} de ${p.edad} años.
6. La historia debe incluir TODOS estos personajes:

PROTAGONISTA:
- Nombre: ${p.nombre}
- Edad: ${p.edad} años
- Género: ${p.genero}

${input.mascotas.length > 0 ? `MASCOTAS (deben participar activamente en la aventura):
${petsDescription}` : ''}

MUY IMPORTANTE SOBRE PERSONAJES:
- Los rasgos físicos del protagonista (cabello: ${p.cabello}, ojos: ${p.ojos}, etnia: ${p.etnia}) se usarán SOLO para las ilustraciones.
- NO menciones directamente rasgos físicos en el texto narrativo. La historia debe fluir sin describir el aspecto de los personajes.
- Los personajes deben tener personalidad, emociones y acciones — no descripciones visuales.

ESTRUCTURA NARRATIVA:
- Párrafos 1-2: Presentación del protagonista y su mundo cotidiano
- Párrafos 3-4: Descubrimiento del elemento mágico / inicio de la aventura
- Párrafos 5-8: Desarrollo de la aventura con desafíos, momentos mágicos y humor
- Párrafos 9-10: Clímax de la historia
- Párrafos 11-12: Resolución con moraleja clara y emotiva

FORMATO DE RESPUESTA:
Devuelve EXACTAMENTE un JSON array con 12 objetos. Cada objeto tiene:
- "index": número del párrafo (1-12)
- "text": el texto del párrafo (aprox 50 palabras)
- "scene": descripción detallada de la escena visual en inglés (para generar la ilustración correspondiente, incluyendo los personajes que aparecen, sus poses, el escenario y la atmósfera)

Ejemplo de formato:
[
  {"index": 1, "text": "...", "scene": "A 6-year-old boy standing in a magical forest, his dalmatian dog running beside him, warm morning light filtering through the trees, Pixar-style 3D render..."},
  {"index": 2, "text": "...", "scene": "..."}
]

IMPORTANTE: Responde SOLO con el JSON array, sin texto adicional, sin markdown, sin backticks.`
}

/**
 * Genera la historia completa usando Gemini
 */
export async function generateStory(
    input: BookInput,
    apiKey: string,
    onProgress?: (msg: string) => void
): Promise<StoryParagraph[]> {
    onProgress?.('Conectando con Gemini AI...')

    const genAI = new GoogleGenerativeAI(apiKey)
    const model = genAI.getGenerativeModel({
        model: 'gemini-1.5-flash',
        generationConfig: {
            responseMimeType: 'application/json',
            temperature: 0.7,
            topP: 0.95,
            maxOutputTokens: 4096,
        },
    })

    const prompt = buildStoryPrompt(input)
    onProgress?.('Generando historia de 12 párrafos...')

    const result = await model.generateContent(prompt)
    const response = result.response
    let text = response.text()

    // Limpiar posible formato markdown
    text = text.replace(/```json\s*/g, '').replace(/```\s*/g, '').trim()

    try {
        const parsed = JSON.parse(text)
        if (!Array.isArray(parsed) || parsed.length !== 12) {
            throw new Error(`Se esperaban 12 párrafos pero se recibieron ${Array.isArray(parsed) ? parsed.length : 0}`)
        }

        const story: StoryParagraph[] = parsed.map((item: { index: number; text: string; scene: string }) => ({
            index: item.index,
            text: item.text,
            scenePrompt: item.scene,
        }))

        onProgress?.('¡Historia generada con éxito!')
        return story
    } catch (parseError) {
        console.error('Error parsing story JSON:', text)
        throw new Error(`Error al procesar la historia generada: ${parseError}`)
    }
}
