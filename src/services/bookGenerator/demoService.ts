import { GeneratedBook, BookInput } from './types'

// URLs relativas a public/demo
export const DEMO_IMAGES = {
    frontal: '/demo/juan_frontal_1771088745599.png',
    perfil: '/demo/juan_perfil_1771088758885.png',
    accion: '/demo/juan_accion_1771088773589.png',
    sorpresa: '/demo/juan_sorpresa_1771088792412.png',
    espaldas: '/demo/juan_espaldas_1771088807086.png',
    pipo: '/demo/pipo_dalmata_1771088844278.png',
    vladi: '/demo/vladi_gato_1771088869726.png',
    bosque: '/demo/escena_bosque_nevado_1771088902325.png',
    castillo: '/demo/escena_castillo_hielo_1771089144155.png',
    dragon: '/demo/escena_dragon_nieve_1771088951578.png',
    casa: '/demo/escena_final_casa_1771089244025.png',
    portada: '/demo/portada_libro_1771089260507.png',
}

export const DEMO_BOOK_INPUT: BookInput = {
    paymentID: 'DEMO-1234',
    titulo: 'Juan y Sofía en la nieve',
    dedicatoria: 'Para mi sobrino favorito, ¡que vivas muchas aventuras!',
    idioma: 'ES',
    protagonista: {
        nombre: 'Juan',
        edad: 6,
        cabello: 'Negro, corto',
        ojos: 'Marrón',
        genero: 'Masculino',
        etnia: 'Blanco',
    },
    mascotas: [
        { nombre: 'Pipo', tipo: 'Perro', raza: 'Dálmata' },
        { nombre: 'Vladi', tipo: 'Gato', color: 'Negro y blanco' },
    ],
}

export function getDemoBook(): GeneratedBook {
    return {
        input: DEMO_BOOK_INPUT,
        characterPrompts: {
            masterPrompt: 'Cute 6 year old boy named Juan...',
            referencePrompts: {
                frontal: DEMO_IMAGES.frontal,
                perfil: DEMO_IMAGES.perfil,
                accion: DEMO_IMAGES.accion,
                sorpresa: DEMO_IMAGES.sorpresa,
                espaldas: DEMO_IMAGES.espaldas,
            },
        },
        story: [
            { index: 1, text: 'Juan se despertó emocionado al ver que todo estaba cubierto de nieve. Pipo, su dálmata, ladraba feliz mientras corría hacia la puerta moviendo la cola.', scenePrompt: 'Boy waking up to snow' },
            { index: 2, text: 'Se puso su abrigo azul y su bufanda roja favorita. Vladi, el gato, maullaba pidiendo salir también a la aventura helada.', scenePrompt: 'Boy getting dressed' },
            { index: 3, text: 'Salieron al jardín y vieron huellas extrañas que iban hacia el bosque. "¿De quién serán?" se preguntó Juan con curiosidad.', scenePrompt: 'Footprints in snow' },
            { index: 4, text: 'Entraron en el bosque encantado donde los árboles brillaban con cristales de hielo. Todo parecía mágico y silencioso a su alrededor.', scenePrompt: 'Enchanted forest' },
            { index: 5, text: 'De repente, vieron un castillo hecho completamente de hielo brillante. Era enorme y parecía tocar las nubes con sus torres.', scenePrompt: 'Ice castle' },
            { index: 6, text: 'En la entrada estaba un dragón de nieve amistoso. "Hola Juan", dijo el dragón con una voz suave, "os estaba esperando".', scenePrompt: 'Snow dragon' },
            { index: 7, text: 'El dragón les invitó a subir a su espalda. Juan, Pipo y Vladi volaron sobre las montañas nevadas viendo todo desde arriba.', scenePrompt: 'Flying on dragon' },
            { index: 8, text: 'El viento frío les acariciaba la cara mientras reían. Desde el cielo, el mundo parecía un gran pastel cubierto de azúcar.', scenePrompt: 'Flying view' },
            { index: 9, text: 'Aterrizaron suavemente cerca de su casa. El dragón les dio un cristal mágico de recuerdo. "Volved pronto", les dijo.', scenePrompt: 'Landing back home' },
            { index: 10, text: 'Juan corrió dentro de casa para contarle todo a sus padres. Sus mejillas estaban rojas por el frío y la emoción.', scenePrompt: 'Running home' },
            { index: 11, text: 'Se sentaron junto a la chimenea para entrar en calor. Pipo y Vladi se durmieron enseguida, cansados de tanta aventura.', scenePrompt: 'By the fireplace' },
            { index: 12, text: 'Juan miró el cristal mágico antes de dormir. Sabía que esta había sido la mejor aventura de invierno de su vida.', scenePrompt: 'Holding crystal' },
        ],
        scenes: [
            { paragraphIndex: 1, imageBase64: DEMO_IMAGES.frontal, prompt: '' },
            { paragraphIndex: 2, imageBase64: DEMO_IMAGES.perfil, prompt: '' },
            { paragraphIndex: 3, imageBase64: DEMO_IMAGES.pipo, prompt: '' },
            { paragraphIndex: 4, imageBase64: DEMO_IMAGES.bosque, prompt: '' },
            { paragraphIndex: 5, imageBase64: DEMO_IMAGES.castillo, prompt: '' },
            { paragraphIndex: 6, imageBase64: DEMO_IMAGES.dragon, prompt: '' },
            { paragraphIndex: 7, imageBase64: DEMO_IMAGES.dragon, prompt: '' }, // Reusing dragon for flying
            { paragraphIndex: 8, imageBase64: DEMO_IMAGES.accion, prompt: '' },
            { paragraphIndex: 9, imageBase64: DEMO_IMAGES.espaldas, prompt: '' },
            { paragraphIndex: 10, imageBase64: DEMO_IMAGES.sorpresa, prompt: '' },
            { paragraphIndex: 11, imageBase64: DEMO_IMAGES.casa, prompt: '' },
            { paragraphIndex: 12, imageBase64: DEMO_IMAGES.vladi, prompt: '' },
        ],
        coverImage: DEMO_IMAGES.portada,
        closingImage: DEMO_IMAGES.casa, // Reusing interior for closing
        generatedAt: new Date().toISOString(),
        jsonOutput: '{}',
    }
}
