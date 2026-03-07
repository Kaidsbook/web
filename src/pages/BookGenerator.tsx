/* eslint-disable @typescript-eslint/no-empty-function */
import { useState, useEffect } from 'react'
import {
    Box,
    Heading,
    Text,
    VStack,
    useToast,
    Container,
    Flex,
    Button,
    Center,
    Image
} from '@chakra-ui/react'
import { motion, AnimatePresence } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import logo from '../static/logo.svg'

// Context & Assets
import { BookInput, GeneratedBook, StoryParagraph, CharacterPrompts, PipelineContext, GeneratedScene } from '../services/bookGenerator/types'
import { getDemoBook, DEMO_BOOK_INPUT } from '../services/bookGenerator/demoService'
import { generateCharacterPrompts } from '../services/bookGenerator/characterEngine'

// Components
import SettingsModal from '../components/settings/SettingsModal'
import AIConfigPanel from '../components/settings/AIConfigPanel'
import NodeEditor from '../components/bookGenerator/NodeEditor/NodeEditor'
import StoryPreview from '../components/bookGenerator/StoryPreview'
import BookReader from '../components/bookGenerator/BookReader/BookReader'

// Styles
import './BookGenerator.css'

// Steps
type GeneratorStep = 'input' | 'nodes' | 'review' | 'reader'

function BookGenerator(): JSX.Element {
    // --- STATE ---
    const [currentStep, setCurrentStep] = useState<GeneratorStep>('input')
    const [jsonInput, setJsonInput] = useState('')
    const [parsedData, setParsedData] = useState<BookInput | null>(null)
    const [isScrolled, setIsScrolled] = useState(false)
    const navigate = useNavigate()

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.pageYOffset > 50)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    // Data State
    const [characterPrompts, setCharacterPrompts] = useState<CharacterPrompts | null>(null)
    const [storyPrompt, setStoryPrompt] = useState('')
    const [generatedStory, setGeneratedStory] = useState<StoryParagraph[]>([])
    const [finalBook, setFinalBook] = useState<GeneratedBook | null>(null)
    const [pipelineContext, setPipelineContext] = useState<PipelineContext | null>(null)

    // UI State
    const [isSettingsOpen, setIsSettingsOpen] = useState(false)
    const toast = useToast()

    // --- HANDLERS ---

    // 1. INPUT STEP
    const handleLoadExample = () => {
        const demoData = DEMO_BOOK_INPUT
        setJsonInput(JSON.stringify(demoData, null, 2))
        setParsedData(demoData)
        toast({ title: 'Ejemplo cargado', status: 'info', duration: 2000 })
    }

    const handleValidateInput = () => {
        try {
            if (!jsonInput.trim()) {
                const demo = DEMO_BOOK_INPUT
                setJsonInput(JSON.stringify(demo, null, 2))
                setParsedData(demo)
            } else {
                const parsed = JSON.parse(jsonInput)
                setParsedData(parsed)
            }
            toast({ title: 'JSON Válido', status: 'success', duration: 2000 })
        } catch (e) {
            toast({ title: 'JSON Inválido', status: 'error', duration: 3000 })
        }
    }

    const goToNodes = () => {
        if (!parsedData) {
            handleValidateInput()
            if (!parsedData) return
        }
        const prompts = generateCharacterPrompts(parsedData!)
        setCharacterPrompts(prompts)
        setStoryPrompt(`Write a story about...`)
        setCurrentStep('nodes')
    }

    // 2. NODES STEP
    const handlePromptsChange = (newCharPrompts: CharacterPrompts, newStoryPrompt: string) => {
        setCharacterPrompts(newCharPrompts)
        setStoryPrompt(newStoryPrompt)
    }

    const goToReview = async () => {
        // If pipeline ran, use its results
        if (pipelineContext?.storyParagraphs && pipelineContext.storyParagraphs.length > 0) {
            setGeneratedStory(pipelineContext.storyParagraphs)
            setCurrentStep('review')
            toast({ title: 'Historia del Pipeline', status: 'success', duration: 2000 })
            return
        }

        // Fallback to demo
        toast({ title: 'Generando Historia (Demo)...', status: 'loading', duration: 2000 })
        setTimeout(() => {
            const demo = getDemoBook()
            setGeneratedStory(demo.story)
            setCurrentStep('review')
            toast({ title: 'Historia Generada', status: 'success', duration: 2000 })
        }, 1500)
    }

    // 3. REVIEW STEP
    const handleStoryChange = (newStory: StoryParagraph[]) => {
        setGeneratedStory(newStory)
    }

    const goToReader = async () => {
        // If pipeline has images, use them
        if (pipelineContext?.sceneImages && pipelineContext.sceneImages.length > 0) {
            const scenes: GeneratedScene[] = pipelineContext.sceneImages.map((s) => ({
                paragraphIndex: s.paragraphIndex,
                imageBase64: s.mainImage,
                prompt: s.mainPrompt,
            }))
            const book: GeneratedBook = {
                input: parsedData!,
                characterPrompts: characterPrompts || pipelineContext.characterPrompts!,
                story: generatedStory,
                scenes,
                coverImage: pipelineContext.coverImage || '',
                closingImage: pipelineContext.closingImage || '',
                generatedAt: new Date().toISOString(),
                jsonOutput: JSON.stringify(pipelineContext, null, 2),
            }
            setFinalBook(book)
            setCurrentStep('reader')
            toast({ title: '¡Libro Completado!', status: 'success', duration: 2000 })
            return
        }

        // Fallback to demo
        toast({ title: 'Generando Ilustraciones (Demo)...', status: 'loading', duration: 3000 })
        setTimeout(() => {
            const demo = getDemoBook()
            const book: GeneratedBook = {
                ...demo,
                input: parsedData!,
                characterPrompts: characterPrompts!,
                story: generatedStory,
                scenes: demo.scenes,
                coverImage: demo.coverImage,
                closingImage: demo.closingImage,
                generatedAt: new Date().toISOString(),
                jsonOutput: ''
            }
            setFinalBook(book)
            setCurrentStep('reader')
            toast({ title: '¡Libro Completado!', status: 'success', duration: 2000 })
        }, 3000)
    }

    // Pipeline completion handler
    const handlePipelineComplete = (ctx: PipelineContext) => {
        setPipelineContext(ctx)
        if (ctx.storyParagraphs) setGeneratedStory(ctx.storyParagraphs)
    }

    // --- RENDER ---

    return (
        <div className="book-generator-page">
            <div className="bg-gradient-overlay" />

            {/* Header — se oculta cuando el lector está abierto (fullscreen) */}
            {currentStep !== 'reader' && (
                <Flex
                    as="header"
                    align="center"
                    justify="space-between"
                    wrap="wrap"
                    color="#fff"
                    position="fixed"
                    top="0"
                    left="0"
                    width="100%"
                    zIndex="100"
                    bg={isScrolled ? 'rgba(69, 26, 82, 0.6)' : 'transparent'}
                    transition="background-color 0.2s ease-out"
                    backdropFilter={isScrolled ? 'blur(12px)' : 'none'}
                    px={{ base: 4, md: 8 }}
                    py={isScrolled ? '12px' : '20px'}
                >
                    {/* Logo + Studio Master — en horizontal */}
                    <Flex
                        align="center"
                        gap={4}
                        cursor="pointer"
                        onClick={() => navigate('/')}
                        _hover={{ transform: 'scale(1.03)' }}
                        transition="transform 0.2s ease"
                    >
                        <Image
                            src={logo}
                            alt="Kaidsbook"
                            h={isScrolled ? '48px' : '64px'}
                            transition="height 0.2s ease-out"
                            filter="drop-shadow(0 0 10px rgba(212, 168, 67, 0.3))"
                        />
                        <Text
                            color="#d4a843"
                            fontSize="xs"
                            fontWeight="bold"
                            letterSpacing="2px"
                            textTransform="uppercase"
                            whiteSpace="nowrap"
                        >
                            STUDIO MASTER ⚡
                        </Text>
                    </Flex>

                    {/* Steps + Settings */}
                    <Flex align="center" gap={4}>
                        <nav className="bg-stepper">
                            <div className={`bg-step-indicator ${currentStep === 'input' ? 'active' : ''}`}>
                                <span className="bg-step-number">1</span>
                                <span>DATA</span>
                            </div>
                            <div className={`bg-step-indicator ${currentStep === 'nodes' ? 'active' : ''}`}>
                                <span className="bg-step-number">2</span>
                                <span>NODES</span>
                            </div>
                            <div className={`bg-step-indicator ${currentStep === 'review' ? 'active' : ''}`}>
                                <span className="bg-step-number">3</span>
                                <span>TEXT</span>
                            </div>
                            <div className="bg-step-indicator">
                                <span className="bg-step-number">4</span>
                                <span>BOOK</span>
                            </div>
                        </nav>

                        <button className="bg-settings-btn" onClick={() => setIsSettingsOpen(true)}>
                            ⚙️ API KEYS
                        </button>
                    </Flex>
                </Flex>
            )}

            {/* Spacer para compensar el header fixed */}
            <Box h={isScrolled ? '72px' : '104px'} transition="height 0.2s ease-out" />

            <main className={`bg-content ${currentStep === 'nodes' ? 'full-width' : ''}`}>
                <AnimatePresence mode='wait'>

                    {/* STEP 1: INPUT */}
                    {currentStep === 'input' && (
                        <motion.div
                            key="input"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                        >
                            <div className="bg-glass-card">
                                <Box textAlign="center" mb={8}>
                                    <Heading as="h2" fontSize="5xl" variant="primary" fontFamily="BrotherBold" color="primary" mb={2}>
                                        1. datos del cuento
                                    </Heading>
                                    <Text color="rgba(255,255,255,0.5)" fontSize="sm">
                                        Pega el JSON del cliente para comenzar la magia
                                    </Text>
                                </Box>

                                <div className="bg-form-group">
                                    <Flex justify="space-between" align="center" mb={2}>
                                        <label className="bg-label">Contenido JSON</label>
                                        <Button
                                            size="xs"
                                            variant="outline"
                                            borderColor="rgba(139, 94, 249, 0.4)"
                                            color="#c4a0ff"
                                            _hover={{ bg: "rgba(139, 94, 249, 0.1)" }}
                                            onClick={handleLoadExample}
                                        >
                                            Cargar Ejemplo
                                        </Button>
                                    </Flex>

                                    <Flex gap={6} direction={{ base: 'column', lg: 'row' }}>
                                        <Box flex={2}>
                                            <textarea
                                                className="bg-textarea bg-json-input"
                                                value={jsonInput}
                                                onChange={(e) => {
                                                    setJsonInput(e.target.value)
                                                    try { setParsedData(JSON.parse(e.target.value)) } catch { }
                                                }}
                                                placeholder="{ 'titulo': '...', 'protagonista': ... }"
                                                style={{ minHeight: '350px' }}
                                            />
                                        </Box>

                                        <Box flex={1}>
                                            <div className="bg-parsed-summary" style={{ height: '100%' }}>
                                                <Text fontWeight="bold" color="#d4a843" mb={4} fontSize="xs" letterSpacing="1px" textTransform="uppercase">
                                                    Resumen Detectado
                                                </Text>
                                                {parsedData ? (
                                                    <VStack align="stretch" spacing={4}>
                                                        <div className="bg-parsed-row">
                                                            <span className="bg-parsed-label">Título</span>
                                                            <span className="bg-parsed-value">{parsedData.titulo}</span>
                                                        </div>
                                                        <div className="bg-parsed-row">
                                                            <span className="bg-parsed-label">Protagonista</span>
                                                            <span className="bg-parsed-value">{parsedData.protagonista.nombre} ({parsedData.protagonista.edad})</span>
                                                        </div>
                                                        <div className="bg-parsed-row">
                                                            <span className="bg-parsed-label">Mascotas</span>
                                                            <span className="bg-parsed-value">{parsedData.mascotas.length}</span>
                                                        </div>
                                                        <div className="bg-parsed-row">
                                                            <span className="bg-parsed-label">Idioma</span>
                                                            <span className="bg-parsed-value">{parsedData.idioma}</span>
                                                        </div>
                                                    </VStack>
                                                ) : (
                                                    <Center h="100%">
                                                        <Text color="rgba(255,255,255,0.2)" fontStyle="italic" fontSize="sm">
                                                            Esperando JSON válido...
                                                        </Text>
                                                    </Center>
                                                )}
                                            </div>
                                        </Box>
                                    </Flex>
                                </div>

                                <Flex justify="center" mt={10}>
                                    <Button
                                        variant="hero"
                                        size="lg"
                                        h="75px"
                                        px={16}
                                        fontSize="2xl"
                                        onClick={goToNodes}
                                        isDisabled={!parsedData}
                                        rightIcon={<span style={{ marginLeft: '10px' }}>▶</span>}
                                        _hover={{
                                            transform: 'scale(1.05)',
                                            boxShadow: '0 0 40px rgba(139, 94, 249, 0.6)'
                                        }}
                                        transition="all 0.3s ease"
                                    >
                                        SIGUIENTE: NODOS
                                    </Button>
                                </Flex>
                            </div>
                        </motion.div>
                    )}

                    {/* STEP 2: NODES */}
                    {currentStep === 'nodes' && parsedData && (
                        <motion.div
                            key="nodes"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            style={{ height: 'calc(100vh - 160px)' }}
                        >
                            <NodeEditor
                                input={parsedData}
                                onPromptsChange={handlePromptsChange}
                                onNext={goToReview}
                                onPipelineComplete={handlePipelineComplete}
                            />
                        </motion.div>
                    )}

                    {/* STEP 3: REVIEW */}
                    {currentStep === 'review' && (
                        <motion.div
                            key="review"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                        >
                            <StoryPreview
                                story={generatedStory}
                                onStoryChange={handleStoryChange}
                                onNext={goToReader}
                                onBack={() => setCurrentStep('nodes')}
                            />
                        </motion.div>
                    )}

                    {/* STEP 4: READER */}
                    {currentStep === 'reader' && finalBook && (
                        <motion.div key="reader">
                            <BookReader
                                book={finalBook}
                                onClose={() => setCurrentStep('input')}
                            />
                        </motion.div>
                    )}

                </AnimatePresence>
            </main>

            {/* Settings Modal */}
            <SettingsModal isOpen={isSettingsOpen} onClose={() => setIsSettingsOpen(false)}>
                <AIConfigPanel onSave={() => setIsSettingsOpen(false)} />
            </SettingsModal>
        </div>
    )
}

export default BookGenerator
